import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Best Managed Farmland Near Bangalore | Little England Farms",
    },
    description: "Explore the best managed farmland near Bangalore with Little England Farms. Discover expert farm management, sustainable practices and long-term ownership benefits.",
    alternates: {
        canonical: "/blogs/best-managed-farmland-near-bangalore",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
