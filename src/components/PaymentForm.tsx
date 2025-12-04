import React, { useState } from 'react';
import { CreditCard, Calendar, Lock, CheckCircle } from 'lucide-react';
import { formatCardNumber, formatExpiryDate, formatCVC, validateLuhn, validateExpiry } from '../utils/payment';
import CreditCardPreview from './CreditCardPreview';
import './PaymentForm.css';

interface PaymentFormProps {
    amount: number;
    onSubmit: () => Promise<void>;
}

const PaymentForm: React.FC<PaymentFormProps> = ({ amount, onSubmit }) => {
    const [cardData, setCardData] = useState({
        number: '',
        name: '',
        expiry: '',
        cvc: ''
    });

    const [focused, setFocused] = useState<'number' | 'name' | 'expiry' | 'cvc' | null>(null);

    const [errors, setErrors] = useState({
        number: '',
        name: '',
        expiry: '',
        cvc: ''
    });

    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        let formattedValue = value;

        if (name === 'number') formattedValue = formatCardNumber(value);
        if (name === 'expiry') formattedValue = formatExpiryDate(value);
        if (name === 'cvc') formattedValue = formatCVC(value);

        setCardData(prev => ({ ...prev, [name]: formattedValue }));

        // Clear error when user types
        if (errors[name as keyof typeof errors]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
        setFocused(e.target.name as any);
    };

    const handleBlur = () => {
        setFocused(null);
    };

    const validateForm = () => {
        const newErrors = {
            number: '',
            name: '',
            expiry: '',
            cvc: ''
        };
        let isValid = true;

        if (!validateLuhn(cardData.number)) {
            newErrors.number = 'Invalid card number';
            isValid = false;
        }

        if (!cardData.name.trim()) {
            newErrors.name = 'Cardholder name is required';
            isValid = false;
        }

        if (!validateExpiry(cardData.expiry)) {
            newErrors.expiry = 'Invalid expiry date';
            isValid = false;
        }

        if (cardData.cvc.length < 3) {
            newErrors.cvc = 'Invalid CVC';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsProcessing(true);

        // Simulate network delay
        setTimeout(async () => {
            try {
                await onSubmit();
                setIsSuccess(true);
            } catch (error) {
                console.error('Payment failed:', error);
                alert('Payment failed. Please try again.');
                setIsProcessing(false);
            }
        }, 2000);
    };

    if (isSuccess) {
        return (
            <div className="payment-success">
                <CheckCircle size={64} className="success-icon" />
                <h3>Payment Successful!</h3>
                <p>Redirecting to order confirmation...</p>
            </div>
        );
    }

    return (
        <div className="payment-container">
            <CreditCardPreview
                number={cardData.number}
                name={cardData.name}
                expiry={cardData.expiry}
                cvc={cardData.cvc}
                focused={focused}
            />

            <form onSubmit={handleSubmit} className="payment-form">
                <div className="form-group">
                    <label>Card Number</label>
                    <div className="input-wrapper">
                        <CreditCard className="input-icon" size={20} />
                        <input
                            type="text"
                            name="number"
                            value={cardData.number}
                            onChange={handleChange}
                            onFocus={handleFocus}
                            onBlur={handleBlur}
                            placeholder="0000 0000 0000 0000"
                            maxLength={19}
                            className={errors.number ? 'error' : ''}
                        />
                    </div>
                    {errors.number && <span className="error-text">{errors.number}</span>}
                </div>

                <div className="form-group">
                    <label>Cardholder Name</label>
                    <input
                        type="text"
                        name="name"
                        value={cardData.name}
                        onChange={handleChange}
                        onFocus={handleFocus}
                        onBlur={handleBlur}
                        placeholder="John Doe"
                        className={errors.name ? 'error' : ''}
                    />
                    {errors.name && <span className="error-text">{errors.name}</span>}
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Expiry Date</label>
                        <div className="input-wrapper">
                            <Calendar className="input-icon" size={20} />
                            <input
                                type="text"
                                name="expiry"
                                value={cardData.expiry}
                                onChange={handleChange}
                                onFocus={handleFocus}
                                onBlur={handleBlur}
                                placeholder="MM/YY"
                                maxLength={5}
                                className={errors.expiry ? 'error' : ''}
                            />
                        </div>
                        {errors.expiry && <span className="error-text">{errors.expiry}</span>}
                    </div>

                    <div className="form-group">
                        <label>CVC</label>
                        <div className="input-wrapper">
                            <Lock className="input-icon" size={20} />
                            <input
                                type="text"
                                name="cvc"
                                value={cardData.cvc}
                                onChange={handleChange}
                                onFocus={handleFocus}
                                onBlur={handleBlur}
                                placeholder="123"
                                maxLength={4}
                                className={errors.cvc ? 'error' : ''}
                            />
                        </div>
                        {errors.cvc && <span className="error-text">{errors.cvc}</span>}
                    </div>
                </div>

                <button
                    type="submit"
                    className={`pay-button ${isProcessing ? 'processing' : ''}`}
                    disabled={isProcessing}
                >
                    {isProcessing ? 'Processing...' : `Pay Rs. ${amount.toLocaleString()}`}
                </button>
            </form>
        </div>
    );
};

export default PaymentForm;
