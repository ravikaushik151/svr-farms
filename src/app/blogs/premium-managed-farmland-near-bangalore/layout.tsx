import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Premium Managed Farmland Near Bangalore | Tamara Valley",
    },
    description: "Explore managed farmland near Bangalore at Tamara Valley, Thalli. Discover organic farming, modern amenities, expert management and a peaceful nature retreat.",
    alternates: {
        canonical: "/blogs/premium-managed-farmland-near-bangalore",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
