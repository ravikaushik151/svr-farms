import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Water-Rich Farmland Investment | Sustainable Agriculture",
    },
    description: "Explore water-rich farmland investment, sustainable agriculture, reliable water access and the factors to consider when choosing farmland near Bangalore.",
    alternates: {
        canonical: "/blogs/organic-farming-why-invest-in-water-rich-farmland",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
