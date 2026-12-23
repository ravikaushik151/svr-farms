import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Managed Farmland Near Hosur: Investment Benefits & Returns",
    },
    description: "Discover managed farmland near Hosur, including investment benefits, professional farm management, potential income opportunities, location advantages and buying considerations.",
    alternates: {
        canonical: "/blogs/managed-farmland-near-hosur-investment-2",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
