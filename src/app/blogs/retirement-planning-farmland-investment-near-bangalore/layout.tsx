import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Farmland Investment Near Bangalore for Retirement",
    },
    description: "Explore managed farmland investment near Bangalore for retirement planning, sustainable living and long-term ownership. Discover the benefits of farmland.",
    alternates: {
        canonical: "/blogs/retirement-planning-farmland-investment-near-bangalore",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
