const $ = selector => document.querySelector(selector)
const all = selector => Array.from(document.querySelectorAll(selector))
const header = $('header')
const menus = all('.nav-group')
const menuToggle = $('.toggle')
const subToggle = $('.section-toggle')

function setNav(button, open) {
  if (!button) return
  button.setAttribute('aria-expanded', String(open))
  document.getElementById(button.getAttribute('aria-controls')).classList.toggle('open', open)
  if (button === menuToggle) button.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu')
}

function closeMenus() {
  setNav(menuToggle, false)
  setNav(subToggle, false)
  menus.forEach(menu => menu.open = false)
}

for (const button of [menuToggle,subToggle].filter(Boolean)) {
  button.addEventListener('click', () => {
    const opening = button.getAttribute('aria-expanded') === 'false'
    closeMenus()
    setNav(button, opening)
    if (opening) document.querySelector('#' + button.getAttribute('aria-controls') + ' :is(summary,a)').focus({preventScroll:true})
  })
}

menus.forEach(menu => {
  menu.addEventListener('toggle', () => {
    if (menu.open) menus.forEach(other => {if (menu !== other) other.open = false})
  })
  menu.addEventListener('focusout', event => {
    if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false
  })
})
document.addEventListener('click', event => {
  if (!header.contains(event.target) || event.target.closest('a')) closeMenus()
})
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) closeMenus()
})
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return
  const open = menus.find(m => m.open)
  if (open) {
    open.open = false
    open.querySelector('summary').focus()
  } else {
    $('header button[aria-expanded=true]')?.focus()
    closeMenus()
  }
})
matchMedia('(max-width: 1000px)').addEventListener('change', closeMenus)
const onScroll = () => header.classList.toggle('solid', scrollY > 24)
onScroll()
window.addEventListener('scroll', onScroll, {passive:true})

function carousel(el, count, update) {
  let index = 0
  function select(next) {
    index = (next + count) % count
    update(index)
  }
  el.querySelector('.next').onclick = () => select(index+1)
  el.querySelector('.prev').onclick = () => select(index-1)
  el.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') select(index+1)
    if (e.key === 'ArrowLeft') select(index-1)
  })
  let start
  el.addEventListener('touchstart', e => {start = e.touches[0]}, {passive:true})
  el.addEventListener('touchend', e => {
    if (!start) return
    const dx = start.clientX - e.changedTouches[0].clientX
    const dy = start.clientY - e.changedTouches[0].clientY
    if (Math.abs(dx) > Math.max(50, Math.abs(dy)*1.5)) select(index+Math.sign(dx))
    start = null
  }, {passive:true})
  return select
}
if ($('.hero')) {
  const slides = all('.slide')
  const pictures = all('.scenes picture')
  carousel($('.hero'), slides.length, index => {
    slides.forEach((s,i) => {s.hidden = pictures[i].hidden = i !== index})
    $('.counter span').textContent = String(index+1).padStart(2,'0')
    $('.track div').style.transform = 'translateX('+index*100+'%)'
  })
}
const dialog = $('dialog')
if (dialog) {
  const photos = all('.shot')
  const select = carousel(dialog,photos.length, index => {
    const shot = photos[index]
    const img = dialog.querySelector('img')
    img.src = shot.href
    img.alt = shot.querySelector('img').alt
    dialog.querySelector('p').textContent = img.alt
  })
  photos.forEach((shot,index) => shot.addEventListener('click', e => {
    e.preventDefault()
    select(index)
    dialog.showModal()
  }))
  dialog.querySelector('.close').onclick = () => dialog.close()
  dialog.addEventListener('click', e => {
    if (e.target === dialog) dialog.close()
  })
}
