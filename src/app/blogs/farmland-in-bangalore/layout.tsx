import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Farmland in Bangalore | Investment & Ownership Guide",
    },
    description: "Explore farmland in Bangalore with Little England Farms. Discover managed farmland, sustainable agriculture, investment benefits and opportunities for long-term ownership.",
    alternates: {
        canonical: "/blogs/farmland-in-bangalore",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
