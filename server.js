const path = require('path');
const express = require('express');
const { TwingEnvironment, TwingLoaderFilesystem } = require('twing');

const app = express();
app.use(express.json());
app.use('/static', express.static(path.join(__dirname, 'static')));

// Twing setup
const loader = new TwingLoaderFilesystem(path.join(__dirname, 'templates'));
const env = new TwingEnvironment(loader);

// In-memory items (demo)
let items = ['uno', 'dos', 'tres'];

app.get('/', async (req, res) => {
  const html = await env.render('index.twig', { title: 'Proyecto con Twing + Python', items });
  res.send(html);
});

app.get('/api/items', (req, res) => {
  res.json({ items });
});

app.post('/api/items', (req, res) => {
  const { item } = req.body;
  if (!item) return res.status(400).json({ error: 'item requerido' });
  items.push(item);
  res.json({ ok: true, items });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
