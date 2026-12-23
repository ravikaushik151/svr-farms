import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "5 Reasons Bangaloreans Love Farmland Near Hosur | Little England!",
    },
    description: "Explore 5 reasons Bangaloreans love farmland near Hosur, from peaceful surroundings and fresh air to weekend escapes, nature experiences and long-term land ownership",
    alternates: {
        canonical: "/blogs/5-reasons-bangaloreans-love-farmland-near-hosur",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
