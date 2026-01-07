
import GalleryBeforeAfter from '@/components/GalleryBeforeAfter';
import FadeIn from '@/components/FadeIn';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { galleryItems } from '@/data/gallery';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'GalleryPage' });

    return {
        title: t('title'),
        description: t('description'),
    };
}

export default function GalleryPage() {
    const t = useTranslations('GalleryPage');

    // Note: galleryItems content (titles/descs) is currently hardcoded in src/data/gallery.ts
    // To translate it, we would need to move `galleryItems` to JSON files or use a translation key mapper.
    // For now, we localize the page shell.

    return (
        <>
            <section style={{
                background: 'var(--color-dark)',
                color: 'var(--color-white)',
                padding: '6rem 0 3rem',
                textAlign: 'center'
            }}>
                <div className="container">
                    <FadeIn direction="up">
                        <h1 style={{ fontSize: '3rem', color: 'var(--color-gold-base)', marginBottom: '1rem' }}>{t('hero.title')}</h1>
                        <p style={{ maxWidth: '600px', margin: '0 auto', color: '#aaa' }}>
                            {t('hero.desc')}
                        </p>
                    </FadeIn>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="grid md:grid-cols-2 gap-8">
                        {galleryItems.map((work, index) => (
                            <FadeIn key={index} delay={index * 0.1} fullWidth>
                                <div style={{ marginBottom: '2rem' }}>
                                    <GalleryBeforeAfter
                                        beforeSrc={work.before}
                                        afterSrc={work.after}
                                        alt={work.title}
                                    />
                                    <div style={{ marginTop: '1.5rem', background: 'var(--color-white)', padding: '1.5rem', borderRadius: 'var(--radius-md)', borderTop: '4px solid var(--color-gold-base)' }}>
                                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{work.title}</h3>
                                        <p style={{ color: '#666' }}>{work.desc}</p>
                                    </div>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
