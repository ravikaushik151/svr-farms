import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Weekend Farming with Managed Farmland Near Bangalore",
    },
    description: "Explore managed farmland near Bangalore for weekend farming, family time and nature escapes, with professional farm management and opportunities to enjoy nature.",
    alternates: {
        canonical: "/blogs/managed-farmland-near-bangalore-weekend-farming",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
