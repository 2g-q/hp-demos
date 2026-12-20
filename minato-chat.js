/* Shared free tawk.to inbox. Public widget identifiers, not API credentials. */
(function () {
  'use strict';
  if (window.top !== window.self || document.getElementById('minato-chat-embed')) return;
  window.Tawk_API = window.Tawk_API || {};
  var api = window.Tawk_API;
  var header = document.querySelector('.unified-header');
  var actions = document.querySelector('#contact .minato-actions');
  if (!header || !actions) return;

  var trigger;
  function makeButton(id) {
    var button = document.createElement('button');
    button.type = 'button';
    button.id = id;
    button.className = 'chat-trigger';
    button.textContent = 'チャットで相談';
    button.hidden = true;
    button.addEventListener('click', function () {
      trigger = button;
      api.showWidget();
      api.maximize();
    });
    return button;
  }
  var topButton = makeButton('minato-chat-label');
  var contactButton = makeButton('minato-chat-contact');
  header.insertBefore(topButton, header.querySelector('nav'));
  actions.prepend(contactButton);

  // Both entry points stay in document flow, even on wide screens.
  api.onLoad = function () {
    if (!api.isChatMaximized()) api.hideWidget();
    topButton.hidden = contactButton.hidden = false;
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
