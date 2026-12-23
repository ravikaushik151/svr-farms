import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Agroforestry on Farmland: Benefits & Sustainable Practices",
    },
    description: "Discover the benefits of agroforestry on farmland. Learn how combining trees and crops improves soil health, supports biodiversity and promotes sustainable farming.",
    alternates: {
        canonical: "/blogs/agroforestry-on-farmland",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
