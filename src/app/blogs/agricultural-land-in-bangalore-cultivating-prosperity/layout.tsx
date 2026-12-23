import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Agricultural Land in Bangalore | Investment & Growth Guide",
    },
    description: "Explore agricultural land in Bangalore with Little England Farms. Learn about farmland investment, sustainable farming benefits and long-term ownership opportunities.",
    alternates: {
        canonical: "/blogs/agricultural-land-in-bangalore-cultivating-prosperity",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
