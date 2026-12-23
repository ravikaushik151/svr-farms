import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Agricultural Land Near Bangalore | Little England Farms",
    },
    description: "Explore agricultural land near Bangalore with Little England Farms. Discover managed farmland, sustainable farming practices and long-term investment opportunities.",
    alternates: {
        canonical: "/blogs/agricultural-land-near-bangalore",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
