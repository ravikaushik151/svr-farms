import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Agricultural Land for Sale in Hosur | Little England Farms",
    },
    description: "Explore agricultural land for sale in Hosur with Little England Farms. Discover managed farmland, sustainable farming and promising long-term investment opportunities.",
    alternates: {
        canonical: "/blogs/agriculture-land-for-sale-in-hosur",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
