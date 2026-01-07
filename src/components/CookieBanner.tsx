'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const CookieBanner = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem('cookie-consent');
        if (!consent) {
            setIsVisible(true);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('cookie-consent', 'accepted');
        setIsVisible(false);
    };

    const handleReject = () => {
        localStorage.setItem('cookie-consent', 'rejected');
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            background: 'var(--color-dark)',
            color: 'var(--color-light)',
            padding: '1.5rem',
            zIndex: 10000,
            boxShadow: '0 -4px 20px rgba(0,0,0,0.3)'
        }}>
            <div className="container" style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem'
            }}>
                <div style={{ flex: '1 1 400px' }}>
                    <p style={{ marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                        🍪 Bu web sitesi, deneyiminizi iyileştirmek için çerezler kullanmaktadır.
                        Sitemizi kullanarak <Link href="/gizlilik-politikasi" style={{ color: 'var(--color-gold-base)', textDecoration: 'underline' }}>Gizlilik Politikamızı</Link> ve
                        çerez kullanımını kabul etmiş olursunuz.
                    </p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button
                        onClick={handleReject}
                        style={{
                            padding: '0.75rem 1.5rem',
                            background: 'transparent',
                            border: '1px solid #666',
                            color: '#aaa',
                            borderRadius: 'var(--radius-sm)',
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                        }}
                    >
                        Reddet
                    </button>
                    <button
                        onClick={handleAccept}
                        className="btn btn-primary"
                        style={{ padding: '0.75rem 1.5rem' }}
                    >
                        Kabul Et
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CookieBanner;
