import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Agricultural Land for Sale in Bangalore | Little England",
    },
    description: "Explore agricultural land for sale in Bangalore with Little England Farms. Discover managed farmland, sustainable farming and long-term ownership opportunities.",
    alternates: {
        canonical: "/blogs/agricultural-land-for-sale-in-bangalore",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
