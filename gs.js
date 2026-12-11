// Stand-in for Apps Script's google.script.run on barrettsapps.tech pages.
// A page sets window.GS_APP = '<app key>' and loads this file; its existing calls like
//   google.script.run.withSuccessHandler(ok).withFailureHandler(fail).someFunction(a, b)
// then go to /api/<app key>, and the Worker forwards them to that app's Apps Script.
// Recent page errors, sent with the Feedback form (feedback.js, loaded at the end of this file). Started here, before
// the app's own scripts run, so errors while the page loads are caught too.
(function () {
  if (window.BT_ERRORS_HOOKED) return;
  window.BT_ERRORS_HOOKED = true;
  var errs = window.BT_ERRORS = window.BT_ERRORS || [];
  var note = window.BT_NOTE_ERROR = function (t) { errs.push(new Date().toLocaleTimeString() + '  ' + t); if (errs.length > 20) errs.shift(); };
  window.addEventListener('error', function (e) { note((e.message || 'Error') + (e.filename ? ' (' + e.filename.split('/').pop() + ':' + e.lineno + ')' : '')); });
  window.addEventListener('unhandledrejection', function (e) { note('Unhandled: ' + (e.reason && e.reason.message || e.reason)); });
})();

(function () {
  function call(name, args, ok, fail) {
    fetch('/api/' + window.GS_APP, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fn: name, args: args }),
    })
      .then(function (r) {
        if (r.status === 401) throw new Error('Your sign-in has expired. Refresh the page and sign in again.');
        return r.json();
      })
      .then(function (d) {
        if (!d.ok) throw new Error(d.error || 'Something went wrong. Try again.');
        if (ok) ok(d.result);
      }, function (err) {
        // A network error here usually means the Cloudflare sign-in expired (the request was redirected to login).
        throw err instanceof TypeError ? new Error('Connection problem or expired sign-in. Refresh the page and try again.') : err;
      })
      .catch(function (err) {
        if (window.BT_NOTE_ERROR) window.BT_NOTE_ERROR('Server call ' + name + ' failed: ' + (err && err.message || err));
        if (fail) fail(err); else console.error(err);
      });
  }

  function runner(ok, fail) {
    return new Proxy({}, {
      get: function (_, name) {
        if (name === 'withSuccessHandler') return function (f) { return runner(f, fail); };
        if (name === 'withFailureHandler') return function (f) { return runner(ok, f); };
        if (name === 'withUserObject') return function () { return runner(ok, fail); };
        return function () { call(String(name), Array.prototype.slice.call(arguments), ok, fail); };
      },
    });
  }

  window.google = window.google || {};
  window.google.script = window.google.script || {};
  Object.defineProperty(window.google.script, 'run', { get: function () { return runner(null, null); } });
  // google.script.url.getLocation: the page's own query string, in the same shape Apps Script gives.
  window.google.script.url = {
    getLocation: function (cb) {
      var parameter = {}, parameters = {};
      new URLSearchParams(location.search).forEach(function (v, k) {
        if (!(k in parameter)) parameter[k] = v;
        (parameters[k] = parameters[k] || []).push(v);
      });
      cb({ parameter: parameter, parameters: parameters, hash: location.hash.replace(/^#/, '') });
    },
  };
})();

// "‹ Tools" link at the start of each app's header, back to the launcher (barrettsapps.tech).
// Hidden in the Time Tracker's pop-out timer (body.mini).
(function () {
  function add() {
    var header = document.querySelector('.app-header');
    if (!header || header.querySelector('.bt-home')) return;
    var style = document.createElement('style');
    style.textContent =
      '.bt-home{color:#fff;text-decoration:none;font:600 15px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;' +
      'display:inline-flex;align-items:center;min-height:44px;padding:0 10px 0 0;margin-right:2px;border-right:1px solid rgba(255,255,255,.25);white-space:nowrap}' +
      '.bt-home:hover{color:#BAD80A}body.mini .bt-home{display:none}';
    document.head.appendChild(style);
    var a = document.createElement('a');
    a.className = 'bt-home';
    a.href = '/';
    a.setAttribute('aria-label', "Back to Barrett's Tools");
    a.textContent = '‹ Tools';
    header.insertBefore(a, header.firstChild);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();

// Feedback button at the end of each app's header (feedback.js).
(function () {
  var s = document.createElement('script');
  s.src = '/feedback.js';
  s.defer = true;
  document.head.appendChild(s);
})();
