// Compare small luminance samples, never store camera frames.
function sceneSample(frame) {
  const tile = document.createElement('canvas');
  tile.width = 16;
  tile.height = 12;
  const ctx = tile.getContext('2d');
  ctx.drawImage(frame,0,0,16,12);
  const pixels = ctx.getImageData(0,0,16,12).data;
  return Array.from({length:192},(_,i) =>
    Math.round(.3*pixels[i*4] + .59*pixels[i*4+1] + .11*pixels[i*4+2]));
}

function sceneShift(a,b) {
  if (!a || !b) return 0;
  return a.filter((value,i)=>Math.abs(value-b[i])>35).length / a.length;
}

class StockAgent {
  constructor() {
    this.baseline = null;
    this.candidate = null;
  }

  observe(counts, {sample,partial=false,now=Date.now()} = {}) {
    const previous = this.baseline;
    if (sample && sample.filter(v=>v>18 && v<248).length < sample.length*.2) {
      this.candidate = null;
      return {status:'画面过暗或过亮，库存未变'};
    }
    // BLE packets are partial. Missing keys only mean zero in a full camera view.
    const next = partial ? {...previous?.counts,...counts} : {...counts};
    const keys = [...new Set([...Object.keys(previous?.counts || {}),...Object.keys(next)])].sort();
    const fingerprint = JSON.stringify(keys.map(id=>[id,next[id] || 0]));
    const c = this.candidate;
    if (!c || fingerprint !== c.fingerprint || now-c.time>15000 || sceneShift(c.sample,sample)>.10) {
      this.candidate = {fingerprint,time:now,sample,hits:1};
    } else if (now-c.time >= 350) {
      c.hits++;
      c.time = now;
    }
    const changes = keys.map(id=>({id,count:next[id] || 0,delta:(next[id] || 0)-(previous?.counts[id] || 0)}))
      .filter(change=>change.delta);
    const taking = changes.some(change=>change.delta<0);
    const threshold = taking ? 4 : 3;
    if (this.candidate.hits < threshold) {
      return {status:`${previous ? '核对变化' : '正在盘点'} · ${this.candidate.hits}/${threshold}`};
    }
    const moved = sceneShift(previous?.sample,sample) > .28;
    const census = !previous || moved;
    const empty = !Object.values(next).some(Boolean);
    const mixed = taking && changes.some(change=>change.delta>0);
    if (!census && !changes.length) return {status:'正在观察 · 库存无变化'};
    const reason = moved ? '画面变化较大，重新盘点' :
      !partial && taking && empty ? '食材全部离开画面，可能有遮挡' :
      !partial && mixed ? '多种食材同时变化' : '';
    return {snapshot:{counts:next,sample},census,changes,reason};
  }

  accept(snapshot) {
    this.baseline = snapshot;
    this.candidate = null;
  }
}

function inventoryDecision(inventory, result) {
  const {census,snapshot,changes} = result;
  const plans = census
    ? Object.entries(snapshot.counts).map(([id,count])=>planCount(inventory,id,count,'total'))
    : changes.map(({id,delta})=>planCount(inventory,id,Math.abs(delta),delta>0?'add':'take'));
  const reason = result.reason || (census && plans.some(p=>p.current && p.delta) ? '盘点与现有库存不一致' :
    plans.some(p=>p.current+p.delta<0) ? '取出数量超过库存' : '');
  return {plans,reason};
}
