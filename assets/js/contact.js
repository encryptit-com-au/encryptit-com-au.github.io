/*
 * Inquiry form.
 *
 * With a form endpoint configured in _config.yml, the form is posted there.
 * Without one, submitting composes an email and opens the visitor's mail app.
 */
(function () {
  'use strict';

  var form = document.getElementById('inquiry');
  if (!form) return;

  var status = document.getElementById('form-status');
  var submit = form.querySelector('[type="submit"]');
  var email = form.dataset.email;
  var endpoint = form.dataset.endpoint;

  function value(name) {
    var input = form.elements[name];
    return input ? input.value.trim() : '';
  }

  function message() {
    return [
      'Name: ' + value('name'),
      'Company: ' + (value('company') || 'n/a'),
      'Email: ' + value('email'),
      '',
      value('message')
    ].join('\r\n');
  }

  function mailto() {
    return 'mailto:' + email +
      '?subject=' + encodeURIComponent('Inquiry from ' + value('name')) +
      '&body=' + encodeURIComponent(message());
  }

  function link(href, text) {
    var a = document.createElement('a');
    a.href = href;
    a.textContent = text;
    return a;
  }

  // Replaces the status message with the given strings and elements.
  function say(parts) {
    status.textContent = '';
    parts.forEach(function (part) {
      status.appendChild(typeof part === 'string' ? document.createTextNode(part) : part);
    });
  }

  function done() {
    say(['Thank you. Your inquiry has been sent.']);
    form.reset();
  }

  function failed() {
    say(['Sorry, that did not go through. Please try again, or email ', link('mailto:' + email, email), '.']);
  }

  function sendToEndpoint() {
    submit.disabled = true;
    fetch(endpoint, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    })
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json().catch(function () { return {}; });
      })
      .then(function (result) {
        if (result.ok === false) throw new Error('rejected');
        done();
      })
      .catch(failed)
      .finally(function () {
        submit.disabled = false;
      });
  }

  function sendByEmail() {
    var url = mailto();
    var copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'link-button';
    copy.textContent = 'Copy the message instead.';
    copy.addEventListener('click', function () {
      function finished(ok) {
        copy.textContent = ok ? 'Copied. Paste it into an email.' : 'Copying failed in this browser.';
      }
      if (!navigator.clipboard) {
        finished(false);
        return;
      }
      navigator.clipboard.writeText(message()).then(
        function () { finished(true); },
        function () { finished(false); }
      );
    });

    window.location.href = url;
    say([
      'Your email app should open with your inquiry. If it doesn’t, ',
      link(url, 'try again'),
      ' or email ',
      link('mailto:' + email, email),
      '. ',
      copy
    ]);
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (value('_gotcha')) { // only bots fill the hidden field
      done();
      return;
    }
    if (endpoint) {
      sendToEndpoint();
    } else {
      sendByEmail();
    }
  });
}());
