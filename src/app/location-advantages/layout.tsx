import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: 'Farmland for Sale in Thally | Location Advantages & Benefits',
    },
    description:
        'Discover farmland for sale in Thally near Bangalore. Explore scenic surroundings, road connectivity, nearby destinations and the location advantages for landowners.',
    keywords: [
        'Farmland for Sale in Thally',
        'Agricultural Land for Sale in Thally',
        'Farmland Near Bangalore',
        'Farmland in Bangalore',
        'Tamara Valley Location',
        'Managed Farmland in Thally',
    ],
    alternates: {
        canonical: 'https://www.littleenglandfarms.in/location-advantages',
    },
};

export default function LocationAdvantagesLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
