// Search and "most stars this week first". Without JavaScript the page shows the whole list.
const q = document.getElementById('q');
if (q) {
  const rising = document.getElementById('rising');
  const ranked = document.getElementById('ranked');
  const count = document.getElementById('count');
  const cards = [...document.querySelectorAll('.card')];
  const homes = new Map(cards.map((c) => [c, c.parentElement]));
  const groups = [...document.querySelectorAll('.group')];
  const show = () => {
    const words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
    const order = rising.checked ? [...cards].sort((a, b) => b.dataset.week - a.dataset.week) : cards;
    for (const c of order) {
      c.hidden = !words.every((w) => c.dataset.search.includes(w));
      (rising.checked ? ranked : homes.get(c)).append(c);
    }
    ranked.hidden = !rising.checked;
    for (const g of groups) g.hidden = !g.querySelector('.card:not([hidden])');
    const n = cards.filter((c) => !c.hidden).length;
    count.textContent = words.length ? (n ? `${n} found` : 'Nothing matches that. Try fewer words.') : '';
  };
  q.form.addEventListener('submit', (e) => e.preventDefault());
  q.addEventListener('input', show);
  rising.addEventListener('change', show);
  // A search in the address, as in an old link of tools.flisk.si: /?q=review
  q.value = new URLSearchParams(location.search).get('q') ?? '';
  show();
}

// A skill's own page: copy the line that adds it.
for (const button of document.querySelectorAll('.copy')) {
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.previousElementSibling.textContent);
      button.textContent = 'Copied';
    } catch {
      button.textContent = 'Select the line and copy it';
    }
  });
}

// Three similar skills while the pointer or the keyboard rests on a card (docs/adr/0005). A card names them in data-similar;
// the box is made from their own cards the first time somebody looks, so the page does not carry 800 boxes.
for (const card of document.querySelectorAll('.card[data-similar]')) {
  const make = () => {
    if (card.querySelector('.sim')) return;
    const box = document.createElement('div');
    box.className = 'sim';
    const head = document.createElement('p');
    head.textContent = 'Similar';
    box.append(head);
    for (const id of card.dataset.similar.split(' ')) {
      const other = document.getElementById(`s-${id}`);
      if (!other) continue;
      const a = other.querySelector('h3 a').cloneNode(true);
      const text = document.createElement('span');
      text.textContent = other.querySelector('p').textContent;
      a.append(text);
      box.append(a);
    }
    card.append(box);
  };
  card.addEventListener('pointerenter', make);
  card.addEventListener('focusin', make);
}
