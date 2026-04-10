(function () {
  let radarChart = null;

  function generateTags(scores) {
    const tags = [];

    TAG_RULES.combo.forEach(function (rule) {
      const match = rule.conditions.every(function (cond) {
        const val = scores[cond.dimension];
        if (cond.min !== undefined && val < cond.min) return false;
        if (cond.max !== undefined && val > cond.max) return false;
        return true;
      });
      if (match) tags.push(rule.tag);
    });

    TAG_RULES.single.forEach(function (rule) {
      var val = scores[rule.dimension];
      if (rule.min !== undefined && val < rule.min) return;
      if (rule.max !== undefined && val > rule.max) return;
      if (rule.min === undefined && rule.max === undefined) return;
      tags.push(rule.tag);
    });

    if (tags.length === 0) {
      let maxKey = 'ZHX', maxVal = 0;
      DIMENSIONS.forEach(function (d) {
        if (scores[d.key] > maxVal) { maxVal = scores[d.key]; maxKey = d.key; }
      });
      const fallbackMap = {
        YWP: '潜在LSP', QXY: '清心预备役', SNB: '隐藏社牛', SHK: '线下隐身人',
        JUJ: '卷的胚子', BAL: '摆烂预备役', ZHX: '抽象萌新', WEN: '正经预备役'
      };
      tags.push(fallbackMap[maxKey]);
    }

    return tags;
  }

  function createRadarChart(canvasId, scores, animated) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    const labels = DIMENSIONS.map(function (d) { return d.name; });
    const data = DIMENSIONS.map(function (d) { return scores[d.key]; });

    return new Chart(ctx, {
      type: 'radar',
      data: {
        labels: labels,
        datasets: [{
          label: '抽象指数',
          data: data,
          backgroundColor: 'rgba(255, 0, 110, 0.15)',
          borderColor: 'rgba(0, 245, 212, 0.8)',
          borderWidth: 2,
          pointBackgroundColor: '#00f5d4',
          pointBorderColor: '#00f5d4',
          pointRadius: 2,
          pointHoverRadius: 4,
          fill: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        animation: animated ? { duration: 1000, easing: 'easeOutCubic' } : false,
        scales: {
          r: {
            beginAtZero: true,
            max: 100,
            ticks: { stepSize: 25, color: 'rgba(255,255,255,0.3)', backdropColor: 'transparent', font: { size: 10 } },
            grid: { color: 'rgba(255,255,255,0.06)' },
            angleLines: { color: 'rgba(255,255,255,0.08)' },
            pointLabels: { color: '#ffffff', font: { size: 13, weight: 600, family: 'Noto Sans SC' } }
          }
        },
        plugins: { legend: { display: false } }
      }
    });
  }

  function renderScoreBars(scores) {
    const container = document.getElementById('scores-section');
    container.innerHTML = '';
    DIMENSIONS.forEach(function (dim) {
      const val = scores[dim.key];
      const item = document.createElement('div');
      item.className = 'score-item';
      item.innerHTML =
        '<div class="score-label"><span class="dim-name">' + dim.icon + ' ' + dim.name + '</span><span class="dim-value">' + val + '</span></div>' +
        '<div class="score-bar-bg"><div class="score-bar-fill" data-width="' + val + '"></div></div>';
      container.appendChild(item);
    });
    setTimeout(function () {
      container.querySelectorAll('.score-bar-fill').forEach(function (bar) {
        bar.style.width = bar.dataset.width + '%';
      });
    }, 100);
  }

  function renderComments(scores) {
    const list = document.getElementById('comments-list');
    list.innerHTML = '';
    DIMENSIONS.forEach(function (dim) {
      var comment = typeof getComment === 'function'
        ? getComment(dim.key, scores[dim.key])
        : '';
      const item = document.createElement('div');
      item.className = 'comment-item';
      item.innerHTML =
        '<span class="comment-icon">' + dim.icon + '</span>' +
        '<span class="comment-text"><span class="dim-label">' + dim.name + ':</span>' + comment + '</span>';
      list.appendChild(item);
    });
  }

  function getHighestDimKey(scores) {
    var maxK = 'ZHX', maxV = -1;
    DIMENSIONS.forEach(function (d) {
      if ((scores[d.key] || 0) > maxV) { maxV = scores[d.key]; maxK = d.key; }
    });
    return maxK;
  }

  window.renderResult = function (scores, edition) {
    var fullLen = typeof QUESTIONS_FULL !== "undefined" ? QUESTIONS_FULL.length : 100;
    var shortLen = typeof QUESTIONS_SHORT !== "undefined" ? QUESTIONS_SHORT.length : 48;
    const editionLabel = edition === "full"
      ? "专业版 · " + fullLen + " 题"
      : "精简版 · " + shortLen + " 题";
    const subEl = document.getElementById('result-header-sub');
    var g = window.SBTTTI_gender || '不愿透露';
    var z = window.SBTTTI_zodiac || '未知';
    var profileBits = [];
    if (g && g !== '不愿透露') profileBits.push(g);
    if (z && z !== '未知') profileBits.push(z);
    var subLine = editionLabel + ' · 你的抽象人格报告已生成' +
      (profileBits.length ? ' · ' + profileBits.join(' · ') : '');
    if (subEl) subEl.textContent = subLine;

    var insightsEl = document.getElementById("result-insights");
    if (insightsEl) {
      var html = "";
      var highKey = getHighestDimKey(scores);
      if (z !== "未知" && typeof ZODIAC_ROLE !== "undefined" && ZODIAC_ROLE[z]) {
        var role = ZODIAC_ROLE[z][highKey];
        if (role) html += '<p class="zodiac-role-line">你是' + z + '中的「' + role + '」</p>';
      }
      if (typeof getRoastLine === "function") {
        html += '<p class="roast-line">「' + getRoastLine(scores) + '」</p>';
      }
      insightsEl.innerHTML = html;
    }

    const tags = generateTags(scores);
    const mainTag = tags[0];
    const subTags = tags.slice(1);

    var emojiRow = document.getElementById('result-emoji-row');
    var emojiStr = typeof getResultEmojiString === 'function'
      ? getResultEmojiString(tags, g, z) : '🤣 😊';
    if (emojiRow) emojiRow.textContent = emojiStr;

    document.getElementById('result-main-tag').textContent = '「' + mainTag + '」';

    const subContainer = document.getElementById('result-sub-tags');
    subContainer.innerHTML = '';
    subTags.forEach(function (t) {
      const span = document.createElement('span');
      span.className = 'result-sub-tag';
      span.textContent = t;
      subContainer.appendChild(span);
    });

    if (radarChart) { try { radarChart.destroy(); } catch (e) {} radarChart = null; }

    var chartWrap = document.querySelector('.chart-section');
    if (typeof Chart === 'undefined') {
      if (chartWrap) chartWrap.innerHTML = '<p style="color:var(--text-secondary);text-align:center;padding:24px;">图表库未加载，下方分数与评语仍可用。</p><canvas id="radar-chart" style="display:none"></canvas>';
    } else {
      try { radarChart = createRadarChart('radar-chart', scores, true); }
      catch (err) {
        console.error(err);
        if (chartWrap) chartWrap.innerHTML = '<p style="color:var(--accent-1);text-align:center;padding:24px;">雷达图渲染失败，分数条与评语仍可用。</p><canvas id="radar-chart" width="0" height="0" style="display:none"></canvas>';
      }
    }

    renderScoreBars(scores);
    renderComments(scores);

    var longBody = document.getElementById("long-comment-body");
    if (longBody) {
      if (typeof getLongCommentParagraph === "function") {
        longBody.textContent = getLongCommentParagraph(z, scores);
      } else {
        longBody.textContent = "";
      }
    }

    window._lastScores = scores;
    window._lastTags = tags;
    window._lastEdition = edition || 'short';
    window._lastEmojiString = emojiStr;
  };

  function showResultToast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    setTimeout(function () {
      el.classList.remove("show");
    }, 3200);
  }

  function saveResultLongScreenshot() {
    var btn = document.getElementById("btn-save-screenshot");
    var area = document.getElementById("result-capture-area");
    if (!area) {
      showResultToast("找不到结果区域");
      return;
    }
    if (typeof html2canvas !== "function") {
      showResultToast("截图库未加载，请检查网络后重试");
      return;
    }
    var prevText = btn ? btn.textContent : "";
    if (btn) {
      btn.disabled = true;
      btn.textContent = "生成中…";
    }
    var scale = Math.min(2, Math.max(1, window.devicePixelRatio || 2));
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        html2canvas(area, {
          scale: scale,
          useCORS: true,
          allowTaint: true,
          backgroundColor: "#0a0a0f",
          logging: false,
          onclone: function (doc) {
            var tag = doc.getElementById("result-main-tag");
            if (tag) tag.style.animation = "none";
            var w = doc.querySelector(".result-capture-area");
            if (w) w.style.background = "#0a0a0f";
          }
        })
          .then(function (canvas) {
            canvas.toBlob(function (blob) {
              if (btn) {
                btn.disabled = false;
                btn.textContent = prevText;
              }
              if (!blob) {
                showResultToast("生成图片失败，请重试");
                return;
              }
              var url = URL.createObjectURL(blob);
              var a = document.createElement("a");
              var day = new Date();
              var mo = day.getMonth() + 1;
              var dd = day.getDate();
              var fname =
                "sbttti-result-" +
                day.getFullYear() +
                (mo < 10 ? "0" : "") +
                mo +
                (dd < 10 ? "0" : "") +
                dd +
                ".png";
              a.href = url;
              a.download = fname;
              a.click();
              URL.revokeObjectURL(url);
              showResultToast("已保存长截图");
            }, "image/png", 0.92);
          })
          .catch(function (err) {
            console.error(err);
            if (btn) {
              btn.disabled = false;
              btn.textContent = prevText;
            }
            showResultToast("截图失败：" + (err && err.message ? err.message : "未知错误"));
          });
      });
    });
  }

  var btnSaveShot = document.getElementById("btn-save-screenshot");
  if (btnSaveShot) {
    btnSaveShot.addEventListener("click", function (e) {
      e.preventDefault();
      saveResultLongScreenshot();
    });
  }
})();
