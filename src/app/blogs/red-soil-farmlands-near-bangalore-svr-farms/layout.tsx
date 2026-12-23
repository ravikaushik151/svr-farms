import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Red Soil Farmland Near Bangalore: Benefits & Investment",
    },
    description: "Discover how red soil supports farming, water management and sustainable land use near Bangalore. Explore farmland opportunities around Thalli and Hosur.",
    alternates: {
        canonical: "/blogs/red-soil-farmlands-near-bangalore-svr-farms",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
