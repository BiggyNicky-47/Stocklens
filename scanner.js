const uartService = '6e400001-b5a3-f393-e0a9-e50e24dcca9e';
const uartNotify = '6e400003-b5a3-f393-e0a9-e50e24dcca9e';
let scannerSession;
let barcodeReader;

function openScanner() {
  openOverlay(`<div class="modal scanner-modal" role="dialog" aria-modal="true" aria-labelledby="scanner-title">
    <div class="scanner-layout">
      <section class="camera-feed">
        <video id="scan-video" autoplay muted playsinline aria-label="手机摄像头预览"></video>
        <span class="camera-header" id="camera-status">摄像头已关闭</span>
        <div class="target-frame" aria-hidden="true"></div>
        <div class="camera-footer"><button class="button primary" type="button" data-action="start-camera">${icon('camera')} 启用摄像头</button></div>
      </section>
      <section class="scan-results">
        <div class="drawer-head"><div><p class="eyebrow">StockLens</p><h2 id="scanner-title">扫描食材条码</h2></div><button type="button" class="close-button" data-action="close-overlay" aria-label="关闭扫描">${icon('x')}</button></div>
        <p id="scan-status" class="scan-status" role="status">将包装上的条码对准取景框。</p>
        <form id="scan-code-form">
          <div class="field"><label for="scan-code">条码</label><input id="scan-code" type="text" maxlength="128" pattern="[!-~]+" autocomplete="off" autocapitalize="off" spellcheck="false" required placeholder="扫码枪输入或手动填写" /></div>
          <button type="submit" class="button secondary">确认条码 ${icon('arrow')}</button>
        </form>
        <div class="scanner-device" id="scanner-device">
          <button type="button" class="button ghost" id="ble-button" data-action="connect-scanner">${icon('bluetooth')} 连接蓝牙扫码枪</button>
          <small id="ble-status" role="status">已在手机系统配对的键盘式扫码枪，可直接输入到条码栏。</small>
        </div>
        <form id="scan-review" hidden>
          <div class="field"><label for="scan-name">食材名称</label><input id="scan-name" maxlength="80" required /></div>
          <div class="form-grid">
            <div class="field"><label for="scan-category">分类</label><input id="scan-category" maxlength="40" /></div>
            <div class="field"><label for="scan-quantity">数量</label><input id="scan-quantity" type="number" min="1" max="9999" value="1" required /></div>
            <div class="field"><label for="scan-unit">单位</label><input id="scan-unit" maxlength="12" value="份" required /></div>
            <div class="field"><label for="scan-expiry">包装到期日期</label><input id="scan-expiry" type="date" required /></div>
          </div>
          <div class="scan-result-actions"><button type="button" class="button ghost" data-action="reset-scan">重新扫码</button><button type="submit" class="button primary">${icon('check')} 加入库存</button></div>
        </form>
        <button type="button" class="text-button" data-action="manual-add">无条码，手动添加</button>
      </section>
    </div>
  </div>`, true);

  const modal = document.querySelector('.scanner-modal');
  const session = scannerSession = { modal, video: modal.querySelector('#scan-video') };
  modal.querySelector('#scan-code-form').addEventListener('submit', event => {
    event.preventDefault();
    receiveBarcode(session, modal.querySelector('#scan-code').value);
  });
  modal.querySelector('#scan-review').addEventListener('submit', event => {
    event.preventDefault();
    saveScannedItem(session);
  });
  modal.querySelector('.close-button').focus();
  if (!navigator.bluetooth) {
    modal.querySelector('#ble-button').hidden = true;
    modal.querySelector('#ble-status').textContent = '请在手机蓝牙设置中配对键盘式扫码枪，然后点选条码栏并扫描。';
  }
}

function stopCamera(session) {
  session.cameraRequest = null;
  clearTimeout(session.frameTimer);
  session.stream?.getTracks().forEach(track => track.stop());
  session.stream = null;
  session.video.srcObject = null;
  session.modal.querySelector('#camera-status').textContent = '摄像头已关闭';
  session.modal.querySelector('[data-action="start-camera"]').disabled = false;
}

function closeScanner() {
  const session = scannerSession;
  if (!session) return;
  scannerSession = null;
  stopCamera(session);
  session.device?.removeEventListener('gattserverdisconnected', session.onDisconnect);
  session.notification?.removeEventListener('characteristicvaluechanged', session.onBarcode);
  if (session.device?.gatt.connected) session.device.gatt.disconnect();
}

async function startScannerCamera() {
  const session = scannerSession;
  const status = session.modal.querySelector('#scan-status');
  if (session.code) resetScan();
  if (!navigator.mediaDevices?.getUserMedia) {
    status.textContent = '摄像头需要 HTTPS 或本机 localhost。也可在下方输入条码。';
    return;
  }

  const request = session.cameraRequest = {};
  session.modal.querySelector('[data-action="start-camera"]').disabled = true;
  status.textContent = '正在开启摄像头…';

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false });
    if (session.cameraRequest !== request) {
      stream.getTracks().forEach(track => track.stop());
      return;
    }
    session.stream = stream;
    session.video.srcObject = stream;
    await session.video.play();

    const formats = ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128', 'qr_code'];
    const supported = globalThis.BarcodeDetector
      ? await BarcodeDetector.getSupportedFormats().catch(() => [])
      : [];
    const available = formats.filter(format => supported.includes(format));
    const nativeReader = available.length === formats.length ? new BarcodeDetector({ formats: available }) : null;
    if (!nativeReader) {
      barcodeReader ??= import('https://cdn.jsdelivr.net/npm/@zxing/browser@0.1.5/+esm')
        .then(({ BrowserMultiFormatReader }) => new BrowserMultiFormatReader())
        .catch(error => { barcodeReader = null; throw error; });
      await barcodeReader;
    }

    if (session.cameraRequest !== request) return;
    session.modal.querySelector('#camera-status').textContent = '摄像头已开启';
    status.textContent = '将包装上的条码对准取景框，保持片刻。';
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d', { willReadFrequently: true });
    const read = async () => {
      if (session.cameraRequest !== request) return;
      let code;
      if (session.video.readyState >= 2) {
        try {
          if (nativeReader) {
            code = (await nativeReader.detect(session.video))[0]?.rawValue;
          } else {
            const reader = await barcodeReader;
            const scale = Math.min(1, 960 / Math.max(session.video.videoWidth, session.video.videoHeight));
            const width = Math.round(session.video.videoWidth * scale);
            const height = Math.round(session.video.videoHeight * scale);
            if (canvas.width !== width || canvas.height !== height) {
              canvas.width = width;
              canvas.height = height;
            }
            context.drawImage(session.video, 0, 0, width, height);
            code = reader.decodeFromCanvas(canvas).getText();
          }
        } catch {
          // A frame without a readable barcode is normal.
        }
      }
      if (session.cameraRequest !== request) return;
      if (!code || !receiveBarcode(session, code)) session.frameTimer = setTimeout(read, 180);
    };
    void read();
  } catch (error) {
    if (session.cameraRequest !== request) return;
    stopCamera(session);
    status.textContent = error.name === 'NotAllowedError'
      ? '摄像头权限未开启。请在浏览器设置中授权后重试。'
      : '无法开始摄像头扫码。请检查摄像头和网络，或输入条码。';
  }
}

async function connectScanner() {
  const session = scannerSession;
  const button = session.modal.querySelector('#ble-button');
  const status = session.modal.querySelector('#ble-status');
  button.disabled = true;
  status.textContent = '正在选择兼容的扫码枪…';

  try {
    const device = await navigator.bluetooth.requestDevice({ filters: [{ services: [uartService] }] });
    if (session !== scannerSession) return;
    session.device = device;
    session.onDisconnect = () => {
      button.disabled = false;
      status.textContent = '扫码枪已断开，可以重新连接。';
    };
    device.addEventListener('gattserverdisconnected', session.onDisconnect);
    const server = await device.gatt.connect();
    if (session !== scannerSession) {
      if (server.connected) server.disconnect();
      return;
    }
    const service = await server.getPrimaryService(uartService);
    const notification = await service.getCharacteristic(uartNotify);
    if (session !== scannerSession) return;

    const decoder = new TextDecoder();
    let buffer = '';
    session.notification = notification;
    session.onBarcode = event => {
      buffer += decoder.decode(event.target.value, { stream: true });
      const lines = buffer.split(/[\r\n]+/);
      buffer = lines.pop();
      if (buffer.length > 128) buffer = '';
      for (const line of lines) {
        if (receiveBarcode(session, line)) break;
      }
    };
    notification.addEventListener('characteristicvaluechanged', session.onBarcode);
    await notification.startNotifications();
    if (session === scannerSession && device.gatt.connected) status.textContent = `已连接 ${device.name || '蓝牙扫码枪'}`;
  } catch (error) {
    if (session !== scannerSession) return;
    session.device?.removeEventListener('gattserverdisconnected', session.onDisconnect);
    session.notification?.removeEventListener('characteristicvaluechanged', session.onBarcode);
    if (session.device?.gatt.connected) session.device.gatt.disconnect();
    button.disabled = false;
    status.textContent = error.name === 'NotFoundError'
      ? '未选择设备。可重试，或使用已配对的键盘式扫码枪。'
      : '蓝牙连接失败。请检查设备是否处于可发现状态后重试。';
  }
}

function receiveBarcode(session, value) {
  if (scannerSession !== session || session.code) return false;
  const code = value.trim();
  if (!/^[!-~]{1,128}$/.test(code)) return false;

  session.code = code;
  stopCamera(session);
  const known = state.inventory.find(item => item.barcode === code);
  const modal = session.modal;
  modal.querySelector('#scan-code-form').hidden = true;
  modal.querySelector('#scan-review').hidden = false;
  modal.querySelector('#scan-status').textContent = `已读取条码 ${code}`;
  modal.querySelector('#scan-name').value = known?.name ?? '';
  modal.querySelector('#scan-category').value = known?.category ?? '';
  modal.querySelector('#scan-unit').value = known?.unit ?? '份';
  modal.querySelector('#scan-name').focus();
  return true;
}

function resetScan() {
  const { modal } = scannerSession;
  scannerSession.code = null;
  modal.querySelector('#scan-review').reset();
  modal.querySelector('#scan-review').hidden = true;
  modal.querySelector('#scan-code-form').reset();
  modal.querySelector('#scan-code-form').hidden = false;
  modal.querySelector('#scan-status').textContent = '可以重新开启摄像头，或使用扫码枪读取下一件。';
  modal.querySelector('#scan-code').focus();
}

function saveScannedItem(session) {
  const value = id => session.modal.querySelector(id).value.trim();
  const name = value('#scan-name');
  const unit = value('#scan-unit');
  if (!name || !unit) {
    session.modal.querySelector(!name ? '#scan-name' : '#scan-unit').focus();
    return;
  }

  const item = {
    id: `scan-${Array.from(crypto.getRandomValues(new Uint32Array(3))).join('-')}`,
    barcode: session.code, name, emoji: '🥡',
    category: value('#scan-category') || '其他', qty: Number(value('#scan-quantity')),
    unit, expiry: value('#scan-expiry'), stock: 100, location: '条码录入'
  };
  const batch = state.inventory.find(entry => entry.barcode === item.barcode &&
    entry.expiry === item.expiry && entry.unit === item.unit &&
    entry.name === item.name && entry.category === item.category);
  if (batch) {
    batch.qty += item.qty;
    batch.stock = 100;
  } else {
    state.inventory.push(item);
  }
  state.route = 'inventory';
  state.inventoryFilter = 'all';
  state.inventoryQuery = '';
  document.querySelector('#global-search').value = '';
  persist();
  closeOverlay();
  render();
  toast(`${name}已加入库存`);
}
