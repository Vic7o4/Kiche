import React, { useState } from 'react';
import './News.css';

const News = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Static news data
  const newsData = [
    {
      id: 1,
      title: 'Kiambu Chess Team Wins Regional Championship',
      date: '2025-08-10',
      category: 'achievements',
      summary: 'Our team brought home the trophy from the regional championships.',
      content: 'The Kiambu Chess Association is proud to announce that our team has won the Regional Chess Championship held in Nairobi. The team showed exceptional skill and sportsmanship throughout the tournament. This victory qualifies us for the National Championships next month.',
      image: '/images/team-victory.jpg',
      author: 'John Mwangi',
      tags: ['championship', 'team', 'victory']
    },
    {
      id: 2,
      title: 'Upcoming Chess Workshop for Beginners',
      date: '2025-08-15',
      category: 'training',
      summary: 'Learn the fundamentals of chess in our beginner-friendly workshop.',
      content: 'Join us for a two-day intensive chess workshop designed for beginners. Learn basic strategies, opening principles, and endgame techniques from our experienced coaches. All equipment will be provided. Limited slots available!',
      image: '/images/beginner-workshop.jpg',
      author: 'Sarah Kariuki',
      tags: ['workshop', 'beginners', 'training']
    },
    {
      id: 3,
      title: 'Monthly Chess Tournament Announcement',
      date: '2025-08-20',
      category: 'tournaments',
      summary: 'Register now for our monthly chess tournament with great prizes!',
      content: 'The Kiambu Monthly Chess Tournament is back! Open to players of all levels. Categories include Under 12, Under 16, and Open. Registration fee: KES 500. Prizes for top three in each category. Register at the Kiambu Sports Complex or online.',
      image: '/images/monthly-tournament.jpg',
      author: 'David Omondi',
      tags: ['tournament', 'competition', 'registration']
    }
  ];

  const categories = [
    { id: 'all', name: 'All News' },
    { id: 'tournaments', name: 'Tournaments' },
    { id: 'achievements', name: 'Achievements' },
    { id: 'announcements', name: 'Announcements' },
    { id: 'training', name: 'Training & Development' },
    { id: 'community', name: 'Community News' }
  ];



  // Filter articles based on search term and selected category
  const filteredArticles = newsData.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Show empty state if no news
  if (newsData.length === 0) {
    return (
      <div className="news">
        <div className="news-header">
          <h1>Chess News</h1>
          <p>No news available at the moment. Please check back later.</p>
        </div>
      </div>
    );
  }

  const openArticle = (article) => {
    setSelectedArticle(article);
  };

  const closeArticle = () => {
    setSelectedArticle(null);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="news">
      <div className="news-header">
        <h1>Chess News</h1>
        <p>Stay updated with the latest news, tournaments, and developments in the Kiambu chess community</p>
      </div>

      <div className="news-controls">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search news articles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <span className="search-icon">🔍</span>
        </div>

        <div className="news-filters">
          {categories.map(category => (
            <button
              key={category.id}
              className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      <div className="news-grid">
        {filteredArticles.map(article => (
          <div key={article.id} className="news-card" onClick={() => openArticle(article)}>
            <div className="news-card-image">
              <img src={article.image} alt={article.title} />
              <div className="news-card-category">{article.category}</div>
            </div>
            <div className="news-card-content">
              <div className="news-card-meta">
                <span className="news-card-date">{formatDate(article.date)}</span>
                <span className="news-card-read-time">{article.readTime}</span>
              </div>
              <h3 className="news-card-title">{article.title}</h3>
              <p className="news-card-excerpt">{article.summary}</p>
              <div className="news-card-tags">
                {article.tags.map(tag => (
                  <span key={tag} className="news-tag">{tag}</span>
                ))}
              </div>
              <div className="news-card-author">
                <span>By {article.author}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredArticles.length === 0 && (
        <div className="no-news">
          <p>No news articles found matching your criteria.</p>
        </div>
      )}

      <div className="news-stats">
        <div className="stat-item">
          <h3>{newsData.length}</h3>
          <p>Total Articles</p>
        </div>
        <div className="stat-item">
          <h3>{categories.length - 1}</h3>
          <p>Categories</p>
        </div>
        <div className="stat-item">
          <h3>2024</h3>
          <p>Latest News</p>
        </div>
      </div>

      {/* Article Modal */}
      {selectedArticle && (
        <div className="article-modal" onClick={closeArticle}>
          <div className="article-content" onClick={e => e.stopPropagation()}>
            <button className="article-close" onClick={closeArticle}>×</button>
            <div className="article-header">
              <img src={selectedArticle.image} alt={selectedArticle.title} />
              <div className="article-meta">
                <span className="article-category">{selectedArticle.category}</span>
                <span className="article-date">{formatDate(selectedArticle.date)}</span>
                <span className="article-read-time">{selectedArticle.readTime}</span>
              </div>
            </div>
            <div className="article-body">
              <h1>{selectedArticle.title}</h1>
              <div className="article-author">By {selectedArticle.author}</div>
              <div className="article-tags">
                {selectedArticle.tags.map(tag => (
                  <span key={tag} className="article-tag">{tag}</span>
                ))}
              </div>
              <div className="article-text">
                {selectedArticle.content.split('\n\n').map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="news-cta">
        <h3>Stay Connected</h3>
        <p>Subscribe to our newsletter for the latest chess news and updates</p>
        <div className="newsletter-signup">
          <input type="email" placeholder="Enter your email address" />
          <button className="subscribe-btn">Subscribe</button>
        </div>
      </div>
    </div>
  );
};

export default News; 