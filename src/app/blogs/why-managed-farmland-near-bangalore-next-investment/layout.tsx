import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Managed Farmland Near Bangalore: Investment Trends",
    },
    description: "Explore managed farmland near Bangalore and learn about investment trends, sustainable farming, professional management and long-term ownership opportunities.",
    alternates: {
        canonical: "/blogs/why-managed-farmland-near-bangalore-next-investment",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
