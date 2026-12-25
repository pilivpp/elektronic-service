import { mkdirSync, writeFileSync } from 'node:fs'
import { business as b, services, devices, gallery, questions } from './data.mjs'

const output = new URL('../docs/', import.meta.url)
const locks = 'blokady-alkoholowe/'
const servicePath = s => `uslugi/${s.slug}/`
const sections = [
  ['', 'Oferta'], ['#jak-to-dziala', 'Jak to działa?'], ['dla-kierowcow/', 'Dla kierowców'],
  ['dla-firm/', 'Dla firm'], ['urzadzenia/', 'Urządzenia'], ['#faq', 'FAQ']
].map(([href, title])=>[locks+href, title])
const icons = {
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  back: 'M20 12H4m7-7-7 7 7 7',
  down: 'M12 4v16m-7-7 7 7 7-7',
  up: 'M12 20V4m-7 7 7-7 7 7',
  go: 'M5 19 19 5M6 5h13v13',
  chevron: 'm6 9 6 6 6-6',
  phone: 'M6.5 3.2 9 8.5a1.7 1.7 0 0 1-.34 1.9l-1.25 1.26c1.23 2.26 2.8 3.87 5.04 5.01l1.31-1.31a1.7 1.7 0 0 1 1.9-.33l5.06 2.31a1.5 1.5 0 0 1 .8 1.75l-.39 1.46a2.1 2.1 0 0 1-2.14 1.48A18.1 18.1 0 0 1 2 5.06a2.2 2.2 0 0 1 1.49-2.17l1.35-.41a1.38 1.38 0 0 1 1.66.72Z',
  pin: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  menu: 'M3 6h18M3 12h18M3 18h18',
  x: 'M5 5l14 14M19 5 5 19',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  check: 'm4 12 5 5L20 6',
  shield: 'M12 2c2 2 6 3.5 9 4 0 9-3 13-9 16-6-3-9-7-9-16 3-.5 7-2 9-4Zm-4 9 3 3 5-5',
  zoom: 'M16.5 16.5 22 22M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0M11 7v8M7 11h8'
}
const icon = name => `<svg class="icon ${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`
const dot = '<span class="dot">.</span>'
const heading = text => `<h2>${text}${dot}</h2>`
const label = text => `<div class="eyebrow"><i aria-hidden="true"></i>${text}</div>`
let page = ''
const root = () => '../'.repeat(page.split('/').length-1) || './'
const url = path => path.startsWith('#') || /^(tel:|mailto:|https:)/.test(path) ? path : root()+path
const asset = name => url(`assets/${name}`)
const photo = (name, alt='', eager=false) => `<img src="${asset(name+'.webp')}" alt="${alt}" ${eager?'fetchpriority="high"':'loading="lazy"'}>`
const link = (href, text, cls='') => `<a href="${url(href)}"${cls?` class="${cls}"`:''}${page===href?' aria-current="page"':''}>${text}</a>`
const action = (href, title, symbol='arrow', cls='') => link(href, `${title}${icon(symbol)}`, `btn ${cls}`.trim())
const more = (href,title) => link(href, `${title}${icon('arrow')}`, 'more')
const phone = (title=b.phone) => link('tel:'+b.tel, icon('phone')+title, 'btn phone-btn')
const mail = subject => 'mailto:'+b.email+'?subject='+encodeURIComponent(subject)
const logo = () => link('', `<img src="${asset('es.svg')}" width="69" height="38" alt=""><span>Elektronic<span>Service</span></span>`, 'brand')
const group = (name,items) => `<details class="nav-group">
  <summary>${name}${icon('chevron')}</summary><div class="submenu">${items.map(([path,text])=>link(path,text)).join('')}</div>
</details>`
function header() {
  const sub = page.startsWith(locks)
  return `<a class="skip" href="#tresc">Przejdź do treści</a>
  <header id="naglowek"><div class="wrap bar">
    ${logo()}
    <nav id="menu" aria-label="Menu główne">
    ${group('Usługi',[['uslugi/','Wszystkie usługi'],...services.map(s=>[servicePath(s),s.title])])}
    ${group('Blokady alkoholowe',[...sections,[locks+'#serwis','Serwis i kalibracja'],[locks+'urzadzenia/#koszty','Zakup i wynajem']])}
    ${link('realizacje/','Realizacje')}${link('o-nas/','O nas')}${link('kontakt/','Kontakt')}
    </nav>
    ${phone(`<span class="wide">${b.phone}</span><span class="narrow">Zadzwoń</span>`)}
    <button class="toggle" aria-controls="menu" aria-expanded="false" aria-label="Otwórz menu">${icon('menu')}${icon('x')}</button>
  </div>
  ${sub?`<div class="context"><div class="wrap"><button class="section-toggle" aria-controls="sekcje" aria-expanded="false">Blokady alkoholowe ${icon('chevron')}</button>
    <nav id="sekcje" aria-label="Blokady alkoholowe">${sections.map(([p,t])=>link(p,t)).join('')}</nav>
    ${link('kontakt/#montaz','Zapytaj o montaż'+icon('go'),'consult')}</div></div>`:''}</header>`
}
function footer(){
  return `<footer>
    <div class="wrap">
      ${page==='kontakt/'?'':`<div class="foot-cta"><div>${label('Kontakt z serwisem')}${heading('Umów wizytę')}</div><div class="actions">${phone()}${action('kontakt/','Kontakt i dojazd','go','outline')}</div></div>`}
      <div class="foot-info">${logo()}
      <div>${link(b.map, b.street+'<br>'+b.city+' '+icon('go'))}</div>
      <div>${link('tel:'+b.tel, b.phone)}<br>${link('mailto:'+b.email,b.email)}</div>
      <a href="#gora" aria-label="Wróć na górę" class="circle">${icon('up')}</a></div>
      <div class="legal">© ${new Date().getFullYear()} Elektronic-Service<span>Wersja testowa</span></div>
    </div></footer>`
}
function write(path, title, description, render){
  page=path
  const body=render()
  const folder=new URL(path,output)
  mkdirSync(folder,{recursive:true})
  const html = `<!doctype html>
<html lang="pl" id="gora">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="theme-color" content="#090c10">
  <meta name="description" content="${description}">
  <title>${title} | Elektronic-Service Komorniki</title>
  <link rel="icon" href="${asset('es.svg')}" type="image/svg+xml">
  <link rel="preload" href="${asset('manrope-latin-wght-normal.woff2')}" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${asset('site.css')}">
  <script defer src="${asset('site.js')}"></script>
</head>
<body class="${path?'inner':'home'}${path.startsWith(locks)?' interlock':''}">
${header()}<main id="tresc">${body}</main>${footer()}
</body></html>\n`
  writeFileSync(new URL('index.html',folder), html.replace(/[ \t]+$/gm,''))
}
const cards = (list=services.slice(0,4)) => `<div class="cards">${list.map(s=>link(servicePath(s),
  `${photo(s.photo)}<div><h3>${s.title}</h3>${icon('go')}</div>`, 'card')).join('')}</div>`
const slides = [
  ['samochod', 'Elektronika<br>samochodowa', 'Naprawiamy liczniki i moduły elektroniczne, diagnozujemy usterki oraz montujemy blokady alkoholowe.', '#uslugi','Poznaj usługi','down'],
  ['liczniki', 'Naprawa<br>liczników', 'Przywracamy podświetlenie, naprawiamy wyświetlacze i wskaźniki. Zanim zdecydujesz, poznasz koszt naprawy.',servicePath(services[0]),'Sprawdź zakres napraw','arrow'],
  ['pomiar','Blokady<br>alkoholowe','Dobieramy, montujemy i serwisujemy blokady do samochodów prywatnych, pojazdów firmowych i autobusów.',locks,'Zobacz ofertę','arrow']
]
function hero(){
  return `<section class="hero" aria-label="Oferta warsztatu" aria-roledescription="karuzela">
  <div class="scenes" aria-hidden="true">
    <picture><source media="(max-width: 700px)" srcset="${asset('reflektor.webp')}">${photo('samochod','',true)}</picture>
    ${slides.slice(1).map(([p])=>`<picture hidden>${photo(p)}</picture>`).join('')}
  </div>
  <div class="wrap hero-in">
    <div class="hero-main">
      ${link(b.map,icon('pin')+'Komorniki k. Poznania','location')}
      <div aria-live="polite" aria-atomic="true">${slides.map(([,title,desc,href,cta,symbol],i)=>`<div class="slide"${i?' hidden':''}>
      <${i?'h2':'h1'}>${title}${dot}</${i?'h2':'h1'}><p>${desc}</p>
      <div class="actions">${action(href,cta,symbol)}${i===0?link(locks,icon('shield')+'Blokady alkoholowe','btn outline'):action('kontakt/','Umów wizytę','go','outline')}</div>
    </div>`).join('')}</div>
    </div>
    <div class="hero-bottom">
      <div class="counter"><span>01</span><div class="track"><div></div></div>03</div>
      <div class="arrows"><button class="circle prev" aria-label="Poprzedni slajd">${icon('back')}</button><button class="circle next" aria-label="Następny slajd">${icon('arrow')}</button></div>
    </div>
  </div></section>`
}
function interlockPromo() {
  return `<section class="promo"><div class="wrap split">
    <div>${label('Montaż i serwis')}${heading('Blokady alkoholowe')}
    <p>Do auta osobowego, busa czy całej floty? Dobierzemy urządzenie, zamontujemy je w pojeździe i pokażemy, jak wykonać pomiar.</p>
    <div class="actions">${action(locks,'Poznaj ofertę')}${more(locks+'urzadzenia/','Porównaj urządzenia')}</div></div>
    <div class="product-art">${photo('autowatch','Autowatch 720TAB')}${photo('alcoforce','Interlock AF-i1')}${photo('lion','Lion DS-25')}</div>
  </div></section>`
}
write('','Elektronika samochodowa','Elektronika samochodowa w Komornikach pod Poznaniem. Diagnostyka, naprawa liczników i sterowników, kluczyki oraz montaż blokad alkoholowych.',()=>`
  ${hero()}
  <section class="wrap space offered" id="uslugi">
    <div class="section-head">${heading('Nasze usługi')}${more('uslugi/','Wszystkie usługi')}</div>
    ${cards()}
  </section>
  ${interlockPromo()}
  <section class="wrap space split"><div class="media">${photo('moduly','Praca z podzespołami elektronicznymi')}</div>
  <div>${label('O nas')}${heading('Serwis w Komornikach')}<p>Od zgaszonego wyświetlacza po problemy z rozruchem. Sprawdzamy, co kryje się za objawem, i omawiamy z Tobą zakres prac przed naprawą.</p>
  <div class="actions">${more('o-nas/','O warsztacie')}${more('realizacje/','Zobacz realizacje')}</div></div></section>`)
function intro(title, text, eyebrow, img, buttons=''){
  return `<section class="intro"><div class="wrap ${img?'split':''}"><div>
    ${label(eyebrow)}<h1>${title}${dot}</h1><p>${text}</p>${buttons?`<div class="actions">${buttons}</div>`:''}
  </div>${img?`<div class="media">${photo(img,'',true)}</div>`:''}</div></section>`
}
const list = items=>`<ul class="checks">${items.map(t=>`<li>${icon('check')}${t}</li>`).join('')}</ul>`
const block = (title,body,id='')=>`<div class="block"${id?` id="${id}"`:''}>${heading(title)}${body}</div>`
const inquire = () => action('kontakt/#montaz','Zapytaj o montaż','go')
const faq = () => `<section class="wrap space" id="faq">${label('FAQ')}${heading('Najczęstsze pytania')}
<div class="faq">${questions.map(([q,a])=>`<details><summary>${q}${icon('chevron')}</summary><p>${a}</p></details>`).join('')}</div></section>`
write('uslugi/','Usługi','Sprawdź ofertę napraw, diagnostyki, montażu i doposażania pojazdów w Komornikach.',()=>`
  ${intro('Nasze usługi','Wybierz obszar naprawy. Jeśli trudno określić źródło problemu, opisz nam objawy przez telefon.','Elektronic-Service','',phone())}
  <section class="wrap space">${cards()}<div class="other">${heading('Pozostałe usługi')}${list(services.at(-1).items)}${more(servicePath(services.at(-1)),'Szczegóły usług')}</div></section>${interlockPromo()}`)
for (const s of services) write(servicePath(s),s.title,s.intro,()=>`
  ${intro(s.title,s.intro,'Usługi serwisu',s.photo,action('kontakt/','Umów wizytę','go')+more('uslugi/','Wszystkie usługi'))}
  <section class="wrap space columns">
    ${block('Zakres prac',list(s.items)+`<p>${s.detail}</p>`)}
    ${block('Przed wizytą',`<p>${s.tip}</p>${phone()}`)}
  </section>`)
write(locks,'Blokady alkoholowe','Dobór, zakup, wynajem, montaż i kalibracja blokad alkoholowych do samochodów osobowych i flot w Komornikach pod Poznaniem.',()=>`
  ${intro('Blokady alkoholowe','Dobieramy urządzenia dla kierowców prywatnych i firm. W Komornikach zajmujemy się montażem, kalibracją i serwisem.','Komorniki k. Poznania','pomiar',inquire()+more(locks+'urzadzenia/','Zobacz urządzenia'))}
  <section class="wrap space columns">
    ${block('Dla kierowców','<p>Wybierz blokadę do własnego auta. Sprawdź, co przygotować przed montażem i o co zapytać przy wynajmie.</p>'+more(locks+'dla-kierowcow/','Oferta dla kierowców'))}
    ${block('Dla firm i flot','<p>Ustalmy sposób obsługi pojazdów, z których korzysta wielu kierowców, oraz terminy montażu i serwisu.</p>'+more(locks+'dla-firm/','Oferta dla firm'))}
  </section>
  <section class="soft" id="jak-to-dziala"><div class="wrap space">${heading('Jak działa blokada?')}
  <ol class="steps">${[
    ['Przygotowanie','Po włączeniu zapłonu poczekaj na sygnał gotowości urządzenia. Załóż czysty ustnik.'],
    ['Pomiar','Wdmuchaj powietrze zgodnie z komunikatami na wyświetlaczu. Czujnik sprawdzi zawartość alkoholu w próbce.'],
    ['Rozruch','Sterownik umożliwi rozruch, gdy urządzenie zaakceptuje wynik. Jeśli test się nie powiedzie, rozruch pozostanie zablokowany.']
  ].map(([t,d],i)=>`<li><b>0${i+1}</b><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
  ${more('realizacje/','Zobacz przykłady montażu')}</div></section>
  <section class="wrap space split" id="serwis"><div class="media">${photo('uchwyt','Autowatch w kabinie pojazdu')}</div><div>
    ${heading('Serwis i kalibracja')}<p>Zadzwoń z wyprzedzeniem. Podaj model blokady, datę poprzedniej kalibracji oraz komunikat, który widzisz na ekranie. Potwierdzimy termin i zakres obsługi.</p>
    ${phone()}</div></section>
  ${faq()}`)
const audiences = [
  ['dla-kierowcow/', 'Blokady dla kierowców','Wybierz zakup lub wynajem do prywatnego samochodu. Ustalimy miejsce na aparat pomiarowy i sprawdzimy, jak zamontować go w Twoim aucie.', 'konsola',
  ['Marka, model, rocznik i wersja silnika', 'Kluczyk lub przycisk rozruchu', 'Planowany okres użytkowania i preferowana forma finansowania'],
  'Po montażu','Pokażemy Ci obsługę aparatu i ustalimy termin kolejnej kalibracji. Jeśli korzystasz z blokady w związku z decyzją sądu, sprawdź w wydziale komunikacji wymagane formalności i dokumenty przed powrotem za kierownicę.'],
  ['dla-firm/','Blokady dla firm i flot','Montujemy urządzenia w autach osobowych, busach, autobusach i samochodach ciężarowych. Wspólnie rozplanujemy wizyty pojazdów w serwisie.','kabina',
  ['Liczba i typy pojazdów oraz modele i roczniki', 'Informacja o zmianach kierowców na trasie', 'Oczekiwane funkcje rejestrowania zdarzeń i terminy postojów'],
  'Obsługa floty','Omówimy dostępne opcje rejestracji pomiarów i możliwości integracji z systemami flotowymi. Przy ustalaniu harmonogramu uwzględnimy montaż, obsługę kierowców i okresową kalibrację.']
]
for(const [slug,title,desc,img,items,topic,detail] of audiences) write(locks+slug,title,desc,()=>`
  ${intro(title,desc,'Blokady alkoholowe',img,inquire()+more(locks+'urzadzenia/','Porównaj urządzenia'))}
  <section class="wrap space columns">${block('Do wyceny przygotuj',list(items)+more(locks+'urzadzenia/#koszty','Zakup i wynajem'))}${block(topic,`<p>${detail}</p>`+more(locks+'#faq','Najczęstsze pytania'))}</section>`)
write(locks+'urzadzenia/','Urządzenia i wynajem','Porównaj blokady Autowatch 720TAB, Interlock AF-i1 i Lion DS-25 oraz poznaj zasady wyceny.',()=>`
  ${intro('Porównaj urządzenia','Trzy modele do różnych pojazdów. Przed zakupem lub wynajmem potwierdź dostępność i zgodność z instalacją swojego samochodu.','Blokady alkoholowe')}
  <section class="wrap space products">${devices.map(([img,title,desc,v])=>`<article>${photo(img,title)}<h2>${title}</h2><small>Zasilanie ${v}</small><p>${desc}</p>${more(mail('Wycena blokady '+title),'Zapytaj o model')}</article>`).join('')}</section>
  <section class="soft" id="koszty"><div class="wrap space">${heading('Zakup i wynajem')}<div class="columns">
    <div><h3>Zakup</h3><p>Poproś o cenę urządzenia i montażu w Twoim pojeździe. W kosztach użytkowania uwzględnij też ustniki oraz okresową kalibrację.</p></div>
    <div><h3>Wynajem</h3><p>Podaj planowany okres korzystania z blokady. Zapytaj o miesięczną opłatę, kaucję, montaż, późniejszy demontaż i warunki zwrotu.</p></div>
  </div>${inquire()}</div></section>`)
write('realizacje/','Realizacje','Przykłady umiejscowienia urządzeń pomiarowych i montażu blokad alkoholowych w kabinach pojazdów.',()=>`
  ${intro('Realizacje','Jak wygląda blokada po zamontowaniu? Zobacz przykłady z galerii blokad alkoholowych. Wybierz zdjęcie, żeby przyjrzeć się szczegółom.','Blokady alkoholowe')}
  <section class="wrap space gallery">
    ${gallery.map(([img,title,desc])=>`<a href="${asset(img+'.webp')}" class="shot"><div class="media">${photo(img,desc)}<span>${icon('zoom')}</span></div><h2>${title}</h2><p>${desc}</p></a>`).join('')}
  </section>
  <dialog aria-label="Galeria montażu"><button class="circle close" aria-label="Zamknij galerię">${icon('x')}</button><img alt=""><div><button class="circle prev" aria-label="Poprzednie zdjęcie">${icon('back')}</button><p aria-live="polite"></p><button class="circle next" aria-label="Następne zdjęcie">${icon('arrow')}</button></div></dialog>`)
write('o-nas/','O nas','Poznaj warsztat Elektronic-Service w Komornikach koło Poznania. Sprawdź, jak ustalamy zakres i przebieg naprawy.',()=>`
  ${intro('Elektronic-Service','Jesteśmy warsztatem elektroniki samochodowej w Komornikach pod Poznaniem. Naprawiamy liczniki i moduły, diagnozujemy usterki oraz montujemy blokady alkoholowe.','O nas','diagnostyka',action('uslugi/','Poznaj usługi')+more('realizacje/','Realizacje'))}
  <section class="wrap space columns">
  ${block('Od objawu do naprawy','<p>Na początek ustalamy, co dzieje się z autem i kiedy problem się pojawia. Po sprawdzeniu podzespołu omawiamy koszt i zakres prac. Ty decydujesz, czy przystępujemy do naprawy.</p>')}
  ${block('Na miejscu i wysyłkowo','<p>Możesz przyjechać autem lub uzgodnić z nami wysyłkę licznika. Zadzwoń przed demontażem, aby sprawdzić, czy do diagnozy potrzebny będzie cały pojazd.</p>'+more('kontakt/','Sprawdź dojazd'))}</section>`)
write('kontakt/','Kontakt i dojazd',`Elektronic-Service, ${b.street}, ${b.city}. Zadzwoń pod numer ${b.phone} i umów wizytę.`,()=>`
  ${intro('Kontakt i dojazd','Zadzwoń przed przyjazdem do warsztatu. Przygotuj markę, model i rocznik pojazdu oraz krótki opis usterki.','Elektronic-Service','reflektor',phone()+action(b.map,'Wyznacz trasę','go','outline'))}
  <section class="wrap space columns contact">
  <div>${label('Warsztat')}${heading('Komorniki')}<address>${b.street}<br>${b.city}</address><p>${link('tel:'+b.tel,icon('phone')+b.phone)}<br>${link('mailto:'+b.email,icon('mail')+b.email)}</p>${more(b.map,'Otwórz w Mapach Google')}</div>
  <div id="montaz">${label('Blokady alkoholowe')}${heading('Zapytaj o montaż')}<p>Do wyceny potrzebujemy informacji o pojeździe, liczbie aut i planowanym okresie użytkowania. Daj znać, czy interesuje Cię zakup, wynajem czy sam montaż.</p>
  ${action(mail('Montaż blokady alkoholowej')+'&body='+encodeURIComponent('Dzień dobry,\nproszę o wycenę montażu blokady.\n\nMarka, model i rocznik: \nLiczba pojazdów: \nZakup, wynajem lub sam montaż: \nPlanowany okres użytkowania: \n'),'Napisz e-mail','mail')}</div>
  </section>`)
writeFileSync(new URL('.nojekyll',output),'')
