import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Farmland Investment in Hosur | Gated Farmland Plots",
    },
    description: "Explore farmland investment in Hosur with Little England Farms. Discover gated farmland plots, managed farming, natural surroundings and long-term ownership benefits.",
    alternates: {
        canonical: "/blogs/farmland-investment-hosur-gated-plots",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
