/*
 * 호서 LMS 체크 - Safari 북마클릿 (읽기 쉬운 원본)
 *
 * 북마크 주소에는 이 파일이 아니라 bookmarklet.txt 의 한 줄짜리 코드를 넣으세요.
 * (북마크 주소는 한 줄이어야 하고, 줄 단위 주석(//)이 있으면 그 뒤가 전부 무시됩니다.)
 *
 * 하는 일
 * 1. LMS(learn.hoseo.ac.kr)가 아닌 곳에서 누르면 LMS로 이동합니다. (도착 후 한 번 더 누르기)
 * 2. 이미 화면이 떠 있으면(Userscripts 앱으로 설치했거나 두 번 누른 경우) 새로 넣지 않고 열기만 합니다.
 * 3. GitHub Pages의 최신 스크립트를 넣습니다. 안 되면 저장소(raw) 파일을 받아 넣습니다.
 *    data-hlc-inject 표시가 있어야 스크립트가 "북마크로 실행됨"을 알고 바로 화면을 엽니다.
 */
(function () {
  var LMS = 'https://learn.hoseo.ac.kr';
  var PAGES = 'https://selfhiam.github.io/Iphone_hoseo_LMS_checker/hoseo-lms-check.user.js';
  var RAW = 'https://raw.githubusercontent.com/selfhiam/Iphone_hoseo_LMS_checker/main/hoseo-lms-check.user.js';
  var MSG_FAIL = '\uC2A4\uD06C\uB9BD\uD2B8\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC778\uD130\uB137 \uC5F0\uACB0\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.';
  if (location.origin !== LMS) {
    location.href = LMS + '/my/';
    return;
  }
  var running = document.getElementById('hoseo-lms-check');
  if (running) {
    running.dispatchEvent(new CustomEvent('hlc-open'));
    return;
  }
  function add(script) {
    script.setAttribute('data-hlc-inject', '1');
    document.documentElement.appendChild(script);
  }
  var s = document.createElement('script');
  s.src = PAGES + '?t=' + Date.now();
  s.onerror = function () {
    fetch(RAW + '?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (code) {
        var inline = document.createElement('script');
        inline.textContent = code;
        add(inline);
      })
      .catch(function () { alert(MSG_FAIL); });
  };
  add(s);
})();
