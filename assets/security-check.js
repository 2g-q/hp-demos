// No free text, network calls or persistent storage. All state belongs to this page.
(() => {
  'use strict';
  const questions = [
    ['退職や外注終了の際、使わなくなったアカウントを停止していますか？',
      '退職者と契約が終了した外注先の一覧を、現在の利用者一覧と照らし合わせましょう。'],
    ['管理者がログインするとき、二段階認証を使っていますか？',
      '管理者用アカウントごとに、二段階認証の設定状況を確認しましょう。'],
    ['業務に使うソフトの重要な更新情報を、誰が確認するか決めていますか？',
      '更新のお知らせを受け取る人と、更新が必要かどうかを判断する人を決めておきましょう。'],
    ['重要なデータをバックアップから復元できるか、試したことがありますか？',
      'バックアップの取得記録と復元テストの記録を分けて確認しましょう。'],
    ['生成AIに入力してよい情報を社内で決めていますか？',
      '生成AIに顧客情報や社内資料を入力する際のルールを、利用の有無も含めて確認しましょう。']
  ];
  const labels = ['はい', 'いいえ', 'わからない'];
  const byId = id => document.getElementById(id);
  const answers = [];
  let step = 0;
  const prompt = byId('prompt');
  const choices = byId('choices');
  const result = byId('result');
  function render(initial = false) {
    const finished = step === questions.length;
    byId('count').textContent = finished ? '結果' : (step + 1) + ' / ' + questions.length;
    byId('track').replaceChildren(...questions.map((_, i) => {
      const part = document.createElement('span');
      part.className = i < step ? 'filled' : i === step ? 'now' : '';
      return part;
    }));
    byId('back').disabled = step === 0;
    byId('reset').disabled = answers.length === 0;
    byId('back').textContent = finished ? '回答を見直す' : '前の質問へ';
    choices.replaceChildren();
    result.replaceChildren();
    choices.hidden = finished;
    result.hidden = !finished;
    if (finished) {
      const needs = questions.filter((_, i) => answers[i] !== 0);
      prompt.textContent = needs.length ? '確認したい項目は' + needs.length + '件です' : '5項目とも「はい」でした';
      const list = document.createElement('ol');
      for (const [, suggestion] of needs) {
        const item = document.createElement('li');
        item.textContent = suggestion;
        list.append(item);
      }
      const detail = document.createElement('p');
      detail.textContent = (needs.length ? '「いいえ」「わからない」を選んだ項目です。' : '担当者や利用サービスが変わったときに、もう一度確認しましょう。') + '自己回答に基づく目安で、安全性を保証するものではありません。';
      const contact = document.createElement('a');
      contact.href = '#contact';
      contact.dataset.topic = 'check';
      contact.textContent = 'チェック結果について相談する';
      result.append(detail);
      if (needs.length) result.append(list);
      result.append(contact);
    } else {
      prompt.textContent = questions[step][0];
      labels.forEach((label, i) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = label;
        button.setAttribute('aria-pressed', String(answers[step] === i));
        button.addEventListener('click', () => {
          answers[step] = i;
          step++;
          render();
        });
        choices.append(button);
      });
    }
    if (!initial) {
      prompt.focus({preventScroll: true});
      const box = byId('check').getBoundingClientRect();
      if (box.top < 0 || box.bottom > window.innerHeight) {
        byId('check').scrollIntoView({block:'start'});
      }
    }
  }
  function restart(initial = false) {
    answers.length = 0;
    step = 0;
    render(initial);
  }
  byId('back').addEventListener('click', () => {
    if (step > 0) { step--; render(); }
  });
  byId('reset').addEventListener('click', () => restart());
  window.addEventListener('pagehide', () => restart(true));
  restart(true);
  byId('panel').hidden = false;
})();

(() => {
  const sample=document.getElementById("sample"),original=sample.textContent;
  const cases={general:original,sheet:"取引先から調査票が届きました。回答の根拠をどこまでそろえればよいか相談したいです。",
    privacy:"顧客の個人情報を扱う機会が増えました。メールとクラウドの管理方法を見直したいです。",
    web:"保守会社からPHPの更新を勧められました。今の見積もりで進めてよいか相談したいです。",
    news:"ニュースで見た情報漏えいの原因が、うちの会社にも当てはまるか知りたいです。",
    check:"5問チェックを試しました。次に確認することを相談したいです。"};
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href="#contact"]');
    if (link) sample.textContent = cases[link.dataset.topic] || original;
  });
})();
