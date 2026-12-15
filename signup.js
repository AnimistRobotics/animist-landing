// Checks the address before a form is sent to the mailing list provider.
// If no provider is set yet, it opens an email to us instead.
(function () {
  var forms = Array.prototype.slice.call(document.querySelectorAll('.signup'));
  function unset(form) { return form.action.indexOf('YOUR-USERNAME') !== -1; }

  // If only one form has been connected, the other uses the same address.
  var ready = forms.filter(function (form) { return !unset(form); })[0];
  if (ready) forms.filter(unset).forEach(function (form) {
    form.action = ready.action;
    form.querySelector('[type="email"]').name = ready.querySelector('[type="email"]').name;
  });

  forms.forEach(function (form) {
    var email = form.querySelector('[type="email"]');
    var message = form.querySelector('.message');
    form.noValidate = true;

    function say(text, isError) {
      message.textContent = text;
      message.className = isError ? 'message error' : 'message';
      message.hidden = !text;
      if (isError) email.setAttribute('aria-invalid', 'true');
      else email.removeAttribute('aria-invalid');
    }

    email.addEventListener('input', function () { say('', false); });

    form.addEventListener('submit', function (event) {
      var address = email.value.trim();
      if (!address || !email.checkValidity()) {
        event.preventDefault();
        say(address ? "That address doesn't look complete. Check it and try again." : 'Enter your email address.', true);
        email.focus();
        return;
      }
      if (unset(form)) {
        event.preventDefault();
        window.location.href = 'mailto:hello@animistrobotics.com?subject=' +
          encodeURIComponent('Add me to the mailing list') +
          '&body=' + encodeURIComponent('Please add ' + address + ' to the Animist Robotics mailing list.');
        say("Your email app should open with a note to us. Send it and we'll add you to the list.", false);
      }
    });
  });
})();
