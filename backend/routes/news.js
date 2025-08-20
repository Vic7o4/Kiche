const express = require('express');
const router = express.Router();
const News = require('../models/News');

// Get all news articles
router.get('/', async (req, res) => {
  try {
    const news = await News.find().sort({ publishedAt: -1 });
    res.json(news);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get a single news article
router.get('/:id', getNews, (req, res) => {
  res.json(res.news);
});

// Create a news article
router.post('/', async (req, res) => {
  const news = new News({
    title: req.body.title,
    content: req.body.content,
    excerpt: req.body.excerpt || req.body.content.substring(0, 150) + '...',
    image: req.body.image || '',
    author: req.body.author || 'Admin',
    category: req.body.category || 'general',
    tags: req.body.tags || [],
    publishedAt: req.body.publishedAt || Date.now()
  });

  try {
    const newNews = await news.save();
    res.status(201).json(newNews);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update a news article
router.patch('/:id', getNews, async (req, res) => {
  if (req.body.title != null) res.news.title = req.body.title;
  if (req.body.content != null) res.news.content = req.body.content;
  if (req.body.excerpt != null) res.news.excerpt = req.body.excerpt;
  if (req.body.image != null) res.news.image = req.body.image;
  if (req.body.author != null) res.news.author = req.body.author;
  if (req.body.category != null) res.news.category = req.body.category;
  if (req.body.tags != null) res.news.tags = req.body.tags;
  
  res.news.updatedAt = Date.now();

  try {
    const updatedNews = await res.news.save();
    res.json(updatedNews);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete a news article
router.delete('/:id', getNews, async (req, res) => {
  try {
    await res.news.remove();
    res.json({ message: 'News article deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Middleware to get news by ID
async function getNews(req, res, next) {
  let news;
  try {
    news = await News.findById(req.params.id);
    if (news == null) {
      return res.status(404).json({ message: 'Cannot find news article' });
    }
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }

  res.news = news;
  next();
}

module.exports = router;
