(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '×' : '☰';
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
    if (toggle) toggle.textContent = '☰';
  }));

  const form = document.getElementById('kidney-form');
  if (!form) return;
  let step = 1;
  const total = 4;
  const steps = [...form.querySelectorAll('.quiz-step')];
  const next = document.getElementById('next-btn');
  const back = document.getElementById('back-btn');
  const submit = document.getElementById('submit-btn');
  const error = document.getElementById('quiz-error');
  const progress = document.getElementById('progress-bar');
  const label = document.getElementById('step-label');
  const success = document.getElementById('quiz-success');
  const privacy = form.querySelector('.quiz-privacy');

  function render() {
    steps.forEach(el => el.classList.toggle('active', Number(el.dataset.step) === step));
    label.textContent = `STEP ${step} OF ${total}`;
    progress.style.width = `${step / total * 100}%`;
    back.hidden = step === 1;
    next.hidden = step === total;
    submit.hidden = step !== total;
    error.textContent = '';
  }
  function validStep() {
    const active = steps.find(el => Number(el.dataset.step) === step);
    if (step < 4) {
      const selected = active.querySelector('input[type="radio"]:checked');
      if (!selected) { error.textContent = 'Please choose an option to continue.'; return false; }
      return true;
    }
    const name = form.elements.name;
    const mobile = form.elements.mobile;
    const consent = form.querySelector('.consent input');
    if (!name.value.trim()) { name.focus(); error.textContent = 'Please enter your name.'; return false; }
    if (!/^[0-9]{10}$/.test(mobile.value.trim())) { mobile.focus(); error.textContent = 'Enter a valid 10-digit mobile number.'; return false; }
    if (!consent.checked) { error.textContent = 'Please confirm the demo enquiry consent.'; return false; }
    return true;
  }
  next.addEventListener('click', () => {
    if (!validStep()) return;
    step = Math.min(total, step + 1);
    render();
  });
  back.addEventListener('click', () => { step = Math.max(1, step - 1); render(); });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!validStep()) return;
    steps.forEach(el => el.hidden = true);
    form.querySelector('.quiz-head').hidden = true;
    form.querySelector('.progress').hidden = true;
    form.querySelector('.quiz-buttons').hidden = true;
    error.hidden = true;
    privacy.hidden = true;
    success.hidden = false;
  });
  document.getElementById('reset-btn').addEventListener('click', () => {
    form.reset();
    steps.forEach(el => { el.hidden = false; });
    form.querySelector('.quiz-head').hidden = false;
    form.querySelector('.progress').hidden = false;
    form.querySelector('.quiz-buttons').hidden = false;
    error.hidden = false;
    privacy.hidden = false;
    success.hidden = true;
    step = 1;
    render();
  });
  render();
})();