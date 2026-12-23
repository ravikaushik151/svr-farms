import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "H2O Farms Near Bangalore | Premium Organic Farmland",
    },
    description: "Explore H2O Farms near Bangalore by Little England Farms. Discover managed organic farmland, sustainable farming, location benefits and ownership features.",
    alternates: {
        canonical: "/blogs/organic-farmland-near-bangalore-h2o-farms-by-svr-farms",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
