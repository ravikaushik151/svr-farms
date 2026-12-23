import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Farm Land for Sale Near Bangalore: 7 Reasons to Buy",
    },
    description: "Explore farm land for sale near Bangalore and discover 7 reasons to invest. Learn about location benefits, sustainable farming and long-term ownership opportunities.",
    alternates: {
        canonical: "/blogs/farm-land-for-sale-near-bangalore-7-reasons-to-buy",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
