import React, { useState, useEffect } from 'react';
import './AdminForms.css';

// Form validation functions
const validateEventForm = (form) => {
  const errors = {};
  if (!form.title.trim()) errors.title = 'Title is required';
  if (!form.date) errors.date = 'Date is required';
  if (!form.location.trim()) errors.location = 'Location is required';
  if (!form.description.trim()) errors.description = 'Description is required';
  if (form.registrationDeadline && new Date(form.registrationDeadline) > new Date(form.date)) {
    errors.registrationDeadline = 'Registration deadline must be before event date';
  }
  return errors;
};

const validateNewsForm = (form) => {
  const errors = {};
  if (!form.title.trim()) errors.title = 'Title is required';
  if (!form.excerpt.trim()) errors.excerpt = 'Excerpt is required';
  if (!form.content.trim()) errors.content = 'Content is required';
  return errors;
};

const validateGalleryForm = (form) => {
  const errors = {};
  if (!form.title.trim()) errors.title = 'Title is required';
  if (!form.image) errors.image = 'Image is required';
  return errors;
};

const AdminForms = ({ onSuccess }) => {
  const [activeForm, setActiveForm] = useState('gallery');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [formErrors, setFormErrors] = useState({});

  // Gallery Form State
  const [galleryForm, setGalleryForm] = useState({
    title: '',
    category: 'tournaments',
    description: '',
    image: null,
    isFeatured: false
  });

  // Event Form State
  const [eventForm, setEventForm] = useState({
    title: '',
    date: new Date().toISOString().split('T')[0],
    time: '18:00',
    location: '',
    description: '',
    category: 'tournament',
    registrationDeadline: '',
    maxParticipants: '',
    isFeatured: false
  });

  // News Form State
  const [newsForm, setNewsForm] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: 'announcement',
    image: null,
    tags: '',
    isBreaking: false,
    author: 'Admin'
  });
  
  // Reset form and messages when switching between forms
  useEffect(() => {
    setFormErrors({});
    setMessage({ text: '', type: '' });
    
    // Set a demo message for the active form
    const demoMessages = {
      gallery: 'This is a demo of the image upload form. No data will be saved.',
      event: 'This is a demo of the event creation form. No data will be saved.',
      news: 'This is a demo of the news creation form. No data will be saved.'
    };
    
    setMessage({
      text: demoMessages[activeForm] || 'Demo mode: No data will be saved.',
      type: 'info'
    });
  }, [activeForm]);

  // Handle form input changes
  const handleInputChange = (e, formType) => {
    const { name, value, files } = e.target;
    const formSetters = {
      gallery: setGalleryForm,
      event: setEventForm,
      news: setNewsForm
    };
    
    const setForm = formSetters[formType];
    
    // For file inputs, create a preview URL if it's an image
    if (files && files[0] && files[0].type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setForm(prev => ({
          ...prev,
          [name]: files[0],
          imagePreview: e.target.result
        }));
      };
      reader.readAsDataURL(files[0]);
    } else {
      setForm(prev => ({
        ...prev,
        [name]: files ? files[0] : value
      }));
    }
  };

  // Handle form submissions
  const handleSubmit = (e, formType) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage({ text: '', type: '' });
    setFormErrors({});

    // Validate form
    let validationErrors = {};
    let formIsValid = true;
    
    switch(formType) {
      case 'gallery':
        validationErrors = validateGalleryForm(galleryForm);
        formIsValid = Object.keys(validationErrors).length === 0;
        break;
        
      case 'event':
        validationErrors = validateEventForm(eventForm);
        formIsValid = Object.keys(validationErrors).length === 0;
        break;
        
      case 'news':
        validationErrors = validateNewsForm(newsForm);
        formIsValid = Object.keys(validationErrors).length === 0;
        break;
    }
    
    if (!formIsValid) {
      setFormErrors(validationErrors);
      setMessage({ 
        text: 'Please fix the errors in the form before submitting.',
        type: 'error' 
      });
      setIsSubmitting(false);
      return;
    }
    
    // Simulate API call with timeout
    setTimeout(() => {
      // Show success message
      setMessage({ 
        text: `[DEMO] ${formType.charAt(0).toUpperCase() + formType.slice(1)} would be created in a live environment!`,
        type: 'success' 
      });
      
      // Reset form
      if (formType === 'gallery') {
        setGalleryForm({
          title: '',
          category: 'tournaments',
          description: '',
          image: null,
          isFeatured: false
        });
      } else if (formType === 'event') {
        setEventForm({
          title: '',
          date: new Date().toISOString().split('T')[0],
          time: '18:00',
          location: '',
          description: '',
          category: 'tournament',
          registrationDeadline: '',
          maxParticipants: '',
          isFeatured: false
        });
      } else if (formType === 'news') {
        setNewsForm({
          title: '',
          excerpt: '',
          content: '',
          category: 'announcement',
          image: null,
          tags: '',
          isBreaking: false,
          author: 'Admin'
        });
      }
      
      if (onSuccess) onSuccess(formType);
      setIsSubmitting(false);
      
      // Scroll to top to show success message
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1000);
  };

  // Render form based on active tab
  const renderForm = () => {
    switch(activeForm) {
      case 'gallery':
        return (
          <form onSubmit={(e) => handleSubmit(e, 'gallery')} className="admin-form">
            <div className="form-header">
              <h3>Add New Gallery Image</h3>
              <div className="form-actions">
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Uploading...' : 'Upload Image'}
                </button>
              </div>
            </div>
            
            {message.text && (
              <div className={`alert alert-${message.type} mb-4`}>
                {message.text}
              </div>
            )}
            
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="gallery-title">Title *</label>
                <input
                  id="gallery-title"
                  type="text"
                  name="title"
                  value={galleryForm.title}
                  onChange={(e) => handleInputChange(e, 'gallery')}
                  className={`form-control ${formErrors.title ? 'is-invalid' : ''}`}
                />
                {formErrors.title && (
                  <div className="invalid-feedback">{formErrors.title}</div>
                )}
              </div>
              
              <div className="form-group">
                <label htmlFor="gallery-category">Category</label>
                <select
                  id="gallery-category"
                  name="category"
                  value={galleryForm.category}
                  onChange={(e) => handleInputChange(e, 'gallery')}
                  className="form-select"
                >
                  <option value="tournaments">Tournaments</option>
                  <option value="players">Players</option>
                  <option value="events">Events</option>
                  <option value="training">Training</option>
                </select>
              </div>
              
              <div className="form-group full-width">
                <label htmlFor="gallery-description">Description</label>
                <textarea
                  id="gallery-description"
                  name="description"
                  value={galleryForm.description}
                  onChange={(e) => handleInputChange(e, 'gallery')}
                  rows="3"
                  className="form-control"
                />
              </div>
              
              <div className="form-group full-width">
                <label htmlFor="gallery-image">Image *</label>
                <div className="file-upload">
                  <input
                    id="gallery-image"
                    type="file"
                    name="image"
                    accept="image/*"
                    onChange={(e) => handleInputChange(e, 'gallery')}
                    className={`form-control ${formErrors.image ? 'is-invalid' : ''}`}
                  />
                  {galleryForm.image && (
                    <div className="file-preview mt-2">
                      <img 
                        src={URL.createObjectURL(galleryForm.image)} 
                        alt="Preview" 
                        className="img-thumbnail" 
                        style={{ maxHeight: '150px' }}
                      />
                    </div>
                  )}
                  {formErrors.image && (
                    <div className="invalid-feedback">{formErrors.image}</div>
                  )}
                </div>
              </div>
              
              <div className="form-group">
                <div className="form-check">
                  <input
                    type="checkbox"
                    id="gallery-featured"
                    name="isFeatured"
                    checked={galleryForm.isFeatured}
                    onChange={(e) => setGalleryForm(prev => ({
                      ...prev,
                      isFeatured: e.target.checked
                    }))}
                    className="form-check-input"
                  />
                  <label className="form-check-label" htmlFor="gallery-featured">
                    Feature this image
                  </label>
                </div>
              </div>
            </div>
            
            <div className="form-actions-bottom">
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Uploading...' : 'Upload Image'}
              </button>
            </div>
          </form>
        );
        
      case 'event':
        return (
          <form onSubmit={(e) => handleSubmit(e, 'event')} className="admin-form">
            <div className="form-header">
              <h3>Create New Event</h3>
              <div className="form-actions">
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Creating...' : 'Create Event'}
                </button>
              </div>
            </div>
            
            {message.text && (
              <div className={`alert alert-${message.type} mb-4`}>
                {message.text}
              </div>
            )}
            
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="event-title">Event Title *</label>
                <input
                  id="event-title"
                  type="text"
                  name="title"
                  value={eventForm.title}
                  onChange={(e) => handleInputChange(e, 'event')}
                  className={`form-control ${formErrors.title ? 'is-invalid' : ''}`}
                />
                {formErrors.title && (
                  <div className="invalid-feedback">{formErrors.title}</div>
                )}
              </div>
              
              <div className="form-group">
                <label htmlFor="event-category">Category</label>
                <select
                  id="event-category"
                  name="category"
                  value={eventForm.category}
                  onChange={(e) => handleInputChange(e, 'event')}
                  className="form-select"
                >
                  <option value="tournament">Tournament</option>
                  <option value="workshop">Workshop</option>
                  <option value="meetup">Meetup</option>
                  <option value="training">Training</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="event-date">Date *</label>
                <input
                  id="event-date"
                  type="date"
                  name="date"
                  value={eventForm.date}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => handleInputChange(e, 'event')}
                  className={`form-control ${formErrors.date ? 'is-invalid' : ''}`}
                />
                {formErrors.date && (
                  <div className="invalid-feedback">{formErrors.date}</div>
                )}
              </div>
              
              <div className="form-group">
                <label htmlFor="event-time">Time</label>
                <input
                  id="event-time"
                  type="time"
                  name="time"
                  value={eventForm.time}
                  onChange={(e) => handleInputChange(e, 'event')}
                  className="form-control"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="event-location">Location *</label>
                <input
                  id="event-location"
                  type="text"
                  name="location"
                  value={eventForm.location}
                  onChange={(e) => handleInputChange(e, 'event')}
                  className={`form-control ${formErrors.location ? 'is-invalid' : ''}`}
                />
                {formErrors.location && (
                  <div className="invalid-feedback">{formErrors.location}</div>
                )}
              </div>
              
              <div className="form-group">
                <label htmlFor="event-registration-deadline">Registration Deadline</label>
                <input
                  id="event-registration-deadline"
                  type="datetime-local"
                  name="registrationDeadline"
                  value={eventForm.registrationDeadline}
                  min={new Date().toISOString().slice(0, 16)}
                  max={eventForm.date ? new Date(new Date(eventForm.date).getTime() - 24 * 60 * 60 * 1000).toISOString().slice(0, 16) : ''}
                  onChange={(e) => handleInputChange(e, 'event')}
                  className={`form-control ${formErrors.registrationDeadline ? 'is-invalid' : ''}`}
                />
                {formErrors.registrationDeadline && (
                  <div className="invalid-feedback">{formErrors.registrationDeadline}</div>
                )}
              </div>
              
              <div className="form-group">
                <label htmlFor="event-max-participants">Max Participants</label>
                <input
                  id="event-max-participants"
                  type="number"
                  name="maxParticipants"
                  min="1"
                  value={eventForm.maxParticipants}
                  onChange={(e) => handleInputChange(e, 'event')}
                  className="form-control"
                />
              </div>
              
              <div className="form-group full-width">
                <label htmlFor="event-description">Description *</label>
                <textarea
                  id="event-description"
                  name="description"
                  value={eventForm.description}
                  onChange={(e) => handleInputChange(e, 'event')}
                  rows="5"
                  className={`form-control ${formErrors.description ? 'is-invalid' : ''}`}
                />
                {formErrors.description && (
                  <div className="invalid-feedback">{formErrors.description}</div>
                )}
              </div>
              
              <div className="form-group">
                <div className="form-check">
                  <input
                    type="checkbox"
                    id="event-featured"
                    name="isFeatured"
                    checked={eventForm.isFeatured}
                    onChange={(e) => setEventForm(prev => ({
                      ...prev,
                      isFeatured: e.target.checked
                    }))}
                    className="form-check-input"
                  />
                  <label className="form-check-label" htmlFor="event-featured">
                    Feature this event
                  </label>
                </div>
              </div>
            </div>
            
            <div className="form-actions-bottom">
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Creating...' : 'Create Event'}
              </button>
            </div>
          </form>
        );
        
      case 'news':
        return (
          <form onSubmit={(e) => handleSubmit(e, 'news')} className="admin-form">
            <div className="form-header">
              <h3>Create News Article</h3>
              <div className="form-actions">
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Publishing...' : 'Publish Article'}
                </button>
              </div>
            </div>
            
            {message.text && (
              <div className={`alert alert-${message.type} mb-4`}>
                {message.text}
              </div>
            )}
            
            <div className="form-grid">
              <div className="form-group full-width">
                <label htmlFor="news-title">Headline *</label>
                <input
                  id="news-title"
                  type="text"
                  name="title"
                  value={newsForm.title}
                  onChange={(e) => handleInputChange(e, 'news')}
                  className={`form-control ${formErrors.title ? 'is-invalid' : ''}`}
                  placeholder="Enter a catchy headline for your article"
                />
                {formErrors.title && (
                  <div className="invalid-feedback">{formErrors.title}</div>
                )}
              </div>
              
              <div className="form-group">
                <label htmlFor="news-category">Category</label>
                <select
                  id="news-category"
                  name="category"
                  value={newsForm.category}
                  onChange={(e) => handleInputChange(e, 'news')}
                  className="form-select"
                >
                  <option value="announcement">Announcement</option>
                  <option value="tournament">Tournament</option>
                  <option value="player">Player Spotlight</option>
                  <option value="club">Club News</option>
                </select>
              </div>
              
              <div className="form-group full-width">
                <label htmlFor="news-excerpt">Excerpt *</label>
                <textarea
                  id="news-excerpt"
                  name="excerpt"
                  value={newsForm.excerpt}
                  onChange={(e) => handleInputChange(e, 'news')}
                  rows="3"
                  className={`form-control ${formErrors.excerpt ? 'is-invalid' : ''}`}
                  placeholder="A short summary of the article (max 200 characters)"
                  maxLength="200"
                />
                {formErrors.excerpt && (
                  <div className="invalid-feedback">{formErrors.excerpt}</div>
                )}
                <small className="text-muted">{newsForm.excerpt.length}/200 characters</small>
              </div>
              
              <div className="form-group full-width">
                <label htmlFor="news-content">Content *</label>
                <textarea
                  id="news-content"
                  name="content"
                  value={newsForm.content}
                  onChange={(e) => handleInputChange(e, 'news')}
                  rows="8"
                  className={`form-control ${formErrors.content ? 'is-invalid' : ''}`}
                  placeholder="Write your article here..."
                />
                {formErrors.content && (
                  <div className="invalid-feedback">{formErrors.content}</div>
                )}
              </div>
              
              <div className="form-group">
                <label htmlFor="news-tags">Tags</label>
                <input
                  id="news-tags"
                  type="text"
                  name="tags"
                  value={newsForm.tags}
                  onChange={(e) => handleInputChange(e, 'news')}
                  className="form-control"
                  placeholder="chess, tournament, kiambu"
                />
                <small className="text-muted">Separate tags with commas</small>
              </div>
              
              <div className="form-group">
                <label htmlFor="news-image">Featured Image</label>
                <div className="file-upload">
                  <input
                    id="news-image"
                    type="file"
                    name="image"
                    accept="image/*"
                    onChange={(e) => handleInputChange(e, 'news')}
                    className="form-control"
                  />
                  {newsForm.image && (
                    <div className="file-preview mt-2">
                      <img 
                        src={URL.createObjectURL(newsForm.image)} 
                        alt="Preview" 
                        className="img-thumbnail" 
                        style={{ maxHeight: '150px' }}
                      />
                    </div>
                  )}
                </div>
              </div>
              
              <div className="form-group">
                <div className="form-check">
                  <input
                    type="checkbox"
                    id="news-breaking"
                    name="isBreaking"
                    checked={newsForm.isBreaking}
                    onChange={(e) => setNewsForm(prev => ({
                      ...prev,
                      isBreaking: e.target.checked
                    }))}
                    className="form-check-input"
                  />
                  <label className="form-check-label" htmlFor="news-breaking">
                    Breaking News
                  </label>
                </div>
              </div>
            </div>
            
            <div className="form-actions-bottom">
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Publishing...' : 'Publish Article'}
              </button>
            </div>
          </form>
        );
        
      case 'gallery':
        return (
          <form onSubmit={(e) => handleSubmit(e, 'gallery')} className="admin-form">
            <h3>Add to Gallery</h3>
            {message.text && (
              <div className={`alert ${message.type}`}>
                {message.text}
              </div>
            )}
            <div className="form-group">
              <label>Title</label>
              <input
                type="text"
                name="title"
                value={galleryForm.title}
                onChange={(e) => handleInputChange(e, 'gallery')}
                required
              />
            </div>
            <div className="form-group">
              <label>Category</label>
              <select
                name="category"
                value={galleryForm.category}
                onChange={(e) => handleInputChange(e, 'gallery')}
                required
              >
                <option value="">Select a category</option>
                <option value="tournaments">Tournaments</option>
                <option value="training">Training Sessions</option>
                <option value="awards">Awards & Recognition</option>
                <option value="community">Community Events</option>
              </select>
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                name="description"
                value={galleryForm.description}
                onChange={(e) => handleInputChange(e, 'gallery')}
                rows="3"
              />
            </div>
            <div className="form-group">
              <label>Image</label>
              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={(e) => handleInputChange(e, 'gallery')}
                required
              />
            </div>
            <div className="form-actions">
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Uploading...' : 'Upload Image'}
              </button>
            </div>
          </form>
        );
        
      case 'event':
        return (
          <form onSubmit={(e) => handleSubmit(e, 'event')} className="admin-form">
            <h3>Create New Event</h3>
            {message.text && (
              <div className={`message ${message.type}`}>
                {message.text}
              </div>
            )}
            <div className="form-group">
              <label>Event Title</label>
              <input
                type="text"
                name="title"
                value={eventForm.title}
                onChange={(e) => handleInputChange(e, 'event')}
                required
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Date</label>
                <input
                  type="datetime-local"
                  name="date"
                  value={eventForm.date}
                  onChange={(e) => handleInputChange(e, 'event')}
                  required
                />
              </div>
              <div className="form-group">
                <label>Registration Deadline</label>
                <input
                  type="datetime-local"
                  name="registrationDeadline"
                  value={eventForm.registrationDeadline}
                  onChange={(e) => handleInputChange(e, 'event')}
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label>Location</label>
              <input
                type="text"
                name="location"
                value={eventForm.location}
                onChange={(e) => handleInputChange(e, 'event')}
                required
              />
            </div>
            <div className="form-group">
              <label>Category</label>
              <select
                name="category"
                value={eventForm.category}
                onChange={(e) => handleInputChange(e, 'event')}
                required
              >
                <option value="tournament">Tournament</option>
                <option value="workshop">Workshop</option>
                <option value="meeting">Meeting</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Max Participants</label>
              <input
                type="number"
                name="maxParticipants"
                value={eventForm.maxParticipants}
                onChange={(e) => handleInputChange(e, 'event')}
                min="1"
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                name="description"
                value={eventForm.description}
                onChange={(e) => handleInputChange(e, 'event')}
                rows="5"
                required
              />
            </div>
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Creating...' : 'Create Event'}
            </button>
          </form>
        );
        
      case 'news':
        return (
          <form onSubmit={(e) => handleSubmit(e, 'news')} className="admin-form">
            <h3>Create News Article</h3>
            {message.text && (
              <div className={`message ${message.type}`}>
                {message.text}
              </div>
            )}
            <div className="form-group">
              <label>Title</label>
              <input
                type="text"
                name="title"
                value={newsForm.title}
                onChange={(e) => handleInputChange(e, 'news')}
                required
              />
            </div>
            <div className="form-group">
              <label>Excerpt</label>
              <textarea
                name="excerpt"
                value={newsForm.excerpt}
                onChange={(e) => handleInputChange(e, 'news')}
                rows="2"
                required
              />
            </div>
            <div className="form-group">
              <label>Content</label>
              <textarea
                name="content"
                value={newsForm.content}
                onChange={(e) => handleInputChange(e, 'news')}
                rows="8"
                required
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Category</label>
                <select
                  name="category"
                  value={newsForm.category}
                  onChange={(e) => handleInputChange(e, 'news')}
                  required
                >
                  <option value="announcements">Announcements</option>
                  <option value="tournaments">Tournaments</option>
                  <option value="achievements">Achievements</option>
                  <option value="training">Training</option>
                </select>
              </div>
              <div className="form-group">
                <label>Tags (comma separated)</label>
                <input
                  type="text"
                  name="tags"
                  value={newsForm.tags}
                  onChange={(e) => handleInputChange(e, 'news')}
                  placeholder="chess, tournament, kiambu"
                />
              </div>
            </div>
            <div className="form-group">
              <label>Featured Image</label>
              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={(e) => handleInputChange(e, 'news')}
              />
            </div>
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Publishing...' : 'Publish Article'}
            </button>
          </form>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="admin-forms-container">
      <div className="form-tabs">
        <button 
          className={`tab-btn ${activeForm === 'gallery' ? 'active' : ''}`}
          onClick={() => setActiveForm('gallery')}
        >
          Add Gallery Image
        </button>
        <button 
          className={`tab-btn ${activeForm === 'event' ? 'active' : ''}`}
          onClick={() => setActiveForm('event')}
        >
          Create Event
        </button>
        <button 
          className={`tab-btn ${activeForm === 'news' ? 'active' : ''}`}
          onClick={() => setActiveForm('news')}
        >
          Write News
        </button>
      </div>
      
      <div className="form-content">
        {renderForm()}
      </div>
    </div>
  );
};

export default AdminForms;
