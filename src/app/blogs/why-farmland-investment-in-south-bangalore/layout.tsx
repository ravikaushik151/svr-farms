import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Farmland Investment in South Bangalore: Benefits & Risks",
    },
    description: "Explore farmland investment in South Bangalore, including managed farms, location benefits, ownership considerations and factors to check before investing.",
    alternates: {
        canonical: "/blogs/why-farmland-investment-in-south-bangalore",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
