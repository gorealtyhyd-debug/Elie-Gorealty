import { notFound } from 'next/navigation';
import ProjectPage from '@/sections/project/ProjectPage';
import JsonLd from '@/components/seo/JsonLd';
import { projectBySlug, projects } from '@/data/projects';
import { pageMeta } from '@/lib/seo';
import { projectLd, withSeoAlts } from '@/lib/projectSeo';

/* Every project page is built ahead of time as plain HTML (no server needed to show it). */
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = projectBySlug[slug];
  if (!p) return {};
  return pageMeta({ title: p.title, description: p.description, path: `/projects/${slug}`, image: p.hero.img });
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (!projectBySlug[slug]) notFound();
  const p = withSeoAlts(projectBySlug[slug]);
  return (
    <>
      <ProjectPage p={p} />
      <JsonLd data={projectLd(p)} />
    </>
  );
}
