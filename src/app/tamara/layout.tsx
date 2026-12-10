import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: 'Tamara Valley by SVR Farms | Price, Location & Amenities',
    },
    description:
        'Explore Tamara Valley by SVR Farms in Thally. Discover farmland prices, masterplan, location, amenities and managed farmland opportunities near Bangalore today.',
    keywords: [
        'Tamara Valley',
        'Tamara Valley Farms',
        'Tamara Valley by SVR Farms',
        'Tamara Valley Price',
        'Tamara Valley Masterplan',
        'Tamara Valley Location',
        'Tamara Valley Amenities',
        'Farmland for Sale in Thally',
    ],
    alternates: {
        canonical: 'https://www.littleenglandfarms.in/tamara',
    },
};

export default function Page({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
