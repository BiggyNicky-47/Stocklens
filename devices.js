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
          if (session.source === 'cam' && Object.keys(counts).length) showFoodCounts(session, counts,{partial:true});
        } catch {
          scannerStatus(session,'设备发送了无法读取的食材数据。');
        }
      }
    };
    session.cleanDevice = () => characteristic.removeEventListener('characteristicvaluechanged',onCounts);
    characteristic.addEventListener('characteristicvaluechanged',onCounts);
    await characteristic.startNotifications();
    if (session !== scannerSession) return;
    session.closePhone?.();
    session.stream?.getTracks().forEach(track => track.stop());
    session.video.srcObject = null;
    session.overlay.width = session.overlay.width;
    session.modal.querySelector('#camera-status').textContent = 'CAM S1 · 蓝牙';
    startObservation(session,'cam');
    device.addEventListener('gattserverdisconnected',() => {
      if (session !== scannerSession) return;
      session.cleanDevice?.();
      if (session.source === 'cam') stopObservation(session);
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

const phoneService = '94718f40-0dab-4eb4-a62f-bc1e500a1100';
const phoneFrames = '94718f41-0dab-4eb4-a62f-bc1e500a1100';

function phoneFrameReader(onFrame) {
  let bytes;
  let offset = 0;
  return packet => {
    if (!packet.byteLength) return;
    const type = packet.getUint8(0);
    if (type === 0 && packet.byteLength === 3) {
      const size = packet.getUint16(1, true);
      bytes = size && size <= 24576 ? new Uint8Array(size) : undefined;
      offset = 0;
    } else if (type === 1 && bytes) {
      const size = packet.byteLength - 1;
      if (!size || size > bytes.length - offset) { bytes = undefined; return; }
      bytes.set(new Uint8Array(packet.buffer,packet.byteOffset+1,size),offset);
      offset += size;
      if (offset === bytes.length) {
        const frame = bytes;
        bytes = undefined;
        onFrame(frame);
      }
    }
  };
}

async function pairPhone(button) {
  const session = scannerSession;
  if (!navigator.bluetooth) {
    scannerStatus(session,'手机蓝牙连接需要支持 Web Bluetooth 的 Chrome 或 Edge。');
    return;
  }
  button.disabled = true;
  let device, streamCharacteristic, receive;
  let generation = 0;
  let previewUrl;
  const preview = session.modal.querySelector('.bluetooth-preview');
  const label = session.modal.querySelector('#camera-status');
  const controls = session.modal.querySelectorAll('[data-action="scan-foods"],[data-action="toggle-live"]');
  const cleanup = () => {
    generation++;
    session.closePhone = undefined;
    streamCharacteristic?.removeEventListener('characteristicvaluechanged',receive);
    device?.removeEventListener('gattserverdisconnected',disconnected);
    if (device?.gatt.connected) device.gatt.disconnect();
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    preview.removeAttribute('src');
    preview.hidden = true;
    if (session.phoneImage) {
      session.phoneImage = undefined;
      stopObservation(session);
      session.overlay.width = session.overlay.width;
      controls.forEach(control => control.disabled = true);
      label.textContent = '摄像头未开启';
    }
    button.disabled = false;
  };
  const disconnected = () => {
    cleanup();
    scannerStatus(session,'手机蓝牙已断开，可以重新连接。');
  };

  try {
    scannerStatus(session,'请从蓝牙设备列表选择正在广播的备用手机。');
    device = await navigator.bluetooth.requestDevice({filters:[{services:[phoneService]}]});
    if (session !== scannerSession) return;
    session.closePhone = cleanup;
    device.addEventListener('gattserverdisconnected',disconnected);
    const server = await device.gatt.connect();
    if (session !== scannerSession || session.closePhone !== cleanup) { if (server.connected) server.disconnect(); return; }
    const service = await server.getPrimaryService(phoneService);
    streamCharacteristic = await service.getCharacteristic(phoneFrames);
    if (session !== scannerSession || session.closePhone !== cleanup) return;
    const read = phoneFrameReader(async bytes => {
      const current = ++generation;
      const url = URL.createObjectURL(new Blob([bytes],{type:'image/jpeg'}));
      const image = new Image();
      image.src = url;
      try {
        await image.decode();
        if (session !== scannerSession || current !== generation) { URL.revokeObjectURL(url); return; }
        const first = !session.phoneImage;
        session.phoneImage = image;
        session.stream?.getTracks().forEach(track => track.stop());
        session.stream = null;
        session.video.srcObject = null;
        session.video.hidden = true;
        if (previewUrl) URL.revokeObjectURL(previewUrl);
        previewUrl = url;
        preview.src = url;
        preview.hidden = false;
        label.textContent = '手机摄像头 · 蓝牙';
        controls.forEach(control => control.disabled = false);
        if (first) {
          session.overlay.width = session.overlay.width;
          startObservation(session,'phone');
        }
      } catch { URL.revokeObjectURL(url); }
    });
    receive = event => read(event.target.value);
    streamCharacteristic.addEventListener('characteristicvaluechanged',receive);
    await streamCharacteristic.startNotifications();
    if (!session.phoneImage) scannerStatus(session,'蓝牙已连接，正在等待首张画面。');
  } catch (error) {
    cleanup();
    scannerStatus(session,error.name === 'NotFoundError'
      ? '未选中手机。请确认伴侣端正在广播。'
      : '手机蓝牙连接失败，请在伴侣端重新开启广播。');
  } finally {
    if (!session.closePhone) button.disabled = false;
  }
}
