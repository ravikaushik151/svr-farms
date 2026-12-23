import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Invest in Sustainable Farmland Near Bangalore | Little England",
    },
    description: "Discover managed farmland near Bangalore with Little England Farms. Explore sustainable farming, professional management, land ownership and investment potential.",
    alternates: {
        canonical: "/blogs/invest-in-farmland-near-bangalore",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
