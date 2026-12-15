// XMAS decorations — inserted at the end of the main module script on /xmas/ only.
// Uses the page's own THREE, scene, CAMP, anim, add/small/geo/M helpers.
{
  // frosted campus: tint the painted ground towards snow
  ground.material.color.set('#e4ecf8');
  { const frost=new THREE.Mesh(new THREE.PlaneGeometry(900,900).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#f4f8ff',transparent:true,opacity:.5,depthWrite:false,roughness:1}));
    frost.position.y=.04; frost.renderOrder=1; scene.add(frost); }
  // big tree in the middle of 中央草坪 (campus coordinates), with blinking lights, star and presents
  const T=new THREE.Group(); T.position.set(16,0,0); T.scale.setScalar(1.35); CAMP.add(T);
  const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.5,.65,2.2,10),M('#6b4226')); trunk.position.y=1.1; trunk.castShadow=true; T.add(trunk);
  const tiers=[[4.4,3.6,2.6],[3.6,3.2,4.6],[2.8,2.8,6.4],[2,2.4,8.0],[1.2,2,9.4]];
  for(const [r,h,y] of tiers){ const c=new THREE.Mesh(new THREE.ConeGeometry(r,h,14),M('#1f7a46')); c.position.y=y; c.castShadow=true; T.add(c);
    const sn=new THREE.Mesh(new THREE.ConeGeometry(r*.98,h*.28,14,1,true),M('#f4f8ff')); sn.position.y=y+h*.36; T.add(sn); }
  const star=new THREE.Mesh(new THREE.OctahedronGeometry(.75),new THREE.MeshBasicMaterial({color:'#ffd36a',toneMapped:false})); star.position.y=11.1; T.add(star);
  const starLight=new THREE.PointLight('#ffd36a',30,30,1.6); starLight.position.y=11.1; T.add(starLight);
  const bulbCols=['#ff3b5c','#ffd36a','#4fe08a','#6fc8ff','#ffffff'], bulbs=[];
  for(let i=0;i<90;i++){ const k=i/90, y=1.6+k*8.4, r=4.3*(1-k*.86)+.15, a=k*Math.PI*2*6.5;
    const b=new THREE.Mesh(new THREE.SphereGeometry(.13,8,6),new THREE.MeshBasicMaterial({color:bulbCols[i%5],toneMapped:false}));
    b.position.set(Math.cos(a)*r,y,Math.sin(a)*r); b.userData.ph=Math.random()*6; T.add(b); bulbs.push(b); }
  const ornCols=['#ff3b5c','#ffd36a','#c8d4ff'];
  for(let i=0;i<26;i++){ const k=Math.random(), y=2+k*7.4, r=4.1*(1-k*.86), a=Math.random()*Math.PI*2;
    const o=new THREE.Mesh(new THREE.SphereGeometry(.26,12,10),new THREE.MeshStandardMaterial({color:ornCols[i%3],metalness:.6,roughness:.25})); o.position.set(Math.cos(a)*r,y,Math.sin(a)*r); T.add(o); }
  const giftCols=[['#ff3b5c','#ffd36a'],['#1f8a4c','#ffffff'],['#2f63d6','#ffd36a'],['#ffd36a','#ff3b5c'],['#ffffff','#ff3b5c'],['#8b5cf6','#ffffff']];
  giftCols.forEach(([box,rib],i)=>{ const a=i/giftCols.length*Math.PI*2+.4, s=.8+Math.random()*.6, gx=Math.cos(a)*4.8, gz=Math.sin(a)*4.8;
    const g=new THREE.Mesh(new THREE.BoxGeometry(s,s*.8,s),M(box)); g.position.set(gx,s*.4,gz); g.rotation.y=a; g.castShadow=true; T.add(g);
    const r1=new THREE.Mesh(new THREE.BoxGeometry(s*1.02,s*.82,s*.16),M(rib)); r1.position.copy(g.position); r1.rotation.y=a; T.add(r1);
    const r2=new THREE.Mesh(new THREE.BoxGeometry(s*.16,s*.82,s*1.02),M(rib)); r2.position.copy(g.position); r2.rotation.y=a; T.add(r2); });
  // snowmen keeping the tree company
  for(const [x,z,ry] of [[-7,5,.5],[-6,-6,-.4]]){ const S=new THREE.Group(); S.position.set(x,0,z); S.rotation.y=ry; T.add(S);
    const b1=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),M('#ffffff')); b1.position.y=.9; b1.castShadow=true; S.add(b1);
    const b2=new THREE.Mesh(new THREE.SphereGeometry(.68,16,12),M('#ffffff')); b2.position.y=2.2; S.add(b2);
    const hat=new THREE.Mesh(new THREE.CylinderGeometry(.38,.38,.55,12),M('#1d1d1d')); hat.position.y=3.05; S.add(hat);
    const brim=new THREE.Mesh(new THREE.CylinderGeometry(.6,.6,.08,14),M('#1d1d1d')); brim.position.y=2.8; S.add(brim);
    const nose=new THREE.Mesh(new THREE.ConeGeometry(.09,.5,8),M('#ff8a2a')); nose.rotation.x=Math.PI/2; nose.position.set(0,2.2,.85); S.add(nose);
    for(const s of [-1,1]){ const e=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),M('#1d1d1d')); e.position.set(s*.22,2.38,.6); S.add(e); }
    const sc=new THREE.Mesh(new THREE.TorusGeometry(.55,.12,8,18),M('#ff3b5c')); sc.rotation.x=Math.PI/2; sc.position.y=1.72; S.add(sc); }
  anim.push((t)=>{ for(const b of bulbs) b.visible=Math.sin(t*2.2+b.userData.ph)>-.55; star.rotation.y=t*.8; starLight.intensity=26+6*Math.sin(t*3); });
  // light string across the top of the screen
  { const el=document.createElement('div'); el.id='xmLights'; let c='', w='';
    for(let i=0;i<=40;i++){ const x=i*2.5, y=8+Math.sin(i*.8)*5; w+=(i?'L':'M')+x+' '+y; if(i) c+=`<circle cx="${x}" cy="${y+3}" r="1.25" fill="${bulbCols[i%4]}" style="--dl:${(i%5)*.3}s"/>`; }
    el.innerHTML=`<svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="${w}" fill="none" stroke="#173b2a" stroke-width=".5"/>${c}</svg>`;
    document.body.appendChild(el); }
  // holly sprig on the main panels
  const holly='<svg class="xm-holly" viewBox="0 0 44 30" aria-hidden="true"><path d="M22 14C14 4 4 6 2 10c5 1 7 4 6 8 4-2 9-1 14-4z" fill="#1f8a4c"/><path d="M22 14c8-10 18-8 20-4-5 1-7 4-6 8-4-2-9-1-14-4z" fill="#2fbf71"/><circle cx="19" cy="16" r="3.2" fill="#ff3b5c"/><circle cx="25" cy="16" r="3.2" fill="#e01e44"/><circle cx="22" cy="20.5" r="3.2" fill="#ff3b5c"/></svg>';
  for(const sel of ['#start .panel','#card','#tasks']){ const p=document.querySelector(sel); if(p) p.insertAdjacentHTML('afterbegin',holly); }
  // 開場：前 30 名小禮物，顯示目前完成人數（聖誕跨年特別版另外計數）
  { const el=document.getElementById('xmGift');
    const base=`完成全部 ${Q.length} 個任務，前 <b>${PRIZE_LIMIT}</b> 名可到<b>校長室</b>領小禮物`;
    if(el){ el.innerHTML=base;
      rankCall({}).then(st=>{ if(!st||!st.ok||typeof st.finished!=='number') return;
        el.innerHTML=base+`<small>已有 ${st.finished} 人完成 · ${st.left>0?`小禮物還剩 ${st.left} 份`:'小禮物已經發送完畢'}</small>`; }); } }
}
