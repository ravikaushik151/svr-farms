import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: 'Little England Farms FAQ | Best farmland developers in bangalore',
    },
    description:
        "Explore Little England Farms FAQs about farmland investment, project details, amenities, location benefits and why we are among Bangalore's best farmland developers.",
    keywords: [
        'Little England Farms FAQ',
        'Managed Farmland in Thally',
        'Farmland Near Bangalore',
        'Agricultural Land for Sale in Thally',
        'Tamara Valley FAQs',
        'Farmland Ownership',
    ],
    alternates: {
        canonical: 'https://www.littleenglandfarms.in/faq',
    },
};

export default function FaqLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
