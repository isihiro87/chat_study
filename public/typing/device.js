// 画面幅だけで判定すると、PCの小さなウィンドウでも練習できなくなる。
(() => {
  const phone = navigator.userAgentData?.mobile ||
    /iPhone|iPod|Android.+Mobile|Windows Phone/i.test(navigator.userAgent);
  const touchOnly = matchMedia('(pointer: coarse)').matches && !matchMedia('(any-pointer: fine)').matches;
  window.typingStudyOnly = Boolean(phone || touchOnly);
  document.documentElement.classList.toggle('study-only', window.typingStudyOnly);
})();
