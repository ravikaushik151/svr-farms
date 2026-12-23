import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Organic Farmland Near Bangalore | Investment Guide",
    },
    description: "Explore organic farmland near Bangalore, managed farming benefits and essential factors to check before choosing a project in 2026 that suits your goals.",
    alternates: {
        canonical: "/blogs/organic-farmland-near-bangalore-2025",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
