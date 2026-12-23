import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Green Vista Planet | Managed Farmland Near Bangalore",
    },
    description: "Discover Green Vista Planet, a managed farmland near Bangalore. Explore sustainable farming, natural surroundings and professionally managed farmland ownership.",
    alternates: {
        canonical: "/blogs/discover-green-vista-planet-your-premier-managed-farmland-near-bangalore",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
