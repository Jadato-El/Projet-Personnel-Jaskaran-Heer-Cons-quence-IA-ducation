/* Moteur de quiz — initQuiz(idConteneur, questions, lienQuizlet)
   questions : [{ q: "question", a: "bonne réponse", wrong: ["optionnel", ...] }]
   Si "wrong" est absent, les mauvaises réponses sont tirées des autres questions. */
function initQuiz(id, data, url) {
  var root = document.getElementById(id);
  if (!root) return;
  var i = 0, score = 0;
  function shuffle(a) { a = a.slice(); for (var k = a.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var t = a[k]; a[k] = a[j]; a[j] = t; } return a; }
  function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
  function options(item, idx) {
    var wrong = item.wrong ? item.wrong.slice() : shuffle(data.filter(function (_, n) { return n !== idx; }).map(function (d) { return d.a; })).slice(0, 3);
    return shuffle([item.a].concat(wrong.slice(0, 3)));
  }
  function render() {
    if (i >= data.length) return result();
    var item = data[i], opts = options(item, i);
    root.innerHTML =
      '<div class="quiz-progress"><div style="width:' + (i / data.length * 100) + '%"></div></div>' +
      '<div class="quiz-count">Question ' + (i + 1) + ' sur ' + data.length + '</div>' +
      '<div class="quiz-q">' + esc(item.q) + '</div>' +
      '<ul class="quiz-opts">' + opts.map(function (o) { return '<li><button type="button">' + esc(o) + '</button></li>'; }).join('') + '</ul>' +
      '<div class="quiz-feedback" aria-live="polite"></div>' +
      '<div class="quiz-actions"></div>';
    var btns = root.querySelectorAll('.quiz-opts button');
    Array.prototype.forEach.call(btns, function (b) {
      b.addEventListener('click', function () {
        var good = b.textContent === item.a;
        if (good) score++;
        Array.prototype.forEach.call(btns, function (x) {
          x.disabled = true;
          if (x.textContent === item.a) x.classList.add('ok');
        });
        if (!good) b.classList.add('bad');
        root.querySelector('.quiz-feedback').textContent = good ? 'Bonne réponse !' : 'Pas tout à fait. La bonne réponse est en vert.';
        var act = root.querySelector('.quiz-actions');
        act.innerHTML = '<button type="button" class="button primary">' + (i + 1 === data.length ? 'Voir mon résultat' : 'Question suivante') + '</button>';
        act.firstChild.addEventListener('click', function () { i++; render(); });
        act.firstChild.focus();
      });
    });
  }
  function result() {
    var pct = Math.round(score / data.length * 100);
    var msg = pct >= 80 ? 'Excellent, tu maîtrises bien cette section !' : pct >= 50 ? 'Pas mal ! Relis la section pour consolider.' : 'Relis la section, puis recommence le quiz.';
    root.innerHTML = '<div class="quiz-progress"><div style="width:100%"></div></div>' +
      '<div class="quiz-result"><div class="score">' + score + ' / ' + data.length + '</div><p>' + msg + '</p>' +
      '<div class="quiz-actions" style="justify-content:center"><button type="button" class="button primary" id="' + id + '-again">Recommencer</button>' +
      (url ? '<a class="button" href="' + url + '" target="_blank" rel="noopener">Réviser sur Quizlet</a>' : '') + '</div></div>';
    document.getElementById(id + '-again').addEventListener('click', function () { i = 0; score = 0; render(); });
  }
  render();
}
