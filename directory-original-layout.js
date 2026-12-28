(() => {
  const main = document.querySelector('main');
  const finder = document.querySelector('.finder');
  const tabs = document.querySelector('#tabs');
  const results = document.querySelector('#results');
  const guidance = document.querySelector('#guidance');
  const landing = document.createElement('div');
  landing.className = 'directory-original-landing';
  const detail = document.createElement('section');
  detail.className = 'directory-original-detail';
  detail.hidden = true;
  const back = document.createElement('button');
  back.type = 'button';
  back.className = 'directory-original-back';
  back.textContent = '← Quay lại chọn nhóm';
  const resultHeading = document.createElement('h1');
  resultHeading.className = 'sr-heading';
  resultHeading.tabIndex = -1;
  main.prepend(landing);
  for (const selector of ['.hero', '.safetynote', '.finder', '.feature', '#tabs', '.help']) landing.append(document.querySelector(selector));
  const title = document.createElement('h2');
  title.className = 'directory-group-title';
  title.textContent = 'Chọn nhóm địa chỉ';
  tabs.before(title);
  main.insertBefore(detail, main.querySelector('footer'));
  detail.append(back, resultHeading);
  function openDetail(label) {
    resultHeading.textContent = label;
    detail.append(guidance, results);
    landing.hidden = true;
    detail.hidden = false;
    window.scrollTo(0, 0);
    resultHeading.focus({preventScroll:true});
  }
  tabs.addEventListener('click', e => {
    const button = e.target.closest('button[data-id]');
    if (!button) return;
    openDetail(button.innerText.trim());
  });
  document.querySelector('#searchForm').addEventListener('submit', e => {
    if (document.querySelector('#search').value.trim()) openDetail('Kết quả tìm địa chỉ');
  });
  document.querySelectorAll('[data-query]').forEach(button => button.addEventListener('click', () => openDetail('Kết quả tìm địa chỉ')));
  back.addEventListener('click', () => {
    landing.hidden = false;
    detail.hidden = true;
    finder.append(guidance);
    landing.querySelector('.help').before(results);
    results.replaceChildren();
    window.scrollTo(0, 0);
    title.tabIndex = -1;
    title.focus({preventScroll:true});
  });
  results.replaceChildren();
})();
