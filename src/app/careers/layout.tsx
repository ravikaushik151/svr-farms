import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: 'Careers at Little England Farms | Explore Job Opportunities',
    },
    description:
        'Explore exciting career opportunities at Little England Farms. Join our growing team and contribute to farmland development, agriculture and sustainable communities.',
    keywords: [
        'Little England Farms Careers',
        'Careers in Agriculture',
        'Agriculture Jobs',
        'Farmland Development Careers',
        'Jobs at Little England Farms',
    ],
    alternates: {
        canonical: 'https://www.littleenglandfarms.in/careers',
    },
};

export default function Page({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
