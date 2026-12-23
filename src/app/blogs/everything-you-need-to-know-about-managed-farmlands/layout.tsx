import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Managed Farmland: Everything You Need to Know | Guide",
    },
    description: "Learn everything about managed farmland, including farm management services, investment benefits, sustainable agriculture and how to choose the right farmland.",
    alternates: {
        canonical: "/blogs/everything-you-need-to-know-about-managed-farmlands",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
