'use client';

import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        subject: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Create WhatsApp message
        const whatsappMessage = `Merhaba, ben ${formData.name}.%0A%0AKonu: ${formData.subject}%0A%0AMesaj: ${formData.message}`;

        // Redirect to WhatsApp
        window.open(`https://wa.me/905555555555?text=${whatsappMessage}`, '_blank');
    };

    const inputStyle = {
        width: '100%',
        padding: '1rem',
        border: '1px solid #ddd',
        borderRadius: 'var(--radius-sm)',
        fontSize: '1rem',
        transition: 'border-color 0.2s, box-shadow 0.2s',
        outline: 'none'
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
                <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#333' }}>
                    Adınız Soyadınız *
                </label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Örn: Ahmet Yılmaz"
                    style={inputStyle}
                />
            </div>

            <div>
                <label htmlFor="subject" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#333' }}>
                    Konu *
                </label>
                <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    style={{ ...inputStyle, cursor: 'pointer' }}
                >
                    <option value="">Seçiniz...</option>
                    <option value="Oto Boya">Oto Boya</option>
                    <option value="Kaporta Onarımı">Kaporta Onarımı</option>
                    <option value="Boyasız Göçük Düzeltme">Boyasız Göçük Düzeltme</option>
                    <option value="Pasta Cila / Seramik">Pasta Cila / Seramik</option>
                    <option value="Sigorta Hasar">Sigorta Hasar</option>
                    <option value="Diğer">Diğer</option>
                </select>
            </div>

            <div>
                <label htmlFor="message" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#333' }}>
                    Mesajınız *
                </label>
                <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Aracınız ve ihtiyacınız hakkında kısa bilgi verin..."
                    style={{ ...inputStyle, resize: 'vertical' }}
                />
            </div>

            <button
                type="submit"
                className="btn"
                style={{
                    padding: '1rem 2rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.75rem',
                    background: '#25D366',
                    color: 'white',
                    border: 'none',
                    fontSize: '1rem',
                    fontWeight: 600
                }}
            >
                <FaWhatsapp style={{ fontSize: '1.25rem' }} /> WhatsApp ile Gönder
            </button>

            <p style={{ fontSize: '0.85rem', color: '#888', textAlign: 'center' }}>
                Form, mesajınızı WhatsApp üzerinden iletmek için açılacaktır.
            </p>
        </form>
    );
};

export default ContactForm;
