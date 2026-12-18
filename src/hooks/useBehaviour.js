'use client';
import { useEffect } from 'react';
import { createScope } from '@/lib/scope';

/**
 * Runs an imperative feature (`init(env, ...args)`) after the page has rendered and undoes it when the page goes away.
 * The feature's own return value may be a clean-up function too.
 */
export default function useBehaviour(init, ...args) {
  useEffect(() => {
    const scope = createScope();
    let off;
    try {
      off = init(scope.env, ...args);
    } catch (e) {
      console.error(e);
    }
    return () => {
      if (typeof off === 'function') off();
      scope.dispose();
    };
    // the features read their data once; a new page mounts a new component
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
