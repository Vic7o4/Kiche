// API service for handling all backend communications

// Base URL - update this to your actual backend URL
const API_BASE_URL = 'https://KiambuChess.pythonanywhere.com/api';

// Helper function to handle API responses
const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || 'Something went wrong');
  }
  // For DELETE requests that don't return content
  if (response.status === 204) return null;
  return response.json();
};

// Helper function to get headers with auth token
const getHeaders = (contentType = 'application/json') => {
  const headers = {};
  if (contentType) {
    headers['Content-Type'] = contentType;
  }
  const token = localStorage.getItem('token');
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

// Admin API functions
export const adminApi = {
  // Authentication
  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(credentials),
    });
    const data = await handleResponse(response);
    if (data.token) {
      localStorage.setItem('token', data.token);
    }
    return data;
  },

  // Dashboard Stats (to be implemented in the backend)
  getDashboardStats: async () => {
    const response = await fetch(`${API_BASE_URL}/dashboard/stats`, {
      headers: getHeaders()
    });
    return handleResponse(response);
  },

  // Members (placeholder - to be implemented in the backend)
  getMembers: async () => {
    const response = await fetch(`${API_BASE_URL}/members`, {
      headers: getHeaders()
    });
    return handleResponse(response);
  },

  updateMember: async (id, memberData) => {
    const response = await fetch(`${API_BASE_URL}/members/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(memberData),
    });
    return handleResponse(response);
  },

  deleteMember: async (id) => {
    const response = await fetch(`${API_BASE_URL}/members/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  // Events
  getEvents: async () => {
    const response = await fetch(`${API_BASE_URL}/events`, {
      headers: getHeaders()
    });
    return handleResponse(response);
  },

  createEvent: async (eventData) => {
    const response = await fetch(`${API_BASE_URL}/events`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(eventData),
    });
    return handleResponse(response);
  },

  updateEvent: async (id, eventData) => {
    const response = await fetch(`${API_BASE_URL}/events/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(eventData),
    });
    return handleResponse(response);
  },

  deleteEvent: async (id) => {
    const response = await fetch(`${API_BASE_URL}/events/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  // News
  getNews: async () => {
    const response = await fetch(`${API_BASE_URL}/news`, {
      headers: getHeaders()
    });
    return handleResponse(response);
  },

  createNews: async (newsData) => {
    const response = await fetch(`${API_BASE_URL}/news`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(newsData),
    });
    return handleResponse(response);
  },

  updateNews: async (id, newsData) => {
    const response = await fetch(`${API_BASE_URL}/news/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(newsData),
    });
    return handleResponse(response);
  },

  deleteNews: async (id) => {
    const response = await fetch(`${API_BASE_URL}/news/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  // Gallery
  getGallery: async () => {
    const response = await fetch(`${API_BASE_URL}/gallery`, {
      headers: getHeaders()
    });
    return handleResponse(response);
  },

  uploadImage: async (formData) => {
    // For file uploads, we don't set Content-Type header - the browser will set it with the boundary
    const headers = getHeaders();
    delete headers['Content-Type'];
    
    const response = await fetch(`${API_BASE_URL}/gallery`, {
      method: 'POST',
      headers: headers,
      body: formData,
    });
    return handleResponse(response);
  },

  deleteImage: async (id) => {
    const response = await fetch(`${API_BASE_URL}/gallery/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  // Registrations (placeholder - to be implemented in the backend)
  getPendingRegistrations: async () => {
    const response = await fetch(`${API_BASE_URL}/registrations/pending`, {
      headers: getHeaders()
    });
    return handleResponse(response);
  },

  approveRegistration: async (id) => {
    const response = await fetch(`${API_BASE_URL}/registrations/${id}/approve`, {
      method: 'PUT',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  rejectRegistration: async (id) => {
    const response = await fetch(`${API_BASE_URL}/registrations/${id}/reject`, {
      method: 'PUT',
      headers: getHeaders(),
    });
    return handleResponse(response);
  },
};

// Public API functions (for non-admin users)
export const publicApi = {
  // Get upcoming events (public endpoint)
  getUpcomingEvents: async () => {
    const response = await fetch(`${API_BASE_URL}/events/upcoming`);
    return handleResponse(response);
  },

  // Get latest news (public endpoint)
  getLatestNews: async () => {
    const response = await fetch(`${API_BASE_URL}/news/latest`);
    return handleResponse(response);
  },

  // Get gallery items (public endpoint)
  getGallery: async () => {
    const response = await fetch(`${API_BASE_URL}/gallery/public`);
    return handleResponse(response);
  },

  // Register for an event (public endpoint)
  registerForEvent: async (registrationData) => {
    const response = await fetch(`${API_BASE_URL}/events/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(registrationData),
    });
    return handleResponse(response);
  },
};

// Add authentication token to requests
const setAuthToken = (token) => {
  if (token) {
    // Apply to every request
    const originalFetch = global.fetch;
    global.fetch = (url, options = {}) => {
      options.headers = {
        ...options.headers,
        'Authorization': `Bearer ${token}`,
      };
      return originalFetch(url, options);
    };
  } else {
    // Reset to default fetch
    global.fetch = window.fetch;
  }
};

export { setAuthToken };
