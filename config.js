// After deploying the Apps Script as a Web App, paste the /exec URL here
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzg6kPJT9GquUczpmLOFs6w_8zXoDw-O3rN7MqZvVMtmJNTq39__zEM_Q2KA2Aolve7/exec';

(function () {
  var taps = 0;
  var timer = 0;
  document.addEventListener('click', function (event) {
    var title = event.target.closest && event.target.closest('header h1');
    if (!title) {
      taps = 0;
      return;
    }
    taps += 1;
    clearTimeout(timer);
    timer = setTimeout(function () { taps = 0; }, 600);
    if (taps < 3) return;
    taps = 0;
    if (window.getSelection) {
      var selection = window.getSelection();
      if (selection) selection.removeAllRanges();
    }
    if (!/\/admin\.html$/.test(location.pathname) && location.pathname.slice(-10) !== 'admin.html') {
      location.href = 'admin.html';
    }
  });
})();

