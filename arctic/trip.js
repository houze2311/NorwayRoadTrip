const $=s=>document.querySelector(s)
const icon=n=>'<svg style="display:block" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+[
'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3z M9 2v17M15 5v17',
'M5 4h14q2 0 2 2v14H3V6q0-2 2-2M7 2v4m10-4v4M3 9h18M7 13h2m4 0h3m-9 4h2',
'M14 6l-6 6 6 6','M10 6l6 6-6 6',
'M12 22S4 14 4 9a8 8 0 0 1 16 0q0 5-8 13M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M3 12h18M12 3q-8 9 0 18 8-9 0-18',
'M2 17v-5l3-7h14l3 7v5H2M3 11h18M5 14h2m10 0h2M4 17v3h3v-3m10 0v3h3v-3',
'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2'][n]+'"/></svg>'
document.querySelectorAll('i').forEach(i=>i.innerHTML=icon(i.dataset.icon))
const pics=['delta','sarek','aktse','narv2','lyngen','lake','kva','isles','sunset'].map(k=>[k,locations[k][0]+', '+locations[k][1]])
let index=0
function slide(d){index=(index+d+pics.length)%pics.length;const [file,title]=pics[index];$('#photo').src=photoURL(file);$('#photo').alt=title;$('#label').innerHTML=icon(4)+link(title,official[file]);$('#count').textContent=String(index+1).padStart(2,'0')+'  /  '+pics.length}
slide(0)
const map=L.map('atlas',{minZoom:4,maxZoom:14,scrollWheelZoom:false,preferCanvas:true,attributionControl:false,zoomSnap:.25})
L.control.attribution({prefix:false}).addTo(map).addAttribution('Natural Earth · OSRM · © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>')
land.forEach(path=>L.polygon(path,{interactive:false,weight:1,color:'#8aa59b',fillColor:'#f6f5ea',fillOpacity:1}).addTo(map))
const layer=L.layerGroup().addTo(map)
const bus='https://bestarctic.com/the-arctic-route/arctic-summer-routes-explore-the-arctic/bus-between-kiruna-and-narvik/'
const stf='https://www.swedishtouristassociation.com/facilities/stf-abisko-turiststation/'
const avis='https://www.avis.com/en/locations/eur/no/narvik/nrv01'
const sixt='https://www.sixt.com/car-rental/sweden/lulea/lulea-kallax-airport/'
const ferry='https://svipper.no/menu/travel/timetables-and-maps/ferry-routes/'
const fjell='https://www.fjellheisen.no/'
const trips=[
 ['Из Лулео в Йокмокк','LLA J',176,'Jokkmokk','jokk','Заберите машину в аэропорту Лулео. До Йокмокка около 2 ч 20 мин по дороге 97. Купите продукты на четыре походных дня, заправьтесь и скачайте карту Сарека.',sixt,'Прокат в Лулео'],
 ['Пешком к приюту Актсе','J S A',93,'STF Aktse','aktse','Оставьте машину у моста Sitoälvsbron. Первые 10 км идут по лесной дороге до озера, последние 6 км — по тропе. Если договорились о лодке от Cykelstigen, уточните место встречи до выхода.',official.aktse,'Приют и лодка'],
 ['Скиерфе и дельта Рападален','A P A',0,'STF Aktse','delta','В ясный день поднимитесь налегке от приюта к Skierfe. Отведите 6–8 часов на 16 км туда и обратно. При низкой облачности поменяйте планы с завтрашним днём.',official.skierfe,'О вершине'],
 ['Запасной день в Сареке','A',0,'STF Aktse','sarek','Если вчера вершину закрыли облака, сегодня вторая возможность выйти на Скиерфе. Если панораму уже увидели, проведите день у озера Лайтауре. Проверьте обратную лодку.',official.sarek,'Национальный парк'],
 ['Из Актсе в Йокмокк','A S J',93,'Jokkmokk','aktse','Вернитесь к мосту тем же путём. Без лодки это ещё 16 км пешком. До города около 1 ч 20 мин за рулём. Вечером соберите багаж для автобуса.',official.aktse,'Подход к Актсе'],
 ['Кируна и автобус в Абиску','J KRN AB',209,'STF Abisko Turiststation','ab','Выезжайте около 09:00 через Елливаре. Заложите время на заправку и сдайте машину к 13:00 именно в Kiruna Airport. Ориентир автобуса 15:00–16:30 до Abisko Tourist Station. Ночуем у входа в парк.',bus,'Best Arctic · первый отрезок'],
 ['Каньон Абиску и Нарвик','AB N',0,'Narvik',null,'Оставьте вещи в месте ночлега по договорённости. От Naturum спуститесь к каньону Abiskoeatnu и прогуляйтесь у озера Torneträsk. Вернитесь к Abisko Tourist Station заранее. Ориентир рейса до вокзала Нарвика 16:30–18:15.',abisko,'Тропа вдоль каньона'],
 ['Офот-фьорд и Альпы Люнгёна','N L',224,'Lyngseidet','narv2','Если вершины открыты, начните с канатной дороги Narvikfjellet. К согласованному часу приезжайте за второй машиной на Fagernesveien 134. Через Бардуфосс и Отерен до Люнгсейдета около 3 ч 30 мин.',avis,'Пункт выдачи Avis'],
 ['Голубое озеро и паром','L B SV BF T',105,'Tromsø','lake','От парковки в Sør-Lenangsbotn до озера Blåisvatnet и обратно около 8 км. На валунах не спешите. После похода вернитесь к причалу Svensby и переправьтесь в Breivikeidet. Дальше около 45 км до Тромсё.',ferry,'Расписание автопаромов'],
 ['Тромсё с высоты и с берега','T ER',21,'Ersfjordbotn',null,'Прогуляйтесь по набережной Тромсё. В ясную погоду поднимитесь на канатной дороге Fjellheisen. К вечеру переезжайте на Квалёйю, к берегу Эрсфьорда.',fjell,'Канатная дорога'],
 ['Грётфьорд и Бросметинден','ER G V1 M V1 G ER',66,'Ersfjordbotn','kva','За пляжем Grøtfjord продолжайте к Tromvik и началу тропы на Brosmetinden. На открытом гребне оцените ветер и видимость. Если погода меняется, ограничьтесь прогулкой на берегу.',official.iswalk,'Описание подъёма'],
 ['Через Каттфьорд на Соммарёй','ER SO',43,'Sommarøy','isles','По дороге 862 остановитесь у Sjøtun и пляжа Sandvika. У моста на Соммарёй посмотрите на пролив с берега. Все остановки отмечены на карте островов ниже.',official.isles,'Об архипелаге'],
 ['Хиллесёй и белые пляжи','SO H SO',0,'Sommarøy','sunset','Из посёлка идите пешком через мост на Хиллесёй. Подъём на Hillesøytoppen короткий, но крутой. В непогоду останьтесь на побережье. Если вылет ранний, перенесите последнюю ночь в Тромсё.',official.iswalk,'Панорама архипелага'],
 ['Соммарёй → аэропорт Тромсё','SO TOS',52,'','iswalk','На дорогу выделите не менее часа плюс время на заправку, возврат машины и регистрацию. Место сдачи проверьте по ваучеру.',airLinks.TOS,'Аэропорт Тромсё']
]
const cities={J:'Йокмокк',S:'Sitoälvsbron',A:'Актсе',P:'Скиерфе',AB:'Абиску',N:'Нарвик',L:'Люнгсейдет',B:'Blåisvatnet',SV:'Свенсбю',BF:'Брейвикейдет',T:'Тромсё',ER:'Эрсфьордботн',G:'Грётфьорд',V1:'Тромвик',M:'Бросметинден',SO:'Соммарёй',H:'Хиллесёй'}
for(const [key,line] of Object.entries(paths)){
 const [a,b]=key.split('-')
 points[a]??=line[0]
 points[b]??=line.at(-1)
}
points.H=islandSpots[6][3]
const stages=trips.map(([title,path,km,night,pic,body,url,label],i)=>{
 const ids=path.split(' ')
 const legs=ids.slice(1).map((b,j)=>{
  const a=ids[j],key=a+'-'+b,rev=b+'-'+a
  const forward=paths[key]||roads[key]?.[2],reverse=paths[rev]||roads[rev]?.[2]
  const line=forward||reverse?.slice().reverse()||[points[a],points[b]]
  const mode=['KRN-AB','AB-N'].includes(key)?'bus':key==='SV-BF'?'ship':forward||reverse?'car':'walk'
  return {line,mode}
 })
 const drive=ids.filter(k=>!['A','P','AB'].includes(k))
 const via=drive.map(k=>({N:'Fagernesveien 134, Narvik',LLA:'Luleå Airport',KRN:'Kiruna Airport',TOS:'Tromsø Airport',B:'Blåvatnet parking, Lyngen',M:'Brosmetinden parking, Tromvik'})[k]||points[k].join(','))
 const maps='https://www.google.com/maps/'
 const route=km?maps+'dir/'+via.map(encodeURIComponent).join('/')+'/':maps+'search/?api=1&query='+encodeURIComponent(({2:'Skierfe',3:'STF Aktse',6:'Abisko Turiststation',12:'Hillesøytoppen'})[i])
 return {title,ids,legs,km,night,pic,body,url,label,route,i}
})
const sections=[['Весь путь',0,14],['Швеция',0,6],['Автобус',5,7],['Норвегия',7,14]]
let section=0
function draw(i=-1){
 layer.clearLayers()
 const [name,start,end]=sections[section]
 const days=i>=0?[stages[i]]:stages.slice(start,end).map(d=>{
  if(d.i!==5)return d
  return section===2?{...d,ids:['KRN','AB'],legs:d.legs.slice(1)}:section===1?{...d,ids:['J','KRN'],legs:d.legs.slice(0,1)}:d
 })
 const colors={car:'#13695b',bus:'#9c4a96',ship:'#2076c3',walk:'#d68204'}
 const keys=new Set(days.flatMap(d=>d.ids))
 const coords=Array.from(keys,k=>points[k])
 for(const leg of days.flatMap(d=>d.legs)){
  L.polyline(leg.line,{weight:4,color:colors[leg.mode],dashArray:leg.mode==='walk'?'5 7':null,interactive:false}).addTo(layer)
  coords.push(...leg.line)
 }
 map.fitBounds(coords,{padding:[32,30],maxZoom:12,animate:false})
 const boxes=[]
 for(const k of [...keys].sort((a,b)=>b.length-a.length)){
  const port=k.length===3,label=port?'✈ '+k:cities[k]
  const p=map.latLngToContainerPoint(points[k]),width=label.length*7+16
  const direction=p.x+width+14>map.getSize().x?'left':'right'
  const x=direction==='left'?p.x-width-10:p.x+10
  const permanent=!boxes.some(b=>Math.abs(p.y-b.y)<25&&x<b.end&&x+width>b.x)
  if(permanent)boxes.push({x,y:p.y,end:x+width})
  L.circleMarker(points[k],{radius:port?8:5,color:port?'#713769':'#193e39',fillColor:'#ffca58',fillOpacity:1,weight:2}).addTo(layer)
    .bindTooltip(label,{permanent,direction,className:port?'pin port':'pin',opacity:1})
    .on('click',()=>{const j=stages.findIndex((d,n)=>n>=start&&n<end&&d.ids.includes(k));const el=$('#day'+j);el.open=true;draw(j);el.scrollIntoView({block:'nearest'})})
 }
 $('#caption').textContent=i<0?name:days[0].title
 $('#focus').innerHTML=i>=0?detail(days[0])+' · '+link('Google Maps',days[0].route):section===2?'Кируна → Абиску → Нарвик · 3 ч 15 мин в автобусе':days.reduce((a,d)=>a+d.km,0)+' км · '+(section===1?'Лулео → Кируна, далее автобус до Абиску':section===3?'Нарвик → аэропорт Тромсё':'Лулео → Тромсё')
}
function detail(d){return ('День '+(1+d.i))+' · '+(d.km?d.km+' км на авто':'Без машины')+(d.i===5||d.i===6?' · автобус':'')+(d.i===8?' · паром':'')}
function plan(n){
 section=n
 const [,start,end]=sections[n]
 document.querySelectorAll('.tabs button').forEach((el,j)=>el.setAttribute('aria-pressed',j===n))
 $('#days').innerHTML=stages.slice(start,end).map(d=>`<details id="day${d.i}"><summary><span>День ${d.i+1}</span>${d.title}</summary>
 <div class="info">${detail(d)}</div>${d.pic?card(d.pic):''}
 <p>${d.body}</p><p>${link(d.label,d.url)}${d.i===5?' · '+link('Ночлег в Абиску',stf):d.i===6?' · '+link('Автобус',bus):d.i===7?' · '+link('Канатная дорога',official.narvik):''}</p>
 ${d.night?'<b>Ночлег · </b>'+link(d.night,'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(d.night.startsWith('STF')?d.night:'Hotels '+d.night)):''}
 <div class="actions"><button class="show">На карте</button>${link('Google Maps',d.route)}</div></details>`).join('')
 const group=document.querySelectorAll('#days details')
 group.forEach((el,j)=>{
  el.ontoggle=()=>{
   if(!el.isConnected)return
   if(el.open){group.forEach(other=>{if(other!==el)other.open=false});draw(start+j)}
   else if(!$('#days details[open]'))draw()
  }
  el.querySelector('.show').onclick=()=>{draw(start+j);$('#map').scrollIntoView({block:'center'})}
 })
 draw()
}
$('.tabs').innerHTML=sections.map(([title],i)=>'<button onclick="plan('+i+')">'+title+'</button>').join('')
$('#reset').onclick=()=>plan(0)
$('.stats').innerHTML=[[1,'14 дней','13 ночей'],[5,'2 страны','Швеция и Норвегия'],[6,'1 082 км','571 + 511 км'],[7,'Лето','Сезон поездки']].map(([i,v,t])=>'<div class="stat">'+icon(i)+'<div><b>'+v+'</b><small>'+t+'</small></div></div>').join('')
$('#summary').textContent='Лулео → Кируна на первой машине. В Абиску и Нарвик на автобусе с ночёвкой в парке. Из Нарвика до Тромсё на второй машине. Выберите день, чтобы увидеть его на карте.'
$('#islandDates').textContent='Дни 10–13 · Две ночи в Эрсфьордботне и две на Соммарёе. Для поездки на 12-й день смотрите точки 2–5, для утренней прогулки на 13-й день — 6 и 7.'
Object.assign(resources,{
 'Аэропорты и аренда':[['Лулео · LLA',airLinks.LLA],['Кируна · KRN',airLinks.KRN],['Тромсё · TOS',airLinks.TOS],['SIXT · Лулео',sixt],['Avis · Нарвик',avis]],
 'Абиску и переезд в Нарвик':[['Best Arctic · расписание и билеты',bus],['STF Abisko Turiststation',stf],['Каньон Абиску',abisko]],
 'Норвегия':[['Narvikfjellet',official.narvik],['Ледниковое озеро',official.lake],['Fjellheisen',fjell],['Горные тропы у Тромсё',official.iswalk]],
 'Дороги и переправы':[['Швеция · Trafikverket','https://www.trafikverket.se/'],['Норвегия · Vegvesen','https://www.vegvesen.no/trafikk'],['Паромы · Svipper',ferry],['Транспорт · Entur','https://entur.no/']]
})
$('#directory').innerHTML=Object.entries(resources).map(([title,items])=>'<details><summary>'+title+'</summary>'+items.map(x=>link(...x)).join('')+'</details>').join('')
$('#gallery').innerHTML=['jokk','aktse','delta','sarek','ab','narv2','lyngen','lake','kva','iswalk','isles','sunset'].map(card).join('')
$('#viewer').onclick=e=>{if(e.target.id==='viewer')e.target.close()}
hikes.push(['iswalk','Brosmetinden · над океаном','От дороги у Tromvik','Вершина 525 м','Открытый гребень','Полдня с дорогой','На фото побережье Квалёйи. От парковки на высоте около 300 м идите по тропе вдали от обрывов.',official.iswalk,'M'])
function trailDays(_,id){return ({A:[2,5],P:[3,4],B:[9],M:[11],OR:[13]})[id]||[13]}
plan(0)
renderHikes(stages)
setupIslands()
