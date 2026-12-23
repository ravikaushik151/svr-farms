import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Why Thally? Farmland Near Bangalore | Little England Farms Today!",
    },
    description: "Discover why Thally suits farmland buyers near Bangalore, with scenic views, pleasant weather, green spaces and peaceful weekend breaks for nature lovers year-round.",
    alternates: {
        canonical: "/why-thally",
    },
};

export default function WhyThallyLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
