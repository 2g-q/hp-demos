(() => {
  const field = document.getElementById('hourly');
  const out = document.getElementById('equiv');
  function show() {
    const cost = field.valueAsNumber;
    if (!Number.isSafeInteger(cost) || cost < 1) {
      out.textContent = '1円以上の整数で入力してください。';
      return;
    }
    const hours = 20000 / cost;
    const unit = hours < 1 ? '分' : '時間';
    const time = hours < 1 ? hours * 60 : hours;
    const value = time.toLocaleString('ja-JP', {maximumFractionDigits:1});
    const duration = time < 0.1 ? '0.1分未満' : (Number.isInteger(time) ? '' : '約') + value + unit;
    out.textContent = '差額の2万円は、月' + duration + (hours < 1 ? '働いた場合の人件費に相当します。' : '分の人件費に相当します。');
  }
  field.addEventListener('input', show);
  window.addEventListener('pagehide', () => { field.value = field.defaultValue; show(); });
  show();
})();
