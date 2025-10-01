import express from 'express';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();







// User routes
router.get('/users', async (req, res) => {
  const users = await prisma.user.findMany({
    include: {
      store: {
        include: {
          products: true
        }
      }
    }
  });
  res.json(users);
});

router.get('/users/:id', async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: parseInt(req.params.id) },
    include: {
      store: {
        include: {
          products: true
        }
      }
    }
  });
  res.json(user);
});

router.post('/users', async (req, res) => {
  const user = await prisma.user.create({
    data: req.body
  });
  res.json(user);
});

router.put('/users/:id', async (req, res) => {
  const user = await prisma.user.update({
    where: { id: parseInt(req.params.id) },
    data: req.body
  });
  res.json(user);
});

router.delete('/users/:id', async (req, res) => {
  await prisma.user.delete({
    where: { id: parseInt(req.params.id) }
  });
  res.json({ message: 'User deleted' });
});

// Store routes
router.get('/stores', async (req, res) => {
  const stores = await prisma.store.findMany({
    include: {
      user: true,
      products: true
    }
  });
  res.json(stores);
});

router.get('/stores/:id', async (req, res) => {
  const store = await prisma.store.findUnique({
    where: { id: parseInt(req.params.id) },
    include: {
      user: true,
      products: true
    }
  });
  res.json(store);
});

router.post('/stores', async (req, res) => {
  const store = await prisma.store.create({
    data: req.body
  });
  res.json(store);
});

router.put('/stores/:id', async (req, res) => {
  const store = await prisma.store.update({
    where: { id: parseInt(req.params.id) },
    data: req.body
  });
  res.json(store);
});

router.delete('/stores/:id', async (req, res) => {
  await prisma.store.delete({
    where: { id: parseInt(req.params.id) }
  });
  res.json({ message: 'Store deleted' });
});

// Product routes
router.get('/products', async (req, res) => {
  const products = await prisma.product.findMany({
    include: {
      store: true
    }
  });
  res.json(products);
});

router.get('/products/:id', async (req, res) => {
  const product = await prisma.product.findUnique({
    where: { id: parseInt(req.params.id) },
    include: {
      store: true
    }
  });
  res.json(product);
});

router.post('/products', async (req, res) => {
  const product = await prisma.product.create({
    data: req.body
  });
  res.json(product);
});

router.put('/products/:id', async (req, res) => {
  const product = await prisma.product.update({
    where: { id: parseInt(req.params.id) },
    data: req.body
  });
  res.json(product);
});

router.delete('/products/:id', async (req, res) => {
  await prisma.product.delete({
    where: { id: parseInt(req.params.id) }
  });
  res.json({ message: 'Product deleted' });
});


export default router;