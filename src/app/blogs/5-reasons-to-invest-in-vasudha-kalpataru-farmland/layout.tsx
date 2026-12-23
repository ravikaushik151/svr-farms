import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Vasudha Kalpataru Farmland: 5 Smart Reasons to Invest",
    },
    description: "Explore 5 smart reasons to invest in Vasudha Kalpataru Farmland. Discover sustainable farming, managed farmland benefits and long-term investment potential.",
    alternates: {
        canonical: "/blogs/5-reasons-to-invest-in-vasudha-kalpataru-farmland",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
