import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Community Farmland Near Bangalore | Grow Together & Thrive",
    },
    description: "Discover community farmland near Bangalore with Little England Farms. Experience sustainable farming, shared green spaces, nature-based living and managed farmland benefits.",
    alternates: {
        canonical: "/blogs/cultivate-community-cultivate-dreams-with-our-unique-community-farmland-near-bangalore",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
