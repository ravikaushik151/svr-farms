import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Best Farmland Real Estate Investment in 2026 | Bangalore",
    },
    description: "Explore the best farmland investment opportunities in 2026. Discover managed farmland near Bangalore, sustainable agriculture and long-term ownership benefits.",
    alternates: {
        canonical: "/blogs/best-real-estate-investment-farmland-2026",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
