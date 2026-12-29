<script setup>
import { ref,onMounted,onBeforeUnmount,watch,nextTick } from 'vue'
import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import SoftwareMap from './SoftwareMap.vue'
const software=ref(null)
const props=defineProps({variant:{type:String,default:'island'}})
const emit=defineEmits(['jump'])
const mount=ref(null), selected=ref(0), ready=ref(false), failed=ref(false), showPaths=ref(true)
const stations=[
 {name:'基礎工坊',info:'第 1–6 週｜HTML、CSS、JavaScript、提示工程與本地 AI',week:1,icon:'01–06'},
 {name:'Vue 實驗室',info:'第 7–10 週｜BMI、元件化、期中整合、Fetch API',week:7,icon:'07–10'},
 {name:'3D 創作區',info:'第 11–14 週｜地圖規劃、作品、回饋與 Skill',week:11,icon:'11–14'},
 {name:'自動化中心',info:'第 15–17 週｜GAS、提醒、證書、網站健檢',week:15,icon:'15–17'}]
let renderer,scene,camera,controls,observer,animation,markers=[],paths,down,raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2()
const colors=[0x56d4a8,0x57a5ff,0xf0a45f,0xbd91ff]
const centers=[[-4.9,-3.2],[4.2,-3.2],[4.1,4],[-4.7,4]]
const mesh=(geo,color,x,y,z,extra={})=>{let m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color,roughness:.8,...extra}));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m}
function dispose(){
 cancelAnimationFrame(animation);observer?.disconnect();controls?.dispose()
 if(renderer){renderer.domElement.removeEventListener('pointerdown',pointerDown);renderer.domElement.removeEventListener('pointerup',pointerUp);renderer.dispose();renderer.domElement.remove()}
 scene?.traverse(o=>{o.geometry?.dispose();if(o.material){let a=Array.isArray(o.material)?o.material:[o.material];a.forEach(m=>m.dispose())}})
 renderer=null;markers=[];ready.value=false
}
function pointerDown(e){down={x:e.clientX,y:e.clientY}}
function pointerUp(e){
 if(!down||Math.hypot(e.clientX-down.x,e.clientY-down.y)>7)return
 const rect=renderer.domElement.getBoundingClientRect();pointer.set(((e.clientX-rect.left)/rect.width)*2-1,-((e.clientY-rect.top)/rect.height)*2+1)
 raycaster.setFromCamera(pointer,camera); const hit=raycaster.intersectObjects(markers,true)[0]
 if(hit){selected.value=hit.object.userData.idx;highlight()}
}
function highlight(){markers.forEach(m=>{m.material.emissive.setHex(m.userData.idx===selected.value?colors[m.userData.idx]:0x000000);m.material.emissiveIntensity=m.userData.idx===selected.value?.36:0})}
function resize(){if(!renderer||!mount.value)return;const w=mount.value.clientWidth,h=mount.value.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h)}
function build(){
 dispose();failed.value=false
 try{
 scene=new THREE.Scene();const space=props.variant==='space';scene.background=new THREE.Color(space?0x10172e:0xcce5e6);scene.fog=new THREE.Fog(scene.background,34,65)
 camera=new THREE.PerspectiveCamera(43,1,.1,80);camera.position.set(17,18,22)
 renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.domElement.setAttribute('aria-label',space?'星際學習站三維地圖':'學習島三維地圖');renderer.domElement.setAttribute('role','img');mount.value.appendChild(renderer.domElement)
 controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.minDistance=12;controls.maxDistance=36;controls.maxPolarAngle=Math.PI/2.15;controls.target.set(0,0,0)
 let ambient=new THREE.HemisphereLight(space?0xbabaff:0xfdfdf1,space?0x303050:0x5b8a80,2.1);scene.add(ambient)
 let sun=new THREE.DirectionalLight(0xffffff,2.6);sun.position.set(-10,20,12);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-15;sun.shadow.camera.right=15;sun.shadow.camera.top=15;sun.shadow.camera.bottom=-15;scene.add(sun)
 if(space){
  mesh(new THREE.CylinderGeometry(9.2,9.2,.45,48),0x253551,0,-.4,0,{metalness:.42});mesh(new THREE.CylinderGeometry(8.8,8.8,.11,48),0x3e5269,0,-.11,0)
  let ring=mesh(new THREE.TorusGeometry(9.4,.14,8,80),0x5ce0ff,0,.04,0,{emissive:0x024e90,emissiveIntensity:1});ring.rotation.x=Math.PI/2
  for(let i=0;i<28;i++){let a=i*2*Math.PI/28;mesh(new THREE.SphereGeometry(.08,8,6),0xa3f2fd,Math.cos(a)*9.15,.2,Math.sin(a)*9.15,{emissive:0x1169bb})}
  for(let i=0;i<35;i++){const theta=i*2.399,dist=12+(i%5)*1.8;mesh(new THREE.SphereGeometry(.12+i%3*.045,6,5),0x8fbbd7,Math.cos(theta)*dist,2+(i%7)*.55,Math.sin(theta)*dist,{emissive:0x416b89})}
 }else{
  mesh(new THREE.PlaneGeometry(110,110),0x7bbcc8,0,-.86,0).rotation.x=-Math.PI/2
  mesh(new THREE.CylinderGeometry(10.2,8.4,1,9),0xd8c3a0,0,-.38,0).rotation.y=.2
  mesh(new THREE.CylinderGeometry(9.5,10.2,.45,9),0x80bd83,0,.15,0).rotation.y=.2
  for(let i=0;i<13;i++){let a=i*2.399,dist=7.6+i%3*.45,x=Math.cos(a)*dist,z=Math.sin(a)*dist;mesh(new THREE.CylinderGeometry(.11,.14,.6,6),0x927153,x,.63,z);mesh(new THREE.ConeGeometry(.46,1.12,5),i%2?0x247d63:0x4b9266,x,1.3,z)}
 }
 paths=new THREE.Group();scene.add(paths)
 for(let i=0;i<4;i++){
   let [x,z]=centers[i], [nx,nz]=centers[(i+1)%4];const dx=nx-x,dz=nz-z,len=Math.hypot(dx,dz)
   let p=new THREE.Mesh(new THREE.BoxGeometry(len,.035,space?.16:.46),new THREE.MeshStandardMaterial({color:space?0x6ecbfa:0xf0e8d2,emissive:space?0x064b85:0}));p.position.set((x+nx)/2,space?.04:.408,(z+nz)/2);p.rotation.y=-Math.atan2(dz,dx);paths.add(p)
   let baseY=space?.18:.43;mesh(space?new THREE.CylinderGeometry(1.9,2.2,.32,6):new THREE.BoxGeometry(3.3,.25,2.6),space?0x455773:0xe3e7da,x,baseY,z)
   let building=mesh(space?new THREE.CylinderGeometry(.95,1.42,1.65,6):new THREE.BoxGeometry(2.1,1.42,1.65),colors[i],x,baseY+1.02,z,{metalness:space?.28:0});building.userData.idx=i;markers.push(building)
   let roof=mesh(space?new THREE.SphereGeometry(.71,10,6):new THREE.ConeGeometry(1.64,0.8,4),space?0xc9eafd:0x354b50,x,baseY+2.12,z);if(!space)roof.rotation.y=Math.PI/4
   if(space){let rr=mesh(new THREE.TorusGeometry(1.5,.055,6,32),colors[i],x,baseY+.49,z,{emissive:colors[i],emissiveIntensity:.28});rr.rotation.x=Math.PI/2}
   else{mesh(new THREE.BoxGeometry(.6,.58,.06),0x385e72,x,baseY+.78,z+.86)}
 }
 mesh(space?new THREE.OctahedronGeometry(1):new THREE.CylinderGeometry(.95,1.2,.42,8),space?0xc6f0ff:0xf4d48f,0,.8,0, {emissive:space?0x396d9a:0})
 paths.visible=showPaths.value;highlight();observer=new ResizeObserver(resize);observer.observe(mount.value);resize()
 renderer.domElement.addEventListener('pointerdown',pointerDown);renderer.domElement.addEventListener('pointerup',pointerUp);ready.value=true
 function frame(){if(!renderer)return;controls.update();renderer.render(scene,camera);animation=requestAnimationFrame(frame)}frame()
 }catch(e){console.warn('3D 初始化失敗',e);dispose();failed.value=true}
}
function choose(i){selected.value=i;highlight()}
function zoom(sign){if(failed.value){software.value?.zoom(sign);return}if(!camera||!controls)return;let delta=camera.position.clone().sub(controls.target);delta.multiplyScalar(sign>0?.85:1.17);let l=delta.length();if(l>=controls.minDistance&&l<=controls.maxDistance)camera.position.copy(controls.target).add(delta)}
function reset(){if(failed.value){software.value?.reset();return}if(!camera)return;camera.position.set(17,18,22);controls.target.set(0,0,0);controls.update()}
watch(showPaths,v=>{if(paths)paths.visible=v});watch(()=>props.variant,()=>nextTick(build))
onMounted(build);onBeforeUnmount(dispose)
</script>
<template><div class="map-panel"><div ref="mount" class="scene" :class="{space:variant==='space'}"><SoftwareMap v-if="failed" ref="software" :variant="variant" :selected="selected" :show-paths="showPaths" @select="choose"/></div>
<div class="map-tools"><button class="btn secondary" @click="zoom(1)" :disabled="!ready&&!failed">放大</button><button class="btn secondary" @click="zoom(-1)" :disabled="!ready&&!failed">縮小</button><button class="btn ghost" @click="reset" :disabled="!ready&&!failed">重設視角</button><label class="inline-check"><input type="checkbox" v-model="showPaths"> 顯示動線</label><span class="map-status">{{ready?'WebGL 即時渲染':failed?'Canvas 軟體 3D 渲染':'初始化中'}}</span></div>
<div class="station-row"><button v-for="(s,i) in stations" :key="s.name" class="station" :class="{active:selected===i}" @click="choose(i)"><small>{{s.icon}}</small><b>{{s.name}}</b></button></div>
<div class="station-info"><div><b>{{stations[selected].name}}</b><p>{{stations[selected].info}}</p></div><button class="btn" @click="$emit('jump',stations[selected].week)">前往章節</button></div></div>
</template>
