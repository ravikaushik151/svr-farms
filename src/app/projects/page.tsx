'use client';

import SectionTitle from '@/components/SectionTitle';
import ProjectsSection from '@/components/ProjectsSection';
import PageBanner from '@/components/PageBanner';
import { Container } from 'react-bootstrap';

export default function Projects() {
    return (
        <>
            <PageBanner title="Explore Agricultural Land for Sale in Thally at Tamara Valley" backgroundImage="/banner/Projects_Banner.webp" breadcrumbCurrent="Projects" />
            <div className="py-2">
                <Container>

                <ProjectsSection />
            </Container>
        </div>
        </>
    );
}
