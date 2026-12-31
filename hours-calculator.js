(() => {
  const form = document.querySelector('#hours-form');
  const { start, end, unpaid, next } = form.elements;
  const error = form.querySelector('[role=alert]');
  const output = form.querySelector('output');
  const decimal = new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: 2 });
  const duration = minutes => form.dataset.time
    .replace('{h}', Math.floor(minutes / 60)).replace('{m}', minutes % 60);

  function calculate() {
    error.hidden = output.hidden = true;
    if (!form.checkValidity()) return;
    const span = (end.valueAsNumber - start.valueAsNumber) / 60000 + (next.checked ? 1440 : 0);
    const paid = span - unpaid.valueAsNumber;
    if (span <= 0 || span > 1440 || paid <= 0) {
      error.textContent = span <= 0 || span > 1440 ? form.dataset.invalid : form.dataset.tooLong;
      error.hidden = false;
      return;
    }
    document.querySelector('#paid').textContent = duration(paid);
    document.querySelector('#gross').textContent = duration(span);
    document.querySelector('#decimal').textContent = decimal.format(paid / 60);
    output.hidden = false;
  }

  form.addEventListener('input', event => {
    if ((event.target === start || event.target === end) && start.value && end.value) {
      next.checked = end.valueAsNumber <= start.valueAsNumber;
    }
    calculate();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    calculate();
    (error.hidden ? output : error).scrollIntoView({ block: 'nearest' });
  });
  form.hidden = false;
  calculate();
})();
