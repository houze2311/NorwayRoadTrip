const official={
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
 'Квалёя и Соммарёй':[['Острова · Visit Tromsø',official.isles],['Фьорды Квалёи',official.kva],['Как добраться','https://www.visittromso.no/getting-around'],['Паром Брейвикейдет – Свенсбю','https://svipper.no/menu/travel/timetables-and-maps/ferry-routes/']],
 'Хельгеланд':[['Мраморная река',official.marble],['Торгхаттен',official.torghatten],['Маркволл и Skjæringen',official.peak],['Траверс Семи сестёр',official.sisters],['Переправы на Fv17','https://visithelgeland.com/en/places/vevelstad-plan-your-visit-and-book-now-visithelgeland-com/']],
 'Швеция':[['Кируна и окрестности',official.kiruna],['Йокмокк','https://www.jokkmokk.com/'],['Сарек · подъезды и Sitoälvsbron','https://www.sverigesnationalparker.se/en/parks/sarek-national-park/visit-the-park/getting-here'],['Карта Сарека','https://www.sverigesnationalparker.se/en/parks/sarek-national-park/map'],['Вершина Skierfe',official.skierfe],['STF Aktse · бронирование и лодка',official.aktse],['Laponia · мосты и тропы','https://laponia.nu/en/latest-information-within-the-world-heritage-site/'],['Laponia · правила','https://laponia.nu/en/how-to-behave-within-the-laponia-world-heritage-site/'],['Арьеплуг и Silvervägen',official.tour]],
 'Норвегия':[['Рогнан и долина Салтдал',official.saltdal],['Хамарёй',official.hamaroy],['Площадка у Стетинда',official.stetind],['Нарвик летом',official.narv2],['Канатная дорога Нарвика',official.narvik],['Люнгенские Альпы · подъезды',official.lyngen],['Blåisvatnet · парковка и тропа',official.lake],['Люнгстува · тропа к маяку',official.cape],['Шиботн · музей','https://www.visit-lyngenfjord.com/skibotn-market-place-nord-troms-museum']],
 'Финляндия':[['Саана и Килписъярви',official.saana],['Энонтекиё и Каресуванто','https://enontekiolapland.com/en/']],
 'Дороги и паромы':[['Швеция · Trafikverket','https://www.trafikverket.se/resa-och-trafik/trafikinformation/'],['Норвегия · Vegvesen','https://www.vegvesen.no/trafikk'],['Финляндия · Fintraffic','https://liikennetilanne.fintraffic.fi/?lang=en'],['Паром Drag — Kjøpsvik','https://www.reisnordland.no/rutetabeller-ferge'],['Паром Lyngseidet — Olderdalen','https://svipper.no/menu/travel/timetables-and-maps/ferry-routes/']],
 'Прогноз погоды':[['Швеция · SMHI','https://www.smhi.se/'],['Норвегия · Yr','https://www.yr.no/'],['Финляндия · FMI','https://en.ilmatieteenlaitos.fi/']]
}
function link(text,url){return '<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+text+'</a>'}
const photoURL=k=>'photos/'+k+'.jpg'
function showPhoto(k){
 const [title,country,credit,description]=locations[k]
 const dialog=document.querySelector('#viewer')
 dialog.querySelector('figure').innerHTML='<img src="'+photoURL(k)+'" alt="'+title+'"><figcaption><h3>'+title+' · '+country+'</h3><p>'+description+'</p>'+link('Фото · '+credit,official[k])+'</figcaption>'
 if(!dialog.open)dialog.showModal()
}
function card(k){
 const [title,country,credit]=locations[k]
 return '<div class="place"><button type="button" onclick="showPhoto(\''+k+'\')" aria-label="Увеличить · '+title+'"><img decoding="async" src="'+photoURL(k)+'" alt="'+title+'"><span>'+country+'</span><b>'+title+'</b></button>'+link(credit,official[k])+'</div>'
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
 if(d.row[3]==='kva')return card('kva')+card('isles')
 if(d.row[3]==='isles')return card('isles')+'<p>'+link(...resources['Квалёя и Соммарёй'][3])+'</p>'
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
