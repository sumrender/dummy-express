const express = require('express');
const app = express();

// In-memory storage
const store = new Map();

// Middleware
app.use(express.json());

// Request logger middleware
app.use((req, res, next) => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.path} ${res.statusCode} - ${duration}ms`);
  });
  
  next();
});

// Health check route
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// POST / - Create item
app.post('/', (req, res) => {
  const item = req.body;
  
  // Generate ID if not provided
  if (!item.id) {
    item.id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }
  
  store.set(item.id, item);
  res.status(201).json(item);
});

// GET / - Get all items or single item by id query param
app.get('/', (req, res) => {
  const id = req.query.id;
  
  if (id) {
    const item = store.get(id);
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    return res.json(item);
  }
  
  // Return all items
  const items = Array.from(store.values());
  res.json({ items });
});

// PUT /?id=123 - Replace item
app.put('/', (req, res) => {
  const id = req.query.id;
  
  if (!id) {
    return res.status(400).json({ error: 'id query parameter is required' });
  }
  
  if (!store.has(id)) {
    return res.status(404).json({ error: 'Item not found' });
  }
  
  const item = { ...req.body, id };
  store.set(id, item);
  res.json(item);
});

// PATCH /?id=123 - Partial update
app.patch('/', (req, res) => {
  const id = req.query.id;
  
  if (!id) {
    return res.status(400).json({ error: 'id query parameter is required' });
  }
  
  const existingItem = store.get(id);
  if (!existingItem) {
    return res.status(404).json({ error: 'Item not found' });
  }
  
  const updatedItem = { ...existingItem, ...req.body, id };
  store.set(id, updatedItem);
  res.json(updatedItem);
});

// DELETE / - Delete item by id or delete all
app.delete('/', (req, res) => {
  const id = req.query.id;
  
  if (id) {
    if (!store.has(id)) {
      return res.status(404).json({ error: 'Item not found' });
    }
    store.delete(id);
    return res.json({ deleted: id });
  }
  
  // Delete all items
  const count = store.size;
  store.clear();
  res.json({ deleted: count });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

