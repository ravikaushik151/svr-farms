import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "How to Grow Organic Vegetables and Fruits on Your Own Farmland",
    },
    description: "Learn to grow organic vegetables and fruits on your farmland with tips on soil preparation, crop selection, natural pest control, irrigation and sustainable farming.",
    alternates: {
        canonical: "/blogs/how-to-grow-organic-vegetables-and-fruits-on-your-own-farmland",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
