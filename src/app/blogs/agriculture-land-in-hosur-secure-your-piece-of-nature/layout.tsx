import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Agricultural Land in Hosur | Secure Your Piece of Nature",
    },
    description: "Discover agricultural land in Hosur with Little England Farms. Explore managed farmland, natural surroundings and sustainable investment opportunities near Bangalore.",
    alternates: {
        canonical: "/blogs/agriculture-land-in-hosur-secure-your-piece-of-nature",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
