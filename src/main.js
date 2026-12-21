import { grades, subjects, goals, isEnrichment, getRecommendations } from './recommendations.js';

const grade = document.querySelector('#grade');
const subject = document.querySelector('#subject');
const goal = document.querySelector('#goal');
const results = document.querySelector('#results');
const count = document.querySelector('#result-count');
const formatter = new Intl.NumberFormat('ko-KR');

function setOptions(select, options, preference) {
  select.replaceChildren(...Object.entries(options).map(([value, label]) => new Option(label, value)));
  if (Object.hasOwn(options, preference)) select.value = preference;
}

function setSubjects(preference) {
  const available = Object.fromEntries(Object.entries(subjects).map(([key, label]) =>
    [key, isEnrichment(grade.value, key) ? `${label} (기초·탐구)` : label]));
  setOptions(subject, available, preference);
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function render() {
  const recommendations = getRecommendations(grade.value, subject.value, goal.value);
  document.querySelector('#subject-note').hidden = !isEnrichment(grade.value, subject.value);
  count.textContent = `도서 ${formatter.format(recommendations.length)}권`;
  if (!recommendations.length) {
    results.replaceChildren(element('p', 'notice', '이 학년과 과목에서 확인한 도서가 아직 없어요. 다른 과목이나 학년을 선택해 주세요.'));
    return;
  }

  results.replaceChildren(...recommendations.map(item => {
    const card = element('article', 'card');
    const cover = element('div', `cover cover-${item.goal}`);
    const text = element('div');
    const icon = element('i', '', { concept: '✎', practice: '◈', advanced: '✦' }[item.goal]);
    icon.setAttribute('aria-hidden', 'true');
    text.append(element('span', '', `${grades[grade.value]} ${subjects[subject.value]}`), element('b', '', goals[item.goal]));
    cover.append(text, icon);

    const body = element('div', 'card-body');
    body.append(element('span', 'kind', item.edition),
      element('h3', '', item.title), element('p', '', item.description));
    const link = element('a', '', item.linkLabel ?? '도서 정보 보기');
    link.href = item.url;
    link.setAttribute('aria-label', `${item.title} ${link.textContent}`);
    body.append(link);
    card.append(cover, body);
    return card;
  }));
}

function readLocation() {
  const params = new URLSearchParams(location.search);
  setOptions(grade, grades, params.get('grade') ?? 'e6');
  setSubjects(params.get('subject') ?? 'math');
  setOptions(goal, goals, params.get('goal') ?? 'all');
  render();
}

function updateLocation() {
  const url = new URL(location.href);
  for (const control of [grade, subject, goal]) url.searchParams.set(control.name, control.value);
  history.replaceState(null, '', url);
  render();
}

grade.addEventListener('change', () => {
  setSubjects(subject.value);
  updateLocation();
});
subject.addEventListener('change', updateLocation);
goal.addEventListener('change', updateLocation);
window.addEventListener('popstate', readLocation);
readLocation();
