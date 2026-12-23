import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Managed Farmland Near Bangalore | Benefits & Investment",
    },
    description: "Discover managed farmland near Bangalore with Little England Farms. Explore professional farm management, sustainable agriculture and long-term ownership benefits.",
    alternates: {
        canonical: "/blogs/best-managed-farmland-near-bangalore-2",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
