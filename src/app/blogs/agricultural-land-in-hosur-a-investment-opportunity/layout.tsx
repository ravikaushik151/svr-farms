import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Agricultural Land in Hosur | Smart Investment Opportunity",
    },
    description: "Explore agricultural land in Hosur with Little England Farms. Discover farmland investment benefits, managed farming and sustainable long-term ownership opportunities.",
    alternates: {
        canonical: "/blogs/agricultural-land-in-hosur-a-investment-opportunity",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
