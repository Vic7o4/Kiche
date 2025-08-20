const express = require('express');
const router = express.Router();
const Gallery = require('../models/Gallery');

// Get all gallery items
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    const query = category ? { category } : {};
    const gallery = await Gallery.find(query).sort({ uploadedAt: -1 });
    res.json(gallery);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get a single gallery item
router.get('/:id', getGalleryItem, (req, res) => {
  res.json(res.galleryItem);
});

// Add a new gallery item
router.post('/', async (req, res) => {
  const galleryItem = new Gallery({
    title: req.body.title,
    description: req.body.description || '',
    imageUrl: req.body.imageUrl,
    category: req.body.category,
    uploadedBy: req.body.uploadedBy || 'Admin',
    isFeatured: req.body.isFeatured || false
  });

  try {
    const newGalleryItem = await galleryItem.save();
    res.status(201).json(newGalleryItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update a gallery item
router.patch('/:id', getGalleryItem, async (req, res) => {
  if (req.body.title != null) res.galleryItem.title = req.body.title;
  if (req.body.description != null) res.galleryItem.description = req.body.description;
  if (req.body.imageUrl != null) res.galleryItem.imageUrl = req.body.imageUrl;
  if (req.body.category != null) res.galleryItem.category = req.body.category;
  if (req.body.isFeatured != null) res.galleryItem.isFeatured = req.body.isFeatured;

  try {
    const updatedGalleryItem = await res.galleryItem.save();
    res.json(updatedGalleryItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete a gallery item
router.delete('/:id', getGalleryItem, async (req, res) => {
  try {
    await res.galleryItem.remove();
    res.json({ message: 'Gallery item deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Middleware to get gallery item by ID
async function getGalleryItem(req, res, next) {
  let galleryItem;
  try {
    galleryItem = await Gallery.findById(req.params.id);
    if (galleryItem == null) {
      return res.status(404).json({ message: 'Cannot find gallery item' });
    }
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }

  res.galleryItem = galleryItem;
  next();
}

module.exports = router;
