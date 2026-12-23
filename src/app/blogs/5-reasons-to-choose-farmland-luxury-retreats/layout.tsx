import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "5 Reasons to Choose Farmland Luxury Retreats Near Bangalore",
    },
    description: "Discover 5 reasons to choose farmland luxury retreats near Bangalore. Explore slow living, eco-luxury, sustainable farmland investment and peaceful weekend getaways.",
    alternates: {
        canonical: "/blogs/5-reasons-to-choose-farmland-luxury-retreats",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
