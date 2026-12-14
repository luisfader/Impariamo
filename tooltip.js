(function () {
  var tip = null;
  function hide() { if (tip) { tip.remove(); tip = null; } }
  function show(el) {
    var ru = el.getAttribute('data-ru');
    if (!ru) return;
    hide();
    tip = document.createElement('div');
    tip.className = 'word-tip';
    tip.innerHTML =
      '<b>RU:</b> ' + ru + '<br>' +
      '<b>EN:</b> ' + el.getAttribute('data-en') + '<br>' +
      '<b>ES:</b> ' + el.getAttribute('data-es');
    document.body.appendChild(tip);
    var r = el.getBoundingClientRect();
    var w = tip.offsetWidth, h = tip.offsetHeight;
    var left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), window.innerWidth - w - 8);
    var top = r.top - h - 8;
    if (top < 8) top = r.bottom + 8;
    tip.style.left = left + 'px';
    tip.style.top = top + 'px';
    tip.style.opacity = '1';
  }
  document.addEventListener('mouseover', function (e) {
    var s = e.target.closest && e.target.closest('strong[data-ru]');
    if (s) { show(s); } else { hide(); }
  });
  document.addEventListener('touchstart', function (e) {
    var s = e.target.closest && e.target.closest('strong[data-ru]');
    if (s) { show(s); } else { hide(); }
  });
  document.addEventListener('scroll', hide, true);
})();
