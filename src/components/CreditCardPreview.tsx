import React from 'react';
import './CreditCardPreview.css';

interface CreditCardPreviewProps {
    number: string;
    name: string;
    expiry: string;
    cvc: string;
    focused: 'number' | 'name' | 'expiry' | 'cvc' | null;
}

const CreditCardPreview: React.FC<CreditCardPreviewProps> = ({ number, name, expiry, cvc, focused }) => {
    const isFlipped = focused === 'cvc';

    return (
        <div className={`card-preview-container ${isFlipped ? 'flipped' : ''}`}>
            <div className="card-preview-inner">
                {/* Front of Card */}
                <div className="card-preview-front">
                    <div className="card-chip"></div>
                    <div className="card-logo">VISA</div>

                    <div className={`card-number-display ${focused === 'number' ? 'focused' : ''}`}>
                        {number || '•••• •••• •••• ••••'}
                    </div>

                    <div className="card-details-row">
                        <div className={`card-holder-display ${focused === 'name' ? 'focused' : ''}`}>
                            <label>Card Holder</label>
                            <div className="value">{name || 'FULL NAME'}</div>
                        </div>
                        <div className={`card-expiry-display ${focused === 'expiry' ? 'focused' : ''}`}>
                            <label>Expires</label>
                            <div className="value">{expiry || 'MM/YY'}</div>
                        </div>
                    </div>
                </div>

                {/* Back of Card */}
                <div className="card-preview-back">
                    <div className="magnetic-strip"></div>
                    <div className="cvc-strip">
                        <div className="cvc-label">CVC</div>
                        <div className="cvc-value">{cvc || '•••'}</div>
                    </div>
                    <div className="card-logo back">VISA</div>
                </div>
            </div>
        </div>
    );
};

export default CreditCardPreview;
