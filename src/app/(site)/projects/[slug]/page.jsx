import { notFound } from 'next/navigation';
import ProjectPage from '@/sections/project/ProjectPage';
import JsonLd from '@/components/seo/JsonLd';
import { projectBySlug, projects } from '@/data/projects';
import { faqLd, pageMeta } from '@/lib/seo';
import { projectAnswers } from '@/lib/projectAnswers';
import { projectDescription, projectKeywords, projectLd, projectPlace, projectTitle, withSeoAlts } from '@/lib/projectSeo';
import { seo } from '@/data/site';

/* Every project page is built ahead of time as plain HTML (no server needed to show it). */
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = projectBySlug[slug];
  if (!p) return {};
  const { place } = projectPlace(p);
  return pageMeta({
    title: projectTitle(p),
    description: projectDescription(p),
    path: `/projects/${slug}`,
    image: p.hero.img,
    imageAlt: withSeoAlts(p).hero?.alt,
    keywords: projectKeywords(p),
    place: { ...seo.geo, placename: `${place}, Telangana`, lat: null },
  });
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (!projectBySlug[slug]) notFound();
  const p = withSeoAlts(projectBySlug[slug]);
  return (
    <>
      <ProjectPage p={p} />
      <JsonLd data={projectLd(p)} />
      <JsonLd data={faqLd(`/projects/${slug}`, projectAnswers(p))} />
    </>
  );
}
