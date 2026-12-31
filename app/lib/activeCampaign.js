// Sends a signup to ActiveCampaign the same way its own embed code does: it
// loads a small script from ActiveCampaign, and that script calls one of the
// functions below with the result. The embed code itself only works once per
// page, and this site has two forms on the homepage.

function plainText(html) {
  const page = new DOMParser().parseFromString(String(html ?? ''), 'text/html');
  return page.body.textContent.trim();
}

let queue = Promise.resolve();

// Resolves to { ok, message, needsCheck }. needsCheck means ActiveCampaign
// wants proof that the visitor is a person.
export function sendSignup(form) {
  const result = queue.then(() => send(form));
  queue = result;
  return result;
}

function send(form) {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    let timer;

    const finish = (ok, message = '', needsCheck = false) => {
      clearTimeout(timer);
      script.remove();
      resolve({ ok, message: plainText(message), needsCheck });
    };

    // The names ActiveCampaign's reply uses.
    window._show_thank_you = (id, message) => finish(true, message);
    window._show_pc_confirmation = (id, header, detail) => finish(true, detail);
    window._show_unsubscribe = (id, message) => finish(true, message);
    window._show_error = (id, message, html) =>
      finish(false, message, Boolean(html));
    window._show_field_error = (id, field, message) => finish(false, message);

    script.onerror = () => finish(false);
    // If the reply never arrives, or arrives without a result.
    timer = setTimeout(() => finish(false), 20000);
    script.onload = () => {
      clearTimeout(timer);
      timer = setTimeout(() => finish(false), 3000);
    };

    const values = new URLSearchParams(new FormData(form));
    values.set('jsonp', 'true');
    script.src = `${form.action}?${values}`;
    document.head.appendChild(script);
  });
}
