import Link from 'next/link';
import Answers from '@/sections/collections/Answers';
import { collectionsOf } from '@/lib/collections';
import { projectAnswers } from '@/lib/projectAnswers';
import { projectPlace } from '@/lib/projectSeo';

/** The project's own questions and answers, then links to the lists it is part of. */
export default function ProjectQuestions({ p }) {
  const lists = collectionsOf(p.slug);
  return (
    <div className="qa-p">
      <Answers h2={`About <em>${projectPlace(p).name}.</em>`} items={projectAnswers(p)} />
      {lists.length > 0 && (
        <p className="qa-l">
          <span>Compare it with other</span>
          {lists.map((c) => (
            <Link key={c.slug} href={c.href}>
              {c.label}
            </Link>
          ))}
        </p>
      )}
    </div>
  );
}
