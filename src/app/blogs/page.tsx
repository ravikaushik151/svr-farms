'use client';


import PageBanner from '@/components/PageBanner';
import BlogGrid from '@/components/BlogGrid';

import Image from 'next/image';

export default function Blogs() {
    return (
        <>
            <PageBanner title="Farmland Insights, Buying Guides and Expert Tips" backgroundImage="/banner/Blog_Banner.webp" breadcrumbCurrent="Blogs" />
            <BlogGrid />
           
        </>
    );
}
