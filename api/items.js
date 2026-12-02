import { makeHandler } from '../lib/store.js';

// Ítems añadidos a mano al catálogo: { id, sec, sub, n, img|null }
const valid = (d) =>
  Array.isArray(d) && d.length <= 400 && JSON.stringify(d).length < 4_000_000 &&
  d.every((i) => i && typeof i.id === 'string' && i.id.length <= 40 &&
    typeof i.sec === 'string' && typeof i.sub === 'string' &&
    typeof i.n === 'string' && i.n.length <= 80 &&
    (i.img == null || (typeof i.img === 'string' && i.img.startsWith('data:image/') && i.img.length <= 80000)));

export default makeHandler({ key: 'items.json', field: 'items', empty: [], valid });
