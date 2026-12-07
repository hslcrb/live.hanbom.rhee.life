const open=document.querySelector('#open'),reset=document.querySelector('#reset'),status=document.querySelector('#status'),mount=document.querySelector('#display'),stage=document.querySelector('#stage');
const modelUrl=new URL('./exterior.glb',import.meta.url).href;
open.hidden=false;
open.addEventListener('click',async()=>{
  open.disabled=true;status.textContent='외관 모델을 불러오는 중';
  let renderer;
  try{
    const [T,{OrbitControls},{GLTFLoader}]=await Promise.all([import('three'),import('three/addons/controls/OrbitControls.js'),import('three/addons/loaders/GLTFLoader.js')]);
    renderer=new T.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.7));renderer.setClearColor('#182326');
    const scene=new T.Scene(),camera=new T.PerspectiveCamera(40,1,.1,1800),controls=new OrbitControls(camera,renderer.domElement);
    scene.add(new T.HemisphereLight(0xeaf3ff,0x645843,2));
    const sun=new T.DirectionalLight(0xffefd4,2.25);sun.position.set(0,130,90);scene.add(sun);
    const {scene:exterior}=await new GLTFLoader().loadAsync(modelUrl);scene.add(exterior);
    const box=new T.Box3().setFromObject(exterior),size=box.getSize(new T.Vector3()),mid=box.getCenter(new T.Vector3()),span=Math.max(size.x,size.y,size.z);
    controls.enablePan=false;controls.minPolarAngle=Math.PI*.3;controls.maxPolarAngle=Math.PI*.48;controls.minDistance=span*.57;controls.maxDistance=span*4;
    controls.target.copy(mid);
    const fit=()=>{const w=mount.clientWidth,h=mount.clientHeight; if(w&&h){camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false)}};
    const draw=()=>renderer.render(scene,camera);
    const home=()=>{const z=span*Math.max(1,1/Math.max(camera.aspect,.6));camera.position.copy(mid).add(new T.Vector3(z*.65,z*.52,z*1.15));controls.update();draw()};
    renderer.domElement.tabIndex=0;renderer.domElement.setAttribute('aria-label','외관 모델. 방향키로 회전하고 + 또는 - 키로 확대하거나 축소합니다.');
    renderer.domElement.addEventListener('keydown',(e)=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-'].includes(e.key))return;e.preventDefault();const offset=camera.position.clone().sub(controls.target),s=new T.Spherical().setFromVector3(offset);const k=e.key;
      if(k==='ArrowLeft'||k==='ArrowRight')s.theta+=(k==='ArrowLeft'?.15:-.15);if(k==='ArrowUp'||k==='ArrowDown')s.phi=T.MathUtils.clamp(s.phi+(k==='ArrowUp'?-.10:.10),controls.minPolarAngle,controls.maxPolarAngle);
      if(k==='+'||k==='='||k==='-')s.radius=T.MathUtils.clamp(s.radius*(k==='-'?1.13:.88),controls.minDistance,controls.maxDistance);camera.position.copy(controls.target).add(offset.setFromSpherical(s));controls.update();draw();});
    mount.append(renderer.domElement);fit();home();controls.addEventListener('change',draw);
    const obs=new ResizeObserver(()=>{fit();draw()});obs.observe(mount);reset.addEventListener('click',home);
    renderer.domElement.addEventListener('webglcontextlost',(e)=>{e.preventDefault();obs.disconnect();controls.dispose();stage.classList.remove('active');renderer.domElement.remove();reset.hidden=true;status.textContent='3D 연결이 끊겨 외관 렌더로 돌아왔습니다.'},{once:true});
    stage.classList.add('active');open.hidden=true;reset.hidden=false;status.textContent='외관 3D · 드래그로 회전, 스크롤로 확대';renderer.domElement.focus({preventScroll:true});
  }catch{renderer?.dispose();status.textContent='이 기기에서 3D를 열지 못해 외관 렌더를 표시합니다.';open.disabled=false;}
});
