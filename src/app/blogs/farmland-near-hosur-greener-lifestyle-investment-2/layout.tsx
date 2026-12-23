import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Farmland Near Hosur | Green Living & Investment Benefits",
    },
    description: "Discover farmland near Hosur with Little England Farms. Explore sustainable farming, peaceful surroundings, managed farmland and long-term ownership opportunities.",
    alternates: {
        canonical: "/blogs/farmland-near-hosur-greener-lifestyle-investment-2",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
