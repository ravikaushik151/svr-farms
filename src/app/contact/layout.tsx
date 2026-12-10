import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: 'Farmland for Sale Near Bangalore | Little England Farms - Contact',
    },
    description:
        'Explore farmland for sale near Bangalore with Little England Farms. Contact our team for project details, pricing, site visits and guidance to choose your ideal plot',
    keywords: [
        'Contact Little England Farms',
        'Tamara Valley Enquiry',
        'Farmland for Sale Near Bangalore',
        'Farmland for Sale in Thally',
        'Managed Farmland in Thally',
        'SVR Farms Contact',
    ],
    alternates: {
        canonical: 'https://www.littleenglandfarms.in/contact',
    },
};

export default function Page({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
