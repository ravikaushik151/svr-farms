import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Carbon Positive Farmland: 5 Reasons to Invest in 2026",
    },
    description: "Discover 5 reasons to invest in carbon-positive farmland. Explore sustainable agriculture, agroforestry, biodiversity benefits and long-term investment potential.",
    alternates: {
        canonical: "/blogs/carbon-positive-farmland-5-powerful-reasons-to-invest",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
