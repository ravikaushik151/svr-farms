import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: {
        absolute: "Privacy Policy & Data Protection | Little England Farms",
    },
    description: "Read the Little England Farms Privacy Policy to understand how personal information is collected, used, shared and protected when you visit our website.",
    alternates: {
        canonical: "/privacy-policy",
    },
};

export default function Page({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
