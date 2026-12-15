const official={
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
 'Швеция':[['Кируна и окрестности',official.kiruna],['Йокмокк','https://www.jokkmokk.com/'],['Сарек · подъезды и Sitoälvsbron','https://www.sverigesnationalparker.se/en/parks/sarek-national-park/visit-the-park/getting-here'],['Карта Сарека','https://www.sverigesnationalparker.se/en/parks/sarek-national-park/map'],['Вершина Skierfe',official.skierfe],['STF Aktse · бронирование и лодка',official.aktse],['Laponia · мосты и тропы','https://laponia.nu/en/latest-information-within-the-world-heritage-site/'],['Laponia · правила','https://laponia.nu/en/how-to-behave-within-the-laponia-world-heritage-site/'],['Арьеплуг и Silvervägen',official.tour]],
 'Норвегия':[['Рогнан и долина Салтдал',official.saltdal],['Хамарёй',official.hamaroy],['Площадка у Стетинда',official.stetind],['Нарвик летом',official.narv2],['Канатная дорога Нарвика',official.narvik],['Люнгенские Альпы · подъезды',official.lyngen],['Blåisvatnet · парковка и тропа',official.lake],['Люнгстува · тропа к маяку',official.cape],['Шиботн · музей','https://www.visit-lyngenfjord.com/skibotn-market-place-nord-troms-museum']],
 'Финляндия':[['Саана и Килписъярви',official.saana],['Энонтекиё и Каресуванто','https://enontekiolapland.com/en/']],
 'Дороги и паромы':[['Швеция · Trafikverket','https://www.trafikverket.se/resa-och-trafik/trafikinformation/'],['Норвегия · Vegvesen','https://www.vegvesen.no/trafikk'],['Финляндия · Fintraffic','https://liikennetilanne.fintraffic.fi/?lang=en'],['Паром Drag — Kjøpsvik','https://www.reisnordland.no/rutetabeller-ferge'],['Паром Lyngseidet — Olderdalen','https://svipper.no/menu/travel/timetables-and-maps/ferry-routes/']],
 'Прогноз погоды':[['Швеция · SMHI','https://www.smhi.se/'],['Норвегия · Yr','https://www.yr.no/'],['Финляндия · FMI','https://en.ilmatieteenlaitos.fi/']]
}
function link(text,url){return '<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+text+'</a>'}
const officialPhotos={
  "sarek": "https://www.sverigesnationalparker.se/cdn-cgi/image/width=1200,quality=70,fit=cover,format=auto,height=630/536653/globalassets/sarek/bilder/1920x1080/sarek-sca4096-peter-westrup-johner-p3-1920x1080px.jpg",
  "aktse": "https://stfturist-lajka.imgix.net/v1/image/citybreak/8087225?w=732&h=586&fit=crop&crop=faces,focalpoint&auto=format&dpr=2",
  "lake": "https://www.visit-lyngenfjord.com/sites/cb_visitlyngenfjord/files/LyngenExperience%20-%20Bl%C3%A5isvatnet.jpg",
  "cape": "https://www.visit-lyngenfjord.com/sites/cb_visitlyngenfjord/files/web_028%20Hiking%20Lyngstuva%20Lyngen%20%C2%A9Petr%20Pavl%C3%AD%C4%8Dek-Visit%20Lyngenfjord.jpg",
  "stetind": "https://www.visitnarvik.com/sites/cb_visitnarvikweb/files/styles/slide_large/http/images.citybreak.com/4140739.jpeg.webp?itok=4SEz-kuf",
  "lyngen": "https://www.visit-lyngenfjord.com/sites/cb_visitlyngenfjord/files/web_VisitLyngenfjord_FRIDAXIANG_95483011-3.jpg",
  "hamaroy": "https://v.imgi.no/visitbodo-3271-93e69fa35bbf5bc283d0ea171452d3b5-1176x784/visitbodo_karolineoapettersen48.jpg",
  "saana": "https://luontoon-fi-cms-production.druid.fi/sites/default/files/2026-03/Sana_Kilpisjarvi_kyla_HERO_MichaelBankare.jpg",
  "jokk": "https://www.jokkmokk.se/media/yrwbt0wb/oversiktsbild-jokkmokk-sommar-1200x580px.webp",
  "delta": "https://stfturist-lajka.imgix.net/v1/image/citybreak/8087226?w=950&h=600&fit=crop&crop=faces,focalpoint&auto=format&dpr=2",
  "saltdal": "https://v.imgi.no/visitbodo-6177-2059106f3347cd344182cda95a22a134-1024x574/2022_05_saltdalselva-moter-lonsdalselva-og-junkerdalselva-foto-vilhelm-thilesen.jpg",
  "narv2": "https://www.visitnarvik.com/sites/cb_visitnarvikweb/files/styles/desktop_1440/public/Sommer-Hero--MichaelUlriksen.jpg.webp?itok=in_ZqJ0W",
  "arj": "https://arjeplog.se/wp-content/uploads/se/2024/11/galtisvy-aspect-ratio-1294-726.jpg"
}
const photoURL=k=>officialPhotos[k]
function showPhoto(k){
 const [title,country,credit,description]=locations[k]
 const dialog=document.querySelector('#viewer')
 dialog.querySelector('figure').innerHTML='<img src="'+photoURL(k)+'" alt="'+title+'"><figcaption><h3>'+title+' · '+country+'</h3><p>'+description+'</p>'+link('Фото · '+credit,official[k])+'</figcaption>'
 if(!dialog.open)dialog.showModal()
}
function card(k){
 const [title,country,credit]=locations[k]
 return '<div class="place"><button type="button" onclick="showPhoto(\''+k+'\')" aria-label="Увеличить · '+title+'"><img loading="lazy" src="'+photoURL(k)+'" alt="'+title+'"><span>'+country+'</span><b>'+title+'</b></button>'+link(credit,official[k])+'</div>'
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
 const key={K:'jokk',J:d.ids.includes('V')?'arj':'aktse',A:d.ids.includes('P')?'delta':'sarek',R:d.ids.includes('C')?'stetind':'hamaroy',I:'stetind',N:'narv2',L:d.ids.includes('B')?'lake':d.ids.includes('U')?'cape':'lyngen',F:'saana'}[d.ids[0]]
 const extra={delta:[resources['Швеция'][4]],arj:[resources['Норвегия'][0]],stetind:[resources['Дороги и паромы'][3]],narv2:[resources['Норвегия'][4]],lyngen:[resources['Дороги и паромы'][4],resources['Финляндия'][0]]}
 return card(key)+(extra[key]||[]).map(x=>'<p>'+link(...x)+'</p>').join('')
}
