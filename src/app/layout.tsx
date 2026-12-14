import './bootstrap-custom.min.css';
import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Inter, Jost, Playfair_Display } from 'next/font/google';
import Script from 'next/script';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getRequestSiteOrigin } from '@/lib/site';

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-sans',
    display: 'swap',
});

const jost = Jost({
    subsets: ['latin'],
    variable: '--font-jost',
    display: 'swap',
    preload: false,
});

const playfair = Playfair_Display({
    subsets: ['latin'],
    weight: ['400', '700'],
    style: ['normal'],
    variable: '--font-serif',
    display: 'swap',
    preload: false,
});

export const viewport: Viewport = {
    themeColor: '#114934',
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
};

export async function generateMetadata(): Promise<Metadata> {
    const origin = await getRequestSiteOrigin();

    return {
        metadataBase: new URL(origin),
        title: {
            default: 'Tamara Valley Farms | Managed Farmland in Thally by SVR Farms',
            template: '%s | SVR Farms',
        },
        description: 'Discover Tamara Valley Farms by SVR Farms, offering managed farmland in Thally. Explore Tamara Valley and enjoy peaceful surroundings close to nature for your plans.',
        keywords: [
            'Farmland in Bangalore',
            'Little England Farms',
            'Farmland for Sale Near Bangalore',
            'Top Farmland Developers in Bangalore',
            'Best Farmland Developers in Bangalore',
            'Managed Farmland in Thally'
        ],
        authors: [{ name: 'SVR Farms' }],
        creator: 'SVR Farms',
        publisher: 'SVR Farms',
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                'max-video-preview': -1,
                'max-image-preview': 'large',
                'max-snippet': -1,
            },
        },
        alternates: {
            canonical: '/',
        },
        openGraph: {
            type: 'website',
            locale: 'en_IN',
            url: `${origin}/`,
            siteName: 'SVR Farms',
            title: 'Tamara Valley Farms | Managed Farmland in Thally by SVR Farms',
            description: 'Discover Tamara Valley Farms by SVR Farms, offering managed farmland in Thally. Explore Tamara Valley and enjoy peaceful surroundings close to nature for your plans.',
            images: [
                {
                    url: '/banner-1.webp',
                    width: 1200,
                    height: 630,
                    alt: 'Tamara Valley Farms - Managed Farmland in Thally by SVR Farms',
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: 'Tamara Valley Farms | Managed Farmland in Thally by SVR Farms',
            description: 'Discover Tamara Valley Farms by SVR Farms, offering managed farmland in Thally. Explore Tamara Valley and enjoy peaceful surroundings close to nature for your plans.',
            images: ['/banner-1.webp'],
        },
    };
}

function buildJsonLd(origin: string) {
    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'RealEstateAgent',
                '@id': `${origin}/#organization`,
                name: 'SVR Farms',
                url: origin,
                logo: `${origin}/LE_Web_Logo.png`,
                image: `${origin}/banner-1.webp`,
                description: 'Premium managed farmland and farm plots developer near Bangalore, presenting Tamara Valley in Thally.',
                telephone: '+91-9686777793',
                email: 'info@littleenglandfarms.com',
                priceRange: '₹₹₹',
                address: {
                    '@type': 'PostalAddress',
                    streetAddress: '509, Third Floor, 17th Main, 6th Cross Rd, 6th Block, Koramangala',
                    addressLocality: 'Bengaluru',
                    addressRegion: 'Karnataka',
                    postalCode: '560095',
                    addressCountry: 'IN',
                },
                geo: {
                    '@type': 'GeoCoordinates',
                    latitude: '12.9352',
                    longitude: '77.6245',
                },
                openingHoursSpecification: [
                    {
                        '@type': 'OpeningHoursSpecification',
                        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
                        opens: '09:00',
                        closes: '18:00',
                    },
                ],
            },
            {
                '@type': 'WebSite',
                '@id': `${origin}/#website`,
                url: origin,
                name: 'SVR Farms',
                publisher: {
                    '@id': `${origin}/#organization`,
                },
                potentialAction: {
                    '@type': 'SearchAction',
                    target: `${origin}/blogs?q={search_term_string}`,
                    'query-input': 'required name=search_term_string',
                },
            },
        ],
    };
}

const gaId = process.env.NEXT_PUBLIC_GA_ID;

export default async function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const origin = await getRequestSiteOrigin();
    const jsonLd = buildJsonLd(origin);
    return (
        <html lang="en" className={`${inter.variable} ${jost.variable} ${playfair.variable}`}>
            <head>
                {/* Preload critical LCP Hero Banners */}
                <link
                    rel="preload"
                    as="image"
                    type="image/webp"
                    href="/Homepage_banner_Img1_Mob.webp"
                    media="(max-width: 767.98px)"
                    fetchPriority="high"
                />
                <link
                    rel="preload"
                    as="image"
                    type="image/webp"
                    href="/banner-1.webp"
                    media="(min-width: 768px)"
                    fetchPriority="high"
                />

                {/* Structured Data Schema */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </head>
            <body className="font-sans">
                <div className="d-flex flex-column min-vh-100">
                    <Header />
                    <main className="flex-grow-1">
                        {children}
                    </main>
                    <Footer />
                </div>

                {/* Domain-specific Google Tag Manager / GA4 (one deployment serving .com and .in) */}
                <Script id="google-tag-manager-domain" strategy="afterInteractive">
                    {`
                        (function(w, d, s, l) {
                            var h = w.location.hostname.toLowerCase();
                            var id =
                                h === 'littleenglandfarms.com' || h.endsWith('.littleenglandfarms.com')
                                    ? 'GTM-592MXC9H'
                                    : h === 'littleenglandfarms.in' || h.endsWith('.littleenglandfarms.in')
                                        ? 'GTM-MZW4NC2K'
                                        : '';
                            if (!id || d.querySelector('script[src*="googletagmanager.com/gtm.js?id=' + id + '"]')) return;
                            w[l] = w[l] || [];
                            w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
                            w.gtag = w.gtag || function() { w[l].push(arguments); };
                            w.gtag('js', new Date());
                            var j = d.createElement(s);
                            j.async = true;
                            j.src = 'https://www.googletagmanager.com/gtm.js?id=' + id;
                            d.head.appendChild(j);
                        })(window, document, 'script', 'dataLayer');
                    `}
                </Script>

                {/* Google Analytics Fallback Script (for non-.com/.in hosts when env var is set) */}
                {gaId && (
                    <>
                        <Script
                            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
                            strategy="lazyOnload"
                        />
                        <Script id="google-analytics" strategy="lazyOnload">
                            {`
                                window.dataLayer = window.dataLayer || [];
                                function gtag(){dataLayer.push(arguments);}
                                gtag('js', new Date());
                                gtag('config', '${gaId}', {
                                    page_path: window.location.pathname,
                                });
                            `}
                        </Script>
                    </>
                )}
            </body>
        </html>
    );
}
