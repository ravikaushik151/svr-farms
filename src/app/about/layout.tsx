import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: 'Little England Farms | Top Farmland Developers in Bangalore',
    },
    description:
        'Discover Little England Farms, trusted farmland developers near Bangalore, offering managed farmland projects with natural surroundings and thoughtfully planned communities.',
    keywords: [
        'Little England Farms',
        'Best Farmland Developers in Bangalore',
        'Top Farmland Developers in Bangalore',
        'Managed Farmland in Thally',
        'Farmland in Bangalore',
    ],
    alternates: {
        canonical: 'https://www.littleenglandfarms.in/about',
    },
};

export default function Page({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
