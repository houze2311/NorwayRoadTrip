const official={
 iswalk:'https://www.visittromso.no/5-easy-hikes',
 sunset:'https://www.sommaroy.no/activity-guide/hiking-in-the-area',
 isles:'https://www.visittromso.no/region/kvaloya-sommaroy',
 kva:'https://www.visittromso.no/fjord-tour-kvaloya-and-sommaroy',
 marble:'https://visithelgeland.com/en/trip/hiking-to-marmorslottet-the-marble-castle/',
 torghatten:'https://visithelgeland.com/en/trip/hiking-to-torghatten/',
 sisters:'https://visithelgeland.com/en/trip/a-hiking-adventure-the-seven-sisters-all-seven-peaks-all-at-once/',
 peak:'https://visithelgeland.com/no/trip/turbeskrivelse-de-syv-sostre-skjaeringen-og-tvillingan/',
 troll:'https://www.fjordnorway.com/en/inspiration/trollchurch-extraordinary-caves--a-magical-experience',
 "skierfe": "https://www.sverigesnationalparker.se/upptack-nationalparkerna/sarek-nationalpark/att-gora-i-parken/sevardheter/skierffe",
 "sarek": "https://www.sverigesnationalparker.se/en/parks/sarek-national-park/things-to-do",
 "aktse": "https://www.swedishtouristassociation.com/facilities/stf-aktse-mountain-cabin/",
 "stetind": "https://www.visitnarvik.com/en/norways-national-mountain-stetind",
 "narvik": "https://www.visitnarvik.com/en/gondola",
 "lake": "https://www.visit-lyngenfjord.com/activities/hiking/top-10-in-lyngen/bl%C3%A5isvatnet",
 "cape": "https://www.visit-lyngenfjord.com/activities/hiking/top-10-in-Lyngen/Lyngstuva",
 "lyngen": "https://www.visit-lyngenfjord.com/travel-info/travel-to-Lyngenfjord",
 "saana": "https://www.luontoon.fi/en/destinations/saana-and-kilpisjarvi",
 "hamaroy": "https://visitbodo.com/en/destination/hamaroy/",
 "saltdal": "https://visitbodo.com/en/guide/road-trips-in-nordland/road-trip-along-the-cultural-route-bodo-saltdal-beiarn-misvaer/",
 "jokk": "https://www.jokkmokk.se/",
 "kiruna": "https://kirunalapland.se/en/",
 "arj": "https://www.arjeplog.se/",
 "delta": "https://www.swedishtouristassociation.com/facilities/stf-aktse-mountain-cabin/",
 "narv2": "https://www.visitnarvik.com/en/summer",
 "tour": "https://arjeplog.se/uppleva-och-gora/turism-att-besoka-kommunen/"
}
const airLinks={
 KRN:'https://www.swedavia.com/kiruna/',EVE:'https://www.avinor.no/en/airport/Harstad-Narvik/info/public-transportation/',
 TOS:'https://www.avinor.no/en/airport/tromso/',BOO:'https://www.avinor.no/en/airport/bodo/',
 GEV:'https://gallivare.se/lapland-airport/lapland-airport-gallivare-flygplats/boka',AJR:'https://arvidsjaurairport.se/?lang=en',LLA:'https://www.swedavia.com/lulea/',RVN:'https://www.finavia.fi/en/airports/rovaniemi'
}
const locations={
 sunset:['Хоя в вечернем свете','Соммарёй','Sommarøy Arctic Hotel','Характерный силуэт острова Хоя виден с пляжа Steinsvika. Чтобы полюбоваться им с берега, не нужна лодка.'],
 iswalk:['Вечер на Квалёе','Норвегия','Rebecca Skoog · Visit Tromsø','Вид с гор Квалёи в летнем свете. Точный обзор с тропы зависит от выбранного склона.'],
 isles:['Соммарёй','Норвегия','Vegard Stien · Visit Tromsø','Белый песок, бирюзовые бухты и силуэт горы Хоя. На остров ведёт мост с Квалёи.'],
 kva:['Квалёя','Норвегия','Tromsø Accessible Tours · Visit Tromsø','Врезанные в берег фьорды и скалистые склоны к западу от Тромсё. Заезд в Эрсфьордботн по пути на Соммарёй.'],
 marble:['Marmorslottet','Норвегия','Kristoffer Møllevik · Visit Helgeland','У реки Гломога вода выточила чаши и арки в светлом мраморе. Держитесь вдали от мокрой кромки берега.'],
 torghatten:['Торгхаттен','Норвегия','Kristoffer Møllevik · Visit Helgeland','Внутри скалы — естественный тоннель длиной 160 м. На выходе открывается вид на острова Хельгеланда.'],
 sisters:['Семь сестёр','Норвегия','Kristoffer Møllevik · Visit Helgeland','Весь массив с парома на Херёй. Это отдельная морская прогулка, она не входит в автомобильное кольцо.'],
 peak:['Панорама с хребта','Норвегия','Simon Fossheim · Visit Helgeland','Вид в сторону вершин Твиллинган. От парковки Маркволл можно выбрать подъём на Skjæringen.'],
 troll:['Троллькирка у Молде','Западная Норвегия','Oddgeir Visnes / TIBE · Fjord Norway','Водопад в мраморном гроте. Отдельная вылазка для поездки по западной Норвегии, далеко от северного кольца.'],
 jokk:['Йокмокк','Швеция','Jokkmokks kommun','Здесь удобно пополнить запасы перед тремя днями в горах. Вечером пройдитесь у озера Талватис.'],
 aktse:['Актсе','Швеция','Svenska Turistföreningen','Две ночи в горном домике. От моста Sitoälvsbron около 16 км пешком или 10 км с заранее заказанной лодкой.'],
 delta:['Дельта Рападален','Швеция','Svenska Turistföreningen','С высоты Skierfe видны рукава реки и гора Наммаш. Для панорамы важна хорошая видимость.'],
 sarek:['Национальный парк Сарек','Швеция','Peter Westrup / Johner · Sveriges nationalparker','За пределами знакомого подхода от Актсе мало размеченных троп. Снимок показывает ландшафт парка.'],
 arj:['Арьеплуг','Швеция','Arjeplogs kommun','Озёра вдоль Серебряной дороги. Удобное место для обеда до перевала Граддис.'],
 saltdal:['Долина Салтдал','Норвегия','Vilhelm Thilesen · Visit Bodø','После пересечения границы дорога идёт вдоль реки к фьорду и Рогнану.'],
 hamaroy:['Хамарёй · Транёй','Норвегия','Karoline O. A. Pettersen · Visit Bodø','Маяк Транёй — дополнительный выезд с E6. Его стоит оставить для длинной версии с ночёвкой в Иннхавете.'],
 stetind:['Стетинд','Норвегия','Pål Jakobsen · Visit Narvik','У дороги 827 есть площадка у подножия гранитной вершины. Для вида на гору достаточно остановки у фьорда.'],
 narv2:['Регион Нарвика','Норвегия','Michael Ulriksen · Visit Narvik','В ясный день можно подняться из города на канатной дороге и посмотреть на Офот-фьорд.'],
 lake:['Озеро Blåisvatnet','Норвегия','Lyngen Experience · Visit Lyngenfjord','Около 8 км туда и обратно. За последней россыпью валунов открывается озеро у ледника.'],
 cape:['Мыс Люнгстува','Норвегия','Petr Pavlíček · Visit Lyngenfjord','От Руссельва тропа тянется вдоль берега к маяку. Выделите день в версии на 11 или 12 дней.'],
 lyngen:['Люнгён-фьорд','Норвегия','Frida Xiang / Magy Media · Visit Lyngenfjord','С воды хорошо видны оба берега. Можно пересечь фьорд на пароме или объехать его через Отерен.'],
 saana:['Килписъярви и Саана','Финляндия','Michael Bankare · Luontoon','Вечерняя остановка у озера за финской границей. На другой стороне озера видны горы Швеции.']
}
const resources={
 'Квалёя и Соммарёй':[['Острова · Visit Tromsø',official.isles],['Фьорды Квалёи',official.kva],['Как добраться','https://www.visittromso.no/getting-around'],['Паром Брейвикейдет – Свенсбю','https://svipper.no/menu/travel/timetables-and-maps/ferry-routes/'],['Катт-фьорд и побережье','https://www.visittromso.no/fjord-photo-tour'],['Прогулки по Соммарёю',official.sunset],['Hillesøytoppen · Visit Tromsø',official.iswalk],['Карта подъёма на Хиллесёй','https://ut.no/turforslag/1114368/topptur-til-hillesya']],
 'Хельгеланд':[['Мраморная река',official.marble],['Торгхаттен',official.torghatten],['Маркволл и Skjæringen',official.peak],['Траверс Семи сестёр',official.sisters],['Переправы на Fv17','https://visithelgeland.com/en/places/vevelstad-plan-your-visit-and-book-now-visithelgeland-com/']],
 'Швеция':[['Кируна и окрестности',official.kiruna],['Йокмокк','https://www.jokkmokk.com/'],['Сарек · подъезды и Sitoälvsbron','https://www.sverigesnationalparker.se/en/parks/sarek-national-park/visit-the-park/getting-here'],['Карта Сарека','https://www.sverigesnationalparker.se/en/parks/sarek-national-park/map'],['Вершина Skierfe',official.skierfe],['STF Aktse · бронирование и лодка',official.aktse],['Laponia · мосты и тропы','https://laponia.nu/en/latest-information-within-the-world-heritage-site/'],['Laponia · правила','https://laponia.nu/en/how-to-behave-within-the-laponia-world-heritage-site/'],['Арьеплуг и Silvervägen',official.tour]],
 'Норвегия':[['Рогнан и долина Салтдал',official.saltdal],['Хамарёй',official.hamaroy],['Площадка у Стетинда',official.stetind],['Нарвик летом',official.narv2],['Канатная дорога Нарвика',official.narvik],['Люнгенские Альпы · подъезды',official.lyngen],['Blåisvatnet · парковка и тропа',official.lake],['Люнгстува · тропа к маяку',official.cape],['Шиботн · музей','https://www.visit-lyngenfjord.com/skibotn-market-place-nord-troms-museum']],
 'Финляндия':[['Саана и Килписъярви',official.saana],['Энонтекиё и Каресуванто','https://enontekiolapland.com/en/']],
 'Дороги и паромы':[['Швеция · Trafikverket','https://www.trafikverket.se/resa-och-trafik/trafikinformation/'],['Норвегия · Vegvesen','https://www.vegvesen.no/trafikk'],['Финляндия · Fintraffic','https://liikennetilanne.fintraffic.fi/?lang=en'],['Паром Drag — Kjøpsvik','https://www.reisnordland.no/rutetabeller-ferge'],['Паром Lyngseidet — Olderdalen','https://svipper.no/menu/travel/timetables-and-maps/ferry-routes/']],
 'Прогноз погоды':[['Швеция · SMHI','https://www.smhi.se/'],['Норвегия · Yr','https://www.yr.no/'],['Финляндия · FMI','https://en.ilmatieteenlaitos.fi/']]
}
function link(text,url){return '<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+text+'</a>'}
const photoURL=k=>'photos/'+k+'.jpg'
const albums={
 sunset:['isles','10103822','10103824'],iswalk:['9261960','som','10103825'],
 isles:['10103822','10103824','som','sunset'],kva:['10103825','9261983','9261993','iswalk'],
 marble:['marble1','marble2','marble3'],torghatten:['torghatten6','torghatten8','torghatten9'],
 sisters:['sisters4','sisters3','sisters1','peak'],peak:['sisters6','sisters2','sisters3','sisters'],
 troll:['troll12','troll13'],jokk:['jokk3','jokk0'],aktse:['8087222','8087223','delta'],
 delta:['8087222','sarek','aktse'],sarek:['delta','8311110','8087222'],
 arj:['arj1','arj2'],saltdal:['saltdal2','saltdal9','saltdal5'],hamaroy:['hamaroy2','hamaroy3'],
 stetind:['4140740','3068636'],narv2:['narv22','narv26','narv29'],
 lake:['lake7','lyngen8'],cape:['pdf13','lyngen8','lyngen'],lyngen:['lyngen7','lyngen8','cape'],
 saana:['saana0','saana2','saana4']
}
// Additional frames inherit the official page and credit unless overridden.
const frames={
 10103822:['Прогулка вдоль берега Соммарёя','kva'],
 10103824:['Горы по дороге на Соммарёй','kva'],
 10103825:['Смотровая площадка на Квалёе','kva'],
 som:['На тропе в окрестностях Соммарёя','sunset'],
 9261960:['Осень в горах у Тромсё','fjord'],
 9261983:['Фьорды в окрестностях Тромсё','fjord'],
 9261993:['Каменистый берег у Тромсё','fjord'],
 marble1:['Мраморное русло Гломоги','marble'],
 marble2:['Каменные чаши с высоты','marble'],
 marble3:['Гладкие стенки мраморной чаши','marble','Visit Helgeland'],
 torghatten6:['Ступени на тропе к тоннелю','torghatten'],
 torghatten8:['Острова в просвете скалы','torghatten'],
 torghatten9:['Вид с вершины Торгхаттена · отдельный подъём','torghatten'],
 sisters1:['Закат с хребта','sisters','Thomas Schei · Visit Helgeland'],
 sisters2:['Заснеженные склоны Семи сестёр','sisters','Thea Markussen · Visit Helgeland'],
 sisters3:['Острова Хельгеланда с высоты','sisters','Thea Markussen · Visit Helgeland'],
 sisters4:['Берег у подножия массива','sisters','Thea Markussen · Visit Helgeland'],
 sisters6:['Каменистая тропа на хребте','sisters','Thea Markussen · Visit Helgeland'],
 troll12:['Тропа к пещерам','troll'],troll13:['Ручей на подходе к Троллькирке','troll'],
 jokk3:['Деталь саамского костюма','jokk'],jokk0:['Падьеланта · горы на западе коммуны Йокмокк','jokk'],
 8087222:['Вид из Актсе в сторону Сарека','aktse'],8087223:['Кухня в домике STF Aktse','aktse'],
 8311110:['Зимний пейзаж в районе Актсе','aktse'],
 arj1:['Арьеплуг и озёра с высоты','arj'],arj2:['Музей серебра у воды','tour','Arjeplogs kommun'],
 saltdal2:['Деревянные дома Салтдала','saltdal','Karoline O. A. Pettersen · Visit Bodø'],
 saltdal5:['Выставка в Салтдале','saltdal','Karoline O. A. Pettersen · Visit Bodø'],
 saltdal9:['Лодки на берегу Салтдала','saltdal','Goran Milovanovic · Visit Bodø'],
 hamaroy2:['Веломаршрут по региону Стейген и Хамарёй','hamaroy','Kontrafei Media · Visit Bodø'],
 hamaroy3:['Дорожка к маяку Транёй','hamaroy','Visit Bodø'],
 4140740:['Осень у подножия Стетинда','stetind'],3068636:['Зимний вид на массив','stetind','Visit Narvik'],
 narv22:['Историческая тропа Rallarveien','narv2','Visit Narvik'],
 narv26:['Скалы Verdenssvaet у Эфьорда','narv2','Visit Narvik'],
 narv29:['Полуночное солнце в регионе Нарвика','narv2','Visit Narvik'],
 lake7:['Осень на берегу Blåisvatnet','lake','Petr Pavlíček · Visit Lyngenfjord'],
 pdf13:['Маяк и домик на мысе Люнгстува','book','Marie Angelsen · Visit Lyngenfjord'],
 lyngen7:['Посадка на паром в Люнгсейдете','lyngen','Visit Lyngenfjord'],
 lyngen8:['Люнгсейдет и горы полуострова Люнген','lyngen','Jan R. Olsen · Visit Lyngenfjord'],
 saana0:['Саана со стороны озера Цахкалъярви','saana','Maarit Kyöstilä · Luontoon'],
 saana2:['Саана и озеро Саанаярви','saana','Tiia Lepistö · Luontoon'],
 saana4:['Летняя тропа на Саану','saana','Terhi Tuovinen / Metsähallitus · Luontoon']
}
official.book='https://www.visit-lyngenfjord.com/sites/cb_visitlyngenfjord/files/2022-07/Travelguide_Lyngenfjord_2022.pdf#page=23'
official.fjord='https://www.visittromso.no/fjord-photo-tour'
function frameInfo(id){
 const [caption,source,author]=frames[id]||[locations[id][0],id]
 return [caption,author||(source==='fjord'?'NorthernShots Tours · Visit Tromsø':locations[source][2]),official[source]]
}
function showPhoto(k){
 const [title,, ,description]=locations[k], ids=[k,...albums[k]]
 const dialog=document.querySelector('#viewer'),figure=dialog.querySelector('figure')
 figure.innerHTML='<div class="frame"><img alt=""><button aria-label="Предыдущий снимок">‹</button><button aria-label="Следующий снимок">›</button></div>'+
 '<div class="thumbs">'+ids.map(id=>'<button aria-label="'+frameInfo(id)[0]+'"><img alt="" src="'+photoURL(id)+'"></button>').join('')+'</div>'+
 '<figcaption><strong aria-live="polite"></strong><p>'+title+' · '+description+'</p><div></div></figcaption>'
 const main=figure.querySelector('.frame img'),thumbs=figure.querySelectorAll('.thumbs button')
 let current=0,start
 function render(i){
  current=(i+ids.length)%ids.length
  const id=ids[current],[caption,credit,url]=frameInfo(id)
  main.src=photoURL(id)
  main.alt=caption
  figure.querySelector('strong').textContent=(current+1)+' / '+ids.length+' · '+caption
  figure.querySelector('figcaption div').innerHTML=link('Фото · '+credit,url)
  thumbs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===current)))
 }
 thumbs.forEach((b,i)=>b.onclick=()=>render(i))
 figure.querySelectorAll('.frame button').forEach((b,i)=>b.onclick=()=>render(current+(i?1:-1)))
 dialog.onkeydown=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();render(current+(e.key==='ArrowRight'?1:-1))}
 }
 main.ontouchstart=e=>start=e.touches.length===1?e.touches[0]:null
 main.ontouchend=e=>{
  if(!start)return
  const end=e.changedTouches[0],dx=end.clientX-start.clientX
  if(Math.abs(dx)>Math.max(45,Math.abs(end.clientY-start.clientY)))render(current+(dx<0?1:-1))
  start=null
 }
 render(0)
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
function card(k){
 const [title,country,credit]=locations[k]
 return '<div class="place"><button type="button" onclick="showPhoto(\''+k+'\')" aria-label="Открыть галерею · '+title+'"><img decoding="async" src="'+photoURL(k)+'" alt="'+title+'"><small class="photoCount">'+(albums[k].length+1)+' фото</small><span>'+country+'</span><b>'+title+'</b></button>'+link(credit,official[k])+'</div>'
}
function setupGuide(){
 resources['Аэропорты']=Object.entries(airLinks).map(([id,url])=>[id+' · '+airports[id][0],url])
 $('#directory').innerHTML=Object.entries(resources).map(([title,items])=>'<details><summary>'+title+'</summary>'+items.map(x=>link(...x)).join('')+'</details>').join('')
 $('#gallery').innerHTML=Object.keys(locations).map(card).join('')
 $('#viewer').onclick=e=>{if(e.target.id==='viewer')e.target.close()}
}
function stageGuide(d){
 const airportId=d.ids.find(k=>airLinks[k])
 if(airportId)return '<p>'+link('Официальный сайт · '+airportId,airLinks[airportId])+'</p>'
 if(d.row[3]==='kva')return '<p><a href="#islands">Пять остановок до ночёвки · карта</a></p>'+card('kva')+card('isles')
 if(d.row[3]==='isles')return '<p><a href="#islands">Сравнить Ørnfløya и Hillesøytoppen</a></p>'+card('isles')+'<p>'+link(...resources['Квалёя и Соммарёй'][3])+'</p>'
 if(d.row[3]==='torghatten')return card('torghatten')+'<p>'+link('Расписание обоих паромов',resources['Дороги и паромы'][3][1])+'</p>'
 if(['peak','marble'].includes(d.row[3]))return card(d.row[3])
 if(d.ids[0]==='ST'||(d.ids[0]==='J'&&d.ids.includes('ST')))return '<p>'+link('Швеция · дорожная обстановка',resources['Дороги и паромы'][0][1])+'</p>'
 const key={K:'jokk',J:d.ids.includes('V')?'arj':'aktse',A:d.ids.includes('P')?'delta':'sarek',R:d.ids.includes('C')?'stetind':'hamaroy',I:'stetind',N:'narv2',L:d.ids.includes('B')?'lake':d.ids.includes('U')?'cape':'lyngen',F:'saana'}[d.ids[0]]
 const extra={delta:[resources['Швеция'][4]],arj:[resources['Норвегия'][0]],stetind:[resources['Дороги и паромы'][3]],narv2:[resources['Норвегия'][4]],lyngen:[resources['Дороги и паромы'][4],resources['Финляндия'][0]]}
 return card(key)+(extra[key]||[]).map(x=>'<p>'+link(...x)+'</p>').join('')
}
const hikes=[
 ['isles','Ørnfløya · вид на Соммарёй','≈2,4 км','Набор ≈155 м','Лёгкий','2–3 ч с остановками','Старт на Квалёе со стороны Brensholmvegen. С гребня видно архипелаг и мост. На фото берег Соммарёя. Парковка небольшая, перед выходом сверьтесь с рейсом парома.','https://www.earthtrekkers.com/ornfloya-hike-sommaroy-norway/','OR'],
 ['aktse','Подход к Актсе','10 или 16 км в одну сторону','Домик ≈560 м','Средний','Полдня','С лодкой около 10 км пешком. На обратном пути повторите переход. Виды на озеро открываются ближе к домику.',official.aktse,'A'],
 ['delta','Skierfe · панорама Рападален','≈16 км','Вершина 1 179 м · набор ≈840 м','Сложный','6–8 ч','Дельта с вершины. В тумане не подходите к краю обрыва.','https://storm.ski/guidebooks/sweden-norway-lapland-kungsleden-sarek-jamtland-essential-day-hikes','P'],
 ['marble','Marmorslottet · мраморная река','2,4 км','Набор ≈50 м в одну сторону','Сложный','40–80 мин ходьбы','Светлые чаши над бурной водой. Крутой спуск скользит после дождя. Дроны запрещены.',official.marble,'MA'],
 ['torghatten','Торгхаттен · тоннель','2,8 км по кругу','Набор ≈100 м','Лёгкий','1–2 ч','С юго-западного выхода видны острова. Вернитесь вдоль берега.','https://visithelgeland.com/no/trip/turbeskrivelse-torghatten/','TO'],
 ['peak','Семь сестёр · Skjæringen','≈9–12 км','Вершина 1 037 м','Средний по местной шкале','6–8 ч с запасом','Подъём из Маркволла. С гребня видны скалы Твиллинган и острова. Запланируйте полный день с учётом дороги.',official.peak,'SY'],
 ['lake','Озеро Blåisvatnet','8 км','Высшая точка 189 м','Средний','≈3 ч','Лучший вид на ледник открывается с каменистого берега. Последний участок проходит по валунам.',official.lake,'B'],
 ['cape','Люнгстува · тропа к маяку','6 км','Высшая точка 90 м','Лёгкий','2–3 ч','От Руссельва вдоль моря до северного края полуострова. Включено в варианты с двумя днями в Альпах.',official.cape,'U'],
 ['sunset','Hillesøytoppen · остров Хиллесёй','≈1,4 км туда и обратно','Вершина 210 м · набор ≈204 м','Короткий, крутой','Около 2 ч','Альтернатива Ørnfløya. От дома общины вверх по прямой тропе и обратно. В начале крутой склон с верёвкой. Сверху видны Сеня и Хоя. На фото Хоя с берега.','https://ut.no/turforslag/1114368/topptur-til-hillesya'],
 ['sisters','Все семь вершин','24–27 км в одну сторону','Высота до 1 072 м · набор 2 500–3 000 м','Очень сложный','12–20 ч','Траверс с разными точками старта и финиша. Нужен отдельный день и транспорт обратно. На фото вид с моря.',official.sisters],
 ['torghatten','Торгхаттен · вершина','≈3 км','Набор ≈250 м','Сложный','1,5–3 ч','Отдельный крутой подъём с открытыми участками. Не входит в прогулку через тоннель, показанный на снимке.',official.torghatten],
 ['saana','Саана · над Килписъярви','≈8,6 км','Вершина 1 029 м','Сложный','4–6 ч','Панорама озера и шведских гор. Для восхождения добавьте полдня. На фото вид на саму гору.',official.saana],
 ['troll','Троллькирка · у Молде','≈6 км','Пещеры 484 м','Сложный','≈3 ч ходьбы','Западная Норвегия, вне северного кольца. Крутой подход к пещерам с водопадом. Нужен фонарь каждому.','https://www.fjordnorway.com/en/see-and-do/guided-bus-tour-and-hiking-to-trollkirka']
]
function trailDays(stages,key){
 return stages.flatMap((s,i)=>key&&s.ids.includes(key)&&!(key==='A'&&s.ids.includes('P'))?[i]:[])
}
function renderHikes(stages){
 const ordered=hikes.map(h=>[h,trailDays(stages,h[8])]).sort((a,b)=>(a[1][0]||99)-(b[1][0]||99))
 $('#trails').innerHTML=ordered.map(([[k,title,km,height,level,time,desc,url,id],ns])=>{
 const flag=ns.length?(ns.length===1?'День ':'Дни ')+ns.join(' и '):id?'Другой вариант маршрута':'Отдельный выход'
 return '<article>'+card(k)+'<div class="trail-info"><strong>'+flag+'</strong><h3>'+title+'</h3><dl>'+[['Дистанция',km],['Высота',height],['Сложность',level],['Время',time]].map(([key,val])=>'<dt>'+key+'</dt><dd>'+val+'</dd>').join('')+'</dl><p>'+desc+'</p>'+link('Описание тропы',url)+'</div></article>'
 }).join('')
}

const islandSpots=[
 ['Ersfjordbotn','Квалёя','20–30 мин',[69.6936,18.617],'С берега у посёлка посмотрите вдоль узкого Эрсфьорда. Крутые склоны обрамляют воду с двух сторон. Лучший первый кадр поездки по острову.'],
 ['Sjøtun · Kattfjorden','Квалёя','10–15 мин',[69.59429,18.28422],'Короткая пауза у воды по дороге 862. С общедоступного берега хорошо видны Катт-фьорд и горы напротив. Не заходите на рабочие причалы.'],
 ['Sandvika','Квалёя','30–45 мин',[69.61889,18.09284],'Светлый песок и бирюзовая вода перед поворотом на Соммарёй. В солнечный день здесь стоит задержаться. До пляжа пройдите пешком от парковки.'],
 ['Rørvikneset · Sommarøybrua','Квалёя','10–15 мин',[69.62167,18.05823],'С берега перед мостом видны пролив и изгиб дороги над водой. Если площадка занята, продолжайте движение. На мосту не останавливайтесь.'],
 ['Steinsvika','Соммарёй','30–60 мин',[69.63064,18.03073],'Мой выбор для вечерней прогулки. На горизонте виден остров Хоя с характерной скошенной вершиной. У пляжа нет своей парковки. Идите пешком от места ночлега, если живёте рядом.'],
 ['Ørnfløya','Квалёя','2–3 ч',[69.607944,18.070056],'Основной утренний хайк. С высоты видны Соммарёй, белые отмели и мост. От парковки Brensholmvegen около 2,4 км туда и обратно, набор 155 м. Лёгкий.'],
 ['Hillesøytoppen','Хиллесёй · рядом с Соммарёем','≈2 ч',[69.6396,17.9865],'Вместо Ørnfløya можно проехать по мосту на соседний остров. От дома общины до вершины 210 м и обратно около 1,4 км. Подъём крутой, в начале есть верёвка. Сверху видны Хоя и Сеня.']
]
function updateIslandDates(days){
 const a=days.findIndex(d=>d.row[3]==='kva'),b=days.findIndex(d=>d.row[3]==='isles')
 $('#islandDates').textContent=a<0?'Эти остановки есть в вариантах на 15 и 12 дней с островами.':('День '+a+' · пять остановок по пути из Нарвика на Соммарёй. День '+b+' · один из двух хайков перед паромом в Свенсбю.'+(a>b?' При старте в Тромсё кольцо начинается и заканчивается на Соммарёе.':''))
}
function setupIslands(){
 $('#islandPhotos').innerHTML=['kva','isles','sunset'].map(card).join('')
 const m=L.map('islandMap',{scrollWheelZoom:false,zoomSnap:.25,minZoom:7,maxZoom:15,preferCanvas:true,attributionControl:false})
 L.control.attribution({prefix:false}).addTo(m).addAttribution('Natural Earth · OSRM · © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>')
 land.forEach(path=>L.polygon(path,{interactive:false,weight:1,color:'#8aa59b',fillColor:'#f6f5ea',fillOpacity:1}).addTo(m))
 const coords=islandSpots.map(s=>s[3])
 const overview=()=>m.fitBounds(L.latLngBounds(coords),{padding:[36,40],animate:false})
 overview()
 for(const key of ['ER-SO','SO-OR'])L.polyline(roads[key][2],{weight:4,color:'#13695b',interactive:false}).addTo(m)
 const gmap=i=>'https://www.google.com/maps/search/?api=1&query='+coords[i].join(',')
 const list=$('#islandList')
 list.innerHTML=islandSpots.map(([name,area,time,pos,desc],i)=>(i===5?'<h3>Утром · выберите один подъём</h3>':'')+'<div class="stop"><button type="button"><b>'+(i+1)+'</b><span>'+name+'<small>'+area+' · '+time+'</small></span></button><p>'+desc+'</p>'+link(i<5?'Место в Google Maps':'Старт тропы в Google Maps',gmap(i))+'</div>').join('')
 const buttons=list.querySelectorAll('button')
 const markers=islandSpots.map(([name,,time,pos],i)=>L.marker(pos,{title:name,alt:name,icon:L.divIcon({className:'isPin',html:String(i+1),iconSize:[26,26]})}).addTo(m).on('click',()=>select(i)))
 function select(i){
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  markers.forEach((p,j)=>p.getElement().classList.toggle('chosen',i===j))
  if(i<0){overview();$('#spotInfo').textContent='Выберите номер на карте или название остановки.';return}
  const [name,,time,pos,desc]=islandSpots[i]
  const area=['kva','kva','kva','isles','sunset','iswalk','isles'][i]
  m.setView(pos,13,{animate:false})
  $('#spotInfo').innerHTML='<b>'+name+' · '+time+'</b><p>'+desc+'</p>'+link('Google Maps',gmap(i))+' <button class="areaPhotos" onclick="showPhoto(\''+area+'\')">Фото окрестностей</button>'
 }
 buttons.forEach((b,i)=>b.onclick=()=>{select(i);if(matchMedia('(max-width:940px)').matches)$('#islandMap').scrollIntoView({block:'start'})})
 $('#fullIsles').onclick=()=>select(-1)
 select(-1)
}
