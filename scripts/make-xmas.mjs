// 產生 /xmas/ 聖誕版：以首頁 index.html 為底，套上 xmas/xmas.css 與 xmas/xmas.js。
// 首頁內容、資料、存檔 key 完全共用；改首頁後重新執行即可同步（npm run build 會自動執行）。
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export async function makeXmas() {
  let s = await readFile(resolve(root, 'index.html'), 'utf8');
  const css = await readFile(resolve(root, 'xmas/xmas.css'), 'utf8');
  const js = await readFile(resolve(root, 'xmas/xmas.js'), 'utf8');
  const rep = (a, b, all = false) => {
    const n = s.split(a).length - 1;
    if (!n || (!all && n !== 1)) throw new Error(`xmas: 找不到唯一的「${a.slice(0, 60)}」（${n} 處）`);
    s = all ? s.split(a).join(b) : s.replace(a, b);
  };
  // 頁面在 /ttvs/xmas/，照片共用上一層的 media/
  rep('"media/', '"../media/', true); rep("'media/", "'../media/", true);
  rep('<title>草商探索趣</title>', '<title>草商探索趣 · 聖誕跨年特別版</title>');
  rep('<meta name="theme-color" content="#0d0919">', '<meta name="theme-color" content="#071226">');
  // 霓虹配色 → 聖誕配色（只動 MAGIC 樣式區塊與 3D 選取圈）
  const a = s.indexOf('<style id="magic-skin">'), b = s.indexOf('</style>', a);
  let skin = s.slice(a, b);
  const swap = [['#46f3ff', '#ffd36a'], ['#ff4fd8', '#ff3b5c'], ['#8b6bff', '#2fbf71'],
    ['70,243,255', '255,211,106'], ['255,79,216', '255,59,92'], ['139,107,255', '47,191,113'],
    ['255,60,200', '255,60,90'], ['40,220,255', '255,200,90'], ['22,26,78', '14,48,40'], ['10,10,38', '6,20,26'],
    ['#eafcff 0%,#8ff7ff 26%,#fff 44%,#ffa3ec 64%,#b88cff 84%', '#fffaf0 0%,#ffe08a 26%,#fff 44%,#ff9aa8 64%,#9be8bd 84%'],
    ['#1c2270 0%,#5c48be 36%,#be8cdc 60%,#7860b4 82%,#463882 100%', '#1a2a5a 0%,#3d5aa8 36%,#c9d8f2 60%,#8fa6d6 82%,#4a5c94 100%'],
    ['#5a6ae0 0%,#9a86ee 36%,#e6c4f2 60%,#b8a0e6 82%,#8a76c8 100%', '#2a3f80 0%,#5d7cc8 36%,#dfe8f8 60%,#a9bde6 82%,#6f84bd 100%'],
    ['#d8c4ff', '#ffffff'], ['#ffc1f1', '#ffb3bf'], ['#ffd0f4', '#ffd6dc'], ['#ffa3ec', '#ff9aa8']];
  for (const [x, y] of swap) skin = skin.split(x).join(y);
  s = s.slice(0, a) + skin + '</style>\n<style id="xmas-skin">\n' + css + s.slice(b);
  // 文字
  rep('<p>CAOTUN · CAMPUS ARCANA</p>', '<p>CAOTUN · MERRY XMAS</p>');
  rep('<span class="two">CAMPUS ARCANA</span>', '<span class="two">MERRY CHRISTMAS</span>');
  rep('<p class="under">喚醒校園裡的魔法，找到你的方向</p>', '<p class="under">聖誕夜的校園，等你來探索</p>');
  rep('<div class="mg-front">', '<div class="mg-front">\n      <span class="xm-badge"><svg viewBox="0 0 24 24"><path d="M12 2l1.6 4.4L18 4.8l-1.6 4.4L21 12l-4.6 2.8L18 19.2l-4.4-1.6L12 22l-1.6-4.4L6 19.2l1.6-4.4L3 12l4.6-2.8L6 4.8l4.4 1.6z"/></svg>聖誕跨年特別版</span>');
  // 開場只留大標與角色選擇：置中、其餘透明看得到校園；加一行前 30 名小禮物與完成人數（xmas.js 更新）
  rep('<div class="avatars" id="avatars"', '<p class="xm-gift" id="xmGift">完成全部任務，前 <b>30</b> 名可到<b>校長室</b>領小禮物</p>\n      <div class="avatars" id="avatars"');
  rep('placeholder="輸入你的名字（可不填）"', 'placeholder="輸入你的名字（領禮物時核對用，可不填）"');
  // 聖誕跨年特別版用新版 Code.gs 的部署網址（支援 ev=xmas）；一般版首頁仍用原本的網址
  rep('<meta name="caotun-rank-api" content="https://script.google.com/macros/s/AKfycbzS8DBlq0p1D0ZDb0apBa0d9yTIEfMKHQ_tvR2ZaAw1abFEZwwAHTyjv89Vc80Lga3ITw/exec">',
      '<meta name="caotun-rank-api" content="https://script.google.com/macros/s/AKfycbyS0hof3Utexc-974yJZzjSUHObWvGovzJwMvi3L_JaTy6ZVghqGpJwlYP1RkzPb7J3/exec">');
  // 完成名次：聖誕跨年特別版另外計數（ev=xmas），前 30 名到校長室領取
  rep("const PRIZE={limit:50,ev:'',redeem:'找中鼎文換小禮物',show:'把這個畫面給中鼎文看，就可以換小禮物囉。',where:'請在學校現場找中鼎文兌換',confirm:'以中鼎文現場確認為準',toast:'去找客服中鼎文換小禮物',over:'禮物已經發送完畢，謝謝你的探索！',overNote:'你已經走遍草商的每個角落，護照上的印章都還在喔。',overToast:'禮物已經發送完畢',outHead:'禮物已經發送完畢！'};",
      "const PRIZE={limit:30,ev:'xmas',redeem:'到校長室領小禮物',show:'把這個畫面帶到校長室，就可以領小禮物囉。',where:'請到校長室領取',confirm:'以校長室現場確認為準',toast:'點客服中鼎文看兌換憑證，帶到校長室領小禮物',over:'<b>不好意思，禮物已經發放完畢，謝謝參與！</b>',overNote:'你已經走遍草商的每個角落，護照上的印章都還在，祝你聖誕快樂、新年快樂！',overToast:'不好意思，禮物已經發放完畢，謝謝參與',outHead:'不好意思，禮物已經發放完畢，謝謝參與！'};");
  // 3D：聖誕夜空、雪地補光、選取圈金色
  rep("top:{value:new THREE.Color('#4a63d8')},mid:{value:new THREE.Color('#a08cf2')},bottom:{value:new THREE.Color('#ffd3ec')}",
      "top:{value:new THREE.Color('#14275e')},mid:{value:new THREE.Color('#4f6fc2')},bottom:{value:new THREE.Color('#ffe2c4')}");
  rep("scene.fog=new THREE.Fog('#c9b4f2',220,560);", "scene.fog=new THREE.Fog('#c8d6f0',200,540);");
  rep("new THREE.HemisphereLight('#e2e6ff','#8a70bc',1.45)", "new THREE.HemisphereLight('#eef3ff','#8fa3c8',1.5)");
  rep("new THREE.DirectionalLight('#62e8ff',.9)", "new THREE.DirectionalLight('#9fc4ff',.8)");
  rep("new THREE.DirectionalLight('#ff6fd0',.45)", "new THREE.DirectionalLight('#ffb36b',.5)");
  rep("color:'#46f3ff',transparent:true,opacity:.9,depthWrite:false,blending:THREE.AdditiveBlending", "color:'#ffd36a',transparent:true,opacity:.9,depthWrite:false,blending:THREE.AdditiveBlending");
  // 光點 → 飄雪（往下落）
  rep("const cA=new THREE.Color('#7ff8ff'), cB=new THREE.Color('#ff7fe4');", "const cA=new THREE.Color('#ffffff'), cB=new THREE.Color('#e6f0ff');");
  rep("pos[k+1]+=dt*(.8+seed[i]*1.6); pos[k]+=Math.sin(t*.6+seed[i]*20)*dt*.6; if(pos[k+1]>42){ pos[k+1]=0;",
      "pos[k+1]-=dt*(1.6+seed[i]*2.2); pos[k]+=Math.sin(t*.6+seed[i]*20)*dt*.9; if(pos[k+1]<0){ pos[k+1]=42;");
  rep("const N_M=reduceMotion?120:320", "const N_M=reduceMotion?200:600");
  // 雪景：草地、屋頂、樹頂都積雪（只換顏色，道路保持灰色）
  rep("g.fillStyle='#79cf4e'; g.fillRect(0,0,GPX,GPX);", "g.fillStyle='#edf2f9'; g.fillRect(0,0,GPX,GPX);");
  rep("'#6fca4a'", "'#e2eaf4'", true); rep("'#7ad152'", "'#e6edf6'", true); rep("'#74bb52'", "'#e9f0f8'");
  rep("i%2?'#6ad548':'#58c43a'", "i%2?'#f6f9fd':'#e4ebf5'");
  rep("g.fillStyle='#7ccd4c'; g.fillRect(0,0,WPX,WPX);", "g.fillStyle='#edf2f9'; g.fillRect(0,0,WPX,WPX);");
  rep("pick(['#74c844','#86d356','#6cbd3c','#98dc68','#a6e070'])", "pick(['#e9f0f8','#f3f7fc','#e2eaf4','#f7fafd','#dfe7f2'])");
  rep("'rgba(60,110,40,.18)'", "'rgba(120,140,175,.16)'");
  rep("roof:'#4b525b', roofDark:'#40474f'", "roof:'#e9eff7', roofDark:'#cbd5e3'");
  rep("sph(g,.55,lm,-.35,1.7,-.2,9);\n", "sph(g,.55,lm,-.35,1.7,-.2,9); sph(g,.5,treeMat('#f7faff'),.08,2.02,.06,9);\n");
  rep("new THREE.PointsMaterial({size:1.1,map:spr,vertexColors:true,transparent:true,opacity:.9,depthWrite:false,blending:THREE.AdditiveBlending,fog:false})",
      "new THREE.PointsMaterial({size:2.3,map:spr,vertexColors:true,transparent:true,opacity:.95,depthWrite:false,fog:false})");
  // 效能：解析度上限 1.5 倍（手機比較不卡）
  rep('renderer.setPixelRatio(Math.min(devicePixelRatio,2));', 'renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));');
  // 名次只領一次：出發鈕在有進度時一律接續，不清除進度
  rep("$('#startBtn').addEventListener('click',()=>{ if(!$('#contBtn').hidden && ST.done.length){ ST.done=[]; ST.hearts=[]; } begin(); renderTasks(); });",
      "$('#startBtn').addEventListener('click',()=>{ begin(); renderTasks(); });");
  // 每個角色戴聖誕帽
  rep('  g.userData={legs,arms,head};', `  { const hat=new THREE.Group(); hat.position.set(0,K==='frog'?.22:K==='alien'?.42:.3,-.02); hat.rotation.set(-.18,0,.18); head.add(hat);
    const hs2=K==='human'?1:1.08; hat.scale.setScalar(hs2);
    const cone=small('xHat',()=>new THREE.ConeGeometry(.3,.5,14),'#e01e44',hat,0,.24,0); cone.rotation.z=-.12;
    small('xBrim',()=>new THREE.TorusGeometry(.3,.075,8,18),'#ffffff',hat,0,0,0).rotation.x=Math.PI/2;
    small('xPom',()=>new THREE.SphereGeometry(.075,10,8),'#ffffff',hat,.07,.5,0); }
  g.userData={legs,arms,head};`);
  // 裝飾（聖誕樹、雪人、燈串、冬青）接在主程式最後
  const m = s.indexOf('<script type="module">'), e = s.indexOf('</script>', m);
  s = s.slice(0, e) + '\n// ---- XMAS (generated from xmas/xmas.js) ----\n' + js + s.slice(e);
  return '<!-- 由 scripts/make-xmas.mjs 從 ../index.html 產生，請勿直接修改；改 xmas/xmas.css、xmas/xmas.js 後執行 npm run xmas -->\n' + s;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  await writeFile(resolve(root, 'xmas/index.html'), await makeXmas());
  console.log('已產生 xmas/index.html（聖誕版）');
}
