/* Homepage "Join the list" form: send new sign-ups to Brevo as well as Shopify.
   Fire-and-forget, like nb-contact.js: the Shopify form submits normally either way. */
(function () {
  document.querySelectorAll('.nb-home-newsletter__form').forEach(function (form) {
    form.addEventListener('submit', function () {
      const emailInput = form.querySelector('input[name="contact[email]"]');
      const email = emailInput ? emailInput.value.trim() : '';
      if (!email || !emailInput.checkValidity()) return;
      const nameInput = form.querySelector('input[name="contact[first_name]"]');

      fetch('https://nibana-brevo-sync.nibana.workers.dev/?key=ccda216d6eb89592caad18eeb754697f774263bdfa84666c', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email,
          first_name: nameInput ? nameInput.value.trim() : '',
          last_name: '',
          tags: ['newsletter', 'Source: /homepage'],
          consent: true,
        }),
        keepalive: true, // the page navigates away on submit
      }).catch(function () {});
      // Do not preventDefault(): Shopify's customer form submits as before.
    }, { capture: true });
  });
})();
