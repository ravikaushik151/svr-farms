import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "NRI Farmland Investment in India | Bangalore & Hosur",
    },
    description: "Explore why NRIs are considering farmland over apartments in India. Compare investment benefits, managed farmland options and ownership factors near Bangalore.",
    alternates: {
        canonical: "/blogs/nri-farmland-investment-india",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
