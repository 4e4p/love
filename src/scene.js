import * as THREE from "three";
export function mountLoveScene(host) {
  if (!host) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.z = 12;
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.7));
  renderer.setClearColor(0x000000, 0);
  host.appendChild(renderer.domElement);
  const group = new THREE.Group(); scene.add(group);
  const positions=[], colors=[];
  for(let i=0;i<520;i++){
    const t=i/520*Math.PI*2, spread=.82+.18*Math.sin(i*12.9898);
    const x=16*Math.pow(Math.sin(t),3)/17*spread;
    const y=(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/17*spread;
    positions.push(x*2.8,y*2.8,Math.sin(i*4.7)*1.2);
    const tint=.35+.65*((Math.sin(i*1.7)+1)/2);
    colors.push(.58+tint*.25,.08+tint*.09,.2+tint*.15);
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute("color",new THREE.Float32BufferAttribute(colors,3));
  const material=new THREE.PointsMaterial({size:.045,vertexColors:true,transparent:true,opacity:.78,depthWrite:false});
  group.add(new THREE.Points(geometry,material));
  const points=[];
  for(let i=0;i<=180;i++){
    const t=i/180*Math.PI*2;
    points.push(new THREE.Vector3(16*Math.pow(Math.sin(t),3)/17*2.8,(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/17*2.8,Math.sin(t*3)*.18));
  }
  const ribbon=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points,true),220,.009,5,true),new THREE.MeshBasicMaterial({color:0x941d37,transparent:true,opacity:.38}));
  group.add(ribbon);
  let px=0,py=0,frame=0;
  const onPointer=e=>{const r=host.getBoundingClientRect();px=((e.clientX-r.left)/r.width-.5)*.5;py=((e.clientY-r.top)/r.height-.5)*.35};
  host.addEventListener("pointermove",onPointer,{passive:true});
  const resize=()=>{const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()};
  const observer=new ResizeObserver(resize);observer.observe(host);resize();
  const render=()=>{frame=0;group.rotation.y+=(px*.42-group.rotation.y)*.025;group.rotation.x+=(-py*.32-group.rotation.x)*.025;if(!reduced)group.rotation.z=Math.sin(performance.now()*.00022)*.025;renderer.render(scene,camera);if(!reduced)frame=requestAnimationFrame(render)};
  render();
  return ()=>{cancelAnimationFrame(frame);observer.disconnect();host.removeEventListener("pointermove",onPointer);geometry.dispose();material.dispose();ribbon.geometry.dispose();ribbon.material.dispose();renderer.dispose()};
}
