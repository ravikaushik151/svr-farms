import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Community Farming Near Bengaluru: Benefits & Lifestyle",
    },
    description: "Discover community farming near Bengaluru, its lifestyle and environmental benefits, and managed farmland opportunities for buyers at Little England Farms.",
    alternates: {
        canonical: "/blogs/why-you-should-invest-in-community-farming-in-bengaluru",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
