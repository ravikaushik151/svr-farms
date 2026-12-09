import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Thank You | SVR Farms - Little England',
    description: 'Thank you for contacting SVR Farms. Our team will get back to you shortly.',
    robots: {
        index: false,
        follow: true,
    },
};

export default function ThankYouPage() {
    return (
        <section
            className="d-flex align-items-center justify-content-center text-center py-5"
            style={{
                minHeight: '70vh',
                backgroundColor: '#fcfbf7',
            }}
        >
            <div className="container py-5">
                <div className="row justify-content-center">
                    <div className="col-md-8 col-lg-6">
                        <div
                            className="d-inline-flex align-items-center justify-content-center rounded-circle mb-4 shadow-sm"
                            style={{
                                width: '76px',
                                height: '76px',
                                backgroundColor: '#114934',
                                color: '#c5a059',
                                fontSize: '2rem',
                            }}
                        >
                            ✓
                        </div>

                        <h1
                            className="fw-bold mb-3"
                            style={{
                                color: '#114934',
                                fontFamily: 'var(--font-serif)',
                                fontSize: 'clamp(2rem, 5vw, 3rem)',
                            }}
                        >
                            Thank You!
                        </h1>

                        <div
                            className="mx-auto mb-3"
                            style={{ width: '60px', height: '3px', backgroundColor: '#c5a059' }}
                        ></div>

                        <p className="text-muted mb-4 fs-5 lh-lg">
                            Your enquiry has been received. Our farmland advisory team will connect with you shortly.
                        </p>

                        <div className="d-flex flex-wrap justify-content-center gap-3">
                            <Link
                                href="/"
                                className="btn px-4 py-2 fw-semibold text-white rounded-pill"
                                style={{ backgroundColor: '#114934' }}
                            >
                                Back to Home
                            </Link>
                            <Link
                                href="/tamara"
                                className="btn px-4 py-2 fw-semibold rounded-pill"
                                style={{ backgroundColor: '#c5a059', color: '#114934' }}
                            >
                                Explore Tamara Valley
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
