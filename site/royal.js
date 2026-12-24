/* The seal, the opening gate, light dust, the before/after slider and scroll reveals. No libraries. */
(function () {
  var root = document.documentElement
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)) }

  /* ---------- the seal and the star lattice ---------- */
  var TAU = Math.PI * 2, uid = 0
  function at(r, a) { return (Math.cos(a) * r).toFixed(1) + ' ' + (Math.sin(a) * r).toFixed(1) }
  function star(n, k, r, off) {
    var d = ''
    for (var i = 0; i < n; i++) d += 'M' + at(r, (i / n) * TAU + (off || 0)) + 'L' + at(r, ((i + k) / n) * TAU + (off || 0))
    return d
  }
  function line(d, w, o) { return '<path d="' + d + '" pathLength="1" stroke-width="' + w + '" opacity="' + (o || 1) + '"/>' }
  function ring(r, w, o) { return '<circle r="' + r + '" pathLength="1" stroke-width="' + w + '" opacity="' + (o || 1) + '"/>' }
  function disc(r, c) { return '<circle r="' + r + '" fill="' + c + '" stroke="none"/>' }
  function dots(n, r, s, g) {
    var out = ''
    for (var i = 0; i < n; i++) { var p = at(r, (i / n) * TAU).split(' '); out += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + s + '" fill="url(#' + g + ')" stroke="none"/>' }
    return out
  }
  function seal() {
    var g = 'sg' + ++uid
    var layer = function (cls, body) { return '<svg class="r ' + cls + '" viewBox="-250 -250 500 500" fill="none" stroke="url(#' + g + ')">' + body + '</svg>' }
    return layer('r1', '<defs><linearGradient id="' + g + '" gradientUnits="userSpaceOnUse" x1="-200" y1="-250" x2="200" y2="250"><stop offset="0" stop-color="#f3eaff"/><stop offset=".35" stop-color="#a78bfa"/><stop offset=".65" stop-color="#7c3aed"/><stop offset="1" stop-color="#e2a6f5"/></linearGradient></defs>' +
        disc(248, '#12082b') + ring(246, 3) + ring(236, 1, 0.7) + ring(206, 1.5) + dots(48, 221, 2.4, g) + dots(8, 221, 6, g)) +
      layer('r2', line(star(16, 5, 200), 2) + line(star(16, 6, 200, TAU / 32), 1, 0.55)) +
      layer('r3', disc(118, '#12082b') + ring(118, 2.5) + line(star(24, 7, 116), 0.9, 0.6) + disc(92, '#0d0620') + ring(92, 2))
  }
  function lattice() {
    var id = 'sl' + ++uid, s = 120
    return '<svg class="lattice" aria-hidden="true"><defs><pattern id="' + id + '" width="120" height="120" patternUnits="userSpaceOnUse" x="50%"><g fill="none" stroke="#b79cff" opacity=".15"><path transform="translate(60 60)" d="' + star(8, 3, s / 2) + '"/><path d="M0 0L120 120M120 0L0 120" opacity=".45"/></g></pattern></defs><rect width="100%" height="100%" fill="url(#' + id + ')"/></svg>'
  }
  $$('[data-seal]').forEach(function (el) { el.insertAdjacentHTML('afterbegin', seal()) })
  $$('[data-lattice]').forEach(function (el) { el.insertAdjacentHTML('afterbegin', lattice()) })

  /* ---------- opening gate: the inline script in <head> decides if it plays ---------- */
  if (root.classList.contains('gate-on')) {
    var scene = '<div class="scene">' + lattice() + '<div class="seal">' + seal() + '</div></div>'
    var gate = document.createElement('div')
    gate.className = 'gate'
    gate.setAttribute('aria-hidden', 'true')
    gate.innerHTML = '<div class="door l">' + scene + '</div><div class="door r">' + scene + '</div><div class="seam"></div>' +
      '<svg class="mark" viewBox="12 7 40 45"><rect x="31" y="9" width="2" height="18" fill="#e9b872"/><path d="M33 9l10 3.75-10 3.75z" fill="#e9b872"/><path d="M14 50V24h6v5h5v-5h14v5h5v-5h6v26H38V40a6 6 0 0 0-12 0v10z" fill="url(#lg)"/></svg><div class="flood"></div>'
    document.body.appendChild(gate)
    root.classList.add('gate-ready')
    var opened = false
    var open = function () {
      if (opened) return
      opened = true
      gate.classList.add('open')
      root.classList.remove('gate-on', 'gate-ready')
      setTimeout(function () { gate.remove() }, 1700)
    }
    setTimeout(open, 1750)
    ;['click', 'keydown', 'wheel', 'touchmove'].forEach(function (e) { addEventListener(e, open, { once: true, passive: true }) })
  }

  /* ---------- the rest of the games glide past in two rows ---------- */
  if (!calm) $$('.more-games').forEach(function (box) {
    var all = Array.prototype.slice.call(box.querySelectorAll('span'))
    var half = Math.ceil(all.length / 2)
    ;[all.slice(0, half), all.slice(half)].forEach(function (part) {
      var row = document.createElement('div')
      row.className = 'row'
      part.forEach(function (s) { row.appendChild(s) })
      part.forEach(function (s) { var c = s.cloneNode(true); c.setAttribute('aria-hidden', 'true'); row.appendChild(c) })
      box.appendChild(row)
    })
    box.classList.add('glide')
  })

  /* ---------- light follows the cursor on the cards ---------- */
  $$('.game, .feat, .pro-list > div').forEach(function (el) {
    el.classList.add('lit')
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect()
      el.style.setProperty('--mx', e.clientX - r.left + 'px')
      el.style.setProperty('--my', e.clientY - r.top + 'px')
    })
  })

  /* ---------- regular interface / Qalaa Pro slider ---------- */
  $$('.cmp').forEach(function (box) {
    var input = box.querySelector('input')
    var set = function () { box.style.setProperty('--at', input.value + '%') }
    input.addEventListener('input', set)
    set()
  })

  if (calm || !('IntersectionObserver' in window)) return

  /* ---------- reveals and counters ---------- */
  $$('.sec .head, .promo .head, .player, .step, .split > *, .stat, .cmp, .pro-two figure, .plan, .support, details').forEach(function (el) { el.classList.add('rv') })
  $$('.game, .feat, .pro-list > div').forEach(function (el) {
    el.classList.add('rv')
    el.style.setProperty('--d', (Array.prototype.indexOf.call(el.parentNode.children, el) % 4) * 0.07 + 's')
  })
  root.classList.add('anim')
  var io = new IntersectionObserver(function (list) {
    list.forEach(function (x) {
      if (!x.isIntersecting) return
      io.unobserve(x.target)
      x.target.classList.add('in')
      var n = x.target.querySelector('[data-n]')
      if (n) count(n)
      // back to the card's own hover timing once it has arrived
      setTimeout(function () { x.target.classList.remove('rv') }, 1400)
    })
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
  $$('.rv, .final').forEach(function (el) { io.observe(el) })
  function count(el) {
    var to = +el.dataset.n, t0 = performance.now()
    requestAnimationFrame(function step(t) {
      var p = Math.min(1, Math.max(0, (t - t0) / 1300))
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)))
      if (p < 1) requestAnimationFrame(step)
    })
  }

  /* ---------- dust in the hero, asleep when out of sight ---------- */
  var cv = document.getElementById('dust')
  if (!cv) return
  var cx = cv.getContext('2d'), W = 0, H = 0, raf = 0
  var fit = function () { W = cv.width = cv.clientWidth; H = cv.height = cv.clientHeight }
  fit()
  addEventListener('resize', fit)
  var glow = function (rgb) {
    var c = document.createElement('canvas')
    c.width = c.height = 32
    var x = c.getContext('2d'), g = x.createRadialGradient(16, 16, 0, 16, 16, 16)
    g.addColorStop(0, 'rgba(255,250,255,1)')
    g.addColorStop(0.18, 'rgba(' + rgb + ',.9)')
    g.addColorStop(1, 'rgba(' + rgb + ',0)')
    x.fillStyle = g
    x.fillRect(0, 0, 32, 32)
    return c
  }
  var VIOLET = glow('150,110,255'), GOLD = glow('233,184,114')
  var N = innerWidth < 700 ? 34 : 80
  var bits = Array.from({ length: N }, function (_, i) { return { x: Math.random(), o: Math.random(), l: 9000 + Math.random() * 9000, s: 4 + Math.random() * 11, c: i % 7 ? VIOLET : GOLD } })
  function draw(now) {
    cx.clearRect(0, 0, W, H)
    cx.globalCompositeOperation = 'lighter'
    bits.forEach(function (b, i) {
      var p = (now / b.l + b.o) % 1
      cx.globalAlpha = Math.sin(p * Math.PI) * (0.35 + 0.5 * Math.abs(Math.sin(now / 800 + i)))
      cx.drawImage(b.c, (b.x + Math.sin(p * 5 + i) * 0.02) * W, H * (1.05 - p * 1.1), b.s, b.s)
    })
    raf = requestAnimationFrame(draw)
  }
  new IntersectionObserver(function (l) {
    cancelAnimationFrame(raf)
    if (l[l.length - 1].isIntersecting) raf = requestAnimationFrame(draw)
  }).observe(cv)
})()
