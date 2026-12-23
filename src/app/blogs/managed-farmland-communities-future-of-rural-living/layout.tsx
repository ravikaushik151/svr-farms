import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Managed Farmland Communities | Future of Rural Living",
    },
    description: "Discover how managed farmland communities are shaping rural living. Explore sustainable farming, professional farm management and nature-inspired lifestyles near Bangalore.",
    alternates: {
        canonical: "/blogs/managed-farmland-communities-future-of-rural-living",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
