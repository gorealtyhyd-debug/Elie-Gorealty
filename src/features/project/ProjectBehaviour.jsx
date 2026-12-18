'use client';
import { useEffect } from 'react';
import { createScope } from '@/lib/scope';
import { planLoaders } from '@/data/plans';
import { makePlan } from '@/features/floor-plan/makePlan';
import initProject from './initProject';

/**
 * Brings a project page to life once it has loaded: loads its floor plan model (if it has one), then runs the page
 * behaviour and, when the project has one, the 3D walkthrough. Everything is undone when the visitor leaves.
 */
export default function ProjectBehaviour({ slug, data }) {
  useEffect(() => {
    const scope = createScope();
    let stopWalk;
    (async () => {
      let plan = null;
      if (planLoaders[slug]) {
        plan = makePlan((await planLoaders[slug]()).default);
        window.PLAN = plan; /* the walkthrough engine reads it from here */
      }
      if (!scope.env.alive) return;
      initProject(scope.env, data, plan);
      if (data.walk && document.querySelector('.wk-s')) {
        const { default: initWalk } = await import('@/features/walkthrough/initWalk');
        if (scope.env.alive) stopWalk = initWalk(scope.env, data);
      }
    })().catch((e) => console.error(e));
    return () => {
      if (typeof stopWalk === 'function') stopWalk();
      scope.dispose();
      window.PLAN = null;
    };
  }, [slug, data]);
  return null;
}
