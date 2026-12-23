import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Managed Farmland Near Bangalore | 2026 Investment Guide",
    },
    description: "Explore managed farmland near Bangalore with Little England Farms. Discover farm management services, sustainable agriculture, ownership benefits and investment insights.",
    alternates: {
        canonical: "/blogs/managed-farmland-near-bangalore-2025-edition",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
