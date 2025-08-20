import React, { useState } from 'react';
import './Gallery.css';

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  
  // Static gallery data
  const galleryData = [
    {
      id: 1,
      title: 'Kiambu Open 2025',
      category: 'tournaments',
      image: '/images/gallery/tournament-1.jpg',
      date: '2025-07-15',
      description: 'Participants competing in the Kiambu Open Chess Championship 2025.'
    },
    {
      id: 2,
      title: 'Chess Workshop',
      category: 'training',
      image: '/images/gallery/workshop-1.jpg',
      date: '2025-06-22',
      description: 'Chess training session with our certified coaches.'
    },
    {
      id: 3,
      title: 'Awards Ceremony',
      category: 'awards',
      image: '/images/gallery/awards-1.jpg',
      date: '2025-05-10',
      description: 'Winners receiving their trophies at the annual awards ceremony.'
    },
    {
      id: 4,
      title: 'Community Chess Day',
      category: 'community',
      image: '/images/gallery/community-1.jpg',
      date: '2025-04-18',
      description: 'Community chess event at Kiambu Town Park.'
    },
    {
      id: 5,
      title: 'Junior Tournament',
      category: 'tournaments',
      image: '/images/gallery/junior-1.jpg',
      date: '2025-03-05',
      description: 'Young chess talents competing in the junior tournament.'
    },
    {
      id: 6,
      title: 'Chess in Schools',
      category: 'community',
      image: '/images/gallery/schools-1.jpg',
      date: '2025-02-14',
      description: 'Introducing chess to students in local schools.'
    }
  ];
  
  const categories = [
    { id: 'all', name: 'All Photos' },
    { id: 'tournaments', name: 'Tournaments' },
    { id: 'training', name: 'Training' },
    { id: 'awards', name: 'Awards' },
    { id: 'community', name: 'Community' }
  ];

  const filteredImages = selectedCategory === 'all' 
    ? galleryData 
    : galleryData.filter(image => image && image.category === selectedCategory);
    
  if (galleryData.length === 0) {
    return (
      <div className="gallery">
        <div className="gallery-header">
          <h1>Photo Gallery</h1>
          <p>No photos available at the moment. Please check back later.</p>
        </div>
      </div>
    );
  }

  const openLightbox = (image) => {
    setSelectedImage(image);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  return (
    <div className="gallery">
      <div className="gallery-header">
        <h1>Photo Gallery</h1>
        <p>Capturing the spirit and excitement of chess in Kiambu County</p>
      </div>

      <div className="gallery-filters">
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

      <div className="gallery-grid">
        {filteredImages.map(image => (
          <div key={image.id} className="gallery-item" onClick={() => openLightbox(image)}>
            <img src={image.src} alt={image.alt} />
            <div className="gallery-item-overlay">
              <h3>{image.title}</h3>
              <p>{image.description}</p>
              <span className="view-btn">👁️ View</span>
            </div>
          </div>
        ))}
      </div>

      {filteredImages.length === 0 && (
        <div className="no-images">
          <p>No images found for this category.</p>
        </div>
      )}

      <div className="gallery-stats">
        <div className="stat-item">
          <h3>{galleryData.length}</h3>
          <p>Total Photos</p>
        </div>
        <div className="stat-item">
          <h3>{categories.length - 1}</h3>
          <p>Categories</p>
        </div>
        <div className="stat-item">
          <h3>2024</h3>
          <p>Latest Update</p>
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div className="lightbox" onClick={closeLightbox}>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox}>×</button>
            <img src={selectedImage.src} alt={selectedImage.alt} />
            <div className="lightbox-info">
              <h3>{selectedImage.title}</h3>
              <p>{selectedImage.description}</p>
            </div>
          </div>
        </div>
      )}

      <div className="gallery-cta">
        <h3>Share Your Chess Moments</h3>
        <p>Have photos from our events? We'd love to see them!</p>
        <button className="cta-btn">Submit Photos</button>
      </div>
    </div>
  );
};

export default Gallery; 