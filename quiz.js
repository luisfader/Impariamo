document.addEventListener('DOMContentLoaded', function () {
  var btn = document.getElementById('quiz-btn');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var ok = 0, tot = 0;
    document.querySelectorAll('.q').forEach(function (q) {
      tot++;
      var a = q.getAttribute('data-a');
      var sel = q.querySelector('input:checked');
      var labels = q.querySelectorAll('label');
      labels.forEach(function (l) { l.classList.remove('ok', 'bad'); });
      labels.forEach(function (l) {
        if (l.querySelector('input').value === a) l.classList.add('ok');
      });
      if (sel && sel.value === a) ok++;
      else if (sel) sel.closest('label').classList.add('bad');
    });
    var res = document.getElementById('quiz-result');
    res.textContent = ok + ' / ' + tot + ' corrette · правильных ответов';
    res.style.fontWeight = '700';
    res.style.color = (ok === tot) ? '#3d7a3d' : '#a4442e';
  });
});
