import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Managed Farm Plots in Hosur, Tamil Nadu | Little England",
    },
    description: "Explore managed farm plots in Hosur, Tamil Nadu with Little England Farms. Discover professional farm management, sustainable agriculture and nature-inspired living.",
    alternates: {
        canonical: "/blogs/managed-farm-plots-hosur-tamil-nadu",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
