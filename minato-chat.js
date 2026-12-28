/* Shared free tawk.to inbox. Public widget identifiers, not API credentials. */
(function () {
  'use strict';
  if (window.top !== window.self || document.getElementById('minato-chat-embed')) return;
  window.Tawk_API = window.Tawk_API || {};
  var api = window.Tawk_API;
  var header = document.querySelector('.unified-header');
  var actions = document.querySelector('#contact .minato-actions');
  if (!header || !actions) return;

  // The original anchor still leads to the contact section without JavaScript.
  var link = header.querySelector('a[href="#contact"]');
  if (!link) return;
  var opener = document.createElement('button');
  opener.type = 'button';
  opener.className = 'chat-trigger';
  opener.textContent = link.textContent;
  opener.setAttribute('aria-haspopup', 'dialog');
  opener.setAttribute('aria-controls', 'contact-options');
  link.remove();
  header.insertBefore(opener, header.querySelector('nav'));

  var dialog = document.createElement('dialog');
  dialog.id = 'contact-options';
  dialog.setAttribute('aria-labelledby', 'contact-options-title');
  dialog.innerHTML = '<div class="options-body">' +
    '<div class="options-head"><h2 id="contact-options-title" tabindex="-1" autofocus>相談方法を選ぶ</h2>' +
    '<button type="button" aria-label="閉じる">×</button></div>' +
    '<div class="options-list"></div></div>';
  document.body.appendChild(dialog);
  var list = dialog.querySelector('.options-list');
  var trigger;
  var chat = document.createElement('button');
  chat.type = 'button';
  chat.id = 'minato-chat-label';
  chat.textContent = 'チャットで相談';
  list.appendChild(chat);
  actions.querySelectorAll('a').forEach(function (source) {
    var option = source.cloneNode(true);
    option.addEventListener('click', function () { dialog.close(); });
    list.appendChild(option);
  });
  var contactButton = document.createElement('button');
  contactButton.type = 'button';
  contactButton.id = 'minato-chat-contact';
  contactButton.className = 'chat-trigger';
  contactButton.textContent = 'チャットで相談';
  var direct = 'https://tawk.to/chat/6aaa30eee1b9133446619b3c/1k2kcu952';
  var ready = false;
  actions.prepend(contactButton);

  opener.addEventListener('click', function () { dialog.showModal(); });
  dialog.querySelector('.options-head button').addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) dialog.close();
  });
  document.querySelectorAll('main a[href="#contact"].btn, .hero-cta a[href="#contact"]').forEach(function (cta) {
    cta.addEventListener('click', function (event) {
      event.preventDefault();
      dialog.showModal();
    });
  });
  function openChat(event) {
    if (!ready) {
      window.open(direct, '_blank', 'noopener,noreferrer');
      return;
    }
    trigger = event.currentTarget === chat ? opener : contactButton;
    if (dialog.open) dialog.close();
    api.showWidget();
    api.maximize();
  }
  chat.addEventListener('click', openChat);
  contactButton.addEventListener('click', openChat);
  // Keep the self-check and all answers isolated from the external widget.
  if (document.body.classList.contains('security-page')) return;
  api.onLoad = function () {
    if (!api.isChatMaximized()) api.hideWidget();
    ready = true;
  };
  api.onChatMinimized = function () {
    api.hideWidget();
    if (trigger) trigger.focus({ preventScroll: true });
  };
  window.Tawk_LoadStart = new Date();
  var script = document.createElement('script');
  script.id = 'minato-chat-embed';
  script.async = true;
  script.src = 'https://embed.tawk.to/6aaa30eee1b9133446619b3c/1k2kcu952';
  script.charset = 'UTF-8';
  script.setAttribute('crossorigin', '*');
  document.head.appendChild(script);
})();
