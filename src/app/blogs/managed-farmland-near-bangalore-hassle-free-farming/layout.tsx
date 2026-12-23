import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Managed Farmland Near Bangalore | Passive Income Guide",
    },
    description: "Discover how managed farmland near Bangalore offers hassle-free farming, crop income opportunities, land appreciation factors and lifestyle benefits for landowners.",
    alternates: {
        canonical: "/blogs/managed-farmland-near-bangalore-hassle-free-farming",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
