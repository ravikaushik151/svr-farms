import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Hosur Farm Land for Sale: Prime Agricultural Investment Guide",
    },
    description: "Explore Hosur farm land for sale, compare fertile plots, location benefits and investment potential, and learn legal checks before buying land with confidence today.",
    alternates: {
        canonical: "/blogs/hosur-farm-land-for-sale-prime-agricultural-investment",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
