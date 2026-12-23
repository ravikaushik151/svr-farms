import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Agricultural Land for Sale Near Bangalore | Little England",
    },
    description: "Explore agricultural land for sale near Bangalore with Little England Farms. Discover managed farmland, natural surroundings and sustainable investment opportunities.",
    alternates: {
        canonical: "/blogs/agricultural-land-for-sale-near-bangalore-best-option",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
