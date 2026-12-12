const foodCatalog = {
  tomato:['番茄','蔬菜','个','tomato'], broccoli:['西兰花','蔬菜','颗','broccoli'],
  carrot:['胡萝卜','蔬菜','根','carrot'], cucumber:['黄瓜','蔬菜','根','cucumber'],
  pepper:['彩椒','蔬菜','个','bell pepper'], onion:['洋葱','蔬菜','个','onion'],
  potato:['土豆','蔬菜','个','potato'], lettuce:['生菜','蔬菜','颗','lettuce'],
  apple:['苹果','水果','个','apple'], banana:['香蕉','水果','根','banana'],
  orange:['橙子','水果','个','orange'], lemon:['柠檬','水果','个','lemon'],
  avocado:['牛油果','水果','个','avocado'], strawberry:['草莓','水果','颗','strawberry'],
  pear:['梨','水果','个','pear'], kiwi:['猕猴桃','水果','个','kiwi fruit'],
  eggs:['鸡蛋','蛋类','枚','egg in shell'], mushroom:['蘑菇','蔬菜','个','mushroom'],
  mango:['芒果','水果','个','mango'], corn:['玉米','蔬菜','根','ear of corn']
};
let scannerSession;
let foodModel;

function openScanner() {
  openOverlay(`<div class="modal scanner-modal" role="dialog" aria-modal="true" aria-labelledby="scan-title">
    <div class="scanner-layout">
      <section class="camera-feed">
        <div class="camera-stage"><video autoplay muted playsinline></video><canvas aria-hidden="true"></canvas></div>
        <span id="camera-status" class="camera-header">摄像头未开启</span>
        <div class="camera-footer"><button class="button primary" data-action="start-camera">${icon('camera')} 启用本机摄像头</button></div>
      </section>
      <section class="scan-results">
        <div class="drawer-head"><div><p class="eyebrow">STOCKLENS VISION</p><h2 id="scan-title">识别冰箱食材</h2></div><button class="close-button" data-action="close-overlay" aria-label="关闭扫描">${icon('x')}</button></div>
        <p role="status" id="scan-status">把食材分开摆放，尽量让每件食材完整入镜。</p>
        <div class="scan-controls"><button class="button primary" data-action="scan-foods" disabled>识别此刻画面</button><button class="button secondary" data-action="toggle-live" aria-pressed="false" disabled>实时观察</button></div>
        <form id="scan-review" hidden><div id="scan-items"></div><button class="button primary full" type="submit">确认并更新库存</button></form>
        <div class="scanner-device">
          <h3>摄像头来源</h3>
          <button class="button secondary full" data-action="connect-scanner">${icon('bluetooth')} StockLens 配套摄像头</button>
          <button class="button secondary full" data-action="phone-pair">连接另一部手机</button>
          <div id="phone-pair" hidden></div>
        </div>
        <button class="text-button" data-action="manual-add">手动添加食材</button>
      </section>
    </div>
  </div>`,true);
  const modal = document.querySelector('.scanner-modal');
  const session = scannerSession = {modal, video:modal.querySelector('video'), overlay:modal.querySelector('canvas')};
  modal.querySelector('#scan-review').addEventListener('submit', event => {
    event.preventDefault();
    applyFoodCounts(session);
  });
  modal.querySelector('.close-button').focus();
}

function scannerStatus(session, message) {
  if (session === scannerSession) session.modal.querySelector('#scan-status').textContent = message;
}

function cameraTracks() {
  return navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
}

async function setScannerVideo(session, stream, label) {
  session.stream?.getTracks().forEach(track => track.stop());
  session.stream = stream;
  session.video.srcObject = stream;
  await session.video.play();
  if (session !== scannerSession) return;
  session.modal.querySelector('#camera-status').textContent = label;
  session.modal.querySelectorAll('[data-action="scan-foods"],[data-action="toggle-live"]').forEach(button => button.disabled = false);
  scannerStatus(session,'可以识别当前画面，或开启实时观察。');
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
  session.peer?.close();
  session.cleanDevice?.();
  if (session.device?.gatt.connected) session.device.gatt.disconnect();
}

function overlap(a,b) {
  const shared = Math.max(0,Math.min(a.xmax,b.xmax)-Math.max(a.xmin,b.xmin)) * Math.max(0,Math.min(a.ymax,b.ymax)-Math.max(a.ymin,b.ymin));
  const area = r => (r.xmax-r.xmin)*(r.ymax-r.ymin);
  return shared / (area(a)+area(b)-shared);
}

function showFoodCounts(session, counts) {
  const items = session.modal.querySelector('#scan-items');
  if (items.contains(document.activeElement)) return;
  items.innerHTML = Object.entries(counts).map(([id,count]) => {
    const [name,,unit] = foodCatalog[id];
    return `<label class="food-count"><span><strong>${name}</strong><small>识别到 ${count} ${unit}</small></span><input aria-label="${name}数量" type="number" min="0" max="999" required value="${count}" data-food="${id}" /><span>${unit}</span></label>`;
  }).join('');
  session.modal.querySelector('#scan-review').hidden = !items.childElementCount;
  scannerStatus(session,items.childElementCount ? '核对数量后，将更新这些食材的库存总数。' : '这张画面未识别到支持的食材。');
}

async function scanFoods() {
  const session = scannerSession;
  if (!session || session.busy || session.video.readyState < 2) return;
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
    if (session !== scannerSession) return;
    scannerStatus(session,'正在识别画面…');
    const frame = document.createElement('canvas');
    const scale = Math.min(1, 720 / Math.max(session.video.videoWidth,session.video.videoHeight));
    frame.width = Math.round(session.video.videoWidth*scale);
    frame.height = Math.round(session.video.videoHeight*scale);
    frame.getContext('2d').drawImage(session.video,0,0,frame.width,frame.height);
    const image = await RawImage.fromBlob(await new Promise(resolve => frame.toBlob(resolve,'image/jpeg',.9)));
    const labels = Object.fromEntries(Object.entries(foodCatalog).map(([id,info]) => [`a photo of a ${info[3]}`,id]));
    const detections = await detect(image,Object.keys(labels),{threshold:.12});
    if (session !== scannerSession) return;
    const unique = [];
    const counts = {};
    const overlay = session.overlay;
    overlay.width = frame.width; overlay.height = frame.height;
    const context = overlay.getContext('2d');
    context.font = '16px system-ui'; context.lineWidth = 2; context.strokeStyle = '#d9f398';
    for (const detection of detections.sort((a,b)=>b.score-a.score)) {
      const {box,label} = detection;
      const id = labels[label];
      if (!id || unique.some(other=>overlap(other,box)>.45)) continue;
      unique.push(box);
      counts[id] = (counts[id] || 0) + 1;
      context.strokeRect(box.xmin,box.ymin,box.xmax-box.xmin,box.ymax-box.ymin);
      context.fillStyle = '#d9f398';
      context.fillText(foodCatalog[id][0],box.xmin+4,Math.max(17,box.ymin+17));
    }
    showFoodCounts(session,counts);
  } catch (error) {
    console.warn('StockLens vision',error);
    scannerStatus(session,'识别模型未能运行。请检查网络或浏览器内存后重试。');
    if (session.liveTimer) toggleLiveScan(session.modal.querySelector('[data-action="toggle-live"]'));
  } finally {
    session.busy = false;
  }
}

function toggleLiveScan(button) {
  const session = scannerSession;
  clearInterval(session.liveTimer);
  session.liveTimer = session.liveTimer ? null : setInterval(scanFoods,2000);
  button.setAttribute('aria-pressed',String(Boolean(session.liveTimer)));
  if (session.liveTimer) void scanFoods();
}

function applyFoodCounts(session) {
  if (session !== scannerSession) return;
  const inputs = [...session.modal.querySelectorAll('[data-food]')];
  if (!inputs.length) return;
  for (const input of inputs) {
    const id = input.dataset.food;
    const [name,category,unit] = foodCatalog[id];
    const qty = input.valueAsNumber;
    const items = state.inventory.filter(item => item.unit === unit &&
      (item.id === id || item.foodId === id || item.name === name || (id === 'tomato' && item.name === '西红柿')));
    let remaining = qty;
    for (const item of items) {
      item.qty = Math.min(item.qty,remaining);
      remaining -= item.qty;
      item.foodId = id;
    }
    state.inventory = state.inventory.filter(item => !items.includes(item) || item.qty > 0);
    if (remaining) state.inventory.push({id:`vision-${id}-${Date.now()}`,foodId:id,name,category,unit,qty:remaining,expiry:'',emoji:'',stock:100,location:'摄像头识别'});
  }
  state.route='inventory'; state.inventoryFilter='all'; state.inventoryQuery='';
  document.querySelector('#global-search').value='';
  persist(); closeOverlay(); render();
  toast(`已更新 ${inputs.length} 种食材的库存`);
}
