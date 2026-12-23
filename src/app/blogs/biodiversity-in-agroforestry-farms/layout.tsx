import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Biodiversity in Agroforestry Farms | Benefits & Importance",
    },
    description: "Discover the importance of biodiversity in agroforestry farms. Learn how diverse trees, crops and wildlife improve soil health and support sustainable farming.",
    alternates: {
        canonical: "/blogs/biodiversity-in-agroforestry-farms",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
