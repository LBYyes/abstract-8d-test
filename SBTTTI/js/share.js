(function () {
  const btnShare = document.getElementById('btn-share');
  const loadingOverlay = document.getElementById('loading-overlay');
  const toastEl = document.getElementById('toast');

  let shareChart = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    setTimeout(function () {
      toastEl.classList.remove('show');
    }, 2500);
  }

  function buildShareCard(scores, tags) {
    var edition = window._lastEdition || 'short';
    var editionLine = edition === 'full' ? '专业版 · 64 题' : '精简版 · 32 题';
    var edEl = document.getElementById('share-card-edition');
    if (edEl) edEl.textContent = editionLine;

    var shareEmoji = document.getElementById('share-card-emoji');
    if (shareEmoji) {
      var g = window.SBTTTI_gender || '不愿透露';
      var zod = window.SBTTTI_zodiac || '未知';
      shareEmoji.textContent =
        window._lastEmojiString ||
        (typeof getResultEmojiString === 'function' ? getResultEmojiString(tags, g, zod) : '');
    }

    document.getElementById('share-card-tag').textContent = '你是：「' + tags[0] + '」';

    // 分数条
    const scoresContainer = document.getElementById('share-card-scores');
    scoresContainer.innerHTML = '';
    DIMENSIONS.forEach(function (dim) {
      const val = scores[dim.key];
      const row = document.createElement('div');
      row.className = 'share-score-row';
      row.innerHTML =
        '<span class="share-score-name">' + dim.icon + ' ' + dim.name + '</span>' +
        '<div class="share-score-bar-bg">' +
          '<div class="share-score-bar-fill" style="width:' + val + '%"></div>' +
        '</div>' +
        '<span class="share-score-val">' + val + '</span>';
      scoresContainer.appendChild(row);
    });

    // 评语摘要（取最高分维度的评语）
    let maxKey = 'ZHN', maxVal = 0;
    DIMENSIONS.forEach(function (d) {
      if (scores[d.key] > maxVal) {
        maxVal = scores[d.key];
        maxKey = d.key;
      }
    });
    const topDim = DIMENSIONS.find(function (d) { return d.key === maxKey; });
    const level = maxVal <= 30 ? 'low' : maxVal <= 70 ? 'mid' : 'high';
    const commentText = topDim.name + '：' + COMMENTS[maxKey][level];
    document.getElementById('share-card-comment').textContent = '「' + commentText + '」';

    // 绘制分享用雷达图
    if (shareChart) shareChart.destroy();

    const ctx = document.getElementById('share-radar-chart').getContext('2d');
    const labels = DIMENSIONS.map(function (d) { return d.name; });
    const data = DIMENSIONS.map(function (d) { return scores[d.key]; });

    shareChart = new Chart(ctx, {
      type: 'radar',
      data: {
        labels: labels,
        datasets: [{
          data: data,
          backgroundColor: 'rgba(255, 0, 110, 0.15)',
          borderColor: 'rgba(0, 245, 212, 0.8)',
          borderWidth: 2,
          pointBackgroundColor: '#00f5d4',
          pointBorderColor: '#00f5d4',
          pointRadius: 4,
          fill: true
        }]
      },
      options: {
        responsive: false,
        animation: false,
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
            grid: { color: 'rgba(255,255,255,0.06)' },
            angleLines: { color: 'rgba(255,255,255,0.08)' },
            pointLabels: {
              color: '#ffffff',
              font: { size: 12, weight: 600, family: 'Noto Sans SC' }
            }
          }
        },
        plugins: { legend: { display: false } }
      }
    });
  }

  function generateShareImage() {
    const scores = window._lastScores;
    const tags = window._lastTags;

    if (!scores || !tags) {
      showToast('请先完成测试');
      return;
    }

    loadingOverlay.classList.add('active');
    buildShareCard(scores, tags);

    // 等图表渲染完成
    setTimeout(function () {
      const cardEl = document.getElementById('share-card');

      html2canvas(cardEl, {
        backgroundColor: '#0a0a0f',
        scale: 2,
        useCORS: true,
        logging: false
      }).then(function (canvas) {
        loadingOverlay.classList.remove('active');

        // 尝试下载
        try {
          const link = document.createElement('a');
          link.download = '抽象八维人格测试_结果.png';
          link.href = canvas.toDataURL('image/png');
          link.click();
          showToast('图片已保存！');
        } catch (e) {
          // 移动端回退：新窗口打开
          const imgUrl = canvas.toDataURL('image/png');
          const win = window.open('');
          if (win) {
            win.document.write('<img src="' + imgUrl + '" style="max-width:100%">');
            win.document.title = '长按保存图片';
            showToast('请长按图片保存');
          } else {
            showToast('保存失败，请截图保存');
          }
        }
      }).catch(function () {
        loadingOverlay.classList.remove('active');
        showToast('生成失败，请截图保存');
      });
    }, 500);
  }

  btnShare.addEventListener('click', generateShareImage);
})();
