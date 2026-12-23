import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "H2O Farms: Smart Water Management for Sustainable Agriculture",
    },
    description: "Explore how H2O Farms uses smart water management and efficient irrigation to conserve water, support healthy crops and promote sustainable farming practices wisely.",
    alternates: {
        canonical: "/blogs/h2o-farms-smart-powerful-water-management-solution",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
