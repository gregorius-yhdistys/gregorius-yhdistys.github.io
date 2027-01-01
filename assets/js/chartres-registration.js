(() => {
  const panel = document.getElementById('chartres-registration');
  const pending = panel.querySelector('[data-pending]');
  const open = panel.querySelector('[data-open]');
  const closed = panel.querySelector('[data-closed]');
  const timer = panel.querySelector('[role="timer"]');
  const template = panel.querySelector('template');
  const link = template.content.querySelector('a');
  const starts = Date.parse(pending.querySelector('time').dateTime);
  // Both boundaries are in Finnish winter time. Include all of 20 March.
  const ends = Date.parse('2027-03-21T00:00:00+02:00');
  let timeout;

  function update() {
    clearTimeout(timeout);
    const now = Date.now();
    pending.hidden = now >= starts;
    open.hidden = now < starts || now >= ends;
    closed.hidden = now < ends;

    if (open.hidden) link.remove();
    if (now < starts) {
      const seconds = Math.ceil((starts - now) / 1000);
      const days = Math.floor(seconds / 86400);
      const clock = [Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60]
        .map(n => String(n).padStart(2, '0')).join(':');
      timer.textContent = days + ' vrk ' + clock;
      timeout = setTimeout(update, (starts - now) % 1000 || 1000);
    } else if (now < ends) {
      if (!link.isConnected) template.after(link);
      timeout = setTimeout(update, Math.min(ends - now, 60000));
    }
  }

  window.addEventListener('pageshow', update);
  document.addEventListener('visibilitychange', update);
  update();
})();
