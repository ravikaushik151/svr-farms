import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Farm House in Hosur | Invest in Peaceful Farm Living",
    },
    description: "Explore farm houses in Hosur with Little England Farms. Discover peaceful surroundings, nature-inspired living, managed farmland and long-term ownership benefits.",
    alternates: {
        canonical: "/blogs/experience-tranquility-invest-in-a-farm-house-in-hosur",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
