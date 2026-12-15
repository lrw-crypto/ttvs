// XMAS decorations — inserted at the end of the main module script on /xmas/ only.
// Uses the page's own THREE, scene, CAMP, anim, add/small/geo/M helpers.
{
  // 雪地由 make-xmas.mjs 把草地、屋頂顏色換成雪白（這裡不再整片蓋白，道路才看得清楚）
  // big tree in the middle of 中央草坪 (campus coordinates), with blinking lights, star and presents
  const T=new THREE.Group(); T.position.set(16,0,0); T.scale.setScalar(1.6); CAMP.add(T);
  const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.5,.65,2.2,10),M('#6b4226')); trunk.position.y=1.1; trunk.castShadow=true; T.add(trunk);
  const tiers=[[4.4,3.6,2.6],[3.6,3.2,4.6],[2.8,2.8,6.4],[2,2.4,8.0],[1.2,2,9.4]];
  for(const [r,h,y] of tiers){ const c=new THREE.Mesh(new THREE.ConeGeometry(r,h,14),M('#1f7a46')); c.position.y=y; c.castShadow=true; T.add(c);
    const sn=new THREE.Mesh(new THREE.ConeGeometry(r*.98,h*.28,14,1,true),M('#f4f8ff')); sn.position.y=y+h*.36; T.add(sn); }
  const star=new THREE.Mesh(new THREE.OctahedronGeometry(.75),new THREE.MeshBasicMaterial({color:'#ffd36a',toneMapped:false})); star.position.y=11.1; T.add(star);
  const bulbCols=['#ff3b5c','#ffd36a','#4fe08a','#6fc8ff','#ffffff'], bulbs=[], bulbMat=bulbCols.map(c=>new THREE.MeshBasicMaterial({color:c,toneMapped:false}));
  for(let i=0;i<90;i++){ const k=i/90, y=1.6+k*8.4, r=4.3*(1-k*.86)+.15, a=k*Math.PI*2*6.5;
    const b=new THREE.Mesh(geo('xBulbT',()=>new THREE.SphereGeometry(.13,8,6)),bulbMat[i%5]); b.userData.c=i%5;
    b.position.set(Math.cos(a)*r,y,Math.sin(a)*r); b.userData.ph=Math.random()*6; T.add(b); bulbs.push(b); }
  const ornCols=['#ff3b5c','#ffd36a','#c8d4ff'];
  for(let i=0;i<26;i++){ const k=Math.random(), y=2+k*7.4, r=4.1*(1-k*.86), a=Math.random()*Math.PI*2;
    const o=new THREE.Mesh(geo('xOrn',()=>new THREE.SphereGeometry(.26,10,8)),M(ornCols[i%3],{metalness:.6,roughness:.25})); o.position.set(Math.cos(a)*r,y,Math.sin(a)*r); T.add(o); }
  const giftCols=[['#ff3b5c','#ffd36a'],['#1f8a4c','#ffffff'],['#2f63d6','#ffd36a'],['#ffd36a','#ff3b5c'],['#ffffff','#ff3b5c'],['#8b5cf6','#ffffff']];
  giftCols.forEach(([box,rib],i)=>{ const a=i/giftCols.length*Math.PI*2+.4, s=.8+Math.random()*.6, gx=Math.cos(a)*4.8, gz=Math.sin(a)*4.8;
    const g=new THREE.Mesh(new THREE.BoxGeometry(s,s*.8,s),M(box)); g.position.set(gx,s*.4,gz); g.rotation.y=a; g.castShadow=true; T.add(g);
    const r1=new THREE.Mesh(new THREE.BoxGeometry(s*1.02,s*.82,s*.16),M(rib)); r1.position.copy(g.position); r1.rotation.y=a; T.add(r1);
    const r2=new THREE.Mesh(new THREE.BoxGeometry(s*.16,s*.82,s*1.02),M(rib)); r2.position.copy(g.position); r2.rotation.y=a; T.add(r2); });
  // snowmen keeping the tree company
  const snowman=(parent,x,z,ry,size=1)=>{ const S=new THREE.Group(); S.position.set(x,0,z); S.rotation.y=ry; S.scale.setScalar(size); parent.add(S);
    const b1=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),M('#ffffff')); b1.position.y=.9; b1.castShadow=true; S.add(b1);
    const b2=new THREE.Mesh(new THREE.SphereGeometry(.68,16,12),M('#ffffff')); b2.position.y=2.2; S.add(b2);
    const hat=new THREE.Mesh(new THREE.CylinderGeometry(.38,.38,.55,12),M('#1d1d1d')); hat.position.y=3.05; S.add(hat);
    const brim=new THREE.Mesh(new THREE.CylinderGeometry(.6,.6,.08,14),M('#1d1d1d')); brim.position.y=2.8; S.add(brim);
    const nose=new THREE.Mesh(new THREE.ConeGeometry(.09,.5,8),M('#ff8a2a')); nose.rotation.x=Math.PI/2; nose.position.set(0,2.2,.85); S.add(nose);
    for(const s of [-1,1]){ const e=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),M('#1d1d1d')); e.position.set(s*.22,2.38,.6); S.add(e); }
    const sc=new THREE.Mesh(new THREE.TorusGeometry(.55,.12,8,18),M('#ff3b5c')); sc.rotation.x=Math.PI/2; sc.position.y=1.72; S.add(sc); return S; };
  snowman(T,-7,5,.5); snowman(T,-6,-6,-.4);
  // 校園各處的雪人：正校門口、中央大道、草坪兩端、運動場邊
  for(const [x,z,ry,sc] of [[32.5,29.5,2.6,1.6],[37.5,29.5,-2.6,1.6],[-44,5,1.4,1.5],[-44,-5,1.8,1.5],[2,0,1.6,1.4],[33,0,-1.6,1.4],[-33,14,1,1.5]]) snowman(CAMP,x,z,ry,sc);
  // 小聖誕樹排在中央大道兩側與草坪邊，樹頂一顆金星
  const miniTree=(x,z,s)=>{ const G=new THREE.Group(); G.position.set(x,0,z); G.scale.setScalar(s); CAMP.add(G);
    const tk=new THREE.Mesh(geo('xTrunk',()=>new THREE.CylinderGeometry(.18,.22,.7,8)),M('#6b4226')); tk.position.y=.35; G.add(tk);
    [[1.3,1.4,1.2],[1,1.2,2],[.65,1,2.7]].forEach(([r,h,y])=>{ const c=new THREE.Mesh(geo('xCone'+r,()=>new THREE.ConeGeometry(r,h,10)),M('#1f7a46')); c.position.y=y; G.add(c);
      const sn=new THREE.Mesh(geo('xSnowCap'+r,()=>new THREE.ConeGeometry(r*.6,h*.4,10)),M('#f4f8ff')); sn.position.y=y+h*.32; G.add(sn); });
    const st=new THREE.Mesh(geo('xStar',()=>new THREE.OctahedronGeometry(.28)),new THREE.MeshBasicMaterial({color:'#ffd36a',toneMapped:false})); st.position.y=3.4; G.add(st);
    for(let i=0;i<8;i++){ const a=i/8*Math.PI*2, y=1+(i%3)*.75, r=1.15-(i%3)*.32; const bb=new THREE.Mesh(geo('xBulb',()=>new THREE.SphereGeometry(.12,6,5)),bulbMat[i%5]); bb.userData.c=i%5; bb.position.set(Math.cos(a)*r,y,Math.sin(a)*r); bb.userData.ph=Math.random()*6; G.add(bb); bulbs.push(bb); } };
  for(let x=-46;x<=-32;x+=4.5){ miniTree(x,4.6,1.1); miniTree(x,-4.6,1.1); }
  for(const x of [-1,5,27,34]){ miniTree(x,2.9,.9); miniTree(x,-2.9,.9); }
  // ---- 跨年：天空的「2027 新年快樂」看板與煙火 ----
  const sky=new THREE.Group(); scene.add(sky);
  const banner=new THREE.Sprite(new THREE.SpriteMaterial({map:tex((c,w,h)=>{
      c.clearRect(0,0,w,h); c.textAlign='center'; c.textBaseline='middle';
      const rr=(x,y,ww,hh,r)=>{ c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+ww,y,x+ww,y+hh,r); c.arcTo(x+ww,y+hh,x,y+hh,r); c.arcTo(x,y+hh,x,y,r); c.arcTo(x,y,x+ww,y,r); c.closePath(); };
      rr(14,14,w-28,h-28,48); c.fillStyle='rgba(9,22,52,.86)'; c.fill(); c.lineWidth=8; c.strokeStyle='#ffd36a'; c.stroke();
      c.shadowColor='rgba(255,180,60,.9)'; c.shadowBlur=26;
      c.fillStyle='#ffd36a'; c.font='900 150px "Orbitron","Noto Sans TC",sans-serif'; c.fillText('2027',w/2,h*.36);
      c.shadowColor='rgba(255,59,92,.9)'; c.fillStyle='#ffffff'; c.font='900 92px "Noto Sans TC",sans-serif'; c.fillText('新年快樂 · 聖誕快樂',w/2,h*.78);
    },1024,320),transparent:true,depthWrite:false,fog:false}));
  banner.scale.set(44,13.75,1); banner.position.set(0,26,-34); banner.renderOrder=5; sky.add(banner);
  anim.push((t)=>{ banner.position.y=26+Math.sin(t*.8)*.8; banner.visible=started; });
  // 煙火：畫在螢幕上方的 2D 畫布，彩色線條往外放射、拖著漸暗的尾巴（比 3D 細線清楚，也比較省效能）
  if(!reduceMotion){ const cv=document.createElement('canvas'); cv.id='xmFw'; cv.setAttribute('aria-hidden','true'); document.body.appendChild(cv);
    const cx=cv.getContext('2d'), cols=['#ffcf33','#ff2d55','#18c964','#2b8cff','#b44dff','#ff5fb3','#ff8a00'], bursts=[];
    let W=0,H=0,dpr=1; const fit=()=>{ dpr=Math.min(devicePixelRatio,1.5); W=innerWidth; H=innerHeight; cv.width=W*dpr; cv.height=H*dpr; }; fit(); addEventListener('resize',fit);
    let next=0, last=0;
    const spawn=now=>{ const x=W*rnd(.12,.88), y=H*rnd(.1,.38), n=W<760?32:48, sp=Math.min(W,H)*rnd(.22,.32), cs=[pick(cols),pick(cols)];
      const ps=[]; for(let i=0;i<n;i++){ const a=i/n*Math.PI*2+rnd(-.08,.08), k=sp*rnd(.75,1.05); ps.push({vx:Math.cos(a)*k,vy:Math.sin(a)*k,c:cs[i%2]}); }
      bursts.push({x,y,t0:now,ps}); };
    const pos=(b,p,t)=>{ const e=(1-Math.exp(-2.4*t))/2.4; return [b.x+p.vx*e, b.y+p.vy*e+H*.05*t*t]; };
    const frame=now=>{ requestAnimationFrame(frame);
      if(now-last<33) return; last=now; // 約 30 fps
      cx.setTransform(dpr,0,0,dpr,0,0); cx.clearRect(0,0,W,H);
      if(!started||document.hidden){ bursts.length=0; return; }
      if(now>next){ spawn(now); next=now+rnd(700,1600); }
      cx.lineCap='round';
      for(let j=bursts.length-1;j>=0;j--){ const b=bursts[j], t=(now-b.t0)/1000; if(t>2.2){ bursts.splice(j,1); continue; }
        const al=t<1.2?1:Math.max(0,1-(t-1.2)); const tail=Math.max(0,t-.32);
        for(const p of b.ps){ const [x1,y1]=pos(b,p,t), [x0,y0]=pos(b,p,tail);
          const g=cx.createLinearGradient(x0,y0,x1,y1); g.addColorStop(0,'rgba(255,255,255,0)'); g.addColorStop(1,p.c);
          cx.globalAlpha=al; cx.strokeStyle=g; cx.lineWidth=W<760?2:3; cx.beginPath(); cx.moveTo(x0,y0); cx.lineTo(x1,y1); cx.stroke();
          cx.fillStyle='#fff'; cx.beginPath(); cx.arc(x1,y1,W<760?1.4:2,0,7); cx.fill(); }
        if(t<.25){ cx.globalAlpha=1-t/.25; cx.fillStyle='#fff7d6'; cx.beginPath(); cx.arc(b.x,b.y,18*(1-t/.25)+4,0,7); cx.fill(); } }
      cx.globalAlpha=1; };
    requestAnimationFrame(frame); }
  scene.updateMatrixWorld(true);
  const bulbInst=bulbMat.map((m,c)=>{ const list=bulbs.filter(b=>b.userData.c===c); const im=new THREE.InstancedMesh(geo('xBulb',()=>new THREE.SphereGeometry(.12,6,5)),m,list.length);
    list.forEach((b,i)=>{ const mm=b.matrixWorld.clone(); im.setMatrixAt(i,mm); b.parent.remove(b); }); im.frustumCulled=false; scene.add(im); return im; });
  anim.push((t)=>{ bulbInst.forEach((im,c)=>{ im.visible=Math.sin(t*2.2+c*1.3)>-.55; }); star.rotation.y=t*.8; });
  // light string across the top of the screen
  { const el=document.createElement('div'); el.id='xmLights'; let c='', w='';
    for(let i=0;i<=40;i++){ const x=i*2.5, y=8+Math.sin(i*.8)*5; w+=(i?'L':'M')+x+' '+y; if(i) c+=`<circle cx="${x}" cy="${y+3}" r="1.25" fill="${bulbCols[i%4]}" style="--dl:${(i%5)*.3}s"/>`; }
    el.innerHTML=`<svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="${w}" fill="none" stroke="#173b2a" stroke-width=".5"/>${c}</svg>`;
    document.body.appendChild(el); }
  // holly sprig on the main panels
  const holly='<svg class="xm-holly" viewBox="0 0 44 30" aria-hidden="true"><path d="M22 14C14 4 4 6 2 10c5 1 7 4 6 8 4-2 9-1 14-4z" fill="#1f8a4c"/><path d="M22 14c8-10 18-8 20-4-5 1-7 4-6 8-4-2-9-1-14-4z" fill="#2fbf71"/><circle cx="19" cy="16" r="3.2" fill="#ff3b5c"/><circle cx="25" cy="16" r="3.2" fill="#e01e44"/><circle cx="22" cy="20.5" r="3.2" fill="#ff3b5c"/></svg>';
  for(const sel of ['#start .panel','#card','#tasks']){ const p=document.querySelector(sel); if(p) p.insertAdjacentHTML('afterbegin',holly); }
  // 跨年倒數（台灣時間 2027/1/1 00:00），過了就顯示新年快樂
  { const el=document.createElement('div'); el.id='xmCount'; el.setAttribute('aria-live','off'); document.body.appendChild(el);
    const NY=Date.parse('2027-01-01T00:00:00+08:00');
    const tick=()=>{ const d=NY-Date.now(); if(d<=0){ el.innerHTML='<b>2027</b> 新年快樂！'; return; }
      const D=Math.floor(d/864e5), h=Math.floor(d/36e5)%24, m=Math.floor(d/6e4)%60, sec=Math.floor(d/1e3)%60, p=n=>String(n).padStart(2,'0');
      el.innerHTML=`跨年倒數 <b>${D}</b> 天 <b>${p(h)}:${p(m)}:${p(sec)}</b>`; };
    tick(); setInterval(tick,1000); }
  // 遊戲畫面也飄雪（CSS，很輕）
  { const el=document.createElement('div'); el.id='xmSnow'; el.setAttribute('aria-hidden','true'); let h='';
    for(let i=0;i<(reduceMotion?0:28);i++){ const r=Math.random; h+=`<i style="left:${(r()*100).toFixed(1)}%;--d:${(9+r()*10).toFixed(1)}s;--w:${(-r()*18).toFixed(1)}s;--x:${(r()*8-4).toFixed(1)}vh;--o:${(.5+r()*.45).toFixed(2)};--s:${(3+r()*6).toFixed(1)}px"></i>`; }
    el.innerHTML=h; document.body.appendChild(el); }
  // 開場：前 30 名小禮物，顯示目前完成人數（聖誕跨年特別版另外計數）
  { const el=document.getElementById('xmGift');
    const base=`完成全部 ${Q.length} 個任務，前 <b>${PRIZE_LIMIT}</b> 名可到<b>校長室</b>領小禮物`;
    if(el){ el.innerHTML=base;
      rankCall({}).then(st=>{ if(!st||!st.ok||typeof st.finished!=='number') return;
        el.innerHTML=base+`<small>已有 ${st.finished} 人完成 · ${st.left>0?`小禮物還剩 ${st.left} 份`:'不好意思，禮物已經發放完畢，謝謝參與'}</small>`; }); } }
}
