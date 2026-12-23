import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Best Managed Farmland Near Bangalore | SVR Farms",
    },
    description: "Explore the best managed farmland near Bangalore at SVR Farms. Discover professional farm management, sustainable agriculture and nature-friendly ownership opportunities.",
    alternates: {
        canonical: "/blogs/best-managed-farmland-near-bangalore-svr-farms",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
