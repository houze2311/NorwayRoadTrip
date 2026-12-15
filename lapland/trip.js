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
const pics=['isles','marble','delta','torghatten','sisters','peak','lake','stetind','narv2','saana'].map(k=>[k,locations[k][0]+', '+locations[k][1]])
let index=0
function slide(d){index=(index+d+pics.length)%pics.length;const [file,title]=pics[index];$('#photo').src=photoURL(file);$('#photo').alt=title;$('#label').innerHTML=icon(4)+link(title,official[file]);$('#count').textContent=String(index+1).padStart(2,'0')+'  /  '+pics.length}
slide(0)
const data=[
['Кируна — Йокмокк','Через Елливаре. Купите продукты для Актсе и заправьтесь до выезда в горы. Вечером прогуляйтесь у озера Талватис.','Йокмокк','Jokkmokk'],
['От машины к Актсе','Через Tjåmotis сверните к электростанции Seitevare и оставьте машину у моста Sitoälvsbron. Дальше около 10 км пешком и заказанная заранее лодка или 16 км пешком.','STF Aktse','Sitoälvsbron'],
['Сарек · вершина Skierfe','Выйдите утром налегке. На подъём и возвращение в домик отведите весь день. При хорошей видимости сверху видны дельта Рападален и гора Наммаш.','STF Aktse','Skierfe'],
['Актсе — Йокмокк','Вернитесь к мосту тем же путём. С лодкой пройдёте около 10 км, без лодки около 16 км. После перехода заберите машину и вернитесь к озеру.','Йокмокк','Jokkmokk'],
['Silvervägen · из Швеции к фьорду','Выезжайте рано. Через Арвидсъяур доберитесь до Арьеплуга. Оттуда следуйте по Серебряной дороге 95 через Граддис. На норвежской стороне трасса 77 выходит к E6. Поверните на север к Рогнану на берегу Салтдалс-фьорда. На этот переезд отведите весь день.','Рогнан','Rognan Norway'],
['Рогнан — Хамарёй','По E6 через Фёуске направляйтесь к полуострову Хамарёй. Остановитесь у воды в Иннхавете и переночуйте здесь перед паромом.','Иннхавет','Innhavet Norway'],
['Хамарёй — Стетинд — Нарвик','От Драга переправьтесь с машиной в Чёпсвик. По дороге 827 остановитесь на оборудованной площадке у подножия Стетинда. Гранитную вершину видно прямо от фьорда. Затем продолжайте по E6 до Нарвика.','Нарвик','Stetind rasteplass Norway'],
['Нарвик — Люнгенские Альпы','По E6 через Бардуфосс и Нордкьосботн доезжайте до Отера. Дальше по дороге 868 вдоль Люнгена к Люнгсейдету. Это день за рулём с остановками у воды.','Люнгсейдет','Lyngseidet'],
['Ледниковое озеро Blåisvatnet','Через Свенсбю направляйтесь к Sør-Lenangsbotn. От платной парковки пройдите к синему озеру под ледником и вернитесь обратно.','Люнгсейдет','Blåisvatnet parking'],
['К мысу Люнгстува','Доезжайте до Руссельва на севере полуострова. От конца дороги идите вдоль берега к маяку Lyngstuva. В ясную погоду отсюда видны острова за проливом.','Люнгсейдет','Russelv Lyngen'],
['Через фьорд в Финляндию','В Люнгсейдете садитесь на автопаром до Ольдердалена. На восточном берегу поезжайте по E6 на юг до Шиботна. По E8 поднимитесь от фьорда к финской границе и озеру Килписъярви. Вечером прогуляйтесь у подножия горы Саана.','Килписъярви','Kilpisjärvi Finland'],
['Килписъярви — Кируна','Следуйте по E8 до Каресуванто и по мосту пересеките границу со Швецией в Каресуандо. По E45 и E10 продолжайте до Кируны.','Кируна','Kiruna']]
const airports={
 KRN:['Кируна','Швеция','K'], EVE:['Эвенес / Нарвик','Норвегия','N'],
 TOS:['Тромсё','Норвегия','L'], BOO:['Будё','Норвегия','R'],
 GEV:['Елливаре','Швеция','J'], AJR:['Арвидсъяур','Швеция','J'],
 LLA:['Лулео','Швеция','J'], RVN:['Рованиеми','Финляндия','K']
}
const cities={ER:'Квалёя · Эрсфьорд',SO:'Соммарёй',OR:'Ørnfløya',SB:'Страумсбукта',BF:'Брейвикейдет',SV:'Свенсбю',ST:'Стуруман',HE:'Хемаван',MO:'Му-и-Рана',MA:'Marmorslottet',HA:'Хаттфьелльдал',BR:'Брённёйсунн',TO:'Торгхаттен',HN:'Хорн',AN:'Андалсвоген',VE:'Вевельстад',FO:'Форвик',TJ:'Тьётта',SY:'Семь сестёр',SA:'Саннесшёэн',K:'Кируна',J:'Йокмокк',S:'Мост',A:'Актсе',P:'Skierfe',R:'Рогнан',I:'Иннхавет',N:'Нарвик',L:'Люнгсейдет',F:'Килписъярви',B:'Парковка озера',U:'Руссельв',V:'Арвидсъяур',Q:'Каресуандо',D:'Драг',C:'Чёпсвик',O:'Ольдердален'}
const airport=$('#airport'),variant=$('#variant')
for(const [id,[name,country]] of Object.entries(airports))airport.add(new Option(id+' · '+name+' · '+country,id))
let lengthDays=15
const tour=$('#tour')
try{
 const prefs=JSON.parse(localStorage.lapland)
 if(airports[prefs.air])airport.value=prefs.air
 if(prefs.mode==='road')variant.value='road'
 if([10,11,12,14,15].includes(prefs.days))lengthDays=prefs.days
 if(prefs.version===4&&['classic','marble','coast','islands','shortIslands'].includes(prefs.tour))tour.value=prefs.tour
}catch{}
const requestedTour=new URLSearchParams(location.search).get('tour')
if(['coast','classic','marble','islands','shortIslands'].includes(requestedTour))tour.value=requestedTour
const map=L.map('atlas',{minZoom:4,maxZoom:14,scrollWheelZoom:false,preferCanvas:true,attributionControl:false,zoomSnap:.25})
L.control.attribution({prefix:false}).addTo(map).addAttribution('Natural Earth · OSRM · © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>')
land.forEach(path=>L.polygon(path,{interactive:false,weight:1,color:'#8aa59b',fillColor:'#f6f5ea',fillOpacity:1}).addTo(map))
const layer=L.layerGroup().addTo(map)
const sequences=['K J','J S A','A P A','A S J','J V R','R I','I D C N','N L','L B L','L U L','L O F','F Q K']
function segment(a,b){
 const direct=roads[a+'-'+b],rev=roads[b+'-'+a]
 let [km,min,line]=direct||rev||[0,0,[points[a],points[b]]]
 if(!direct&&rev)line=line.slice().reverse()
 if(a==='L'&&b==='O')min=40
 const mode=!direct&&!rev?'walk':a.length===3||b.length===3?'air':['LO','DC','HNAN','FOTJ','BFSV'].includes(a+b)?'ship':'car'
 return {a,b,km,min,line,mode}
}
function stage(row,path){
 const ids=path.split(' '),legs=ids.slice(1).map((b,i)=>segment(ids[i],b))
 const sum=k=>legs.reduce((s,l)=>s+l[k],0)
 const drive=ids.filter(id=>!['A','P'].includes(id))
 const link=drive.length<2?'https://www.google.com/maps/search/?api=1&query='+points.P.join(','):'https://www.google.com/maps/dir/'+drive.flatMap(id=>id==='ER'?['69.55768,18.81575',points[id].join(',')]:[points[id].join(',')]).join('/')+'/'
 return {row,ids,legs,km:sum('km'),min:legs.reduce((t,l)=>t+(l.mode==='ship'?0:l.min),0),link}
}
function build(air,n,road,route='classic'){
 const islands=route==='islands'||route==='shortIslands'
 if(islands)route=route==='islands'?'coast':'marble'
 const anchor=air==='TOS'&&islands?'SO':airports[air][2]
 const days=data.map((row,i)=>stage(row,sequences[i]))
 if(road)days[10]=stage(['Вдоль фьорда в Финляндию','Езжайте на юг по дороге 868 в Отерен, затем по E6 к Шиботну и по E8 к финской границе. Этот вариант обходится без парома в Ольдердален.','Килписъярви'],'L F')
 if(islands||route==='coast'||n===10)days.splice(9,1)
 if(n<12||route!=="classic")days.splice(5,2,stage(['Рогнан — Стетинд — Нарвик','Ранний выезд через Фёуске и Иннхавет к причалу в Драге. '+data[6][1],'Нарвик'],'R I D C N'))
 const marble=stage(['Marmorslottet — Рогнан','От Му-и-Раны около 45 км до парковки Fisktjønna. Последние километры по узкой дороге. Оставьте 1,5–2 часа на тропу и фото. На мраморе просят снимать обувь. Река бурная, ограждений нет. Затем возвращайтесь к E6 и через Полярный круг езжайте в Рогнан.','Рогнан','marble'],'MO MA R')
 if(route==='marble'){
  days.splice(4,1,stage(['Йокмокк — Хемаван','Длинный день за рулём. Из Арвидсъяура по E45 до Стурумана, затем по E12 вдоль озёр на северо-запад. Заправьтесь до горного участка.','Хемаван'],'J V ST HE'),
  stage(['Хемаван — Marmorslottet — Рогнан','По E12 пересеките границу и спуститесь в Му-и-Рану. '+marble.row[1],'Рогнан','marble'],'HE MO MA R'))
 }
 if(route==='coast'){
  days.splice(4,1,stage(['Йокмокк — Стуруман','Путь на юг через Арвидсъяур. Пополните запасы перед переездом через горы.','Стуруман'],'J V ST'),
   stage(['Стуруман — Брённёйсунн','Через Хаттфьелльдал и перевал Тусенфьеллет к морю. Проверьте расписания двух завтрашних паромов.','Брённёйсунн'],'ST HA BR'),
   stage(['Торгхаттен и дорога Fv17','Утром пройдите через скальный тоннель. Дальше две переправы на Fv17 — Horn – Andalsvågen и Forvik – Tjøtta. Время на паромы и очереди добавьте отдельно.','Саннесшёэн','torghatten'],'BR TO HN AN VE FO TJ SA'),
   stage(['Семь сестёр — Му-и-Рана','Начните рано от парковки Markvoll. При хорошей погоде выберите одну вершину Skjæringen, затем вернитесь к машине. Если облака низко, ограничьтесь видами с побережья. После прогулки около двух часов до Му-и-Раны.','Му-и-Рана','peak'],'SA SY MO'),marble)
 }
 if(islands){
  const pos=days.findIndex(d=>d.ids.join(' ')==='N L')
  days.splice(pos,1,
   stage(['Квалёя — Соммарёй','Из Нарвика через Маланген и подводный тоннель Ryatunnelen на Квалёю. Остановитесь у Эрсфьорда в Ersfjordbotn. На дороге 862 сделайте остановки у Катт-фьорда в Sjøtun и на пляже Sandvika. От мыса Rørvikneset виден мост на Соммарёй. Вечером пройдите к пляжу Steinsvika с видом на гору Хоя.','Соммарёй','kva'],'N ER SO'),
   stage(['Ørnfløya — Люнгенские Альпы','Утром выберите один подъём. Основной вариант — вернуться по мосту на Квалёю. От небольшой парковки на Brensholmvegen поднимитесь на Ørnfløya ради панорамы Соммарёя. Затем по южному берегу через Страумсбукту и Тромсё к причалу Брейвикейдет. Паром до Свенсбю идёт около 20 минут. До Люнгсейдета останется 22 км.','Люнгсейдет','isles'],'SO OR SB BF SV L'))
 }
 const start=days.findIndex(d=>d.ids[0]===anchor)
 const base=cities[anchor]
 const transfer='Перегон в день перелёта. Заложите время на получение машины и дорогу до первой ночёвки.'
 return [stage([air+' — '+base,transfer,base],air+' '+anchor),...days.slice(start),...days.slice(0,start),stage([base+' — '+air,'Верните автомобиль в аэропорту вылета. При раннем рейсе перенесите этот перегон накануне и переночуйте у аэропорта.',''],anchor+' '+air)]
}
function duration(m){return (m>=60?Math.floor(m/60)+' ч ':'')+(m%60?m%60+' мин':'')}
function detail(d){return d.km?'≈ '+d.km+' км · '+duration(d.min)+(d.legs.some(l=>l.mode==='ship')?' за рулём + паромы отдельно':'')+(d.ids.includes('A')?' + подход к домику / мосту':''): '≈ 16 км пешком · 6–8 ч'}
let stages=[]
function draw(i=-1){
 layer.clearLayers()
 const visible=i<0?stages:[stages[i]],coords=[],keys=new Set()
 const colors={car:'#13695b',air:'#9c4a96',ship:'#2076c3',walk:'#d68204'}
 for(const d of visible){
  d.ids.forEach(id=>keys.add(id))
  for(const leg of d.legs){
   L.polyline(leg.line,{weight:4,color:colors[leg.mode],dashArray:leg.mode==='walk'?'5 7':null,interactive:false}).addTo(layer)
   coords.push(...leg.line)
  }
 }
 map.fitBounds(L.latLngBounds(coords),{padding:[32,30],maxZoom:12,animate:false})
 const boxes=[]
 for(const k of keys){
  const port=k.length===3
  const p=map.latLngToContainerPoint(points[k]),size=map.getSize()
  const label=port?'✈ '+k:cities[k]
  const marker=L.circleMarker(points[k],{radius:port?8:4,color:port?'#713769':'#193e39',fillColor:'#ffca58',fillOpacity:1,weight:2}).addTo(layer)
  const width=label.length*7+16
  const direction=p.x+width+14>size.x?'left':'right'
  const x=direction==='left'?p.x-width-10:p.x+10
  const permanent=port||(!boxes.some(b=>Math.abs(p.y-b.y)<24&&x<b.end&&x+width>b.x)&&(i>=0||!['D','B','C','U','O','S','SB','BF','SV','OR'].includes(k)))
  if(permanent)boxes.push({x,y:p.y,end:x+width})
  marker.bindTooltip(label,{permanent,direction,className:port?'pin port':'pin',opacity:1,offset:[direction==='left'?-4:4,0]})
  marker.on('click',()=>draw(stages.findIndex(d=>d.ids.includes(k))))
 }
 $('#caption').textContent=i<0?airport.value+' · '+airports[airport.value][0]:stages[i].row[0]
 $('#focus').innerHTML=i<0?'≈ '+stages.reduce((s,d)=>s+d.km,0).toLocaleString('ru')+' км с паромами и дорогой в аэропорт':detail(stages[i])+' · <a target="_blank" rel="noopener" href="'+stages[i].link+'">Google Maps</a>'
}
function plan(n){
 if(tour.value!=='classic')n=tour.value==='islands'?15:tour.value==='coast'?14:12
 else if(n>12)n=12
 lengthDays=n
 const air=airport.value,road=variant.value==='road'
 try{localStorage.lapland=JSON.stringify({version:4,air,tour:tour.value,days:n,mode:variant.value})}catch{}
 stages=build(air,n,road,tour.value)
 $('.intro p').textContent=n+' дней · '+(stages.some(d=>d.ids.includes('SO'))?(n===15?'Сарек, Хельгеланд, Квалёя, Соммарёй и Люнгенские Альпы.':'Сарек, мраморная река, Квалёя, Соммарёй и Люнгенские Альпы.'):'Кольцо по Швеции, Норвегии и Финляндии через Сарек и Люнгенские Альпы.')
 renderHikes(stages)
 updateIslandDates(stages)
 $('.tabs').innerHTML=tour.value!=='classic'?'<b>'+n+' дней без перелётов</b>':[10,11,12].map(k=>'<button aria-pressed="'+(k===n)+'" onclick="plan('+k+')">'+k+' дней</button>').join('')
 $('.stats').innerHTML=[[1,n+' дней','Без перелётов'],[5,'3 страны','Через Финляндию'],[6,air,'Старт и финиш'],[7,'Август','Сезон поездки']].map(([i,v,t])=>'<div class="stat">'+icon(i)+'<div><b>'+v+'</b><small>'+t+'</small></div></div>').join('')
 const d=stages[0]
 $('#summary').textContent='Первая и последняя ночёвка — '+d.row[2]+'. От аэропорта около '+d.km+' км ('+duration(d.min).trim()+'). Прилёт и вылет отдельно от '+n+' дней маршрута. '+(stages.some(d=>d.ids.includes('SO'))?'В программе острова Квалёя и Соммарёй с ночёвкой на Соммарёе. ':'')+(!stages.some(d=>d.ids.includes('U'))?'Один полный день в Альпах. ':'Два полных дня в Альпах. ')+(n===12&&tour.value==='classic'?'Ночёвка в Хамарёе. ':'Из Рогнана до Нарвика за один день. ')+(air==='RVN'?'Для длинных перегонов понадобится ранний прилёт и поздний вылет.':'')
 $('#days').innerHTML=stages.map((s,i)=>'<details><summary><span>'+(i===0?'Прилёт':i===n+1?'Вылет':'День '+i)+'</span>'+s.row[0]+'</summary><div class="info">'+detail(s)+'</div>'+stageGuide(s)+hikes.filter(h=>trailDays(stages,h[8]).includes(i)).map(h=>'<p class="info">'+[h[2],h[3],h[4],h[5]].join(' · ')+'</p>').join('')+'<p>'+s.row[1]+'</p>'+(s.row[2]?'<b>Ночлег · '+s.row[2]+'</b>':'')+'<div class="actions"><button class="show">На карте</button><a target="_blank" rel="noopener" href="'+s.link+'">Google Maps</a></div></details>').join('')
 document.querySelectorAll('#days details').forEach((el,i)=>{
  el.ontoggle=()=>{if(el.open){document.querySelectorAll('#days details[open]').forEach(o=>{if(o!==el)o.open=false});draw(i)}else if(!$('#days details[open]'))draw()}
  el.querySelector('.show').onclick=()=>{draw(i);$('#map').scrollIntoView({block:'center'})}
 })
 draw()
}
$('#reset').onclick=()=>{document.querySelectorAll('#days details[open]').forEach(el=>el.open=false);draw()}
airport.onchange=variant.onchange=()=>plan(lengthDays)
tour.onchange=()=>{if(location.protocol.startsWith('http'))history.replaceState(null,'','?tour='+tour.value+location.hash);plan(lengthDays)}
plan(lengthDays)
setupGuide()
setupIslands()
