import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Leasing Out Managed Farmland | Benefits & Investment Guide",
    },
    description: "Learn about leasing out managed farmland, including rental income potential, farm management benefits, lease agreements and sustainable agricultural practices in India.",
    alternates: {
        canonical: "/blogs/leasing-out-managed-farmland-2025",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
