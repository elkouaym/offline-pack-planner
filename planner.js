const examples = [
  ['Cours vidéo', 80, 9],
  ['Exercices corrigés', 55, 7],
  ['Fiches de révision', 45, 6]
];
const catalog = document.querySelector('#catalog');
const capacity = document.querySelector('#capacity');
const plan = document.querySelector('#plan');

function numberCell(row, label, value, max) {
  const field = document.createElement('input');
  field.type = 'number';
  field.min = '1';
  field.max = String(max);
  field.step = '1';
  field.value = String(value);
  field.setAttribute('aria-label', label);
  row.insertCell().append(field);
  return field;
}

const resources = examples.map(([name, size, score]) => {
  const row = catalog.insertRow();
  row.insertCell().textContent = name;
  return {name, size: numberCell(row, 'Taille de ' + name, size, Number.MAX_SAFE_INTEGER),
    score: numberCell(row, 'Utilité de ' + name, score, 10)};
});

function selectPack(items, limit) {
  let best = {names: [], size: 0, score: 0};
  function visit(index, names, size, score) {
    if (size > limit) return;
    if (score > best.score || (score === best.score && size < best.size)) {
      best = {names: names.slice(), size, score};
    }
    for (let i = index; i < items.length; i++) {
      const item = items[i];
      visit(i + 1, [...names, item.name], size + item.size, score + item.score);
    }
  }
  visit(0, [], 0, 0);
  return best;
}

function refresh() {
  const limit = capacity.valueAsNumber;
  const items = resources.map(r => ({name: r.name, size: r.size.valueAsNumber, score: r.score.valueAsNumber}));
  if (!Number.isSafeInteger(limit) || limit < 0 || items.some(i => !Number.isSafeInteger(i.size) || i.size < 1 || !Number.isInteger(i.score) || i.score < 1 || i.score > 10)) {
    plan.textContent = 'Vérifiez les nombres entiers : place positive ou nulle, tailles positives et notes de 1 à 10.';
    return;
  }
  const best = selectPack(items, limit);
  const list = document.createElement('ul');
  for (const name of best.names) {
    const line = document.createElement('li');
    line.textContent = name;
    list.append(line);
  }
  const summary = document.createElement('p');
  summary.textContent = best.size + ' Mo utilisés · ' + (limit - best.size) + ' Mo libres · ' + best.score + ' points';
  plan.replaceChildren(best.names.length ? list : 'Aucun fichier ne tient dans cet espace.', summary);
}
document.addEventListener('input', refresh);
refresh();
