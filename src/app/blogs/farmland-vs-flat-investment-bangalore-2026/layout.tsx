import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Farmland vs Flat Investment in Bangalore: 2026 Buyer Guide Today.",
    },
    description: "Compare farmland vs flat investment in Bangalore in 2026. Explore costs, returns, risks, legal checks and long-term value to make smart choices for buyers with care.",
    alternates: {
        canonical: "/blogs/farmland-vs-flat-investment-bangalore-2026",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
