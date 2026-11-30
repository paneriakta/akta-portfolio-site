/* Contact form: sends to the same form service as the password request (data/site.json,
 * passwordRequestForm). Without JavaScript the form posts to the service directly. */
(() => {
  const form = document.querySelector('[data-contact-form]');
  if (!form || !form.action || !/^https:/.test(form.action)) return;
  const msg = form.querySelector('[data-contact-msg]');
  const fields = form.querySelector('[data-contact-fields]');
  const actions = form.querySelector('[data-contact-actions]');
  const send = actions.querySelector('button[type="submit"]');
  const say = (text, ok) => { msg.textContent = text; msg.classList.toggle('ok', !!ok); };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const required = [...form.querySelectorAll('[required]')];
    required.forEach((el) => el.removeAttribute('aria-invalid'));
    const bad = required.find((el) => !el.value.trim() || !el.checkValidity());
    if (bad) {
      bad.setAttribute('aria-invalid', 'true');
      say(bad.type === 'email' ? 'Please enter a valid email address.' : 'Please fill in your name, email and message.');
      bad.focus();
      return;
    }
    send.disabled = true; send.textContent = 'Sending…'; say('');
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      fields.hidden = true; actions.hidden = true;
      say('Thanks, your message is on its way. I’ll reply by email.', true);
      msg.setAttribute('tabindex', '-1'); msg.focus();
    } catch {
      send.disabled = false; send.textContent = 'Send message';
      say('That didn’t go through. Please try again in a minute, or email me directly.');
    }
  });
})();
