import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Managed Farmland Near Bangalore | Benefits & Buying Guide",
    },
    description: "Discover managed farmland near Bangalore with Little England Farms. Learn about farm management, sustainable farming, ownership benefits and important buyer considerations.",
    alternates: {
        canonical: "/blogs/managed-farmland-near-bangalore-3",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
