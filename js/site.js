/* 디에스솔텍 홈페이지 공통 동작: 모바일 전체 메뉴, 메인 배너 넘기기 */
(function () {
  'use strict';

  // ---------- 모바일 전체 메뉴 ----------
  var openBtn = document.querySelector('[data-menu-open]');
  var drawer = document.getElementById('drawer');
  if (openBtn && drawer) {
    var closeBtn = drawer.querySelector('[data-menu-close]');
    var lastFocus = null;
    function openMenu() {
      lastFocus = document.activeElement;
      drawer.hidden = false;
      openBtn.setAttribute('aria-expanded', 'true');
      document.documentElement.classList.add('no-scroll');
      document.body.classList.add('no-scroll');
      closeBtn.focus();
    }
    function closeMenu() {
      drawer.hidden = true;
      openBtn.setAttribute('aria-expanded', 'false');
      document.documentElement.classList.remove('no-scroll');
      document.body.classList.remove('no-scroll');
      (lastFocus || openBtn).focus();
    }
    openBtn.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', closeMenu);
    document.addEventListener('keydown', function (e) {
      if (drawer.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); closeMenu(); return; }
      if (e.key === 'Tab') {
        // 메뉴가 열려 있는 동안 포커스를 메뉴 안에 둔다
        var f = drawer.querySelectorAll('a[href],button');
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    // PC 폭으로 넓어지면 열린 메뉴를 닫는다
    var mq = window.matchMedia('(min-width:1100px)');
    var onMq = function () { if (mq.matches && !drawer.hidden) closeMenu(); };
    if (mq.addEventListener) mq.addEventListener('change', onMq); else mq.addListener(onMq);
  }

  // ---------- 메인 배너 ----------
  var hero = document.querySelector('[data-hero]');
  if (hero) {
    var slides = hero.querySelectorAll('.slide');
    var dots = hero.querySelectorAll('.dot');
    var pauseBtn = hero.querySelector('.pause');
    var cur = 0, timer = null;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var playing = !reduce;
    function show(i) {
      slides[cur].classList.remove('on');
      dots[cur].setAttribute('aria-current', 'false');
      cur = (i + slides.length) % slides.length;
      slides[cur].classList.add('on');
      dots[cur].setAttribute('aria-current', 'true');
    }
    function start() { stop(); if (playing) timer = setInterval(function () { show(cur + 1); }, 6000); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function setPlaying(p) {
      playing = p;
      pauseBtn.setAttribute('aria-pressed', p ? 'false' : 'true');
      pauseBtn.setAttribute('aria-label', p ? pauseBtn.dataset.pause : pauseBtn.dataset.play);
      pauseBtn.querySelector('.i-pause').style.display = p ? '' : 'none';
      pauseBtn.querySelector('.i-play').style.display = p ? 'none' : '';
      start();
    }
    dots.forEach(function (d, i) { d.addEventListener('click', function () { show(i); start(); }); });
    pauseBtn.addEventListener('click', function () { setPlaying(!playing); });
    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', start);
    hero.addEventListener('focusin', stop);
    hero.addEventListener('focusout', start);
    setPlaying(playing);
  }
})();
