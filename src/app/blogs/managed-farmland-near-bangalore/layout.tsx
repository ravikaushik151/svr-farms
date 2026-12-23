import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Managed Farmland Near Bangalore | Little England Farms Guide 2026",
    },
    description: "Explore managed farmland near Bangalore with Little England Farms. Discover expert farm management, sustainable agriculture, natural surroundings and ownership benefits.",
    alternates: {
        canonical: "/blogs/managed-farmland-near-bangalore",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
