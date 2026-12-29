// ギャラリーの写真を、開くたびに違う順番で並べる(元のサイトと同じ動き)
(() => {
  const list = document.getElementById('gallery-masonry');
  const items = [...list.children];
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  list.append(...items);
})();
