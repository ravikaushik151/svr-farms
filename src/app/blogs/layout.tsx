import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: 'Farmland Blogs & Buying Guides | Little England Farms Bangalore',
    },
    description:
        'Explore farmland buying guides, expert tips and insights from Little England Farms. Learn about managed farmland in Thally, land ownership and projects near Bangalore.',
    keywords: [
        'Farmland in Bangalore',
        'Farmland for Sale Near Bangalore',
        'Agricultural Land for Sale in Thally',
        'Managed Farmland in Thally',
        'Farmland Investment',
        'Little England Farms',
    ],
    alternates: {
        canonical: 'https://www.littleenglandfarms.in/blogs',
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
