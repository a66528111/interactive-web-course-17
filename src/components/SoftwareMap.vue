<script setup>
import {ref,onMounted,onBeforeUnmount,watch} from 'vue'
const props=defineProps({variant:String,selected:Number,showPaths:Boolean})
const emit=defineEmits(['select'])
const canvas=ref(null);let context,resizeObserver,faces=[],layer=0,hits=[],angle=-.55,pitch=.66,zoomLevel=1,drag=null,w=0,h=0
const centers=[[-4.6,-3.4],[4.5,-3.4],[4.5,3.8],[-4.6,3.8]],colors=['#59d6a6','#57a5ff','#f5a768','#b79bf0'],labels=['基礎工坊','Vue 實驗室','3D 創作區','自動化中心']
const tint=(hex,k)=>'#'+hex.slice(1).match(/../g).map(t=>Math.min(255,Math.max(0,Math.round(parseInt(t,16)*k))).toString(16).padStart(2,'0')).join('')
function poly(points,color,idx=-1,stroke=false){faces.push({points,color,idx,stroke,layer})}
function box(x,z,y,width,depth,height,color,idx=-1){const x0=x-width/2,x1=x+width/2,z0=z-depth/2,z1=z+depth/2,t=y+height;const a=[x0,y,z0],b=[x1,y,z0],c=[x1,y,z1],d=[x0,y,z1],A=[x0,t,z0],B=[x1,t,z0],C=[x1,t,z1],D=[x0,t,z1];poly([a,b,B,A],tint(color,.78),idx);poly([b,c,C,B],tint(color,.88),idx);poly([c,d,D,C],tint(color,.68),idx);poly([d,a,A,D],tint(color,.84),idx);poly([A,B,C,D],color,idx,true)}
function polygonSolid(x,z,y,rb,rt,height,n,color,idx=-1,rot=0){
 const bottom=[],top=[];for(let i=0;i<n;i++){const a=2*Math.PI*i/n+rot;bottom.push([x+Math.cos(a)*rb,y,z+Math.sin(a)*rb]);top.push([x+Math.cos(a)*rt,y+height,z+Math.sin(a)*rt])}
 for(let i=0;i<n;i++)poly([bottom[i],bottom[(i+1)%n],top[(i+1)%n],top[i]],tint(color,.64+((i%4)*.083)),idx);if(rt>0)poly(top,color,idx,true)
}
function pathStrip(a,b,y,color){const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),kx=-dz/len*.19,kz=dx/len*.19;poly([[a[0]+kx,y,a[1]+kz],[b[0]+kx,y,b[1]+kz],[b[0]-kx,y,b[1]-kz],[a[0]-kx,y,a[1]-kz]],color)}
function createWorld(){faces=[];layer=0;let space=props.variant==='space';if(space){
 polygonSolid(0,0,-.55,9.1,9.1,.7,14,'#455271');polygonSolid(0,0,.16,8.75,8.75,.08,14,'#526883');layer=2
 for(let i=0;i<28;i++){let a=i*Math.PI*2/28;polygonSolid(Math.cos(a)*8.65,Math.sin(a)*8.65,.26,.13,.1,.18,5,'#89f0f6')}
 polygonSolid(0,0,.25,1.05,.5,1.85,6,'#70ccf3');polygonSolid(0,0,2.1,.5,0,.7,6,'#c9f5ff')
 }else{
 polygonSolid(0,0,-.85,8.35,9.75,.9,10,'#b19d75',-1,.24);polygonSolid(0,0,.05,9.75,9.45,.35,10,'#91c48b',-1,.24);layer=2
 for(let i=0;i<13;i++){let a=i*2.399,d=7.4+i%3*.6,x=Math.cos(a)*d,z=Math.sin(a)*d;polygonSolid(x,z,.42,.14,.1,.45,6,'#97775b');polygonSolid(x,z,.82,.46,0,1.2,5,i%2?'#388971':'#4fa472')}
 polygonSolid(0,0,.42,1.2,1.04,.24,10,'#f0dc9e');polygonSolid(0,0,.67,.45,.33,.6,6,'#ebe8cd')
 }
 for(let i=0;i<4;i++){let [x,z]=centers[i];layer=1;if(props.showPaths)pathStrip(centers[i],centers[(i+1)%4],space?.25:.413,space?'#82d9eb':'#f4e6bf');layer=2
 const base=space?.28:.42;
 if(space){polygonSolid(x,z,base,1.9,1.72,.27,6,'#7794a5',i);polygonSolid(x,z,base+.27,1.28,.92,1.55,6,colors[i],i);polygonSolid(x,z,base+1.82,.92,.35,.55,6,'#b3d9eb',i);polygonSolid(x,z,base+2.37,.35,0,.22,6,'#e7fbff',i)}
 else{box(x,z,base,3.2,2.7,.18,'#ebeddf',i);box(x,z,base+.18,2.1,1.75,1.42,colors[i],i);polygonSolid(x,z,base+1.6,1.6,0,.8,4,'#3b555b',i,Math.PI/4)}
 }}
function project(p){let [x,y,z]=p,c=Math.cos(angle),s=Math.sin(angle),rx=x*c-z*s,rz=x*s+z*c,cp=Math.cos(pitch),sp=Math.sin(pitch),scale=Math.min(w,h*1.5)*.042*zoomLevel;return [w/2+rx*scale,h*.48+(rz*sp-y*cp)*scale,rz*cp+y*sp]}
function draw(){
 if(!context||!w||!h)return;context.clearRect(0,0,w,h);let space=props.variant==='space'
 const grad=context.createLinearGradient(0,0,0,h);grad.addColorStop(0,space?'#0b1530':'#dcedeb');grad.addColorStop(1,space?'#1c2d4b':'#7fc4c9');context.fillStyle=grad;context.fillRect(0,0,w,h)
 if(space){context.fillStyle='#8ab1cf';for(let i=0;i<55;i++){let x=(i*217.77)%w,y=(i*93.17)%h;context.globalAlpha=.25+(i%4)*.12;context.fillRect(x,y,1+i%2,1+i%2)}context.globalAlpha=1}
 createWorld();const list=faces.map(f=>({...f,p:f.points.map(project)})).sort((a,b)=>a.layer-b.layer||a.p.reduce((x,p)=>x+p[2],0)/a.p.length-b.p.reduce((x,p)=>x+p[2],0)/b.p.length);hits=[]
 for(let face of list){const path=new Path2D();face.p.forEach((p,i)=>i?path.lineTo(p[0],p[1]):path.moveTo(p[0],p[1]));path.closePath();context.fillStyle=face.color;context.fill(path);if(face.stroke||face.idx===props.selected){context.lineWidth=face.idx===props.selected?1.7:.5;context.strokeStyle=face.idx===props.selected?(space?'#faffff':'#f1ffce'):'rgba(15,45,55,.19)';context.stroke(path)}if(face.idx>=0)hits.push({path,idx:face.idx})}
 context.font='600 13px Arial, "Microsoft JhengHei", sans-serif';context.textAlign='center';context.textBaseline='middle';
 centers.forEach(([x,z],i)=>{const p=project([x,3.3,z]);let label=labels[i],width=context.measureText(label).width+20;context.fillStyle=props.selected===i?'#e4ffef':space?'#18314e':'#244a4e';context.beginPath();context.roundRect(p[0]-width/2,p[1]-13,width,26,6);context.fill();context.fillStyle=props.selected===i?'#174838':'#efffff';context.fillText(label,p[0],p[1])})
}
function resize(){if(!canvas.value)return;w=canvas.value.clientWidth;h=canvas.value.clientHeight;const dpr=Math.min(devicePixelRatio,2);canvas.value.width=w*dpr;canvas.value.height=h*dpr;context=canvas.value.getContext('2d');context.setTransform(dpr,0,0,dpr,0,0);draw()}
function down(e){drag={x:e.clientX,y:e.clientY,angle,pitch,moved:false};canvas.value.setPointerCapture(e.pointerId)}
function move(e){if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>5){drag.moved=true;angle=drag.angle+dx*.012;pitch=Math.max(.25,Math.min(1.15,drag.pitch+dy*.007));draw()}}
function up(e){if(drag&&!drag.moved){const rect=canvas.value.getBoundingClientRect();const dpr=Math.min(devicePixelRatio,2);let hit=[...hits].reverse().find(c=>context.isPointInPath(c.path,(e.clientX-rect.left)*dpr,(e.clientY-rect.top)*dpr));if(hit)emit('select',hit.idx)}drag=null}
function zoom(sign){zoomLevel=Math.max(.65,Math.min(2,zoomLevel*(sign>0?1.13:.89)));draw()}
function reset(){angle=-.55;pitch=.66;zoomLevel=1;draw()}
function handleWheel(e){zoom(e.deltaY<0?1:-1)}
defineExpose({zoom,reset})
watch(()=>[props.variant,props.selected,props.showPaths],draw)
onMounted(()=>{resizeObserver=new ResizeObserver(resize);resizeObserver.observe(canvas.value);resize()});onBeforeUnmount(()=>resizeObserver?.disconnect())
</script>
<template><canvas ref="canvas" role="img" :aria-label="variant==='space'?'星際學習站軟體三維地圖':'學習島軟體三維地圖'" class="software-canvas" @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="drag=null" @wheel.prevent="handleWheel"></canvas></template>
