import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Individual Farmland Near Bangalore: Explore Plots and Land Today!",
    },
    description: "Explore individual farmland near Bangalore, with plot options, location benefits, farming opportunities, ownership checks and key factors to consider before buying!",
    alternates: {
        canonical: "/blogs/individual-farmland-near-bangalore-explore",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
