import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Managed Farmland ROI Near Bangalore: 2025 Returns Guide",
    },
    description: "Explore managed farmland ROI near Bangalore in 2025, including location comparisons, crop income, land appreciation factors and key checks before investing.",
    alternates: {
        canonical: "/blogs/managed-farmland-near-bangalore-in-2025",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
