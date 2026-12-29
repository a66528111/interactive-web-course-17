export function bmiValue(height,weight){
 if(!Number.isFinite(Number(height))||!Number.isFinite(Number(weight))||+height<1||+height>300||+weight<1||+weight>500) return null
 return +(+weight / ((+height/100)**2)).toFixed(1)
}
export function bmiCategory(value){return value==null?'請輸入身高與體重':value<18.5?'體重過輕':value<24?'正常範圍':value<27?'過重':'肥胖'}
export function total(items){return items.reduce((sum,item)=>sum+Number(item.price)*Number(item.qty),0)}
export function drawCode(codes,random=Math.random){if(!codes.length)return null;return codes[Math.min(codes.length-1,Math.max(0,Math.floor(random()*codes.length)))]}
export function dueTasks(tasks,now=new Date()){let base=new Date(now);base.setHours(0,0,0,0);return tasks.map(t=>{const d=new Date(t.date+'T00:00:00');return {...t,days:Math.round((d-base)/86400000)}}).filter(t=>Number.isFinite(t.days)&&t.days>=0&&t.days<=3&&!t.done).sort((a,b)=>a.days-b.days)}
export function escapeMarkup(str){return String(str).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))}
export function saveText(name,text,mime='text/plain;charset=utf-8'){const u=URL.createObjectURL(new Blob([text],{type:mime}));const a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),2000)}
export function readStored(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
