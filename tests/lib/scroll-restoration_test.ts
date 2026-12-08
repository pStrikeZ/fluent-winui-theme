import { beforeEach, describe, expect, it } from 'vitest';

import { backNavigation, pageNavigation } from '../../src/lib/page-navigation';
import {
  readRestoredScrollTop,
  resetScrollPositionsForTest,
  saveScrollPosition,
} from '../../src/lib/scroll-restoration';

beforeEach(() => {
  resetScrollPositionsForTest();
});

describe('page scroll restoration store', () => {
  it('restores by location key on browser history POP, falling back to pathname', () => {
    saveScrollPosition('entry-1', '/dashboard/providers/upstreams', 240);
    saveScrollPosition('entry-2', '/dashboard/providers/upstreams', 480);

    expect(readRestoredScrollTop('POP', {
      key: 'entry-1',
      pathname: '/dashboard/providers/upstreams',
      state: pageNavigation.state,
    })).toBe(240);

    expect(readRestoredScrollTop('POP', {
      key: 'unknown-after-reload',
      pathname: '/dashboard/providers/upstreams',
      state: pageNavigation.state,
    })).toBe(480);
  });

  it('leaves scroll untouched on REPLACE even when the entry carries backNavigation state', () => {
    saveScrollPosition('entry-1', '/dashboard/providers/upstreams', 310);

    expect(readRestoredScrollTop('replace', {
      key: 'entry-rewrite',
      pathname: '/dashboard/providers/upstreams',
      state: backNavigation.state,
    })).toBeNull();
  });
});
