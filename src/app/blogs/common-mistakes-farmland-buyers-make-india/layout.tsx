import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Common Mistakes Farmland Buyers Make in India | Buyer Guide",
    },
    description: "Avoid common mistakes when buying farmland in India. Learn about legal verification, land titles, water access, location selection and investment risks before purchasing.",
    alternates: {
        canonical: "/blogs/common-mistakes-farmland-buyers-make-india",
    },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
