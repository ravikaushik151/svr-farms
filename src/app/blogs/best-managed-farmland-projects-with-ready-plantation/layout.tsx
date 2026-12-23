import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Managed Farmland Projects with Ready Plantation | Bangalore",
    },
    description: "Explore managed farmland projects with ready plantation near Bangalore. Discover established plantations, professional farm management and sustainable ownership benefits.",
    alternates: {
        canonical: "/blogs/best-managed-farmland-projects-with-ready-plantation",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
