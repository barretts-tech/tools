// Stand-in for Apps Script's google.script.run on barrettsapps.tech pages.
// A page sets window.GS_APP = '<app key>' and loads this file; its existing calls like
//   google.script.run.withSuccessHandler(ok).withFailureHandler(fail).someFunction(a, b)
// then go to /api/<app key>, and the Worker forwards them to that app's Apps Script.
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
      .catch(function (err) { if (fail) fail(err); else console.error(err); });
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
