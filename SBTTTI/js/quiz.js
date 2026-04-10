(function () {
  let currentIndex = 0;
  let currentEdition = "short";
  let sessionQuestions = [];
  let answers = [];
  let finishedSession = false;

  const pageHome = document.getElementById("page-home");
  const pageQuiz = document.getElementById("page-quiz");
  const pageResult = document.getElementById("page-result");

  const btnStartShort = document.getElementById("btn-start-short");
  const btnStartFull = document.getElementById("btn-start-full");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnRetry = document.getElementById("btn-retry");
  const btnResultHome = document.getElementById("btn-result-home");

  const progressBar = document.getElementById("progress-bar");
  const progressText = document.getElementById("progress-text");
  const quizCard = document.getElementById("quiz-card");
  const quizDimTag = document.getElementById("quiz-dim-tag");
  const quizQuestion = document.getElementById("quiz-question");
  const quizOptions = document.getElementById("quiz-options");

  const LOCK_CLASS = "btn-next--locked";

  function shuffle(arr) {
    const a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  function getPool(edition) {
    return edition === "full" ? QUESTIONS_FULL : QUESTIONS_SHORT;
  }

  function setNextLocked(locked) {
    if (!btnNext) return;
    if (locked) {
      btnNext.classList.add(LOCK_CLASS);
      btnNext.setAttribute("aria-disabled", "true");
    } else {
      btnNext.classList.remove(LOCK_CLASS);
      btnNext.setAttribute("aria-disabled", "false");
    }
    btnNext.removeAttribute("disabled");
  }

  function isNextLocked() {
    return btnNext && btnNext.classList.contains(LOCK_CLASS);
  }

  function startSession(edition) {
    finishedSession = false;
    currentEdition = edition;
    sessionQuestions = shuffle(getPool(edition));
    answers = new Array(sessionQuestions.length).fill(null);
    currentIndex = 0;
    renderQuestion();
  }

  function switchPage(from, to) {
    from.classList.remove("active");
    to.classList.add("active");
    window.scrollTo(0, 0);
  }

  function totalCount() {
    return sessionQuestions.length;
  }

  function renderQuestion() {
    const q = sessionQuestions[currentIndex];
    const total = totalCount();

    progressBar.style.width = ((currentIndex + 1) / total * 100) + "%";
    progressText.textContent = (currentIndex + 1) + " / " + total;

    quizDimTag.textContent = "第 " + (currentIndex + 1) + " 题";
    quizQuestion.textContent = q.question;

    quizCard.style.opacity = "1";
    quizCard.style.transform = "none";

    quizOptions.innerHTML = "";
    q.options.forEach(function (opt, i) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.textContent = opt.text;
      var stored = answers[currentIndex];
      if (stored === i) {
        btn.classList.add("selected");
      }
      btn.addEventListener("click", function () {
        selectOption(i);
      });
      quizOptions.appendChild(btn);
    });

    btnPrev.disabled = currentIndex === 0;
    updateNextBtn();
  }

  function selectOption(index) {
    var n = Number(index);
    if (isNaN(n) || n < 0) return;
    answers[currentIndex] = n;

    const btns = quizOptions.querySelectorAll(".quiz-option");
    btns.forEach(function (b, i) {
      b.classList.toggle("selected", i === n);
    });

    updateNextBtn();

    setTimeout(function () {
      if (currentIndex < totalCount() - 1) {
        currentIndex++;
        renderQuestion();
      } else {
        updateNextBtn();
      }
    }, 300);
  }

  function slotAnswered(i) {
    var a = answers[i];
    return typeof a === "number" && !isNaN(a) && a >= 0;
  }

  function updateNextBtn() {
    const total = totalCount();
    const isLast = currentIndex === total - 1;
    const hasAnswer = slotAnswered(currentIndex);

    if (isLast && hasAnswer) {
      btnNext.textContent = "查看结果";
      btnNext.classList.add("btn-submit");
      setNextLocked(false);
    } else if (isLast) {
      btnNext.textContent = "查看结果";
      btnNext.classList.add("btn-submit");
      setNextLocked(true);
    } else {
      btnNext.textContent = "下一题";
      btnNext.classList.remove("btn-submit");
      setNextLocked(!hasAnswer);
    }
  }

  function calculateScores() {
    var sums = [0, 0, 0, 0];
    var counts = [0, 0, 0, 0];
    sessionQuestions.forEach(function (q, i) {
      var ai = answers[i];
      if (typeof ai !== "number" || isNaN(ai) || ai < 0) return;
      var opt = q.options[ai];
      if (!opt || typeof opt.v !== "number") return;
      var pi = q.pair;
      if (pi < 0 || pi > 3) return;
      sums[pi] += opt.v;
      counts[pi]++;
    });
    var pairMeans = [0, 1, 2, 3].map(function (pi) {
      var c = counts[pi];
      if (!c) return 50;
      return Math.round(sums[pi] / c);
    });
    return typeof pairMeansToScores === "function"
      ? pairMeansToScores(pairMeans)
      : {};
  }

  function allAnswered() {
    var n = sessionQuestions.length;
    if (!answers.length || answers.length !== n) return false;
    for (var i = 0; i < n; i++) {
      if (!slotAnswered(i)) return false;
    }
    return true;
  }

  function showToast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    setTimeout(function () {
      el.classList.remove("show");
    }, 3500);
  }

  function finishQuiz() {
    if (finishedSession) return;
    if (!allAnswered()) {
      var bad = -1;
      for (var j = 0; j < sessionQuestions.length; j++) {
        if (!slotAnswered(j)) {
          bad = j;
          break;
        }
      }
      showToast(bad >= 0 ? "第 " + (bad + 1) + " 题未记录答案，请点「上一题」再回来作答" : "答题数据长度异常，请重新开始测试");
      return;
    }
    var rawScores;
    try {
      rawScores = calculateScores();
    } catch (err) {
      console.error(err);
      showToast("算分出错，请重试");
      return;
    }
    var scores =
      typeof applyProfileModifiers === "function"
        ? applyProfileModifiers(rawScores, window.SBTTTI_gender, window.SBTTTI_zodiac)
        : rawScores;
    finishedSession = true;
    const record = {
      scores: scores,
      rawScores: rawScores,
      gender: window.SBTTTI_gender,
      zodiac: window.SBTTTI_zodiac,
      edition: currentEdition,
      timestamp: new Date().toISOString()
    };
    try {
      const history = JSON.parse(localStorage.getItem("sbttti_history") || "[]");
      history.push(record);
      localStorage.setItem("sbttti_history", JSON.stringify(history));
    } catch (e) { /* ignore */ }

    switchPage(pageQuiz, pageResult);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        try {
          if (typeof window.renderResult === "function") {
            window.renderResult(scores, currentEdition);
          } else {
            showToast("结果模块未加载，请刷新页面");
          }
        } catch (err) {
          console.error(err);
          showToast("结果页渲染失败：" + (err && err.message ? err.message : "未知错误"));
        }
      });
    });
  }

  function handleNextAction() {
    if (isNextLocked()) return;
    var total = totalCount();
    if (currentIndex < total - 1) {
      currentIndex++;
      renderQuestion();
      return;
    }
    finishQuiz();
  }

  function readProfile() {
    var gEl = document.querySelector('input[name="home-gender"]:checked');
    var zEl = document.getElementById("home-zodiac");
    window.SBTTTI_gender = gEl ? gEl.value : "不愿透露";
    window.SBTTTI_zodiac = zEl ? zEl.value : "未知";
  }

  function bindStart(btn, edition) {
    if (!btn) return;
    btn.addEventListener("click", function () {
      readProfile();
      switchPage(pageHome, pageQuiz);
      startSession(edition);
    });
  }

  bindStart(btnStartShort, "short");
  bindStart(btnStartFull, "full");

  btnPrev.addEventListener("click", function () {
    if (currentIndex > 0) {
      currentIndex--;
      renderQuestion();
    }
  });

  btnNext.addEventListener("click", function (e) {
    e.preventDefault();
    handleNextAction();
  });

  btnRetry.addEventListener("click", function () {
    switchPage(pageResult, pageQuiz);
    startSession(currentEdition);
  });

  if (btnResultHome) {
    btnResultHome.addEventListener("click", function () {
      switchPage(pageResult, pageHome);
    });
  }

  window.__SBTTTI_finishQuiz = finishQuiz;
})();
