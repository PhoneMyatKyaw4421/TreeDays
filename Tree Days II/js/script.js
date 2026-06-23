
// ── STATE ─────────────────────────────────────────────
const state = {
  username:'',points:240,
  treeIcon:'🌳',treeName:'Maple',
  treeLevel:3,treeAge:12,treeProgress:68,
  sleepOn:false,streak:5,
  loggedDays:[1,3,5,6,7,8,10,11,12,13],
  ownedTrees:['🌳'],
};

const SHOP_ITEMS=[
  {icon:'🌴',name:'Palm Tree',  desc:'Tropical & carefree',  price:100,id:'palm'},
  {icon:'🌲',name:'Pine Tree',  desc:'Evergreen and strong',  price:80, id:'pine'},
  {icon:'🎋',name:'Bamboo',     desc:'Flexible resilience',   price:120,id:'bamboo'},
  {icon:'🌸',name:'Cherry Blossom',desc:'Bloom with beauty', price:200,id:'cherry'},
  {icon:'🎄',name:'Fir Tree',   desc:'Year-round magic',      price:150,id:'fir'},
  {icon:'🪷',name:'Lotus',      desc:'Rare & serene',         price:300,id:'lotus'},
];

// ── LOGIN ─────────────────────────────────────────────
function doLogin(){
  const u=document.getElementById('usernameInput').value.trim();
  if(!u){showToast('Please enter a username');return;}
  state.username=u;
  document.getElementById('login').style.display='none';
  document.getElementById('dashboard').classList.add('active');
  renderAll();
  renderCalendar();
  renderShop();
}
document.getElementById('passwordInput').addEventListener('keydown',e=>{if(e.key==='Enter')doLogin();});

// ── RENDER ALL ────────────────────────────────────────
function renderAll(){
  // sidebar
  document.getElementById('sidebarName').textContent=state.username;
  document.getElementById('sidebarPts').textContent=state.points+' pts';
  document.getElementById('sidebarTreeName').textContent=state.treeName+' Sprout';
  document.getElementById('sidebarTreeLevel').textContent='Level '+state.treeLevel+' · Day '+state.treeAge;
  document.getElementById('sidebarTreeFill').style.width=state.treeProgress+'%';
  // topbar
  document.getElementById('topbarPts').textContent=state.points;
  // hero
  document.getElementById('heroTreeName').textContent=state.treeName+' Sprout';
  document.getElementById('heroLevel').textContent=state.treeLevel;
  document.getElementById('heroDay').textContent=state.treeAge;
  document.getElementById('heroPct').textContent=state.treeProgress+'%';
  document.getElementById('heroFill').style.width=state.treeProgress+'%';
  document.getElementById('heroSubtext').textContent='Keep going — '+(100-state.treeProgress)+'% until next level!';
  // stats
  document.getElementById('statPts').textContent=state.points;
  document.getElementById('statDays').textContent=state.loggedDays.length;
  document.getElementById('statStreak').textContent=state.streak;
  // mypage
  document.getElementById('profileName').textContent=state.username;
  document.getElementById('profilePts').textContent=state.points;
  // shop
  document.getElementById('shopPts').textContent=state.points;
  document.getElementById('shopOwned').textContent=state.ownedTrees.length;
  document.getElementById('calStreak').textContent=state.streak;
  renderShop();
}

// ── STEPS ─────────────────────────────────────────────
function adjustSteps(d){
  const el=document.getElementById('stepsInput');
  el.value=Math.max(0,(parseInt(el.value)||0)+d);
}

// ── SLEEP ─────────────────────────────────────────────
function toggleSleep(){
  state.sleepOn=!state.sleepOn;
  document.getElementById('sleepToggle').classList.toggle('on',state.sleepOn);
  const l=document.getElementById('sleepLabel');
  l.textContent=state.sleepOn?'Yes':'No';
  l.classList.toggle('on',state.sleepOn);
}

// ── LOG DAY ───────────────────────────────────────────
function logDay(){
  const bf=document.getElementById('breakfastInput').value.trim();
  const steps=parseInt(document.getElementById('stepsInput').value)||0;
  let pts=0;
  if(bf)pts+=30;
  if(steps>=5000)pts+=50;else if(steps>=2000)pts+=20;
  if(state.sleepOn)pts+=20;
  if(!pts){showToast('Fill in at least one action 🌱');return;}
  state.points+=pts;
  state.treeProgress=Math.min(100,state.treeProgress+Math.floor(pts/4));
  if(state.treeProgress>=100){state.treeLevel++;state.treeProgress=10;}
  state.treeAge++;state.streak++;
  const today=new Date().getDate();
  if(!state.loggedDays.includes(today))state.loggedDays.push(today);
  document.getElementById('block-breakfast').classList.add('done');
  document.getElementById('block-steps').classList.add('done');
  if(state.sleepOn)document.getElementById('block-sleep').classList.add('done');
  renderAll();renderCalendar();
  showToast('🌱 +'+pts+' pts · Your tree is growing!');
}

// ── NAV ───────────────────────────────────────────────
const PAGE_TITLES={home:'Home',friends:'Friends',calendar:'Calendar',shop:'Plant Shop',mypage:'My Page'};
function switchPage(page,btn){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(b=>b.classList.remove('active'));
  document.getElementById('page-'+page).classList.add('active');
  btn.classList.add('active');
  document.getElementById('topbarTitle').textContent=PAGE_TITLES[page]||page;
  if(page==='calendar')renderCalendar();
}

// ── TREE SELECT ───────────────────────────────────────
function selectTree(el){
  const icon=el.dataset.tree,name=el.dataset.name;
  if(!state.ownedTrees.includes(icon)){showToast('Buy this tree in the Plant Shop 🌿');return;}
  document.querySelectorAll('.tree-opt').forEach(o=>o.classList.remove('selected'));
  el.classList.add('selected');
  state.treeIcon=icon;state.treeName=name;
  renderAll();
  showToast('Now growing '+name+' '+icon);
}

// ── CALENDAR ──────────────────────────────────────────
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
let calOffset=0;
function changeMonth(d){calOffset+=d;renderCalendar();}
function renderCalendar(){
  const base=new Date(2026,5+calOffset,1);
  const yr=base.getFullYear(),mo=base.getMonth();
  document.getElementById('calLabel').textContent=MONTHS[mo]+' '+yr;
  const first=new Date(yr,mo,1).getDay();
  const dim=new Date(yr,mo+1,0).getDate();
  const now=new Date();
  const isCur=now.getFullYear()===yr&&now.getMonth()===mo;
  const td=now.getDate();
  const g=document.getElementById('calGrid');
  g.innerHTML=DAYS.map(d=>`<div class="cal-day-hdr">${d}</div>`).join('');
  for(let i=0;i<first;i++)g.innerHTML+=`<div class="cal-day empty"></div>`;
  for(let d=1;d<=dim;d++){
    const isT=isCur&&d===td;
    const hasL=calOffset===0&&state.loggedDays.includes(d);
    g.innerHTML+=`<div class="cal-day ${isT?'today':hasL?'has-log':''}">${d}${hasL&&!isT?'<div class="pip"></div>':''}</div>`;
  }
  document.getElementById('calTreeIcon').textContent=state.treeIcon;
  document.getElementById('calTreeTitle').textContent=state.treeName+' Sprout — Day '+state.treeAge;
  document.getElementById('calTreeDesc').textContent=state.loggedDays.length+' days logged this month. Keep it up!';
}

// ── SHOP ─────────────────────────────────────────────
function renderShop(){
  document.getElementById('shopGrid').innerHTML=SHOP_ITEMS.map(item=>{
    const owned=state.ownedTrees.includes(item.icon);
    return`<div class="shop-card">
      ${owned?'<div class="shop-owned-badge">Owned</div>':''}
      <div class="shop-card-icon">${item.icon}</div>
      <div class="shop-card-name">${item.name}</div>
      <div class="shop-card-desc">${item.desc}</div>
      <div class="shop-price">🪙 ${item.price}</div>
      ${owned
        ?`<button class="shop-btn equip" onclick="equipTree('${item.icon}','${item.name.split(' ')[0]}')">Equip tree</button>`
        :`<button class="shop-btn" onclick="buyTree('${item.icon}','${item.name.split(' ')[0]}',${item.price})">Buy — ${item.price} pts</button>`}
    </div>`;
  }).join('');
}
function buyTree(icon,name,price){
  if(state.points<price){showToast('Not enough points 🪙');return;}
  state.points-=price;state.ownedTrees.push(icon);
  renderAll();showToast('🌱 '+name+' unlocked!');
}
function equipTree(icon,name){
  state.treeIcon=icon;state.treeName=name;
  document.querySelectorAll('.tree-opt').forEach(o=>o.classList.toggle('selected',o.dataset.tree===icon));
  renderAll();showToast('Now growing '+name+' '+icon);
}

// ── TOAST ─────────────────────────────────────────────
let tt;
function showToast(msg){
  const t=document.getElementById('toast');
  t.textContent=msg;t.classList.add('show');
  clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2600);
}

renderCalendar();




(function(){
  // ── SHARED TREE GEOMETRY BUILDER ────────────────────────
  // Builds a procedural tree: trunk + recursive branches + leaf clusters
  function buildTree(scene, progress) {
    // Remove old tree objects
    const toRemove = [];
    scene.traverse(o => { if(o.userData.isTree) toRemove.push(o); });
    toRemove.forEach(o => scene.remove(o));

    const growth = Math.max(0.15, progress / 100); // 0.15 – 1.0

    // Materials
    const barkMat = new THREE.MeshLambertMaterial({ color: 0x6B4226 });
    const darkBark = new THREE.MeshLambertMaterial({ color: 0x4A2F1A });
    const leafColors = [0x3A7D44, 0x2E8B57, 0x4CAF50, 0x66BB6A, 0x81C784];

    function branch(parent, length, radius, depth, angle, direction) {
      if(depth < 0 || length < 0.04) return;
      const seg = Math.max(4, Math.floor(6 - depth));
      const geo = new THREE.CylinderGeometry(radius * 0.6, radius, length, seg, 1);
      const mat = depth > 1 ? barkMat : darkBark;
      const mesh = new THREE.Mesh(geo, mat);
      mesh.userData.isTree = true;
      mesh.castShadow = true;

      // Position cylinder so its base is at origin
      mesh.position.y = length / 2;
      mesh.rotation.z = angle;

      const group = new THREE.Group();
      group.userData.isTree = true;
      group.add(mesh);
      parent.add(group);
      group.rotation.y = direction;
      group.position.y = 0;

      // Grow children from tip
      const tip = new THREE.Group();
      tip.userData.isTree = true;
      tip.position.y = length;
      group.add(tip);

      if(depth === 0) {
        // Leaf cluster
        const lCount = Math.floor(4 + growth * 4);
        for(let i = 0; i < lCount; i++){
          const lSize = (0.12 + Math.random() * 0.10) * growth;
          const lGeo = new THREE.SphereGeometry(lSize, 7, 6);
          const lMat = new THREE.MeshLambertMaterial({
            color: leafColors[Math.floor(Math.random() * leafColors.length)],
            transparent: true, opacity: 0.9
          });
          const lMesh = new THREE.Mesh(lGeo, lMat);
          lMesh.userData.isTree = true;
          lMesh.castShadow = true;
          lMesh.position.set(
            (Math.random() - 0.5) * 0.22,
            Math.random() * 0.18,
            (Math.random() - 0.5) * 0.22
          );
          tip.add(lMesh);
        }
      } else {
        const numChildren = depth > 2 ? 2 : 3;
        for(let i = 0; i < numChildren; i++){
          const childAngle = (0.3 + Math.random() * 0.25) * growth;
          const childDir = (i / numChildren) * Math.PI * 2 + Math.random() * 0.4;
          branch(tip, length * (0.62 + Math.random() * 0.08), radius * 0.62, depth - 1, childAngle, childDir);
        }
      }
    }

    // Root group
    const root = new THREE.Group();
    root.userData.isTree = true;
    scene.add(root);

    const trunkH = 0.55 * growth;
    branch(root, trunkH, 0.06, Math.floor(3 + growth * 2), 0, 0);

    return root;
  }

  // ── MAIN HERO CANVAS ────────────────────────────────────
  const canvas = document.getElementById('treeCanvas');
  if(!canvas) return;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(0x000000, 0);

  function heroSize() {
    const w = canvas.parentElement ? canvas.parentElement.clientWidth - 40 : 300;
    const h = 280;
    return { w: Math.max(w, 180), h };
  }

  const heroScene = new THREE.Scene();

  // Fog for depth
  heroScene.fog = new THREE.FogExp2(0x1A3020, 1.4);

  // Ground
  const groundGeo = new THREE.CircleGeometry(1.5, 32);
  const groundMat = new THREE.MeshLambertMaterial({ color: 0x2D5A35 });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  heroScene.add(ground);

  // Lights
  const ambLight = new THREE.AmbientLight(0xffeedd, 0.7);
  heroScene.add(ambLight);

  const sunLight = new THREE.DirectionalLight(0xfff5cc, 1.2);
  sunLight.position.set(2, 4, 2);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 512;
  sunLight.shadow.mapSize.height = 512;
  heroScene.add(sunLight);

  const fillLight = new THREE.DirectionalLight(0x88ccff, 0.3);
  fillLight.position.set(-2, 1, -1);
  heroScene.add(fillLight);

  const heroCamera = new THREE.PerspectiveCamera(45, 1, 0.1, 20);
  heroCamera.position.set(0, 0.8, 2.2);
  heroCamera.lookAt(0, 0.7, 0);

  // Build initial tree
  buildTree(heroScene, state.treeProgress);

  // Orbit drag
  let isDragging = false, lastX = 0, rotY = 0;
  canvas.addEventListener('mousedown', e => { isDragging = true; lastX = e.clientX; canvas.style.cursor='grabbing'; });
  window.addEventListener('mouseup', () => { isDragging = false; canvas.style.cursor='grab'; });
  window.addEventListener('mousemove', e => {
    if(!isDragging) return;
    rotY += (e.clientX - lastX) * 0.01;
    lastX = e.clientX;
  });

  function resizeHero() {
    const {w, h} = heroSize();
    renderer.setSize(w, h);
    heroCamera.aspect = w / h;
    heroCamera.updateProjectionMatrix();
  }
  resizeHero();
  window.addEventListener('resize', resizeHero);

  let t = 0;
  function animateHero() {
    requestAnimationFrame(animateHero);
    t += 0.008;
    // Gentle auto-rotate + user drag
    const autoRot = rotY + t * 0.18;
    heroScene.rotation.y = autoRot;
    // Subtle sway
    heroScene.rotation.z = Math.sin(t * 0.7) * 0.015;
    renderer.render(heroScene, heroCamera);
  }
  animateHero();

  // ── MINI SIDEBAR CANVAS ──────────────────────────────────
  const mini = document.getElementById('miniTreeCanvas');
  if(mini){
    const miniRenderer = new THREE.WebGLRenderer({ canvas: mini, antialias: true, alpha: true });
    miniRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    miniRenderer.setSize(44, 44);
    miniRenderer.setClearColor(0x000000, 0);

    const miniScene = new THREE.Scene();
    const miniCam = new THREE.PerspectiveCamera(50, 1, 0.1, 10);
    miniCam.position.set(0, 0.7, 1.8);
    miniCam.lookAt(0, 0.5, 0);

    miniScene.add(new THREE.AmbientLight(0xffffff, 0.9));
    const ml = new THREE.DirectionalLight(0xfff5cc, 1.0);
    ml.position.set(1, 2, 1);
    miniScene.add(ml);

    buildTree(miniScene, state.treeProgress);

    let mt = 0;
    function animateMini() {
      requestAnimationFrame(animateMini);
      mt += 0.012;
      miniScene.rotation.y = mt * 0.5;
      miniRenderer.render(miniScene, miniCam);
    }
    animateMini();
  }

  // ── LOGIN CANVAS TREE ────────────────────────────────────
  const loginCanvas = document.getElementById('loginTreeCanvas');
  if(loginCanvas){
    const lr = new THREE.WebGLRenderer({ canvas: loginCanvas, antialias: true, alpha: true });
    lr.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    lr.setSize(180, 180);
    lr.setClearColor(0x000000, 0);
    const lScene = new THREE.Scene();
    lScene.fog = new THREE.FogExp2(0x1A3020, 1.8);
    const lCam = new THREE.PerspectiveCamera(50, 1, 0.1, 10);
    lCam.position.set(0, 0.8, 2.0);
    lCam.lookAt(0, 0.7, 0);
    lScene.add(new THREE.AmbientLight(0xffeedd, 0.8));
    const sl2 = new THREE.DirectionalLight(0xfff5cc, 1.1);
    sl2.position.set(2, 4, 2);
    lScene.add(sl2);
    lScene.add(new THREE.DirectionalLight(0x88ccff, 0.25).position.set(-2,1,-1) && new THREE.AmbientLight(0x88ccff,0));
    // ground
    const lg = new THREE.Mesh(new THREE.CircleGeometry(1.2,32), new THREE.MeshLambertMaterial({color:0x2D5A35}));
    lg.rotation.x = -Math.PI/2; lScene.add(lg);
    buildTree(lScene, 80);
    let lt2 = 0;
    (function anim(){ requestAnimationFrame(anim); lt2+=0.009; lScene.rotation.y=lt2*0.4; lr.render(lScene,lCam); })();
  }

  // ── HOOK INTO renderAll so tree rebuilds on level-up ────
  const _origRenderAll = window.renderAll;
  window.renderAll = function(){
    _origRenderAll();
    buildTree(heroScene, state.treeProgress);
    if(mini){ buildTree(document.getElementById('miniTreeCanvas').__miniScene || heroScene, state.treeProgress); }
  };

})();