import './style.css'

function switchTab(btn: HTMLButtonElement): void {
  document.querySelectorAll<HTMLButtonElement>('.tab').forEach(t => t.classList.remove('active'))
  document.querySelectorAll<HTMLElement>('.panel').forEach(p => p.classList.remove('active'))
  btn.classList.add('active')
  const target = btn.dataset.target
  if (target) {
    document.getElementById('panel-' + target)?.classList.add('active')
    history.replaceState(null, '', '#' + target)
  }
}

function activateTab(id: string): void {
  const btn = document.querySelector<HTMLButtonElement>(`.tab[data-target="${id}"]`)
  if (btn) switchTab(btn)
}

document.querySelectorAll<HTMLButtonElement>('.tab[data-target]').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn))
})

document.querySelectorAll<HTMLButtonElement>('.tab[data-href]').forEach(btn => {
  btn.addEventListener('click', () => {
    window.open(btn.dataset.href, '_blank')
    btn.blur()
  })
})

document.querySelectorAll<HTMLButtonElement>('.service-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    const panel = document.getElementById('panel-services')
    panel?.querySelectorAll<HTMLButtonElement>('.service-tab').forEach(t => t.classList.remove('active'))
    panel?.querySelectorAll<HTMLElement>('.service-panel').forEach(p => p.classList.remove('active'))
    btn.classList.add('active')
    const target = btn.dataset.target
    if (target) document.getElementById('service-' + target)?.classList.add('active')
  })
})

document.querySelectorAll<HTMLButtonElement>('.subtab').forEach(btn => {
  btn.addEventListener('click', () => {
    const stash = document.getElementById('service-stash')
    stash?.querySelectorAll<HTMLButtonElement>('.subtab').forEach(t => t.classList.remove('active'))
    stash?.querySelectorAll<HTMLElement>('.subpanel').forEach(p => p.classList.remove('active'))
    btn.classList.add('active')
    const target = btn.dataset.target
    if (target) document.getElementById('subpanel-' + target)?.classList.add('active')
  })
})

document.addEventListener('click', e => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('.copy')
  if (!btn) return
  const pre = btn.closest('pre')
  if (!pre) return
  const text = pre.childNodes[0].textContent ?? ''
  navigator.clipboard.writeText(text.trim()).then(() => {
    btn.textContent = 'ok'
    btn.classList.add('ok')
    setTimeout(() => {
      btn.textContent = 'copy'
      btn.classList.remove('ok')
    }, 1600)
  })
})

const hash = location.hash.slice(1)
if (hash && document.getElementById('panel-' + hash)) {
  activateTab(hash)
}

window.addEventListener('hashchange', () => {
  const h = location.hash.slice(1)
  if (h && document.getElementById('panel-' + h)) activateTab(h)
})
