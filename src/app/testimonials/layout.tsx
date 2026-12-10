import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: 'Little England Farms Reviews | Customer Stories & Testimonials',
    },
    description:
        'Read Little England Farms reviews and customer testimonials. Discover landowner experiences, managed farmland services and stories from the Tamara Valley community.',
    keywords: [
        'Little England Farms Reviews',
        'Little England Farms Testimonials',
        'Tamara Valley Reviews',
        'Tamara Valley Farms',
        'Customer Feedback',
        'Managed Farmland Reviews',
    ],
    alternates: {
        canonical: 'https://www.littleenglandfarms.in/testimonials',
    },
};

export default function Page({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
