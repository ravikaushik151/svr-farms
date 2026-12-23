import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "5 Upcoming Farmland Investment Trends to Watch in 2026",
    },
    description: "Discover 5 upcoming farmland investment trends in 2026, including managed farmland, agri-tech, sustainable farming, fractional ownership and weekend farm retreats.",
    alternates: {
        canonical: "/blogs/5-upcoming-trends-in-future-of-farmland-investment",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
