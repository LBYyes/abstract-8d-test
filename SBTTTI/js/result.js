(function () {
  let radarChart = null;

  function generateTags(scores) {
    const tags = [];

    // 单维度标签
    TAG_RULES.single.forEach(function (rule) {
      if (scores[rule.dimension] >= rule.min) {
        tags.push(rule.tag);
      }
    });

    // 组合标签
    TAG_RULES.combo.forEach(function (rule) {
      const match = rule.conditions.every(function (cond) {
        const val = scores[cond.dimension];
        if (cond.min !== undefined && val < cond.min) return false;
        if (cond.max !== undefined && val > cond.max) return false;
        return true;
      });
      if (match) tags.push(rule.tag);
    });

    if (tags.length === 0) {
      // 找最高分维度给个默认标签
      let maxKey = 'ZHN', maxVal = 0;
      DIMENSIONS.forEach(function (d) {
        if (scores[d.key] > maxVal) {
          maxVal = scores[d.key];
          maxKey = d.key;
        }
      });
      const fallbackMap = {
        HOR: '潜在LSP', WBD: '隐藏怪人', SNL: '社交达人',
        BLZ: '摆烂预备役', PXC: '有点自信', NJD: '卷的胚子',
        ZTD: '嘴上功夫', ZHN: '整活萌新'
      };
      tags.push(fallbackMap[maxKey]);
    }

    return tags;
  }

  function getComment(dimension, score) {
    if (score <= 30) return COMMENTS[dimension].low;
    if (score <= 70) return COMMENTS[dimension].mid;
    return COMMENTS[dimension].high;
  }

  function createRadarChart(canvasId, scores, animated) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    const labels = DIMENSIONS.map(function (d) { return d.name; });
    const data = DIMENSIONS.map(function (d) { return scores[d.key]; });

    const config = {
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
          pointRadius: 4,
          pointHoverRadius: 6,
          fill: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        animation: animated ? {
          duration: 1000,
          easing: 'easeOutCubic'
        } : false,
        scales: {
          r: {
            beginAtZero: true,
            max: 100,
            ticks: {
              stepSize: 25,
              color: 'rgba(255,255,255,0.3)',
              backdropColor: 'transparent',
              font: { size: 10 }
            },
            grid: {
              color: 'rgba(255,255,255,0.06)'
            },
            angleLines: {
              color: 'rgba(255,255,255,0.08)'
            },
            pointLabels: {
              color: '#ffffff',
              font: {
                size: 13,
                weight: 600,
                family: 'Noto Sans SC'
              }
            }
          }
        },
        plugins: {
          legend: { display: false }
        }
      }
    };

    return new Chart(ctx, config);
  }

  function renderScoreBars(scores) {
    const container = document.getElementById('scores-section');
    container.innerHTML = '';

    DIMENSIONS.forEach(function (dim) {
      const val = scores[dim.key];
      const item = document.createElement('div');
      item.className = 'score-item';
      item.innerHTML =
        '<div class="score-label">' +
          '<span class="dim-name">' + dim.icon + ' ' + dim.name + '</span>' +
          '<span class="dim-value">' + val + '</span>' +
        '</div>' +
        '<div class="score-bar-bg">' +
          '<div class="score-bar-fill" data-width="' + val + '"></div>' +
        '</div>';
      container.appendChild(item);
    });

    // 延迟触发动画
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
      const comment = getComment(dim.key, scores[dim.key]);
      const item = document.createElement('div');
      item.className = 'comment-item';
      item.innerHTML =
        '<span class="comment-icon">' + dim.icon + '</span>' +
        '<span class="comment-text">' +
          '<span class="dim-label">' + dim.name + ':</span>' +
          comment +
        '</span>';
      list.appendChild(item);
    });
  }

  window.renderResult = function (scores, edition) {
    const editionLabel = edition === 'full' ? '专业版 · 64 题' : '精简版 · 32 题';
    const subEl = document.getElementById('result-header-sub');
    var g = window.SBTTTI_gender || '不愿透露';
    var z = window.SBTTTI_zodiac || '未知';
    var profileBits = [];
    if (g && g !== '不愿透露') profileBits.push(g);
    if (z && z !== '未知') profileBits.push(z);
    var subLine =
      editionLabel +
      ' · 你的抽象人格报告已生成' +
      (profileBits.length ? ' · ' + profileBits.join(' · ') : '') +
      ' · 已应用整活倍率（单维 0.7～1.3）';
    if (subEl) subEl.textContent = subLine;

    const tags = generateTags(scores);
    const mainTag = tags[0];
    const subTags = tags.slice(1);

    var emojiRow = document.getElementById('result-emoji-row');
    var emojiStr =
      typeof getResultEmojiString === 'function'
        ? getResultEmojiString(tags, g, z)
        : '🤣 😊';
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

    if (radarChart) {
      try {
        radarChart.destroy();
      } catch (e) { /* ignore */ }
      radarChart = null;
    }

    var chartWrap = document.querySelector('.chart-section');
    if (typeof Chart === 'undefined') {
      if (chartWrap) {
        chartWrap.innerHTML = '<p style="color:var(--text-secondary);text-align:center;padding:24px;">图表库未加载（请检查网络或关闭离线模式），下方分数与评语仍可用。</p><canvas id="radar-chart" style="display:none"></canvas>';
      }
    } else {
      try {
        radarChart = createRadarChart('radar-chart', scores, true);
      } catch (err) {
        console.error(err);
        if (chartWrap) {
          chartWrap.innerHTML = '<p style="color:var(--accent-1);text-align:center;padding:24px;">雷达图渲染失败，分数条与评语仍可用。</p><canvas id="radar-chart" width="0" height="0" style="display:none"></canvas>';
        }
      }
    }

    renderScoreBars(scores);

    renderComments(scores);

    window._lastScores = scores;
    window._lastTags = tags;
    window._lastEdition = edition || 'short';
    window._lastEmojiString = emojiStr;
  };
})();
