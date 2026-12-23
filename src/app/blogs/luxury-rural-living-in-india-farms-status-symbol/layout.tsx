import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Luxury Rural Living in India | The Rise of Farm Living",
    },
    description: "Discover luxury rural living in India with premium farmland retreats, sustainable farming, peaceful surroundings and nature-inspired lifestyles near Bangalore.",
    alternates: {
        canonical: "/blogs/luxury-rural-living-in-india-farms-status-symbol",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
