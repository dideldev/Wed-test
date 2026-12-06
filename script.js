(function () {
  var el = document.getElementById('countdown');
  var target = new Date(el.dataset.date).getTime();
  function set(id, v) { document.getElementById(id).textContent = v; }
  function tick() {
    var diff = target - Date.now();
    if (diff <= 0) {
      el.textContent = "Today's the day! 🎉";
      clearInterval(timer);
      return;
    }
    set('days', Math.floor(diff / 864e5));
    set('hours', Math.floor(diff % 864e5 / 36e5));
    set('minutes', Math.floor(diff % 36e5 / 6e4));
    set('seconds', Math.floor(diff % 6e4 / 1e3));
  }
  var timer = setInterval(tick, 1000);
  tick();
})();
