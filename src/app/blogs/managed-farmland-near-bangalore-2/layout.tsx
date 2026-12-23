import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Managed Farmland Near Bangalore | Complete Investment Guide",
    },
    description: "Discover managed farmland near Bangalore with Little England Farms. Learn about professional farm management, sustainable agriculture and farmland ownership benefits.",
    alternates: {
        canonical: "/blogs/managed-farmland-near-bangalore-2",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
