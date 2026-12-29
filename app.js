const routes = new Map([
  ['cung-xem', 'Cùng xem'],
  ['cung-trai-nghiem', 'Cùng trải nghiệm'],
  ['goc-ghi-nho', 'Góc ghi nhớ'],
  ['goc-chia-se', 'Góc chia sẻ'],
  ['san-choi-an-toan-so', 'Sân chơi an toàn số'],
  ['dia-chi-so-an-toan', 'Địa chỉ số an toàn'],
])

const home = document.querySelector('#home')
const placeholder = document.querySelector('#placeholder')
const heading = placeholder.querySelector('h1')
const video = document.querySelector('video')
const media = video.closest('.media')
const toggle = document.querySelector('.video-toggle')
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
const siteTitle = document.title
let pausedByVisitor = false

function playVideo(manual = false) {
  if (home.hidden || (reducedMotion.matches && !manual) || pausedByVisitor) return
  video.muted = true
  if (!video.hasAttribute('src')) video.src = video.dataset.src
  video.play().catch(() => {
    media.classList.remove('is-playing')
    toggle.textContent = 'Phát video'
    toggle.hidden = false
  })
}

video.addEventListener('playing', () => {
  media.classList.add('is-playing')
  toggle.hidden = false
  toggle.textContent = 'Tạm dừng video'
})
video.addEventListener('pause', () => {
  toggle.textContent = 'Phát video'
  if (!home.hidden && !document.hidden && video.hasAttribute('src')) toggle.hidden = false
})
video.addEventListener('error', () => {
  media.classList.remove('is-playing')
  toggle.hidden = true
})
toggle.addEventListener('click', () => {
  pausedByVisitor = !video.paused
  if (pausedByVisitor) video.pause()
  else playVideo(true)
})
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) {
    video.pause()
    media.classList.remove('is-playing')
    toggle.textContent = 'Phát video'
    toggle.hidden = false
  } else playVideo()
})
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && !pausedByVisitor) playVideo()
})

function renderRoute(moveFocus = false) {
  const route = location.hash.slice(1)
  const title = routes.get(route)
  const isExperience = route === 'cung-trai-nghiem'
  const isPlayground = route === 'san-choi-an-toan-so'
  const isDirectory = route === 'dia-chi-so-an-toan'
  const isMemory = route === 'goc-ghi-nho'
  if (isMemory) { location.href = 'memory-original.html'; return }
  if (isDirectory) { location.href = 'directory-original.html'; return }
  const memoryPage = document.querySelector('#memory-page')
  const experience = document.querySelector('#experience')
  const playground = document.querySelector('#playground')
  const directory = document.querySelector('#directory')
  home.hidden = Boolean(title)
  placeholder.hidden = !title || isExperience || isPlayground || isDirectory || isMemory
  experience.hidden = !isExperience
  playground.hidden = !isPlayground
  directory.hidden = !isDirectory
  memoryPage.hidden = !isMemory
  heading.textContent = title ?? ''
  document.title = title ? title + ' · ' + siteTitle : siteTitle
  document.querySelectorAll('nav a').forEach(link => {
    if (link.hash === '#' + (title ? route : 'trang-chu')) link.setAttribute('aria-current', 'page')
    else link.removeAttribute('aria-current')
  })
  if (title) video.pause()
  else if (reducedMotion.matches) { toggle.textContent = 'Phát video'; toggle.hidden = false }
  else playVideo()
  if (route === 'cac-muc') {
    const topics = document.querySelector('#cac-muc')
    topics.focus({ preventScroll: true })
    topics.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth' })
  } else if (moveFocus && route !== 'main') {
    window.scrollTo(0, 0)
    ;(isExperience ? experience.querySelector('h1') : isPlayground ? playground.querySelector('h1') : isDirectory ? directory.querySelector('h1') : isMemory ? memoryPage.querySelector('h1') : title ? heading : home.querySelector('h1'))?.focus({ preventScroll: true })
  }
}

document.querySelector('.hero .primary-button').addEventListener('click', event => {
  if (location.hash === '#cac-muc') {
    event.preventDefault()
    renderRoute()
  }
})
window.addEventListener('hashchange', () => renderRoute(true))
renderRoute()
