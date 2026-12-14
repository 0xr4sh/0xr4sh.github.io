(function () {
  var rootEl = document.documentElement;
  var prefix = rootEl.getAttribute('data-root') || '';
  var activePage = rootEl.getAttribute('data-page') || 'home';
  var winTitle = rootEl.getAttribute('data-title') || 'Netscape - [0xR4sh]';
  var marqueeText = '** signal locked ** no trackers, no cookies, just packets ** best viewed at 2am with phosphor green ** break the system to learn how it fails ** harden the network so it doesn\'t fail twice root@0xR4sh:~$ stay curious **';

  var pageEl = document.getElementById('page');
  if (!pageEl) return;

  // Build shared outer sky/veil
  var sky = document.createElement('div');
  sky.className = 'sky';
  sky.setAttribute('aria-hidden', 'true');
  var veil = document.createElement('div');
  veil.className = 'veil';
  veil.setAttribute('aria-hidden', 'true');
  document.body.insertBefore(veil, document.body.firstChild);
  document.body.insertBefore(sky, document.body.firstChild);

  // Build shared window wrapper around <main class="page" id="page">
  var win = document.createElement('div');
  win.className = 'window';

  function navCurrent(key) {
    return activePage === key ? ' aria-current="page"' : '';
  }

  var topChrome = '' +
    '<div class="titlebar">' +
      '<div class="t" id="wintitle">' + winTitle + '</div>' +
      '<div class="wbtns" aria-hidden="true"><i></i><i></i><i></i></div>' +
    '</div>' +
    '<div class="menubar">' +
      '<span aria-hidden="true">File</span><span aria-hidden="true">Edit</span><span aria-hidden="true">View</span><span aria-hidden="true">Go</span>' +
      '<span><button type="button" id="m-bm" aria-haspopup="true" aria-expanded="false">Bookmarks</button>' +
        '<div class="pop" id="pop-bm" hidden>' +
          '<a href="' + prefix + 'index.html">Home</a>' +
          '<a href="' + prefix + 'about/index.html">About</a>' +
          '<a href="' + prefix + 'projects/index.html">Projects</a>' +
          '<a href="' + prefix + 'writeups/index.html">Writeups</a>' +
          '<a href="' + prefix + 'notes/index.html">Notes</a>' +
          '<a href="' + prefix + 'skills/index.html">Skills</a>' +
          '<a href="' + prefix + 'contact/index.html">Contact</a>' +
          '<hr>' +
          '<a href="https://github.com/0xr4sh" target="_blank" rel="noopener">GitHub</a>' +
          '<a href="https://linkedin.com/in/rachid-chokrani/" target="_blank" rel="noopener">LinkedIn</a>' +
          '<a href="https://app.hackthebox.com/users/3997830" target="_blank" rel="noopener">Hack The Box</a>' +
          '<a href="https://tryhackme.com/p/0xR4sh" target="_blank" rel="noopener">TryHackMe</a>' +
          '<a href="' + prefix + 'CV_Rachid_Chokrani.pdf" download>CV / Resume</a>' +
        '</div></span>' +
      '<span aria-hidden="true">Options</span><span aria-hidden="true">Directory</span><span aria-hidden="true">Window</span>' +
      '<span><button type="button" id="m-help" aria-haspopup="true" aria-expanded="false">Help</button>' +
        '<div class="pop" id="pop-help" hidden>' +
          '<div>0xR4sh // Wired Node</div>' +
          '<div>Portfolio of Rachid Chokrani</div>' +
          '<div>Esc: close menus</div>' +
        '</div></span>' +
    '</div>' +
    '<nav class="toolbar" aria-label="Site navigation">' +
      '<a class="tb" href="' + prefix + 'index.html" id="b-home"' + navCurrent('home') + '>' +
        '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10l7-7 7 7M5 9v8h10V9"/></svg>Home' +
      '</a>' +
      '<div class="tsep" aria-hidden="true"></div>' +
      '<a class="tb" href="' + prefix + 'about/index.html"' + navCurrent('about') + '>' +
        '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="7" r="3.2"/><path d="M3.5 17c.8-4 3-5.5 6.5-5.5s5.7 1.5 6.5 5.5"/></svg>About' +
      '</a>' +
      '<a class="tb" href="' + prefix + 'projects/index.html"' + navCurrent('projects') + '>' +
        '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 5h6l2 2h8v9H2z"/><path d="M2 9h16"/></svg>Projects' +
      '</a>' +
      '<a class="tb" href="' + prefix + 'writeups/index.html"' + navCurrent('writeups') + '>' +
        '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 3h12v14H4zM7 7h6M7 10h6M7 13h4"/></svg>Writeups' +
      '</a>' +
      '<a class="tb" href="' + prefix + 'notes/index.html"' + navCurrent('notes') + '>' +
        '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3h8l2 2v12H5z"/><path d="M7 8h6M7 11h6M7 14h4"/></svg>Notes' +
      '</a>' +
      '<a class="tb" href="' + prefix + 'skills/index.html"' + navCurrent('skills') + '>' +
        '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2v4M10 14v4M2 10h4M14 10h4"/><circle cx="10" cy="10" r="3"/></svg>Skills' +
      '</a>' +
      '<a class="tb" href="' + prefix + 'contact/index.html"' + navCurrent('contact') + '>' +
        '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 5h16v10H2z"/><path d="M2 5l8 6 8-6"/></svg>Contact' +
      '</a>' +
      '<button class="tb" id="b-theme" type="button" title="Switch color palette">' +
        '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="M10 4a6 6 0 0 1 0 12z" fill="currentColor"/></svg>Color' +
      '</button>' +
      '<div class="throbber" id="throbber" aria-hidden="true" title="signal"></div>' +
    '</nav>';

  pageEl.parentNode.insertBefore(win, pageEl);
  win.innerHTML = topChrome;
  win.appendChild(pageEl);

  // Inject shared marquee at top of <main class="page">
  var marquee = document.createElement('div');
  marquee.className = 'marquee';
  marquee.setAttribute('aria-hidden', 'true');
  var mSpan = document.createElement('span');
  mSpan.textContent = marqueeText;
  var MARQUEE_DURATION = 32;
  var mStart = 0;
  try {
    mStart = parseInt(sessionStorage.getItem('0xr4sh_marquee_t0'), 10);
    if (!mStart || isNaN(mStart)) {
      mStart = Date.now();
      sessionStorage.setItem('0xr4sh_marquee_t0', String(mStart));
    }
  } catch (e) {
    mStart = 0;
  }
  var elapsed = ((Date.now() - mStart) / 1000) % MARQUEE_DURATION;
  if (elapsed < 0) elapsed += MARQUEE_DURATION;
  mSpan.style.animationDelay = '-' + elapsed.toFixed(3) + 's';
  marquee.appendChild(mSpan);
  pageEl.insertBefore(marquee, pageEl.firstChild);

  // Inject shared footerbar inside <main class="page">
  var footer = document.createElement('div');
  footer.className = 'footerbar';
  footer.innerHTML = '<span>$ echo "Built with caffeine and curiosity."</span><span>© 2026 Rachid Chokrani // 0xR4sh</span>';
  pageEl.appendChild(footer);

  // Inject shared statusbar at bottom of .window
  var statusbar = document.createElement('div');
  statusbar.className = 'statusbar';
  statusbar.innerHTML = '<span id="status">Document: Done</span><span class="sig">signal: <b id="sig">█████░</b></span>';
  win.appendChild(statusbar);

  var status = document.getElementById('status');
  var throbber = document.getElementById('throbber');

  function setupMenu(btnId, popId) {
    var btn = document.getElementById(btnId), pop = document.getElementById(popId);
    if (!btn || !pop) return;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !pop.hidden;
      document.querySelectorAll('.pop').forEach(function (p) { p.hidden = true; });
      document.querySelectorAll('.menubar button[aria-haspopup]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
      pop.hidden = open;
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
    });
  }
  setupMenu('m-bm', 'pop-bm');
  setupMenu('m-help', 'pop-help');
  document.addEventListener('click', function () {
    document.querySelectorAll('.pop').forEach(function (p) { p.hidden = true; });
    document.querySelectorAll('.menubar button[aria-haspopup]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') document.querySelectorAll('.pop').forEach(function (p) { p.hidden = true; });
  });

  // Color palette switcher (Matrix Acid Lime default)
  var THEMES = [
    {
      id: 'matrix', name: 'Matrix Acid Lime',
      vars: {
        '--space': '#000500', '--ink': '#d8ffd1', '--dim': '#66b85c',
        '--signal': '#39ff14', '--cold': '#9eff8a', '--violet': '#5ce645',
        '--rule': '#1d6614', '--paper': 'rgba(1, 8, 1, 0.86)',
        '--chrome': '#bfc7bf', '--chrome-hi': '#f2faf2', '--chrome-mid': '#7a877a',
        '--chrome-lo': '#2d3b2d', '--chrome-ink': '#050d05',
        '--title-a': '#0d4206', '--title-b': '#228f14'
      }
    },
    {
      id: 'cosmic', name: 'Cosmic Violet',
      vars: {
        '--space': '#010007', '--ink': '#e6e3fb', '--dim': '#9d98c9',
        '--signal': '#ff5fa6', '--cold': '#9cbcff', '--violet': '#c6a3ff',
        '--rule': '#40307f', '--paper': 'rgba(3, 1, 13, 0.80)',
        '--chrome': '#c7c3d6', '--chrome-hi': '#ffffff', '--chrome-mid': '#8a85a3',
        '--chrome-lo': '#3f3a5c', '--chrome-ink': '#0a0a12',
        '--title-a': '#1c0a5e', '--title-b': '#7152d6'
      }
    },
    {
      id: 'crimson', name: 'Crimson Redteam',
      vars: {
        '--space': '#080305', '--ink': '#f5e4e8', '--dim': '#b58a95',
        '--signal': '#ff3355', '--cold': '#ff99aa', '--violet': '#e06688',
        '--rule': '#6b1d2e', '--paper': 'rgba(14, 4, 7, 0.86)',
        '--chrome': '#ccc2c5', '--chrome-hi': '#ffffff', '--chrome-mid': '#917f85',
        '--chrome-lo': '#4a2b34', '--chrome-ink': '#140509',
        '--title-a': '#5c091c', '--title-b': '#b81d40'
      }
    },
    {
      id: 'cyber', name: 'Cyber Ice',
      vars: {
        '--space': '#020712', '--ink': '#e0f4ff', '--dim': '#7da8cc',
        '--signal': '#00e5ff', '--cold': '#80d8ff', '--violet': '#64b5f6',
        '--rule': '#1b4973', '--paper': 'rgba(3, 12, 24, 0.86)',
        '--chrome': '#c5d1de', '--chrome-hi': '#ffffff', '--chrome-mid': '#7f93a8',
        '--chrome-lo': '#33485e', '--chrome-ink': '#06101c',
        '--title-a': '#0a3366', '--title-b': '#1c75bc'
      }
    },
    {
      id: 'blood', name: 'Blood & Gold',
      vars: {
        '--space': '#0f0305', '--ink': '#f7ece1', '--dim': '#b8948a',
        '--signal': '#ffd700', '--cold': '#ff4d4d', '--violet': '#e6a800',
        '--rule': '#61181e', '--paper': 'rgba(20, 5, 8, 0.88)',
        '--chrome': '#d1c2bd', '--chrome-hi': '#fff7f2', '--chrome-mid': '#947d77',
        '--chrome-lo': '#4a2926', '--chrome-ink': '#140406',
        '--title-a': '#59080f', '--title-b': '#a67c00'
      }
    }
  ];
  var tIdx = 0;
  function applyTheme(i, announce) {
    tIdx = (i + THEMES.length) % THEMES.length;
    var t = THEMES[tIdx];
    Object.keys(t.vars).forEach(function (k) { rootEl.style.setProperty(k, t.vars[k]); });
    try { localStorage.setItem('0xr4sh_palette', t.id); } catch (e) {}
    var bTheme = document.getElementById('b-theme');
    if (bTheme) bTheme.title = 'Color: ' + t.name + ' (click to switch)';
    if (announce && status) status.textContent = 'Color: ' + t.name;
  }
  try {
    var saved = localStorage.getItem('0xr4sh_palette');
    var found = THEMES.findIndex(function (x) { return x.id === saved; });
    applyTheme(found >= 0 ? found : 0, false);
  } catch (e) { applyTheme(0, false); }
  document.getElementById('b-theme').addEventListener('click', function () { applyTheme(tIdx + 1, true); });

  var sig = document.getElementById('sig');
  var sigs = ['█████░', '████░░', '██████', '███░░░', '█████░', '██████'];
  var si = 0;
  setInterval(function () { si = (si + 1) % sigs.length; sig.textContent = sigs[si]; }, 900);

  // Instant content-only page navigation with clean extensionless URLs on http/https
  var PAGES = window.__PAGES__ || null;
  var isHttp = (window.location.protocol === 'http:' || window.location.protocol === 'https:');
  var initialHref = window.location.href;
  var rootBase = isHttp ? new URL(prefix || './', initialHref).href : '';

  function routeToCleanPath(routeKey) {
    if (routeKey === 'index.html') return '';
    if (routeKey.endsWith('/index.html')) return routeKey.slice(0, -'/index.html'.length);
    if (routeKey.endsWith('.html')) return routeKey.slice(0, -'.html'.length);
    return routeKey;
  }

  function resolveRouteKey(rawPath) {
    if (!PAGES) return null;
    var clean = (rawPath || '').split('#')[0].split('?')[0];
    clean = clean.replace(/^\/+|\/+$/g, '');
    if (clean === '' || clean === 'index.html') return 'index.html';
    if (PAGES[clean]) return clean;
    if (PAGES[clean + '/index.html']) return clean + '/index.html';
    if (PAGES[clean + '.html']) return clean + '.html';
    return null;
  }

  function routeToUrl(routeKey) {
    if (!isHttp) return prefix + routeKey;
    var clean = routeToCleanPath(routeKey);
    return clean ? new URL(clean, rootBase).href : rootBase;
  }

  if (isHttp) {
    try {
      win.querySelectorAll('.toolbar a, .menubar a').forEach(function (a) {
        var raw = a.getAttribute('href');
        if (raw && !raw.startsWith('http') && !raw.startsWith('mailto:') && !raw.startsWith('#')) {
          var abs = new URL(raw, initialHref).href;
          if (abs.startsWith(rootBase)) {
            var rk = resolveRouteKey(abs.slice(rootBase.length));
            if (rk) {
              a.setAttribute('data-route', rk);
              a.setAttribute('href', routeToUrl(rk));
              return;
            }
          }
          a.setAttribute('href', abs);
        }
      });
    } catch (e) {}
  }

  function tagRouteLinks(container) {
    if (!PAGES) return;
    container.querySelectorAll('a[href]').forEach(function (a) {
      if (a.hasAttribute('download') || (a.getAttribute('target') && a.getAttribute('target') !== '_self')) return;
      var raw = a.getAttribute('href');
      if (!raw || raw.startsWith('#') || raw.startsWith('mailto:') || raw.startsWith('javascript:')) return;
      if (raw.startsWith('http://') || raw.startsWith('https://')) {
        if (!isHttp) return;
        try {
          var u = new URL(raw);
          if (u.origin !== window.location.origin) return;
          var rel = u.href.startsWith(rootBase) ? u.href.slice(rootBase.length) : '';
          var rk = resolveRouteKey(rel);
          if (rk) {
            a.setAttribute('data-route', rk);
            a.setAttribute('href', routeToUrl(rk));
          }
        } catch (e) {}
        return;
      }
      var clean = raw.split('#')[0].split('?')[0];
      if (prefix && clean.startsWith(prefix)) clean = clean.slice(prefix.length);
      var rk = resolveRouteKey(clean);
      if (rk) {
        a.setAttribute('data-route', rk);
        a.setAttribute('href', routeToUrl(rk));
      } else if (clean.endsWith('.pdf') || clean.startsWith('assets/')) {
        a.setAttribute('href', isHttp ? new URL(clean, rootBase).href : (prefix + clean));
      }
    });
    container.querySelectorAll('img[src]').forEach(function (img) {
      var raw = img.getAttribute('src');
      if (raw && !raw.startsWith('http') && !raw.startsWith('data:')) {
        var clean = prefix && raw.startsWith(prefix) ? raw.slice(prefix.length) : raw;
        img.setAttribute('src', isHttp ? new URL(clean, rootBase).href : (prefix + clean));
      }
    });
  }

  tagRouteLinks(win);

  var navMap = {
    home: 'index.html',
    about: 'about/index.html',
    projects: 'projects/index.html',
    writeups: 'writeups/index.html',
    notes: 'notes/index.html',
    skills: 'skills/index.html',
    contact: 'contact/index.html'
  };

  function routeToHash(routeKey) {
    if (routeKey === 'index.html') return '#home';
    return '#' + routeToCleanPath(routeKey);
  }

  function hashToRoute(h) {
    if (!h || h === '#' || h === '#home') return 'index.html';
    return resolveRouteKey(h.replace(/^#/, ''));
  }

  function updateNavCurrent(pageKey) {
    win.querySelectorAll('.toolbar a.tb').forEach(function (a) {
      a.removeAttribute('aria-current');
    });
    var route = navMap[pageKey];
    if (!route) return;
    win.querySelectorAll('.toolbar a.tb').forEach(function (a) {
      if (a.getAttribute('data-route') === route) {
        a.setAttribute('aria-current', 'page');
      }
    });
  }

  function renderRoute(routeKey, push) {
    if (!PAGES || !PAGES[routeKey]) return false;
    var data = PAGES[routeKey];

    if (push) {
      if (isHttp) {
        history.pushState({ route: routeKey }, '', routeToUrl(routeKey));
      } else {
        var nextHash = routeToHash(routeKey);
        if (window.location.hash !== nextHash) window.location.hash = nextHash;
      }
    }

    document.title = data.docTitle;
    var wt = document.getElementById('wintitle');
    if (wt) wt.textContent = data.winTitle;
    updateNavCurrent(data.page);

    while (marquee.nextSibling && marquee.nextSibling !== footer) {
      pageEl.removeChild(marquee.nextSibling);
    }
    var temp = document.createElement('div');
    temp.innerHTML = data.html;
    tagRouteLinks(temp);
    var frag = document.createDocumentFragment();
    while (temp.firstChild) {
      frag.appendChild(temp.firstChild);
    }
    pageEl.insertBefore(frag, footer);

    document.querySelectorAll('.pop').forEach(function (p) { p.hidden = true; });
    document.querySelectorAll('.menubar button[aria-haspopup]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    if (status) status.textContent = 'Document: Done';
    window.scrollTo({ top: 0, behavior: 'auto' });
    return true;
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest('a[data-route]');
    if (!a) return;
    var routeKey = a.getAttribute('data-route');
    if (PAGES && PAGES[routeKey]) {
      e.preventDefault();
      renderRoute(routeKey, true);
    }
  });

  if (isHttp) {
    // Strip .html / index.html on initial load without reloading
    var initRel = initialHref.startsWith(rootBase) ? initialHref.slice(rootBase.length) : '';
    var initRk = resolveRouteKey(initRel);
    if (initRk) {
      var cleanUrl = routeToUrl(initRk);
      if (window.location.href.split('#')[0] !== cleanUrl) {
        history.replaceState({ route: initRk }, '', cleanUrl + window.location.hash);
      }
    }

    window.addEventListener('popstate', function () {
      if (!PAGES) return;
      var href = window.location.href;
      var rel = href.startsWith(rootBase) ? href.slice(rootBase.length) : '';
      var rk = resolveRouteKey(rel);
      if (rk) renderRoute(rk, false);
    });
  } else {
    window.addEventListener('hashchange', function () {
      var r = hashToRoute(window.location.hash);
      if (r) renderRoute(r, false);
    });
    if (window.location.hash) {
      var initRoute = hashToRoute(window.location.hash);
      if (initRoute) renderRoute(initRoute, false);
    }
  }
})();
