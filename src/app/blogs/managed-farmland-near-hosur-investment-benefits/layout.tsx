import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Managed Farmland Near Hosur | Benefits & Investment Guide",
    },
    description: "Explore managed farmland near Hosur, including ownership benefits, professional farm management, location advantages, lifestyle options and investment factors.",
    alternates: {
        canonical: "/blogs/managed-farmland-near-hosur-investment-benefits",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
