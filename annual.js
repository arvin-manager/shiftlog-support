(() => {
  const get = id => document.getElementById(id);
  const form = get('annual');
  const { year, anchor, cycle, phase } = form.elements;
  const lang = document.documentElement.lang;
  const month = get('month');
  const result = get('calendar');
  const label = state => form.dataset[state.toLowerCase()];
  const weekdays = lang === 'ja' ? '日月火水木金土' : '日一二三四五六';
  const status = result.querySelector('[role=status]');
  const manual = get('manual');
  const link = manual.querySelector('input');
  const csv = get('csv');
  const today = new Intl.DateTimeFormat('en', {
    timeZone: lang === 'ja' ? 'Asia/Tokyo' : 'Asia/Taipei', year: 'numeric', month: 'numeric'
  }).formatToParts(new Date());
  const local = Object.fromEntries(today.map(({type, value}) => [type, Number(value)]));
  let months;
  let downloadURL;

  function phases() {
    phase.replaceChildren();
    Array.from(cycle.value).forEach((state, i) => {
      const text = phase.dataset.format.replace('{n}', i + 1).replace('{state}', label(state));
      phase.add(new Option(text, i + 1));
    });
  }

  for (let y = 2000; y <= 2100; y++) year.add(new Option(y + '年', y));
  for (let m = 1; m <= 12; m++) month.add(new Option(m + '月', m));
  for (const day of weekdays) {
    const item = document.createElement('span');
    item.textContent = day;
    get('week').append(item);
  }

  function showMonth() {
    const days = months[Number(month.value) - 1];
    const list = get('dates');
    list.replaceChildren();
    const counts = {};
    for (const {iso, week, state} of days) {
      const item = document.createElement('li');
      if (!list.childElementCount) item.style.gridColumnStart = week + 1;
      item.className = state;
      const time = document.createElement('time');
      time.dateTime = iso;
      time.textContent = Number(iso.slice(-2));
      time.setAttribute('aria-label', iso + ' ' + weekdays[week]);
      item.append(time, label(state));
      list.append(item);
      counts[state] = (counts[state] || 0) + 1;
    }
    get('month-count').textContent = ['D', 'N', 'W', 'R'].filter(state => cycle.value.includes(state))
      .map(state => label(state) + ' ' + (counts[state] || 0)).join('　');
    const url = new URL(location.pathname, location.origin);
    url.hash = new URLSearchParams({
      year: year.value, month: month.value, date: anchor.value, cycle: cycle.value, day: phase.value
    }).toString();
    link.value = url.href;
    manual.hidden = true;
    status.textContent = '';
  }

  function build(focus) {
    const y = Number(year.value);
    const pattern = cycle.value;
    const start = Date.UTC(y, 0, 1);
    // Calendar dates only. The known day may come before or after this year.
    const dayMs = 86400000;
    const first = (start - anchor.valueAsNumber) / dayMs + Number(phase.value) - 1;
    months = Array.from({length: 12}, () => []);
    const rows = [[...document.querySelectorAll('.example thead th')].map(th => th.textContent)];
    const monthly = Array.from({length: 12}, () => [0, 0, 0]);
    const total = [0, 0, 0];
    let saturday = null;
    for (let t = start, i = 0; t < Date.UTC(y + 1, 0, 1); t += dayMs, i++) {
      const date = new Date(t);
      const iso = date.toISOString().slice(0, 10);
      const m = date.getUTCMonth();
      const week = date.getUTCDay();
      const state = pattern[((first + i) % pattern.length + pattern.length) % pattern.length];
      const off = state === 'R';
      months[m].push({iso, week, state});
      rows.push([iso, weekdays[week], label(state)]);
      monthly[m][off ? 1 : 0]++;
      if (week === 6) saturday = off ? m : null;
      if (week === 0 && off && saturday !== null) monthly[saturday][2]++;
    }
    const table = result.querySelector('tbody');
    table.replaceChildren();
    monthly.forEach((counts, m) => {
      const tr = table.insertRow();
      const th = document.createElement('th');
      th.scope = 'row';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = (m + 1) + '月';
      btn.addEventListener('click', () => {
        month.value = String(m + 1);
        showMonth();
        month.focus({preventScroll: true});
        month.scrollIntoView({block: 'start'});
      });
      th.append(btn);
      tr.append(th);
      counts.forEach((n, i) => {
        tr.insertCell().textContent = n;
        total[i] += n;
      });
    });
    ['on', 'off', 'weekends'].forEach((id, i) => { get(id).textContent = total[i]; });
    get('year').textContent = y + '年';
    result.querySelector('caption').textContent = y + '年';
    if (downloadURL) URL.revokeObjectURL(downloadURL);
    const data = '\ufeff' + rows.map(row => row.join(',')).join('\r\n') + '\r\n';
    downloadURL = URL.createObjectURL(new Blob([data], {type: 'text/csv;charset=utf-8'}));
    csv.href = downloadURL;
    csv.download = 'ShiftLog-' + lang + '-' + y + '.csv';
    showMonth();
    result.hidden = false;
    if (focus) result.querySelector('h2').focus();
  }

  function restore() {
    const p = new URLSearchParams(location.hash.slice(1));
    const date = p.get('date') || '';
    const pattern = p.get('cycle') || '';
    if (!Array.from(cycle.options).some(o => o.value === pattern) ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date) || date < anchor.min || date > anchor.max ||
        !Number.isFinite(Date.parse(date)) || !new Date(date).toISOString().startsWith(date) ||
        !Array.from(year.options).some(o => o.value === p.get('year')) ||
        !/^(?:[1-9]|1[0-2])$/.test(p.get('month')) ||
        !/^[1-9]\d?$/.test(p.get('day')) || Number(p.get('day')) > pattern.length) return false;
    cycle.value = pattern;
    phases();
    year.value = p.get('year');
    anchor.value = date;
    phase.value = p.get('day');
    month.value = p.get('month');
    build(false);
    return true;
  }

  form.addEventListener('input', () => { result.hidden = true; });
  cycle.addEventListener('change', phases);
  form.addEventListener('submit', event => {
    event.preventDefault();
    month.value = Number(year.value) === Number(anchor.value.slice(0, 4))
      ? String(Number(anchor.value.slice(5, 7))) : '1';
    build(true);
  });
  month.addEventListener('change', showMonth);
  get('share').addEventListener('click', async () => {
    const value = link.value;
    try {
      await navigator.clipboard.writeText(value);
      if (value === link.value) status.textContent = status.dataset.done;
    } catch {
      if (value !== link.value || result.hidden) return;
      manual.hidden = false;
      link.select();
    }
  });
  window.addEventListener('hashchange', () => {
    if (!restore()) result.hidden = true;
  });
  if (!restore()) {
    year.value = String(local.year);
    anchor.value = local.year + '-' + String(local.month).padStart(2, '0') + '-01';
    phases();
  }
  form.hidden = false;
})();

(() => {
  const status = document.querySelector('.cite [role=status]');
  document.querySelectorAll('.cite input').forEach(input => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = status.dataset.copy;
    button.setAttribute('aria-label', button.textContent + ' ' + input.parentElement.textContent.trim());
    input.parentElement.after(button);
    input.addEventListener('focus', () => input.select());
    button.addEventListener('click', async () => {
      status.textContent = '';
      try {
        await navigator.clipboard.writeText(input.value);
        status.textContent = status.dataset.done;
      } catch {
        input.focus();
        input.select();
      }
    });
  });
})();
