import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Is Farmland Investment in India Good in 2025? Detailed Guide 2026",
    },
    description: "Find out whether farmland investment in India is right for you. Explore market trends, benefits, risks, legal checks and factors to review before investing in 2025!",
    alternates: {
        canonical: "/blogs/is-farmland-investment-in-india-is-good-in-2025",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
