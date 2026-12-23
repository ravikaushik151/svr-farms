import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Farmland Rules for Non-Farmers in Karnataka (2025) Guide for 2025",
    },
    description: "Explore the 2025 farmland rules for non-farmers in Karnataka and Tamil Nadu. Learn about eligibility, legal documents, approvals and key checks before buying land.",
    alternates: {
        canonical: "/blogs/farmland-rules-for-non-farmers-in-karnataka-2025",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
