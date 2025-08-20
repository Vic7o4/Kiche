import React, { createContext, useContext, useReducer, useEffect, useCallback, useState } from 'react';
import { adminApi, setAuthToken } from '../services/api';

// Action Types
const actionTypes = {
  // Event related
  SET_EVENTS: 'SET_EVENTS',
  ADD_EVENT: 'ADD_EVENT',
  UPDATE_EVENT: 'UPDATE_EVENT',
  DELETE_EVENT: 'DELETE_EVENT',
  SET_CURRENT_EVENT: 'SET_CURRENT_EVENT',
  
  // Registration related
  ADD_REGISTRATION: 'ADD_REGISTRATION',
  UPDATE_REGISTRATION: 'UPDATE_REGISTRATION',
  DELETE_REGISTRATION: 'DELETE_REGISTRATION',
  SET_REGISTRATION_DATA: 'SET_REGISTRATION_DATA',
  CLEAR_REGISTRATION_DATA: 'CLEAR_REGISTRATION_DATA',
  APPROVE_REGISTRATION: 'APPROVE_REGISTRATION',
  REJECT_REGISTRATION: 'REJECT_REGISTRATION',
  COMPLETE_PAYMENT: 'COMPLETE_PAYMENT',
  
  // Member related
  ADD_MEMBER: 'ADD_MEMBER',
  UPDATE_MEMBER: 'UPDATE_MEMBER',
  DELETE_MEMBER: 'DELETE_MEMBER',
  
  // News related
  ADD_NEWS: 'ADD_NEWS',
  UPDATE_NEWS: 'UPDATE_NEWS',
  DELETE_NEWS: 'DELETE_NEWS',
  
  // Gallery related
  ADD_GALLERY_ITEM: 'ADD_GALLERY_ITEM',
  DELETE_GALLERY_ITEM: 'DELETE_GALLERY_ITEM',
  
  // Admin and UI states
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  UPDATE_ADMIN_STATS: 'UPDATE_ADMIN_STATS',
  ADD_ACTIVITY: 'ADD_ACTIVITY',
  SET_CURRENT_PAGE: 'SET_CURRENT_PAGE'
};

// Initial state for all website data
const initialState = {
  loading: true,
  error: null,
  events: [
    {
      id: 1,
      title: 'Kiambu County Chess Championship 2024',
      date: '2024-04-01',
      time: '09:00 AM',
      location: 'Kiambu County Hall',
      description: 'The prestigious county championship featuring top players from across Kiambu County.',
      category: 'tournament',
      status: 'upcoming',
      participants: 45,
      maxParticipants: 100,
      registrationDeadline: '2024-03-25',
      prize: 'KES 500,000',
      image: 'https://images.unsplash.com/photo-1586165368502-1bad197a6461?w=400&h=250&fit=crop'
    },
    {
      id: 2,
      title: 'Youth Training Camp',
      date: '2024-03-15',
      time: '10:00 AM',
      location: 'Thika Training Center',
      description: 'Specialized training camp for young chess players aged 12-18.',
      category: 'training',
      status: 'upcoming',
      participants: 32,
      maxParticipants: 50,
      registrationDeadline: '2024-03-10',
      prize: 'Training Certificate',
      image: 'https://images.unsplash.com/photo-1528819622764-d6b2c2e5d3f7?w=400&h=250&fit=crop'
    },
    {
      id: 3,
      title: 'Chess Workshop',
      date: '2024-02-10',
      time: '02:00 PM',
      location: 'Online',
      description: 'Online workshop covering advanced chess strategies and tactics.',
      category: 'workshop',
      status: 'completed',
      participants: 28,
      maxParticipants: 40,
      registrationDeadline: '2024-02-08',
      prize: 'Participation Certificate',
      image: 'https://images.unsplash.com/photo-1543092587-dedb20d0d5a9?w=400&h=250&fit=crop'
    }
  ],
  members: [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@email.com',
      phone: '+254 700 123 001',
      category: 'senior',
      status: 'active',
      joinDate: '2020-03-15',
      rating: 1800,
      achievements: ['County Champion 2023', 'National Finalist 2022'],
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop'
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@email.com',
      phone: '+254 700 123 002',
      category: 'junior',
      status: 'active',
      joinDate: '2021-06-20',
      rating: 1650,
      achievements: ['Youth Champion 2023', 'School Champion 2022'],
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop'
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike@email.com',
      phone: '+254 700 123 003',
      category: 'open',
      status: 'inactive',
      joinDate: '2019-11-10',
      rating: 1750,
      achievements: ['Regional Champion 2021'],
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop'
    }
  ],
  news: [
    {
      id: 1,
      title: 'Kiambu County Chess Championship 2024 Registration Now Open',
      excerpt: 'The highly anticipated Kiambu County Chess Championship 2024 is now accepting registrations. This year\'s tournament promises to be bigger and better than ever.',
      content: 'The Kiambu County Chess Association is excited to announce that registration for the 2024 County Championship is now officially open. This prestigious tournament will bring together the best chess players from across Kiambu County for an intense competition that will determine the county champion.\n\nThe tournament will feature multiple categories including Open, Women, Junior (Under-18), and Senior (Over-50) divisions. With a prize pool of KES 500,000 and the coveted County Champion title at stake, players are expected to bring their A-game to this year\'s competition.\n\nRegistration closes on March 15, 2024, and the tournament will commence on April 1, 2024, at the Kiambu County Hall. Don\'t miss this opportunity to showcase your chess skills and compete against the county\'s finest players.',
      category: 'tournaments',
      author: 'Chess Association',
      date: '2024-02-15',
      image: 'https://images.unsplash.com/photo-1586165368502-1bad197a6461?w=400&h=250&fit=crop',
      tags: ['Championship', 'Registration', 'Tournament'],
      readTime: '3 min read',
      views: 245,
      likes: 18
    },
    {
      id: 2,
      title: 'Local Chess Prodigy Wins National Youth Championship',
      excerpt: 'Sarah Mwangi, a 16-year-old chess player from Kiambu, has made history by becoming the youngest national youth chess champion.',
      content: 'In a remarkable achievement that has put Kiambu County on the national chess map, 16-year-old Sarah Mwangi has won the National Youth Chess Championship held in Nairobi last week. Sarah, who has been training with the Kiambu County Chess Association for the past three years, defeated players from across the country to claim the prestigious title.\n\nHer victory is particularly significant as she becomes the youngest player ever to win the national youth championship. Sarah\'s success story began when she joined the association\'s youth development program at the age of 13. Her dedication to the game, combined with the expert coaching provided by the association, has culminated in this historic achievement.\n\n"This victory is not just mine, but belongs to the entire Kiambu chess community," said Sarah during the award ceremony. "The support and training I received from the association have been invaluable."\n\nThe Kiambu County Chess Association congratulates Sarah on her outstanding achievement and looks forward to supporting more young talents in their chess journey.',
      category: 'achievements',
      author: 'Sports Reporter',
      date: '2024-02-10',
      image: 'https://images.unsplash.com/photo-1528819622764-d6b2c2e5d3f7?w=400&h=250&fit=crop',
      tags: ['Youth', 'Champion', 'National'],
      readTime: '4 min read',
      views: 189,
      likes: 23
    }
  ],
  gallery: [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1586165368502-1bad197a6461?w=400&h=300&fit=crop',
      alt: 'Chess Tournament Finals',
      category: 'tournaments',
      title: 'County Championship Finals 2024',
      description: 'Intense final match between top players',
      date: '2024-01-15',
      photographer: 'John Smith'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1528819622764-d6b2c2e5d3f7?w=400&h=300&fit=crop',
      alt: 'Chess Training Session',
      category: 'training',
      title: 'Youth Training Program',
      description: 'Young players learning advanced strategies',
      date: '2024-01-10',
      photographer: 'Jane Doe'
    }
  ],
  adminStats: {
    totalMembers: 245,
    activeEvents: 8,
    totalArticles: 23,
    totalPhotos: 156,
    pendingRegistrations: 12,
    monthlyVisitors: 1247
  },
  pendingRegistrations: [
    {
      id: 1,
      name: 'Alice Johnson',
      email: 'alice@email.com',
      phone: '+254 700 123 001',
      date: '2024-02-15',
      category: 'junior',
      message: 'Interested in joining the youth program'
    },
    {
      id: 2,
      name: 'Bob Wilson',
      email: 'bob@email.com',
      phone: '+254 700 123 002',
      date: '2024-02-14',
      category: 'senior',
      message: 'Looking to participate in tournaments'
    }
  ],
  // Payment and registration state
  currentEvent: null,
  registrationData: null,
  paymentStatus: 'idle', // 'idle' | 'processing' | 'success' | 'error'
  paymentError: null,
  recentActivities: [
    { id: 1, type: 'member', action: 'New member registered', user: 'John Doe', time: '2 hours ago' },
    { id: 2, type: 'event', action: 'Event created', user: 'Admin', time: '4 hours ago' },
    { id: 3, type: 'article', action: 'Article published', user: 'Editor', time: '1 day ago' },
    { id: 4, type: 'photo', action: 'Photos uploaded', user: 'Photographer', time: '2 days ago' },
    { id: 5, type: 'member', action: 'Member profile updated', user: 'Jane Smith', time: '3 days ago' }
  ],
  registrations: []
};

// Initial state for registrations
const initialRegistrations = [];

// Reducer function
function dataReducer(state, action) {
  switch (action.type) {
    case 'SET_NAVIGATE':
      return {
        ...state,
        navigate: action.payload
      };
    case actionTypes.SET_EVENTS:
      return { ...state, events: action.payload };
      
    case actionTypes.SET_CURRENT_EVENT:
      return { ...state, currentEvent: action.payload };
      
    case actionTypes.SET_REGISTRATION_DATA:
      return { ...state, registrationData: action.payload };
      
    case actionTypes.ADD_REGISTRATION:
      return {
        ...state,
        registrations: [...state.registrations, action.payload],
        recentActivities: [
          {
            id: Date.now(),
            type: 'registration',
            action: 'New registration',
            user: action.payload.playerName,
            time: 'Just now'
          },
          ...state.recentActivities
        ]
      };
      
    case actionTypes.SET_LOADING:
      return { ...state, loading: action.payload };
      
    case actionTypes.SET_ERROR:
      return { ...state, error: action.payload };
      
    case actionTypes.CLEAR_REGISTRATION_DATA:
      return { 
        ...state, 
        registrationData: null, 
        currentEvent: null,
        paymentStatus: 'idle',
        paymentError: null
      };
      
    case actionTypes.COMPLETE_PAYMENT:
      return {
        ...state,
        paymentStatus: action.payload.success ? 'success' : 'error',
        paymentError: action.payload.error || null,
        registrations: action.payload.registration
          ? [...state.registrations, action.payload.registration]
          : state.registrations
      };
      
    case actionTypes.SET_CURRENT_PAGE:
      console.log('Setting current page to:', action.payload);
      return {
        ...state,
        currentPage: action.payload
      };
      
    default:
      return state;
  }
}

// Create context
const DataContext = createContext({
  state: {},
  dispatch: () => {},
  navigateTo: () => {},
  setNavigate: () => {},
  setCurrentEvent: () => {},
  startRegistration: () => {},
  completeRegistration: () => {},
  processPayment: () => {},
  // Add other context methods here
});

// Provider component
const DataProvider = ({ children }) => {
  const [state, dispatch] = useReducer(dataReducer, {
    ...initialState,
    currentPage: 'home',
    navigate: null,
  });
  
  const [initialLoad, setInitialLoad] = useState(true);
  
  // Store the navigate function from react-router
  const setNavigate = useCallback((navigate) => {
    dispatch({ type: 'SET_NAVIGATE', payload: navigate });
  }, []);

  // Set current page
  const navigateTo = useCallback((page) => {
    console.log('Navigating to:', page);
    dispatch({ type: actionTypes.SET_CURRENT_PAGE, payload: page });
  }, []);

  // Expose navigation to window for global access if needed
  React.useEffect(() => {
    window.navigateTo = navigateTo;
    return () => {
      delete window.navigateTo;
    };
  }, [navigateTo]);

  // Load data from API on initial render and when dependencies change
  useEffect(() => {
    const fetchData = async () => {
      try {
        dispatch({ type: actionTypes.SET_LOADING, payload: true });
        
        // Fetch all data in parallel
        const [
          eventsData, 
          membersData, 
          newsData, 
          galleryData, 
          pendingRegsData,
          statsData
        ] = await Promise.all([
          adminApi.getEvents(),
          adminApi.getMembers(),
          adminApi.getNews(),
          adminApi.getGallery(),
          adminApi.getPendingRegistrations(),
          adminApi.getDashboardStats()
        ]);
        
        // Update state with fetched data
        dispatch({ type: actionTypes.SET_EVENTS, payload: eventsData });
        dispatch({ type: actionTypes.SET_MEMBERS, payload: membersData });
        dispatch({ type: actionTypes.SET_NEWS, payload: newsData });
        dispatch({ type: actionTypes.SET_GALLERY, payload: galleryData });
        dispatch({ type: actionTypes.SET_REGISTRATIONS, payload: pendingRegsData });
        dispatch({ type: actionTypes.UPDATE_ADMIN_STATS, payload: statsData });
        
        // Add an activity log for the data refresh
        dispatch({
          type: actionTypes.ADD_ACTIVITY,
          payload: {
            id: Date.now(),
            type: 'system',
            action: 'Data refreshed',
            user: 'System',
            time: 'Just now'
          }
        });
        
      } catch (error) {
        console.error('Error fetching data:', error);
        dispatch({ 
          type: actionTypes.SET_ERROR, 
          payload: 'Failed to load data from server. Using local data.'
        });
      } finally {
        dispatch({ type: actionTypes.SET_LOADING, payload: false });
        setInitialLoad(false);
      }
    };
    
    // Only fetch data if we're not in the initial load (to avoid duplicate fetches)
    if (initialLoad) {
      fetchData();
    }
  }, [initialLoad]);

  // Refresh data function that can be called from components
  const refreshData = useCallback(async () => {
    setInitialLoad(true);
  }, []);
  
  // Function to handle registration approval
  const approveRegistration = useCallback(async (registrationId) => {
    try {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });
      const updatedRegistration = await adminApi.approveRegistration(registrationId);
      
      dispatch({ 
        type: actionTypes.APPROVE_REGISTRATION, 
        payload: updatedRegistration 
      });
      
      // Add activity log
      dispatch({
        type: actionTypes.ADD_ACTIVITY,
        payload: {
          id: Date.now(),
          type: 'registration',
          action: 'Registration approved',
          user: 'Admin',
          time: 'Just now',
          data: { registrationId }
        }
      });
      
      return { success: true };
    } catch (error) {
      console.error('Error approving registration:', error);
      return { success: false, error: error.message };
    } finally {
      dispatch({ type: actionTypes.SET_LOADING, payload: false });
    }
  }, []);
  
  // Function to handle registration rejection
  const rejectRegistration = useCallback(async (registrationId) => {
    try {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });
      const result = await adminApi.rejectRegistration(registrationId);
      
      dispatch({ 
        type: actionTypes.REJECT_REGISTRATION, 
        payload: registrationId 
      });
      
      // Add activity log
      dispatch({
        type: actionTypes.ADD_ACTIVITY,
        payload: {
          id: Date.now(),
          type: 'registration',
          action: 'Registration rejected',
          user: 'Admin',
          time: 'Just now',
          data: { registrationId }
        }
      });
      
      return { success: true };
    } catch (error) {
      console.error('Error rejecting registration:', error);
      return { success: false, error: error.message };
    } finally {
      dispatch({ type: actionTypes.SET_LOADING, payload: false });
    }
  }, []);

  // Function to set the current event for registration
  const setCurrentEvent = useCallback((event) => {
    dispatch({ type: actionTypes.SET_CURRENT_EVENT, payload: event });
  }, []);

  // Function to complete registration after payment
  const completeRegistration = useCallback(async (registrationData) => {
    try {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });
      
      // Simulate API call to complete registration
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For demo purposes, simulate a successful registration
      const registration = {
        id: `REG-${Date.now()}`,
        ...registrationData,
        status: 'confirmed',
        confirmationDate: new Date().toISOString()
      };
      
      // Save the registration
      dispatch({ 
        type: actionTypes.ADD_REGISTRATION, 
        payload: registration 
      });
      
      // Clear pending registration data
      localStorage.removeItem('pendingRegistration');
      
      return { success: true, registration };
    } catch (error) {
      console.error('Registration completion error:', error);
      return { success: false, error: error.message };
    } finally {
      dispatch({ type: actionTypes.SET_LOADING, payload: false });
    }
  }, []);

  // Function to start registration process
  const startRegistration = useCallback((playerData) => {
    if (!state.currentEvent) {
      console.error('No current event set for registration');
      return null;
    }
    
    const registrationData = {
      ...playerData,
      eventId: state.currentEvent.id,
      eventTitle: state.currentEvent.title,
      registrationDate: new Date().toISOString(),
      status: 'pending_payment',
      amount: state.currentEvent.registration_fee || 0
    };
    
    console.log('Starting registration with data:', registrationData);
    
    dispatch({ type: actionTypes.SET_REGISTRATION_DATA, payload: registrationData });
    
    // Save to localStorage in case of page refresh
    localStorage.setItem('pendingRegistration', JSON.stringify(registrationData));
    
    // Navigate to payment page
    console.log('Navigating to payment page');
    navigateTo('payment');
    
    return registrationData;
  }, [navigateTo, state.currentEvent]);

  // Function to process payment
  const processPayment = useCallback(async (paymentData) => {
    try {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });
      
      // Simulate API call to process payment
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // For demo purposes, simulate a successful payment
      const paymentSuccessful = true;
      
      if (paymentSuccessful) {
        const registration = {
          id: `REG-${Date.now()}`,
          ...state.registrationData,
          paymentId: `PAY-${Date.now()}`,
          paymentMethod: paymentData.paymentMethod,
          amountPaid: paymentData.amount,
          currency: paymentData.currency,
          status: 'confirmed',
          paymentDate: new Date().toISOString()
        };
        
        // Save the registration
        dispatch({ 
          type: actionTypes.ADD_REGISTRATION, 
          payload: registration 
        });
        
        // Clear pending registration data
        localStorage.removeItem('pendingRegistration');
        localStorage.removeItem('currentEvent');
        
        // Navigate to success page
        navigateTo('registration-success');
        
        return { success: true, registration };
      } else {
        throw new Error('Payment processing failed');
      }
    } catch (error) {
      console.error('Payment error:', error);
      dispatch({ 
        type: actionTypes.SET_ERROR, 
        payload: error.message || 'Payment processing failed' 
      });
      return { success: false, error: error.message };
    } finally {
      dispatch({ type: actionTypes.SET_LOADING, payload: false });
    }
  }, [state.registrationData, navigateTo]);

  // Function to clear registration data
  const clearRegistrationData = useCallback(() => {
    dispatch({ type: actionTypes.CLEAR_REGISTRATION_DATA });
    localStorage.removeItem('pendingRegistration');
    localStorage.removeItem('currentEvent');
  }, []);

  // Check for pending registration on mount
  useEffect(() => {
    const checkPendingRegistration = () => {
      try {
        const pendingRegistration = localStorage.getItem('pendingRegistration');
        const currentEvent = localStorage.getItem('currentEvent');
        
        if (pendingRegistration && currentEvent) {
          dispatch({ 
            type: actionTypes.SET_REGISTRATION_DATA, 
            payload: JSON.parse(pendingRegistration) 
          });
          
          dispatch({ 
            type: actionTypes.SET_CURRENT_EVENT, 
            payload: JSON.parse(currentEvent) 
          });
        }
      } catch (error) {
        console.error('Error loading pending registration:', error);
      }
    };

    checkPendingRegistration();
  }, []);

  // Combine all context values
  const contextValue = {
    state,
    dispatch,
    navigateTo,
    setNavigate,
    setCurrentEvent,
    startRegistration,
    completeRegistration,
    processPayment,
    clearRegistrationData,
    approveRegistration: (registrationId) => {
      // Implementation for approveRegistration
      console.log('Approving registration:', registrationId);
      // Add your approval logic here
    },
    rejectRegistration: (registrationId) => {
      // Implementation for rejectRegistration
      console.log('Rejecting registration:', registrationId);
      // Add your rejection logic here
    }
  };

  return (
  <DataContext.Provider value={contextValue}>
    {children}
  </DataContext.Provider>
);
};

// Custom hook to use the data context
const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export { DataProvider, useData, actionTypes };