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
 if(b.dataset.place!==undefined)openAlbum(Number(b.dataset.place))
 if(b.id==='jumpPhotos'){
  e.preventDefault()
  const grid=$('[data-view="dashboard"] .location-grid')
  grid.scrollIntoView({behavior:'instant'})
  window.scrollBy({top:-130,behavior:'instant'})
  return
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

let place=0, slide=0, timer=null, firstX, firstY
const frame=$('#frame')
function stopPlay(){
 clearInterval(timer)
 timer=null
 $('#play').textContent='▶ Автопоказ'
}
function openAlbum(i,resume=false){
 if(!resume)stopPlay()
 place=i
 const group=albums[place]
 const lodging=i>=25
 const content=$('#p'+place)
 $('#info').replaceChildren()
 if(content)$('#info').append(content.content.cloneNode(true))
 $('#galleryTitle').textContent=galleryTitles[place]
 $('#where').textContent=lodging?'НОЧЛЕГ · '+(place-24)+' / 4':'МЕСТО '+String(place+1).padStart(2,'0')+' / 25'
 $('#strip').replaceChildren(...group.map(([src,alt],n)=>{
  const button=document.createElement('button'), im=new Image()
  im.src=src;im.alt=alt;button.append(im)
  button.onclick=()=>{stopPlay();showSlide(n)}
  return button
 }))
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 showSlide(0)
}
function showSlide(n){
 const data=albums[place]
 slide=(n+data.length)%data.length
 const [src,caption,credit,ref,license]=data[slide]
 frame.alt=caption;frame.src=src
 $('#counter').textContent=(slide+1)+' / '+data.length
 $('#caption').textContent=caption
 const link=document.createElement('a')
 link.href=ref;link.target='_blank';link.rel='noopener';link.textContent=credit+' ↗'
 $('#byline').replaceChildren(link)
 if(license){
  const cc=link.cloneNode()
  cc.href='https://creativecommons.org/licenses/'+license+'/'
  cc.textContent='CC '+license.toUpperCase().replace('/',' ')
  $('#byline').append(' · ',cc)
 }
 all('#strip button').forEach((el,k)=>el.setAttribute('aria-pressed',String(slide===k)))
}
function movePlace(step,auto=false){
 const start=place<25?0:25,size=start?4:25
 openAlbum(start+(place-start+step+size)%size,auto)
}
function stepSlide(delta,auto=false){
 if(!auto)stopPlay()
 if(slide+delta===albums[place].length)movePlace(1,auto)
 else if(slide+delta<0){movePlace(-1);showSlide(-1)}
 else showSlide(slide+delta)
}
$('#prev').onclick=()=>stepSlide(-1)
$('#next').onclick=()=>stepSlide(1)
$('#backPlace').onclick=()=>movePlace(-1)
$('#advance').onclick=$('#nextPlace').onclick=()=>movePlace(1)
$('#play').onclick=()=>{
 if(timer)return stopPlay()
 dialog.scrollTop=0
 timer=setInterval(()=>stepSlide(1,true),5500)
 $('#play').textContent='Ⅱ Пауза'
}
function toggleWide(){
 const big=dialog.classList.toggle('cinema')
 $('#wide').textContent=big?'Свернуть':'На весь экран'
 dialog.scrollTop=0
}
$('#wide').onclick=frame.onclick=toggleWide
dialog.onclose=()=>{stopPlay();if(dialog.classList.contains('cinema'))toggleWide()}
dialog.addEventListener('keydown',e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault();stepSlide(e.key==='ArrowRight'?1:-1)
 }
})
frame.addEventListener('touchstart',e=>{firstX=e.touches[0].clientX;firstY=e.touches[0].clientY},{passive:true})
frame.addEventListener('touchend',e=>{
 const dx=e.changedTouches[0].clientX-firstX
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-firstY))stepSlide(dx<0?1:-1)
},{passive:true})
frame.onerror=()=>{$('#caption').textContent='Снимок временно недоступен. Выберите соседний кадр или откройте источник.'}
