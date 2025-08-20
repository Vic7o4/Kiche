import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Payment.css';

const Payment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [paymentMethod, setPaymentMethod] = useState('stk');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    phone: '',
    mpesaCode: '',
    paymentDetails: ''
  });
  
  // Get registration data from location state if available
  const registrationData = location.state?.registrationData || {};

  // Static event data
  const currentEvent = {
    title: 'Kiambu Chess Championship 2024',
    date: '2024-12-15',
    registration_fee: '1000',
    location: 'Kiambu County Hall'
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Validate form based on payment method
    if (paymentMethod === 'stk' && !formData.phone) {
      setError('Please enter your M-Pesa phone number');
      return;
    }
    
    if (paymentMethod === 'mpesa_code' && !formData.mpesaCode) {
      setError('Please enter your M-Pesa confirmation code');
      return;
    }
    
    if (paymentMethod === 'other' && !formData.paymentDetails) {
      setError('Please provide payment details');
      return;
    }
    
    setIsProcessing(true);
    
    try {
      // In a real implementation, you would make an API call here
      // For now, we'll simulate a network request
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Navigate to success page with payment details
      navigate('/registration/success', {
        state: {
          registrationData,
          paymentDetails: {
            method: paymentMethod,
            ...formData,
            amount: 1000, // This would come from your event data
            date: new Date().toISOString(),
            status: 'completed'
          }
        }
      });
    } catch (err) {
      setError('Payment processing failed. Please try again.');
      console.error('Payment error:', err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="payment-container">
      <div className="payment-header">
        <h2>Complete Your Registration</h2>
        <p>Please complete your payment to secure your spot</p>
        <div className="paybill-banner">
          <span className="label">Paybill:</span>
          <span className="value">4167473</span>
          <span className="separator">•</span>
          <span className="label">Account:</span>
          <span className="value">Your Full Name</span>
        </div>
      </div>

      <div className="payment-summary">
        <h3>Registration Summary</h3>
        <div className="summary-details">
          <div className="summary-row">
            <span>Event:</span>
            <span>{currentEvent.title}</span>
          </div>
          <div className="summary-row">
            <span>Date:</span>
            <span>{new Date(currentEvent.date).toLocaleDateString()}</span>
          </div>
          <div className="summary-row">
            <span>Location:</span>
            <span>{currentEvent.location}</span>
          </div>
          <div className="summary-row total">
            <span>Amount Due:</span>
            <span>KES {currentEvent.registration_fee}</span>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="payment-form">
        <h3>Select Payment Method</h3>
        {error && <div className="error-message">{error}</div>}
        
        <div className="payment-methods">
          {/* STK Push Option */}
          <label className={`payment-option ${paymentMethod === 'stk' ? 'selected' : ''}`}>
            <input
              type="radio"
              name="paymentMethod"
              value="stk"
              checked={paymentMethod === 'stk'}
              onChange={() => setPaymentMethod('stk')}
            />
            <div className="payment-option-content">
              <div className="payment-logo mpesa-logo">M-Pesa STK Push</div>
              <p>Receive an M-Pesa prompt on your phone</p>
            </div>
          </label>

          {/* M-Pesa Code Option */}
          <label className={`payment-option ${paymentMethod === 'mpesa_code' ? 'selected' : ''}`}>
            <input
              type="radio"
              name="paymentMethod"
              value="mpesa_code"
              checked={paymentMethod === 'mpesa_code'}
              onChange={() => setPaymentMethod('mpesa_code')}
            />
            <div className="payment-option-content">
              <div className="payment-logo mpesa-logo">M-Pesa Payment</div>
              <p>I already have an M-Pesa confirmation code</p>
            </div>
          </label>

          {/* Other Payment Methods */}
          <label className={`payment-option ${paymentMethod === 'other' ? 'selected' : ''}`}>
            <input
              type="radio"
              name="paymentMethod"
              value="other"
              checked={paymentMethod === 'other'}
              onChange={() => setPaymentMethod('other')}
            />
            <div className="payment-option-content">
              <div className="payment-logo other-logo">Other Payment</div>
              <p>Cash, Cheque, or other payment methods</p>
            </div>
          </label>
        </div>

        {/* STK Push Form */}
        {paymentMethod === 'stk' && (
          <div className="payment-details">
            <div className="form-group">
              <label htmlFor="phone">M-Pesa Phone Number *</label>
              <div className="input-with-prefix">
                <span className="prefix">+254</span>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  placeholder="7XXXXXXXX"
                  maxLength="9"
                />
              </div>
              <div className="payment-instructions" style={{marginTop: '15px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '5px'}}>
                <h5>Payment Instructions:</h5>
                <ol style={{paddingLeft: '20px', margin: '10px 0'}}>
                  <li>Enter your M-Pesa registered phone number</li>
                  <li>Click "Proceed to Payment"</li>
                  <li>Check your phone for an M-Pesa STK Push</li>
                  <li>Enter your M-Pesa PIN to complete payment</li>
                </ol>
                <p style={{margin: '10px 0 0', fontSize: '0.9em', color: '#6c757d'}}>
                  <strong>Paybill No:</strong> 4167473<br />
                  <strong>Account:</strong> Your Full Name
                </p>
              </div>
            </div>
          </div>
        )}

        {/* M-Pesa Code Form */}
        {paymentMethod === 'mpesa_code' && (
          <div className="payment-details">
            <div className="form-group">
              <label htmlFor="mpesaCode">M-Pesa Confirmation Code *</label>
              <input
                type="text"
                id="mpesaCode"
                name="mpesaCode"
                value={formData.mpesaCode}
                onChange={(e) => setFormData({...formData, mpesaCode: e.target.value})}
                placeholder="E.g., QW1234ER56"
              />
              <p className="hint">Enter the confirmation code from your M-Pesa message</p>
              <div className="payment-instructions" style={{marginTop: '15px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '5px'}}>
                <h5>How to Pay with M-Pesa:</h5>
                <ol style={{paddingLeft: '20px', margin: '10px 0'}}>
                  <li>Go to M-Pesa > Lipa na M-Pesa > Paybill</li>
                  <li>Enter <strong>Business Number:</strong> 4167473</li>
                  <li>Enter <strong>Account Number:</strong> Your Full Name</li>
                  <li>Enter <strong>Amount:</strong> KES {currentEvent.registration_fee}</li>
                  <li>Complete payment and enter the <strong>confirmation code</strong> above</li>
                </ol>
              </div>
            </div>
          </div>
        )}

        {/* Other Payment Methods Form */}
        {paymentMethod === 'other' && (
          <div className="payment-details">
            <div className="form-group">
              <label htmlFor="paymentDetails">Payment Details *</label>
              <select 
                id="paymentDetails" 
                name="paymentDetails"
                value={formData.paymentDetails}
                onChange={(e) => setFormData({...formData, paymentDetails: e.target.value})}
                className="form-select"
              >
                <option value="">Select payment method</option>
                <option value="cash">Cash Payment</option>
                <option value="cheque">Cheque Payment</option>
                <option value="bank_transfer">Bank Transfer</option>
                <option value="other">Other (Please specify)</option>
              </select>
              
              {formData.paymentDetails === 'other' && (
                <div className="form-group" style={{marginTop: '15px'}}>
                  <label htmlFor="otherDetails">Please specify</label>
                  <input
                    type="text"
                    id="otherDetails"
                    name="otherDetails"
                    className="form-control"
                    placeholder="Enter payment method details"
                    value={formData.otherDetails}
                    onChange={(e) => setFormData({...formData, otherDetails: e.target.value})}
                  />
                </div>
              )}
              
              {formData.paymentDetails === 'bank_transfer' && (
                <div className="bank-details" style={{marginTop: '15px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '5px'}}>
                  <h5>Bank Transfer Details</h5>
                  <p><strong>Bank:</strong> Equity Bank Kenya</p>
                  <p><strong>Account Name:</strong> Kiambu Chess Association</p>
                  <p><strong>Account Number:</strong> 1234567890</p>
                  <p><strong>Branch:</strong> Kiambu Town</p>
                  <p className="note" style={{fontSize: '0.9em', color: '#6c757d'}}>
                    Please use your name as the reference when making the transfer.
                  </p>
                </div>
              )}
              
              <p className="hint">You'll receive confirmation of your registration after verification</p>
            </div>
          </div>
        )}

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your@email.com"
            required
          />
        </div>

        {error && <div className="error-message">{error}</div>}

        <button
          type="submit"
          className="submit-btn"
          disabled={isProcessing}
        >
          {isProcessing ? 'Processing...' : `Pay KES ${currentEvent.registration_fee}`}
        </button>

        <p className="disclaimer">
          By completing this payment, you agree to our Terms of Service and Privacy Policy.
          All payments are secure and encrypted.
        </p>

        <div className="security-notice">
          <span className="lock-icon">🔒</span>
          <span>Your payment is secure and encrypted</span>
        </div>
      </form>
    </div>
  );
};

export default Payment;
