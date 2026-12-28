const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)]
const panel=$('#all-sections'),toggle=$('.sections-toggle'),dialog=$('dialog')
function menu(open){panel.hidden=!open;toggle.setAttribute('aria-expanded',open)}
toggle.onclick=()=>menu(panel.hidden)
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a')
 if(!e.target.closest('.site-header'))menu(false)
 if(e.target===dialog)dialog.close()
 if(!b)return
 if(b.dataset.day)location.hash='day'+b.dataset.day
 if(b.dataset.place){
  $('#info').replaceChildren($('#p'+b.dataset.place).content.cloneNode(true))
  dialog.showModal();dialog.scrollTop=0
 }
 if(b.hash&&b.getAttribute('href').startsWith('#')){
  if(dialog.open)dialog.close()
  menu(false)
  if(location.hash===b.hash){e.preventDefault();render()}
 }
})
$('#close').onclick=()=>dialog.close()
$('#expandAll').onclick=e=>{
 const open=all('.day').some(d=>!d.open)
 all('.day').forEach(d=>d.open=open)
 e.target.textContent=open?'Свернуть все дни ↗':'Раскрыть все дни ↗'
}
const maps={},pins=[]
function displayMap(id){
 const el=$('#'+id)
 if(!window.L){el.textContent='Не удалось загрузить карту. Используйте ссылки Google Maps.';return}
 if(!maps[id]){
 const map=maps[id]=L.map(el,{scrollWheelZoom:false})
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap contributors · OSRM'}).addTo(map)
 const local=id.startsWith('local'),idx=id==='local1'?4:0
 function pin(latlng,color,text){return L.circleMarker(latlng,{color:'white',weight:2,fillColor:color,radius:8,fillOpacity:1}).addTo(map).bindPopup(text)}
 if(!local){
 const line=L.polyline(road,{color:'#14695c',weight:4}).addTo(map)
 map.fitBounds(line.getBounds(),{padding:[35,40]})
 for(const [x,y,t] of [[65.54,22.12,'Luleå'],[66.606,19.835,'Jokkmokk'],[67.078,18.582,'Sitoälvsbron'],[67.482,18.355,'Stora Sjöfallet'],[68.358,18.78,'Abisko'],[67.822,20.34,'Kiruna']]){
 const p=pin([x,y],'#102f3d',t)
 if(t!=='Sitoälvsbron')p.bindTooltip(t,{permanent:true,direction:t==='Luleå'?'left':'right',className:'marker-label'})
 }
 }else map.fitBounds(points.slice(idx,idx+4).map(p=>p.slice(0,2)),{padding:[40,45]})
 if(id!=='mini')points.forEach(([x,y,t],k)=>{
 if(local&&(k<idx||k>=idx+4))return
 const p=pin([x,y],k>=6?'#bc531f':'#006859',t+'<br>'+x+', '+y+'<br><a href="#day'+Number(t.slice(0,2))+'">Открыть день ↗</a>').bindTooltip(String(k+1),{permanent:local,direction:'top'})
 if(local)pins[k]=p
 })
 }
 maps[id].invalidateSize()
}
function focusPoint(k,b){const map=maps['local'+Math.floor(k/4)];if(!map)return;map.setView(points[k].slice(0,2),k>5?16:13);pins[k].openPopup();all('.gallery button').forEach(el=>el.classList.toggle('active',el===b))}
function render(){
 let key=location.hash.slice(1),d=/^day([1-9]|1[0-4])$/.test(key)?document.getElementById(key.replace('day','stage')):null
 if(d)key='route'
 if(!all('[data-view]').some(e=>e.dataset.view===key))key='overview'
 if(dialog.open)dialog.close()
 all('[data-view]').forEach(e=>e.hidden=e.dataset.view!==key)
 const a=$('.site-header nav a[href="#'+key+'"]')
 all('.site-header nav a').forEach(el=>el.removeAttribute('aria-current'));a.setAttribute('aria-current','page')
 $('#crumb').textContent=a.firstChild.textContent
 toggle.querySelector('span').textContent=panel.contains(a)?a.firstChild.textContent:'Все разделы'
 menu(false)
 const route=$('[data-view="route"]')
 const pager=document.getElementById('pager')||document.createElement('div')
 pager.id='pager'
 pager.className='external'
 route.querySelector('.timeline').before(pager)
 pager.hidden=!d
 for(const el of route.querySelectorAll('.board,.notice,#expandAll'))el.hidden=!!d
 for(const el of route.querySelectorAll('.day'))el.hidden=!!d&&el!==d
 if(d){
  d.open=true
  const n=Number(d.id.slice(5))
  pager.innerHTML=(n>1?'<a href="#day'+(n-1)+'">← День '+(n-1)+'</a>':'')+'<a href="#route">Все 14 дней</a>'+(n<14?'<a href="#day'+(n+1)+'">День '+(n+1)+' →</a>':'')
 }
 window.scrollTo({top:0,behavior:'instant'})
 if(key==='map')displayMap('map')
 if(key==='overview')displayMap('mini')
 if(key==='photos'){displayMap('local0');displayMap('local1')}
 if(d)requestAnimationFrame(()=>window.scrollTo({top:0,behavior:'instant'}))
}
window.onhashchange=render
const fields=all('[data-save]')
function total(){
 let [people,...costs]=fields.filter(f=>f.type==='number').map(f=>Math.max(0,+f.value))
 const sum=costs.reduce((n,v,i)=>n+v/(i<4?Math.max(1,Math.floor(people)):1),0)
 $('#sum').textContent=sum.toLocaleString('ru',{maximumFractionDigits:0})+' SEK на человека'
}
for(const f of fields){
 const key='sweden14.'+f.dataset.save
 try{const v=localStorage.getItem(key);if(v!==null){if(f.type==='checkbox')f.checked=v==='true';else f.value=v}}catch{}
 f.oninput=()=>{total();try{localStorage.setItem(key,f.type==='checkbox'?f.checked:f.value)}catch{}}
}
total();render()
