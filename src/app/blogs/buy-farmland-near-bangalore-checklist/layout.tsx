import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Buy Farmland Near Bangalore: Complete Buyer Checklist",
    },
    description: "Planning to buy farmland near Bangalore? Explore this buyer checklist covering legal verification, location, water access, soil quality and investment considerations.",
    alternates: {
        canonical: "/blogs/buy-farmland-near-bangalore-checklist",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
