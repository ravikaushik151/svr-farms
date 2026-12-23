import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Buying Farm Land Near Bangalore | Complete Buyer Guide",
    },
    description: "Learn how to buy farm land near Bangalore. Explore location benefits, legal checks, water availability, soil quality and important farmland investment tips.",
    alternates: {
        canonical: "/blogs/buying-farm-land-near-bangalore",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
