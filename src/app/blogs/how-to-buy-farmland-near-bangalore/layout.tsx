import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "How to Buy Farmland Near Bangalore: Complete Guide for Buyers Now",
    },
    description: "Learn how to buy farmland near Bangalore with tips on legal checks, land titles, water access, soil quality, location and documents to review before you buy wisely!!",
    alternates: {
        canonical: "/blogs/how-to-buy-farmland-near-bangalore",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
