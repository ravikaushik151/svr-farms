import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Mango Farm for Sale in Hosur | Managed Farmland",
    },
    description: "Explore mango farms for sale in Hosur at Little England Farms. Discover managed farming services, mango cultivation benefits and farmland investment opportunities.",
    alternates: {
        canonical: "/blogs/mango-farm-for-sale-in-hosur",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
