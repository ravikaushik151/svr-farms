import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: 'Agricultural Land for Sale in Thally | Explore Tamara Valley Now',
    },
    description:
        'Discover agricultural land for sale in Thally with Tamara Valley. Explore scenic farmland, peaceful surroundings and a great opportunity to invest in land today.',
    keywords: [
        'Tamara Valley',
        'Tamara Valley Farms',
        'Tamara Valley by SVR Farms',
        'Tamara Valley Price',
        'Farmland in Bangalore',
        'Farmland for Sale Near Bangalore',
        'Managed Farmland in Thally',
        'Agricultural Land for Sale in Thally',
    ],
    alternates: {
        canonical: 'https://www.littleenglandfarms.in/projects',
    },
};

export default function Page({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
