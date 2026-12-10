(function (factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else globalThis.PolkuPoju = api;
})(function () {
  'use strict';
  const sequence = (row, ms) => Object.freeze({row, ms: Object.freeze(ms)});
  const states = Object.freeze({
    idle: sequence(0, [280,110,110,140,140,320]),
    'running-right': sequence(1, [120,120,120,120,120,120,120,220]),
    'running-left': sequence(2, [120,120,120,120,120,120,120,220]),
    waving: sequence(3, [140,140,140,280]),
    jumping: sequence(4, [140,140,140,140,280]),
    failed: sequence(5, [140,140,140,140,140,140,140,240]),
    waiting: sequence(6, [150,150,150,150,150,260]),
    running: sequence(7, [120,120,120,120,120,220]),
    review: sequence(8, [150,150,150,150,150,280])
  });
  const metadata = Object.freeze({
    spriteVersion: 2, size: Object.freeze([1536,2288]), cell: Object.freeze([192,208]),
    states, look: Object.freeze({firstRow:9,count:16,stepDegrees:22.5,zero:'up',direction:'clockwise'})
  });
  const duration = state => states[state].ms.reduce((a,b)=>a+b,0);
  function lookIndex(dx, dy, deadZone = 14) {
    if (!Number.isFinite(dx) || !Number.isFinite(dy) || Math.hypot(dx,dy) <= deadZone) return null;
    return (Math.round(Math.atan2(dx,-dy)/(Math.PI/8))+16)%16;
  }
  function column(ms, durations) {
    let time = Math.max(0,ms);
    for (let i=0;i<durations.length;i++) {
      if (time<durations[i]) return i;
      time -= durations[i];
    }
    return durations.length-1;
  }
  function chooseFrame({time=0, look=null, action=null, reduced=false}={}) {
    if (reduced) return [0,0];
    if (action && Object.hasOwn(states,action.name)) {
      const t=duration(action.name);
      if (action.loop || action.ms<t) {
        const s=states[action.name];
        return [s.row,column(action.loop ? action.ms%t : action.ms,s.ms)];
      }
    }
    if (Number.isInteger(look) && look>=0 && look<16) return [9+Math.floor(look/8),look%8];
    return [0,column(Math.max(time,0)%duration('idle'),states.idle.ms)];
  }
  function createPoju(canvas,options={}) {
    if (!canvas || typeof canvas.getContext!=='function') throw new TypeError('Expected a canvas');
    const ctx=canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D is not available');
    const win=canvas.ownerDocument.defaultView;
    const doc=canvas.ownerDocument;
    const target=options.pointerTarget || win;
    const mq=win.matchMedia('(prefers-reduced-motion: reduce)');
    let isReduced=options.reducedMotion ?? mq.matches;
    const [w,h]=metadata.cell;
    if (canvas.width!==w) canvas.width=w; if (canvas.height!==h) canvas.height=h; // (keeps the still the page drew until the sheet paints)
    const image=new win.Image();
    let loaded=false, dead=false, paused=false, frameId=0, previous='', ptr=null, active=null;
    let ambient=Boolean(options.ambient), nextAmbient=Infinity, idleSince=win.performance.now(), turn=0;
    const now=()=>win.performance.now();
    const reschedule=t=>{nextAmbient=ambient?t+5500+Math.random()*3500:Infinity;};
    reschedule(idleSince);
    function paint(pair) {
      const [row,col]=pair, flip=(typeof options.facing==='function' ? options.facing() : options.facing)==='left' && row<9 && row!==2;
      const key=row+':'+col+(flip?':left':'');
      if (key===previous) return;
      previous=key;
      ctx.clearRect(0,0,w,h);
      if (flip) {ctx.save();ctx.translate(w,0);ctx.scale(-1,1);}
      ctx.drawImage(image,col*w,row*h,w,h,0,0,w,h);
      if (flip) ctx.restore();
      canvas.dataset.pojuFrame=key;
    }
    function render(t) {
      if (!loaded || dead || paused) return;
      let look=null;
      if (ptr && !isReduced) {
        const b=canvas.getBoundingClientRect();
        look=lookIndex(ptr.x-b.left-b.width*.5,ptr.y-b.top-b.height*.37,options.deadZone??14);
      }
      if (active && !active.loop && t-active.start>=duration(active.name)) {
        active=null; idleSince=t; reschedule(t);
      }
      if (!isReduced && !active && look===null && t>=nextAmbient) {
        active={name:turn++%2?'jumping':'waving',start:t,loop:false}; reschedule(t);
      }
      paint(chooseFrame({time:t-idleSince,look,action:active&&{...active,ms:t-active.start},reduced:isReduced}));
    }
    function kick() {
      if (dead || paused || !loaded || doc.hidden) return;
      if (isReduced) {render(now());return;}
      if (!frameId) frameId=win.requestAnimationFrame(t=>{frameId=0;render(t);kick();});
    }
    function cancel() {if(frameId)win.cancelAnimationFrame(frameId); frameId=0;}
    function clear() {ptr=null;}
    function track(event) {if(event.pointerType!=='touch')ptr={x:event.clientX,y:event.clientY};}
    function leave(event) {if(event.relatedTarget===null)clear();}
    function motion() {
      isReduced=options.reducedMotion ?? mq.matches;
      if (isReduced) {active=null;cancel();}
      kick();
    }
    function visibility() {if(doc.hidden)cancel();else {clear();kick();}}
    const wantsPointer=options.followPointer!==false;
    if (wantsPointer) {
      target.addEventListener('pointermove',track,{passive:true});
      target.addEventListener('pointerleave',clear);
      win.addEventListener('pointerout',leave);
      win.addEventListener('blur',clear);
    }
    mq.addEventListener('change',motion);
    doc.addEventListener('visibilitychange',visibility);
    const ready=new Promise((resolve,reject)=>{
      image.onload=()=>{
        if (image.naturalWidth!==metadata.size[0] || image.naturalHeight!==metadata.size[1]) {
          reject(new Error('Poju requires the 1536 × 2288 v2 sprite sheet'));return;
        }
        loaded=true; if(!paused)render(now()); kick();resolve();
      };
      image.onerror=()=>reject(new Error('Could not load the Poju sprite sheet'));
      image.src=options.src || 'assets/poju-v2.png';
    });
    function stop() {active=null;idleSince=now();reschedule(idleSince);}
    return Object.freeze({
      ready,
      play(name,{loop=false}={}) {
        if (!Object.hasOwn(states,name)) throw new RangeError('Unrecognized Poju state: '+name);
        if (dead || isReduced) return;
        if(name==='idle'){stop();kick();return;}
        if(active?.name===name && active.loop && loop)return;
        active={name,start:now(),loop:Boolean(loop)}; kick();
      },
      stop,
      lookAt(x,y){ptr={x,y};kick();},
      clearLook:clear,
      setAmbient(value){ambient=Boolean(value);reschedule(now());kick();},
      pause(){paused=true;cancel();},
      resume(){paused=false;kick();},
      destroy(){
        if(dead)return; dead=true; cancel();
        if(wantsPointer){
          target.removeEventListener('pointermove',track);
          target.removeEventListener('pointerleave',clear);
          win.removeEventListener('pointerout',leave);
          win.removeEventListener('blur',clear);
        }
        mq.removeEventListener('change',motion);
        doc.removeEventListener('visibilitychange',visibility);
      }
    });
  }
  return Object.freeze({metadata,lookIndex,chooseFrame,createPoju});
});
