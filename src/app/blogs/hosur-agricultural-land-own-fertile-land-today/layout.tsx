import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Hosur Agricultural Land for Sale: Fertile Farm Plots & Investment",
    },
    description: "Explore top Hosur farmland for sale with fertile soil and farming potential. Discover location benefits, plot options and key checks before investing near Bangalore.",
    alternates: {
        canonical: "/blogs/hosur-agricultural-land-own-fertile-land-today",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
