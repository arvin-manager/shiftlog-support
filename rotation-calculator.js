(() => {
  const form = document.querySelector('#rotation-form');
  const { cycle, date, phase } = form.elements;
  const result = document.querySelector('#rotation-result');
  const list = document.querySelector('#rotation-days');
  const copy = document.querySelector('#rotation-copy');
  const fallback = document.querySelector('#fallback');
  const link = fallback.querySelector('input');
  const status = result.querySelector('[role=status]');
  const lang = document.documentElement.lang;
  const firstWeekday = lang === 'de' ? 1 : 0;
  const weekday = new Intl.DateTimeFormat(lang, { weekday: 'short', timeZone: 'UTC' });
  const shortDate = new Intl.DateTimeFormat(lang, { month: 'short', day: 'numeric', timeZone: 'UTC' });
  const fullDate = new Intl.DateTimeFormat(lang, { dateStyle: 'long', timeZone: 'UTC' });

  for (let i = 0; i < 7; i++) {
    const label = document.createElement('span');
    label.textContent = weekday.format(Date.UTC(2023, 0, 1 + firstWeekday + i));
    document.querySelector('#weekdays').append(label);
  }

  function setCycle() {
    const [on, off] = Array.from(cycle.value, Number);
    phase.replaceChildren();
    for (let i = 0; i < on + off; i++) {
      const state = i < on ? phase.dataset.work : phase.dataset.off;
      const text = phase.dataset.phase.replace('{n}', i + 1).replace('{state}', state);
      phase.add(new Option(text, i + 1));
    }
  }

  function render(focus) {
    const [on, off] = Array.from(cycle.value, Number);
    const index = offset => (Number(phase.value) - 1 + offset) % (on + off);
    // Advance calendar dates in UTC so daylight saving changes cannot skip or duplicate a day.
    const at = offset => new Date(date.valueAsNumber + offset * 86400000);
    let next = 1;
    while (index(next) >= on) next++;
    let rest = 0;
    while (index(rest) !== on) rest++;
    document.querySelector('#next-work').textContent = shortDate.format(at(next));
    document.querySelector('#next-rest').textContent =
      shortDate.format(at(rest)) + ' – ' + shortDate.format(at(rest + off - 1));

    list.replaceChildren();
    let count = 0;
    for (let i = 0; i < 30; i++) {
      const day = at(i);
      const working = index(i) < on;
      const item = document.createElement('li');
      const time = document.createElement('time');
      const state = document.createElement('span');
      if (i === 0) item.style.gridColumnStart = 1 + (day.getUTCDay() - firstWeekday + 7) % 7;
      if (working) {
        item.className = 'working';
        count++;
      }
      time.dateTime = day.toISOString().slice(0, 10);
      time.setAttribute('aria-label', fullDate.format(day) + ' ' + weekday.format(day));
      time.textContent = day.getUTCDate();
      state.textContent = working ? phase.dataset.work : phase.dataset.off;
      item.append(time, state);
      list.append(item);
    }
    const summary = document.querySelector('#rotation-summary');
    summary.replaceChildren();
    for (const label of [
      fullDate.format(at(0)) + ' – ' + fullDate.format(at(29)),
      phase.dataset.work + ' × ' + count, phase.dataset.off + ' × ' + (30 - count)
    ]) {
      const part = document.createElement('span');
      part.textContent = label;
      summary.append(part);
    }

    const url = new URL(location.pathname, location.origin);
    const params = new URLSearchParams({ date: date.value, day: phase.value });
    if (cycle.value !== '22') params.set('cycle', cycle.value);
    url.hash = params.toString();
    link.value = url.href;
    status.textContent = '';
    fallback.hidden = true;
    result.hidden = false;
    if (focus) result.querySelector('h2').focus();
  }

  const today = new Intl.DateTimeFormat('en', {
    year: 'numeric', month: '2-digit', day: '2-digit',
    timeZone: lang === 'zh-TW' ? 'Asia/Taipei' : undefined
  }).formatToParts(new Date());
  const parts = Object.fromEntries(today.map(({ type, value }) => [type, value]));
  date.value = [parts.year, parts.month, parts.day].join('-');
  if (lang === 'ja') cycle.value = '42';
  setCycle();

  function readLink() {
    const params = new URLSearchParams(location.hash.slice(1));
    const pattern = params.get('cycle') ?? '22';
    const start = params.get('date') ?? '';
    const day = params.get('day') ?? '';
    const [on, off] = Array.from(pattern, Number);
    if (!Array.from(cycle.options).some(o => o.value === pattern) ||
        !/^[1-8]$/.test(day) || Number(day) > on + off ||
        !/^\d{4}-\d{2}-\d{2}$/.test(start) || start < date.min || start > date.max) return;
    const parsed = new Date(start + 'T00:00:00Z');
    if (!Number.isFinite(parsed.getTime()) || !parsed.toISOString().startsWith(start)) return;
    cycle.value = pattern;
    setCycle();
    phase.value = day;
    date.value = start;
    render(false);
  }

  form.addEventListener('input', () => { result.hidden = true; });
  cycle.addEventListener('change', setCycle);
  form.addEventListener('submit', event => {
    event.preventDefault();
    render(true);
  });
  copy.addEventListener('click', async () => {
    const url = link.value;
    try {
      await navigator.clipboard.writeText(url);
      if (link.value === url) status.textContent = copy.dataset.done;
    } catch {
      if (result.hidden || link.value !== url) return;
      fallback.hidden = false;
      link.select();
    }
  });
  window.addEventListener('hashchange', readLink);
  readLink();
  form.hidden = false;
})();
