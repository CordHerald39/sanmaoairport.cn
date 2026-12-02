/* ============================================================
   三毛机场 · 全站弹窗广告控制
   规则：每次打开页面 / 每次刷新 都弹 —— 不写 cookie、不写 localStorage /
   sessionStorage、不做频次记忆。关闭只对当前这次页面生命周期生效。
   ============================================================ */
(function () {
  'use strict';

  var AD = {
    label: '广告',
    title: 'Clash 机场推荐',
    image: 'https://free.picui.cn/free/2026/06/05/6a229370bf0c1.png',
    alt: 'Clash 机场推荐广告',
    href: 'https://189.24.66.76/register?aff=DjVQGjJK',
    cta: '加速器下载',
    ctaAria: '打开加速器下载页面'
  };

  function buildPopup() {
    var mask = document.createElement('div');
    mask.className = 'popup-mask';
    mask.id = 'siteAdPopup';
    mask.setAttribute('role', 'dialog');
    mask.setAttribute('aria-modal', 'true');
    mask.setAttribute('aria-labelledby', 'popup-title');
    mask.setAttribute('data-ad', 'clash-airport-recommend');

    mask.innerHTML =
      '<div class="popup-content" role="document">' +
        '<button class="popup-close" type="button" aria-label="关闭广告">×</button>' +
        '<span class="popup-ad-label">' + AD.label + '</span>' +
        '<div class="popup-stack">' +
          '<a class="popup-link" href="' + AD.href + '" target="_blank" ' +
            'rel="sponsored noopener noreferrer">' +
            '<p class="popup-title" id="popup-title">' + AD.title + '</p>' +
            '<img class="popup-image" src="' + AD.image + '" alt="' + AD.alt + '" ' +
              'loading="lazy" referrerpolicy="no-referrer">' +
          '</a>' +
          '<div class="popup-shop-wrap">' +
            '<a class="popup-shop-btn" href="' + AD.href + '" target="_blank" ' +
              'rel="sponsored noopener noreferrer" aria-label="' + AD.ctaAria + '">' +
              AD.cta +
            '</a>' +
          '</div>' +
        '</div>' +
      '</div>';

    return mask;
  }

  function openPopup() {
    /* 已存在则不重复插入，直接把隐藏态清掉 */
    var exist = document.getElementById('siteAdPopup');
    if (exist) { exist.hidden = false; return exist; }

    var mask = buildPopup();
    document.body.appendChild(mask);
    document.body.classList.add('ad-open');

    /* 关闭按钮 */
    mask.querySelector('.popup-close').addEventListener('click', function () {
      closePopup();
    });

    /* 点遮罩空白处关闭 */
    mask.addEventListener('click', function (e) {
      if (e.target === mask) closePopup();
    });

    /* ESC 关闭 */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !mask.hidden) closePopup();
    });

    /* 广告位曝光埋点（可用于后续统计，不影响弹出行为） */
    if (window.dataLayer && typeof window.dataLayer.push === 'function') {
      window.dataLayer.push({ event: 'ad_impression', ad_slot: 'site_popup', ad_name: AD.title });
    }
    return mask;
  }

  function closePopup() {
    var mask = document.getElementById('siteAdPopup');
    if (!mask) return;
    mask.style.display = 'none';
    mask.hidden = true;
    document.body.classList.remove('ad-open');
    /* 只在本次页面生命周期内隐藏；刷新/重开页面会重新构建并再次弹出 */
  }

  /* 每次进入页面立即弹出：DOM 就绪即执行，不等待图片 */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', openPopup);
  } else {
    openPopup();
  }

  /* 从 bfcache 恢复（浏览器后退）时也重新弹一次，保证"每次打开都弹" */
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) { closePopup(); openPopup(); }
  });

  window.SiteAdPopup = { open: openPopup, close: closePopup };
})();
