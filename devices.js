const cameraService = '94718f30-0dab-4eb4-a62f-bc1e500a1100';
const cameraCounts = '94718f31-0dab-4eb4-a62f-bc1e500a1100';

async function connectScanner(button) {
  const session = scannerSession;
  if (!navigator.bluetooth) {
    scannerStatus(session,'当前浏览器不支持蓝牙直连。可用本机摄像头或连接另一部手机。');
    return;
  }
  button.disabled = true;
  let device;
  try {
    scannerStatus(session,'请选择兼容的 StockLens 摄像头。');
    device = await navigator.bluetooth.requestDevice({filters:[{services:[cameraService]}]});
    if (session !== scannerSession) return;
    session.device = device;
    const server = await device.gatt.connect();
    if (session !== scannerSession) { server.disconnect(); return; }
    const service = await server.getPrimaryService(cameraService);
    const characteristic = await service.getCharacteristic(cameraCounts);
    if (session !== scannerSession) return;
    let pending = '';
    const onCounts = event => {
      if (session !== scannerSession) return;
      pending += new TextDecoder().decode(event.target.value);
      const lines = pending.split('\n');
      pending = lines.pop();
      if (pending.length > 2048) pending = '';
      for (const line of lines) {
        try {
          const message = JSON.parse(line);
          const counts = Object.fromEntries(Object.entries(message.counts || {}).filter(([id, count]) =>
            Object.hasOwn(foodCatalog,id) && Number.isInteger(count) && count >= 0 && count <= 999));
          showFoodCounts(session, counts);
        } catch {
          scannerStatus(session,'设备发送了无法读取的食材数据。');
        }
      }
    };
    session.cleanDevice = () => characteristic.removeEventListener('characteristicvaluechanged',onCounts);
    characteristic.addEventListener('characteristicvaluechanged',onCounts);
    await characteristic.startNotifications();
    device.addEventListener('gattserverdisconnected',() => {
      if (session !== scannerSession) return;
      session.cleanDevice?.();
      scannerStatus(session,'StockLens 摄像头已断开。');
      button.disabled = false;
    },{once:true});
    if (session === scannerSession) scannerStatus(session,'已连接 StockLens 摄像头，等待识别数据。');
  } catch {
    if (session !== scannerSession) return;
    session.cleanDevice?.();
    if (device?.gatt.connected) device.gatt.disconnect();
    scannerStatus(session,'未能连接。请确认摄像头支持 StockLens 蓝牙服务，并处于配对状态。');
    button.disabled = false;
  }
}

function iceComplete(peer) {
  if (peer.iceGatheringState === 'complete') return Promise.resolve();
  return new Promise((resolve,reject) => {
    const cleanup = () => { clearTimeout(timer); peer.removeEventListener('icegatheringstatechange',check); };
    const check = () => {
      if (peer.iceGatheringState === 'complete') { cleanup(); resolve(); }
    };
    const timer = setTimeout(() => { cleanup(); reject(new Error('ICE gathering timed out')); },12000);
    peer.addEventListener('icegatheringstatechange',check);
    check();
  });
}

function peerCode(peer) {
  return btoa(JSON.stringify(peer.localDescription));
}

function readPeerCode(code, type) {
  const description = JSON.parse(atob(code.trim()));
  if (description.type !== type || typeof description.sdp !== 'string') throw new Error('Invalid pairing code');
  return description;
}

async function pairPhone(button) {
  const session = scannerSession;
  const panel = session.modal.querySelector('#phone-pair');
  if (!globalThis.RTCPeerConnection || !globalThis.isSecureContext || location.protocol === 'file:') {
    scannerStatus(session,'手机配对需要两个设备访问同一个 HTTPS 地址。'); return;
  }
  panel.hidden = false;
  button.disabled = true;
  panel.innerHTML = `<p>两台设备连同一 Wi-Fi。在备用手机打开 <a href="phone.html" target="_blank" rel="noopener">手机摄像头页</a>，交换下面的配对码。</p><label for="phone-offer">本机配对码</label><textarea id="phone-offer" readonly rows="2"></textarea><label for="phone-answer">手机在线回执</label><textarea id="phone-answer" rows="2" maxlength="65536"></textarea><button type="button" class="button secondary" id="activate-phone" disabled>连接手机画面</button>`;
  const peer = session.peer = new RTCPeerConnection();
  try {
    peer.addTransceiver('video',{direction:'recvonly'});
    peer.ontrack = event => {
      if (session === scannerSession) {
        void setScannerVideo(session,event.streams[0] || new MediaStream([event.track]),'已连接备用手机')
          .catch(()=>scannerStatus(session,'收到手机画面，但无法播放。'));
      }
    };
    peer.onconnectionstatechange = () => {
      if (['failed','disconnected'].includes(peer.connectionState)) scannerStatus(session,'手机连接已中断。请检查 Wi-Fi，并重新打开识别页配对。');
    };
    await peer.setLocalDescription(await peer.createOffer());
    await iceComplete(peer);
    panel.querySelector('#phone-offer').value = peerCode(peer);
    const confirm = panel.querySelector('#activate-phone');
    confirm.disabled = false;
    confirm.addEventListener('click',async () => {
      try {
        await peer.setRemoteDescription(readPeerCode(panel.querySelector('#phone-answer').value,'answer'));
        confirm.disabled = true;
        scannerStatus(session,'正在接收手机画面…');
      } catch { scannerStatus(session,'无法读取回执，请核对备用手机生成的完整配对码。'); }
    });
  } catch {
    peer.close();
    button.disabled = false;
    scannerStatus(session,'无法建立手机连接，请重试。');
  }
}

function bindPhoneCamera() {
  const form = document.querySelector('#phone-camera-form');
  if (!form) return;
  let stream, peer;
  const status = document.querySelector('#phone-camera-status');
  const close = () => { stream?.getTracks().forEach(track=>track.stop()); peer?.close(); };
  window.addEventListener('pagehide',close);
  form.addEventListener('submit',async event => {
    event.preventDefault();
    const button = form.querySelector('button');
    button.disabled = true;
    close();
    document.querySelector('#phone-reply').value = '';
    try {
      const offer = readPeerCode(form.querySelector('textarea').value,'offer');
      stream = await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
      document.querySelector('video').srcObject = stream;
      peer = new RTCPeerConnection();
      await peer.setRemoteDescription(offer);
      for (const track of stream.getVideoTracks()) peer.addTrack(track,stream);
      await peer.setLocalDescription(await peer.createAnswer());
      await iceComplete(peer);
      document.querySelector('#phone-reply').value = peerCode(peer);
      status.textContent = '将回执粘贴回 StockLens 主端。保持此页在前台以继续发送画面。';
      peer.onconnectionstatechange = () => {
        if (peer.connectionState === 'connected') status.textContent = '摄像头正在向主端发送画面。';
      };
    } catch {
      close();
      status.textContent = '配对失败。请检查摄像头权限、HTTPS 地址和配对码。';
    } finally {
      button.disabled = false;
    }
  });
}
bindPhoneCamera();
