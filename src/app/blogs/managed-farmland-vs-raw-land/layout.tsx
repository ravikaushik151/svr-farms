import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Managed Farmland vs Raw Land: Key Differences & Benefits",
    },
    description: "Compare managed farmland vs raw land, including ownership, maintenance, farming responsibilities and investment factors for buyers near Bangalore and Hosur.",
    alternates: {
        canonical: "/blogs/managed-farmland-vs-raw-land",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
