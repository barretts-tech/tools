// Feedback button for barrettsapps.tech: the launcher page (index.html loads this file) and every app
// hosted here (gs.js loads it). Adds a "Feedback" button to the end of the page's .app-header and opens a
// short form: type, message, up to 3 pictures (picked, or pasted on a computer). Sends to /api/launcher ->
// feedbackSubmit in D-Tools Automation (Feedback.gs), which emails the Feedback list (reply-to = sender) and logs a row
// on the Feedback tab of the Tool Registry. The app, page, device and recent page errors go along automatically.
(function () {
  if (window.BT_FEEDBACK) return;
  window.BT_FEEDBACK = true;

  // Recent errors on this page (gs.js starts this list earlier, so it also has errors from before this file loaded).
  var errs = window.BT_ERRORS = window.BT_ERRORS || [];
  if (!window.BT_ERRORS_HOOKED) {
    window.BT_ERRORS_HOOKED = true;
    var note = function (t) { errs.push(new Date().toLocaleTimeString() + '  ' + t); if (errs.length > 20) errs.shift(); };
    window.BT_NOTE_ERROR = note;
    window.addEventListener('error', function (e) { note((e.message || 'Error') + (e.filename ? ' (' + e.filename.split('/').pop() + ':' + e.lineno + ')' : '')); });
    window.addEventListener('unhandledrejection', function (e) { note('Unhandled: ' + (e.reason && e.reason.message || e.reason)); });
  }

  var TYPES = ['Problem', 'Idea', 'Question'];
  var MAX_PICS = 3, MAX_EDGE = 1600;
  var pics = [], type = 'Problem', busy = false, box = null;

  var css =
    '.bt-fb-btn{margin-left:auto;display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 4px 0 12px;background:none;border:0;' +
    'color:#fff;font:600 15px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;cursor:pointer;white-space:nowrap;flex:none}' +
    '.bt-fb-btn:hover{color:#BAD80A}.bt-fb-btn svg{width:20px;height:20px}body.mini .bt-fb-btn{display:none}' +
    '@media (max-width:560px){.bt-fb-btn span{display:none}}' +
    '.bt-fb-wrap{position:fixed;inset:0;z-index:9999;background:rgba(24,23,23,.5);display:flex;align-items:center;justify-content:center;padding:16px}' +
    '.bt-fb{background:#fff;color:#181717;width:100%;max-width:480px;max-height:calc(100vh - 32px);overflow:auto;border-radius:10px;box-shadow:0 8px 30px rgba(0,0,0,.3);' +
    'font:16px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;box-sizing:border-box;padding:18px 18px 16px;border-top:4px solid #BAD80A}' +
    '.bt-fb *{box-sizing:border-box;letter-spacing:normal;text-transform:none}.bt-fb p{color:inherit}' +
    '.bt-fb h2{font:600 1.15rem "Exo 2",system-ui,sans-serif;margin:0 0 4px}.bt-fb .sub{color:#5C5A5A;font-size:14px;margin:0 0 14px}' +
    '.bt-fb .seg{display:flex;gap:8px;margin-bottom:12px}.bt-fb .seg button{flex:1;min-height:44px;border:1px solid #DDDCD8;border-radius:999px;background:#fff;color:#181717;font:600 15px system-ui,sans-serif;cursor:pointer}' +
    '.bt-fb .seg button.on{background:#181717;color:#fff;border-color:#181717}' +
    '.bt-fb textarea{display:block;width:100%;min-height:120px;margin:0;padding:10px 12px;border:1px solid #DDDCD8;border-radius:8px;background:#fff;color:#181717;font:16px system-ui,sans-serif;resize:vertical;box-shadow:none}.bt-fb textarea::placeholder{color:#8A8888}' +
    '.bt-fb textarea:focus{outline:2px solid #BAD80A;border-color:#BAD80A}' +
    '.bt-fb .pics{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.bt-fb .pic{position:relative;width:72px;height:72px;border-radius:6px;overflow:hidden;border:1px solid #DDDCD8}' +
    '.bt-fb .pic img{width:100%;height:100%;object-fit:cover}.bt-fb .pic button{position:absolute;top:2px;right:2px;width:26px;height:26px;border-radius:50%;border:0;background:rgba(24,23,23,.75);color:#fff;font-size:15px;line-height:1;cursor:pointer}' +
    '.bt-fb .add{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 14px;border:1px dashed #8A8888;border-radius:8px;background:#F7F7F5;color:#181717;font:600 15px system-ui,sans-serif;cursor:pointer}' +
    '.bt-fb .hint{color:#5C5A5A;font-size:13px;margin:6px 0 0}' +
    '.bt-fb .msg{font-size:14px;margin:10px 0 0;padding:8px 10px;border-radius:6px}.bt-fb .msg.err{background:#FDECEC;color:#9B1C1C}.bt-fb .msg.ok{background:#F3F8D6;color:#3D4700}' +
    '.bt-fb .row{display:flex;gap:10px;justify-content:flex-end;margin-top:14px}' +
    '.bt-fb .row button{min-height:44px;padding:0 18px;border-radius:8px;font:600 15px system-ui,sans-serif;cursor:pointer}' +
    '.bt-fb .cancel{background:#fff;border:1px solid #DDDCD8;color:#181717}.bt-fb .send{background:#BAD80A;border:1px solid #BAD80A;color:#181717}' +
    '.bt-fb .send:disabled{opacity:.6;cursor:default}' +
    '@media (max-width:560px){.bt-fb-wrap{align-items:flex-end;padding:0}.bt-fb{border-radius:12px 12px 0 0;max-height:92vh;padding-bottom:calc(16px + env(safe-area-inset-bottom,0px))}}';

  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
  var esc = function (t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  function addButton() {
    var header = document.querySelector('.app-header');
    if (!header || header.querySelector('.bt-fb-btn')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'bt-fb-btn'; b.setAttribute('aria-label', 'Send feedback');
    b.innerHTML = ICON + '<span>Feedback</span>';
    b.addEventListener('click', open);
    header.appendChild(b);
  }

  function appName() {
    var t = document.querySelector('.app-header .app-title');
    return (t && t.textContent.trim()) || document.title || "Barrett's Tools";
  }

  function device() {
    var standalone = window.navigator.standalone || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
    return navigator.userAgent + ' | ' + window.innerWidth + 'x' + window.innerHeight + (standalone ? ' | Home Screen' : '');
  }

  function open() {
    if (box) return;
    box = document.createElement('div');
    box.className = 'bt-fb-wrap';
    box.innerHTML =
      '<div class="bt-fb" role="dialog" aria-modal="true" aria-labelledby="bt-fb-h">' +
      '<h2 id="bt-fb-h">Send feedback</h2><p class="sub">Goes to the team that looks after these tools. Which app you\'re in and your device are added for you.</p>' +
      '<div class="seg">' + TYPES.map(function (t) { return '<button type="button" data-t="' + t + '"' + (t === type ? ' class="on"' : '') + '>' + t + '</button>'; }).join('') + '</div>' +
      '<textarea id="bt-fb-msg" placeholder="What happened, or what would help?" maxlength="5000"></textarea>' +
      '<div class="pics" id="bt-fb-pics"></div>' +
      '<label class="add" id="bt-fb-add">' + '<input type="file" accept="image/*" multiple hidden id="bt-fb-file">+ Add picture</label>' +
      '<p class="hint">Screenshot first (on iPhone: side + volume-up buttons), then add it here. On a computer you can also paste one.</p>' +
      '<div id="bt-fb-out"></div>' +
      '<div class="row"><button type="button" class="cancel">Cancel</button><button type="button" class="send">Send</button></div>' +
      '</div>';
    document.body.appendChild(box);
    var msg = box.querySelector('#bt-fb-msg');
    msg.value = window.BT_FB_DRAFT || '';
    msg.addEventListener('input', function () { window.BT_FB_DRAFT = msg.value; });
    drawPics();

    box.querySelector('.seg').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      type = b.dataset.t;
      [].forEach.call(box.querySelectorAll('.seg button'), function (x) { x.classList.toggle('on', x === b); });
    });
    box.querySelector('#bt-fb-file').addEventListener('change', function (e) { addFiles(e.target.files); e.target.value = ''; });
    box.addEventListener('paste', function (e) {
      var files = [].filter.call((e.clipboardData && e.clipboardData.files) || [], function (f) { return /^image\//.test(f.type); });
      if (files.length) { e.preventDefault(); addFiles(files); }
    });
    box.querySelector('.cancel').addEventListener('click', close);
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    box.querySelector('.send').addEventListener('click', send);
    document.addEventListener('keydown', onKey);
    setTimeout(function () { msg.focus(); }, 50);
  }

  function onKey(e) { if (e.key === 'Escape') close(); }
  function close() {
    if (!box || busy) return;
    document.removeEventListener('keydown', onKey);
    box.remove(); box = null;
  }

  function show(text, kind) {
    var o = box && box.querySelector('#bt-fb-out');
    if (o) o.innerHTML = text ? '<p class="msg ' + kind + '">' + esc(text) + '</p>' : '';
  }

  function drawPics() {
    if (!box) return;
    box.querySelector('#bt-fb-pics').innerHTML = pics.map(function (p, i) {
      return '<div class="pic"><img alt="Picture ' + (i + 1) + '" src="data:' + p.type + ';base64,' + p.data + '"><button type="button" data-i="' + i + '" aria-label="Remove picture ' + (i + 1) + '">×</button></div>';
    }).join('');
    [].forEach.call(box.querySelectorAll('.pic button'), function (b) {
      b.addEventListener('click', function () { pics.splice(+b.dataset.i, 1); drawPics(); });
    });
    box.querySelector('#bt-fb-add').style.display = pics.length >= MAX_PICS ? 'none' : '';
  }

  function addFiles(list) {
    show('');
    [].slice.call(list || []).forEach(function (f) {
      if (pics.length >= MAX_PICS) { show('Up to ' + MAX_PICS + ' pictures.', 'err'); return; }
      if (!/^image\//.test(f.type)) { show('Only pictures can be attached.', 'err'); return; }
      shrink(f).then(function (p) {
        if (pics.length >= MAX_PICS) return;
        pics.push(p); drawPics();
      }, function () { show('That picture could not be read. Try a screenshot (PNG or JPEG).', 'err'); });
    });
  }

  // Shrinks a picture to at most 1600px on its longest side as a JPEG, so a phone photo is a few hundred KB, not 5 MB.
  function shrink(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () {
        var s = Math.min(1, MAX_EDGE / Math.max(img.naturalWidth, img.naturalHeight));
        var c = document.createElement('canvas');
        c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
        var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        resolve({ type: 'image/jpeg', data: c.toDataURL('image/jpeg', 0.82).split(',')[1] });
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(); };
      img.src = url;
    });
  }

  function send() {
    if (busy || !box) return;
    var text = box.querySelector('#bt-fb-msg').value.trim();
    if (!text && !pics.length) { show('Type a message or add a picture.', 'err'); return; }
    busy = true;
    var btn = box.querySelector('.send'); btn.disabled = true; btn.textContent = 'Sending…';
    show('');
    var body = {
      type: type, message: text, app: window.GS_APP || 'launcher', appName: appName(),
      page: location.pathname + location.search, device: device(), errors: errs.slice(), pictures: pics,
    };
    fetch('/api/launcher', {
      method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fn: 'feedbackSubmit', args: [body] }),
    }).then(function (r) {
      if (r.status === 401) throw new Error('Your sign-in has expired. Copy your message, refresh the page and try again.');
      return r.json();
    }).then(function (d) {
      if (!d.ok) throw new Error(d.error || 'Something went wrong. Try again.');
      busy = false; pics = []; window.BT_FB_DRAFT = ''; type = 'Problem';
      box.querySelector('.bt-fb').innerHTML = '<h2>Thanks!</h2><p class="sub" style="margin-bottom:0">Your feedback was sent. We may follow up by email.</p>' +
        '<div class="row"><button type="button" class="send">Done</button></div>';
      box.querySelector('.send').addEventListener('click', close);
    }).catch(function (err) {
      busy = false; btn.disabled = false; btn.textContent = 'Send';
      show(err instanceof TypeError ? 'Connection problem or expired sign-in. Copy your message, refresh the page and try again.' : err.message, 'err');
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addButton); else addButton();
})();
