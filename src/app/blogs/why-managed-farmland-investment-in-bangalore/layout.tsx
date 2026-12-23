import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Managed Farmland Investment in Bangalore | Little England",
    },
    description: "Discover managed farmland investment near Bangalore with professional farm management, cultivation support and sustainable ownership opportunities at Little England Farms.",
    alternates: {
        canonical: "/blogs/why-managed-farmland-investment-in-bangalore",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
