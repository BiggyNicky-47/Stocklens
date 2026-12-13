let scannerSession;
let foodModel;
const foodLabels = Object.fromEntries(Object.entries(foodCatalog).map(([id,info]) => [`a photo of a ${info[3]}`,id]));

function openScanner() {
  openOverlay(`<div class="modal scanner-modal" role="dialog" aria-modal="true" aria-labelledby="scan-title">
    <div class="scanner-layout">
      <section class="camera-feed">
        <div class="camera-stage"><video autoplay muted playsinline></video><img class="bluetooth-preview" alt="蓝牙手机摄像头画面" hidden /><canvas aria-hidden="true"></canvas></div>
        <span id="camera-status" class="camera-header">摄像头未开启</span>
        <div class="camera-footer"><button class="button primary" data-action="start-camera">${icon('camera')} 启用本机摄像头</button></div>
      </section>
      <section class="scan-results">
        <div class="drawer-head"><div><p class="eyebrow">STOCKLENS VISION</p><h2 id="scan-title">识别冰箱食材</h2></div><button class="close-button" data-action="close-overlay" aria-label="关闭扫描">${icon('x')}</button></div>
        <p role="status" id="scan-status">等待摄像头连接</p>
        <p class="scan-visible" hidden></p>
        <div class="scan-controls">
          <button class="button primary" data-action="toggle-live" aria-pressed="false" disabled>开始观察</button>
          <button class="text-button" data-action="scan-foods" disabled>重新盘点</button>
        </div>
        <div class="scan-event" hidden><strong></strong><button class="text-button" type="button">撤销</button></div>
        <form id="scan-review" hidden>
          <strong>核对库存总数</strong>
          <div id="scan-items"></div>
          <div class="scan-controls"><button class="button primary" type="submit">确认更新</button>
          <button class="button secondary" type="button">保留原库存</button></div>
        </form>
        <div class="scanner-device">
          <h3>摄像头来源</h3>
          <button class="button secondary full device-choice" data-action="connect-scanner"><img src="assets/cam-s1-white.png" width="36" height="31" alt="" /> 连接 CAM S1</button>
          <button class="button secondary full" data-action="phone-pair">${icon('bluetooth')} 蓝牙连接 Android 手机</button>
          <small>在备用 Android 手机打开 StockLens 摄像头伴侣。</small>
        </div>
        <button class="text-button" data-action="manual-add">手动添加食材</button>
      </section>
    </div>
  </div>`,true);
  const modal = document.querySelector('.scanner-modal');
  const session = scannerSession = {modal, video:modal.querySelector('video'), overlay:modal.querySelector('canvas')};
  modal.querySelector('#scan-review').addEventListener('submit', event => {
    event.preventDefault();
    if (!session.pending) return;
    const plans = [...modal.querySelectorAll('[data-food]')].map(input =>
      planCount(state.inventory,input.dataset.food,input.valueAsNumber,'total'));
    commitObservation(session,session.pending,plans);
  });
  modal.querySelector('#scan-review .secondary').onclick = () => {
    if (session.pending) commitObservation(session,session.pending,[]);
  };
  modal.querySelector('.scan-event button').onclick = () => {
    if (!session.undo) return;
    state.inventory = session.undo;
    inventoryUpdate = null;
    session.undo = null;
    modal.querySelector('.scan-event').hidden = true;
    persist();
    render();
    if (!session.pending) scannerStatus(session,'已撤销上次库存更新');
  };
  modal.querySelector('.close-button').focus();
}

function scannerStatus(session, message) {
  if (session === scannerSession) session.modal.querySelector('#scan-status').textContent = message;
}

function cameraTracks() {
  return navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
}

async function setScannerVideo(session, stream, label) {
  session.closePhone?.();
  session.modal.querySelector('.bluetooth-preview').hidden = true;
  session.video.hidden = false;
  session.stream?.getTracks().forEach(track => track.stop());
  session.stream = stream;
  session.video.srcObject = stream;
  await session.video.play();
  if (session !== scannerSession) return;
  session.modal.querySelector('#camera-status').textContent = label;
  session.modal.querySelectorAll('[data-action="scan-foods"],[data-action="toggle-live"]').forEach(button => button.disabled = false);
  startObservation(session,'local');
}

async function startScannerCamera() {
  const session = scannerSession;
  if (!navigator.mediaDevices?.getUserMedia) {
    scannerStatus(session,'摄像头需要 HTTPS 或本机 localhost。'); return;
  }
  const button = session.modal.querySelector('[data-action="start-camera"]');
  button.disabled = true;
  try {
    const stream = await cameraTracks();
    if (session !== scannerSession) { stream.getTracks().forEach(track => track.stop()); return; }
    await setScannerVideo(session,stream,'本机摄像头');
  } catch {
    scannerStatus(session,'无法开启摄像头，请检查浏览器权限和设备。');
  } finally {
    button.disabled = false;
  }
}

function closeScanner() {
  const session = scannerSession;
  if (!session) return;
  scannerSession = null;
  session.stream?.getTracks().forEach(track => track.stop());
  clearInterval(session.liveTimer);
  session.closePhone?.();
  session.cleanDevice?.();
  if (session.device?.gatt.connected) session.device.gatt.disconnect();
}

function overlap(a,b) {
  const shared = Math.max(0,Math.min(a.xmax,b.xmax)-Math.max(a.xmin,b.xmin)) * Math.max(0,Math.min(a.ymax,b.ymax)-Math.max(a.ymin,b.ymin));
  const area = r => (r.xmax-r.xmin)*(r.ymax-r.ymin);
  return shared / (area(a)+area(b)-shared);
}

function stopObservation(session) {
  clearInterval(session.liveTimer);
  session.running = false;
  session.source = null;
  session.pending = null;
  session.modal.querySelector('#scan-review').hidden = true;
  session.modal.querySelector('.scan-visible').hidden = true;
  session.modal.querySelectorAll('.scan-controls [data-action]').forEach(button=>button.disabled=true);
  session.modal.querySelector('#camera-status').textContent = '摄像头已断开';
  scannerStatus(session,'连接已断开，库存未变');
}

function startObservation(session,source) {
  if (session !== scannerSession) return;
  session.source = source;
  if (source !== 'cam' && session.device?.gatt.connected) session.device.gatt.disconnect();
  session.agent = new StockAgent();
  session.modal.querySelector('.scan-visible').hidden = true;
  session.pending = null;
  session.lastFrame = null;
  session.modal.querySelector('#scan-review').hidden = true;
  session.modal.querySelector('[data-action="scan-foods"]').disabled = false;
  const toggle = session.modal.querySelector('[data-action="toggle-live"]');
  toggle.disabled = false;
  session.running = false;
  toggleLiveScan(toggle);
}

function showFoodCounts(session, counts, options) {
  if (session !== scannerSession || !session.running || session.pending) return;
  const result = session.agent.observe(counts,options);
  const visible = session.modal.querySelector('.scan-visible');
  visible.textContent = Object.entries(counts).filter(([,n])=>n>0).map(([id,n])=>
    `${foodCatalog[id][0]} ${n} ${foodCatalog[id][2]}`).join(' · ') || '当前未识别到食材';
  visible.hidden = false;
  if (result.status) {
    scannerStatus(session,result.status);
    return;
  }
  const {plans,reason} = inventoryDecision(state.inventory,result);
  if (!reason || !plans.some(p=>p.delta)) {
    commitObservation(session,result,plans);
    return;
  }
  session.pending = result;
  session.modal.querySelector('.scan-event').hidden = true;
  session.modal.querySelector('#scan-items').innerHTML = plans.filter(p=>p.delta).map(p =>
    `<label class="food-count"><span class="food-count-name">${foodThumbnail({foodId:p.id},'food-emoji')}
      <span><strong>${p.name}</strong><small>现有 ${p.current} ${p.unit}</small></span></span>
      <input aria-label="${p.name}库存总数" required type="number" min="0" max="999" step="any" value="${Math.max(0,p.current+p.delta)}" data-food="${p.id}" />
      <span>${p.unit}</span></label>`).join('');
  session.modal.querySelector('#scan-review').hidden = false;
  scannerStatus(session,reason);
}

function commitObservation(session,result,plans) {
  session.agent.accept(result.snapshot);
  session.pending = null;
  session.modal.querySelector('#scan-review').hidden = true;
  const changed = plans.filter(p=>p.delta);
  if (!changed.length) {
    scannerStatus(session,'盘点完成 · 库存未变');
    return;
  }
  session.undo = state.inventory.map(item=>({...item}));
  const ids = changed.flatMap(plan => updateCount(state.inventory,plan));
  state.inventory = state.inventory.filter(item=>item.qty>0);
  const message = changed.map(({name,delta,unit,current}) => result.census
    ? `盘点 · ${name} ${current+delta} ${unit}`
    : `已${delta > 0 ? '放入' : '取出'} ${Math.abs(delta)} ${unit}${name}`).join('、');
  inventoryUpdate = {message,ids};
  persist();
  render();
  const event = session.modal.querySelector('.scan-event');
  event.querySelector('strong').textContent = message;
  event.hidden = false;
  scannerStatus(session,'库存已更新 · 继续观察');
}

async function scanFoods() {
  const session = scannerSession;
  if (!session || session.busy || (!session.phoneImage && session.video.readyState < 2)) return;
  if (!session.running || session.pending || session.source === 'cam') return;
  const frameId = session.phoneImage || session.video.currentTime;
  if (session.lastFrame === frameId) return;
  const agent = session.agent;
  const cycle = session.cycle;
  const sourceActive = () => session === scannerSession && session.running &&
    agent === session.agent && cycle === session.cycle;
  session.busy = true;
  try {
    if (!foodModel) {
      scannerStatus(session,'首次下载识别模型，请保持联网。');
      foodModel = import('https://unpkg.com/@huggingface/transformers@3.8.1/dist/transformers.min.js')
        .then(async ({pipeline,RawImage,env}) => {
          env.allowLocalModels = false;
          env.backends.onnx.wasm.numThreads = 1;
          env.backends.onnx.wasm.wasmPaths = 'https://unpkg.com/onnxruntime-web@1.22.0-dev.20250409-89f8206ba4/dist/';
          const detect = await pipeline('zero-shot-object-detection','Xenova/owlvit-base-patch32',{device:'wasm',dtype:'q8'});
          return {detect,RawImage};
        }).catch(error => {foodModel = null; throw error;});
    }
    const {detect,RawImage} = await foodModel;
    if (!sourceActive()) return;
    const source = session.phoneImage || session.video;
    session.lastFrame = session.phoneImage || session.video.currentTime;
    const frame = document.createElement('canvas');
    const width = source.videoWidth || source.naturalWidth;
    const height = source.videoHeight || source.naturalHeight;
    if (!width || !height) return;
    const scale = Math.min(1, 720 / Math.max(width,height));
    frame.width = Math.round(width*scale);
    frame.height = Math.round(height*scale);
    frame.getContext('2d').drawImage(source,0,0,frame.width,frame.height);
    const image = await RawImage.fromBlob(await new Promise(resolve => frame.toBlob(resolve,'image/jpeg',.9)));
    const detections = await detect(image,Object.keys(foodLabels),{threshold:.12});
    if (!sourceActive()) return;
    const unique = [];
    const counts = {};
    const overlay = session.overlay;
    overlay.width = frame.width; overlay.height = frame.height;
    const context = overlay.getContext('2d');
    context.font = '16px system-ui'; context.lineWidth = 2; context.strokeStyle = '#d9f398';
    for (const detection of detections.sort((a,b)=>b.score-a.score)) {
      const {box,label} = detection;
      const id = foodLabels[label];
      if (!id || unique.some(other=>overlap(other,box)>.45)) continue;
      unique.push(box);
      counts[id] = (counts[id] || 0) + 1;
      context.strokeRect(box.xmin,box.ymin,box.xmax-box.xmin,box.ymax-box.ymin);
      context.fillStyle = '#d9f398';
      context.fillText(foodCatalog[id][0],box.xmin+4,Math.max(17,box.ymin+17));
    }
    showFoodCounts(session,counts,{sample:sceneSample(frame)});
  } catch (error) {
    if (!sourceActive()) return;
    toggleLiveScan(session.modal.querySelector('[data-action="toggle-live"]'));
    console.warn('StockLens vision',error);
    scannerStatus(session,'识别模型未能运行。请检查网络或浏览器内存后重试。');

  } finally {
    session.busy = false;
  }
}

function toggleLiveScan(button) {
  const session = scannerSession;
  clearInterval(session.liveTimer);
  session.running = !session.running;
  session.cycle = (session.cycle || 0) + 1;
  button.setAttribute('aria-pressed',String(session.running));
  button.textContent = session.running ? '暂停观察' : '继续观察';
  session.agent.candidate = null;
  scannerStatus(session,session.running ? '正在观察 · 自动同步库存' : '观察已暂停');
  if (session.running && session.source !== 'cam') {
    session.liveTimer = setInterval(scanFoods,1500);
    void scanFoods();
  }
}

function planCount(inventory, id, count, mode) {
  const [name,category,unit] = foodCatalog[id];
  const items = inventory.filter(item => (item.unit === unit ||
      (id === 'milk' && item.unit === '盒') || (id === 'lettuce' && item.unit === '颗')) &&
    itemFoodId(item) === id)
    .sort((a,b) => daysUntil(a.expiry) - daysUntil(b.expiry));
  const current = items.reduce((sum,item) => sum + item.qty, 0);
  const delta = mode === 'total' ? count - current : mode === 'add' ? count : -count;
  return {items,id,name,category,unit,current,delta};
}

function updateCount(inventory, plan) {
  const {items,id,name,category,unit,delta} = plan;
  if (delta > 0) {
    const batch = {id:`vision-${id}-${Date.now()}`,foodId:id,name,category,unit,qty:delta,
      added:isoIn(0),expiry:'',location:'摄像头识别'};
    inventory.push(batch);
    return [batch.id];
  }
  return deductBatches(items, -delta);
}
