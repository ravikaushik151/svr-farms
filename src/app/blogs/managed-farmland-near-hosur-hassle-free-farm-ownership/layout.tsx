import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Managed Farmland Near Hosur | Investment Benefits & Buying Guide",
    },
    description: "Discover why managed farmland near Hosur is gaining attention. Explore investment benefits, land appreciation, farm management services, income options and buying tips.",
    alternates: {
        canonical: "/blogs/managed-farmland-near-hosur-hassle-free-farm-ownership",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
