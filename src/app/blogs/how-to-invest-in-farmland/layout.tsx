import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "How to Invest in Farmland: Complete Guide for New Investors 2026!",
    },
    description: "Discover how to invest in farmland with guidance on land selection, legal checks, ownership costs, potential returns and risks to help you make an informed decision.",
    alternates: {
        canonical: "/blogs/how-to-invest-in-farmland",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
