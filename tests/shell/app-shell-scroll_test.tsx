import { act, fireEvent } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { backNavigation, pageNavigation } from '../../src/lib/page-navigation';
import { resetScrollPositionsForTest } from '../../src/lib/scroll-restoration';
import { AppShell, type AppShellScrollRestoration } from '../../src/shell/app-shell';
import { renderInApp } from '../render';

const labels = { navigation: 'Navigation', openNavigation: 'Open navigation', skipToContent: 'Skip to content' };

const shell = (pageKey: string, restoration?: AppShellScrollRestoration) =>
  <AppShell labels={labels} navigation={() => null} pageKey={pageKey} scrollRestoration={restoration}>
    <p>{pageKey}</p>
  </AppShell>;

const activeViewport = (container: HTMLElement): HTMLElement => {
  const host = container.querySelector<HTMLElement>('#fwt-main .fwt-scroll-area');
  if (!host?.firstElementChild) throw new Error('no active page scroller');
  return host.firstElementChild as HTMLElement;
};

beforeEach(() => {
  resetScrollPositionsForTest();
  HTMLElement.prototype.animate = vi.fn(() => ({ cancel: vi.fn() }) as unknown as Animation);
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('AppShell scroll restoration', () => {
  it('returns to the saved offset on an in-app Back and on a history pop, and starts a fresh visit at the top', async () => {
    const list = (entryKey: string, navigationType: AppShellScrollRestoration['navigationType'], state: unknown) =>
      shell('list', { entryKey, navigationType, path: '/list', state });
    const { container, rerender } = renderInApp(list('e1', 'push', pageNavigation.state));

    const first = activeViewport(container);
    first.scrollTop = 260;
    fireEvent.scroll(first);

    rerender(shell('detail', { entryKey: 'e2', navigationType: 'push', path: '/list/1', state: pageNavigation.state }));
    rerender(list('e3', 'push', backNavigation.state));
    await act(async () => { await new Promise(resolve => requestAnimationFrame(resolve)); });
    expect(activeViewport(container).scrollTop).toBe(260);

    rerender(shell('detail', { entryKey: 'e4', navigationType: 'push', path: '/list/1', state: pageNavigation.state }));
    rerender(list('e5', 'push', pageNavigation.state));
    expect(activeViewport(container).scrollTop).toBe(0);

    rerender(shell('detail', { entryKey: 'e6', navigationType: 'push', path: '/list/1', state: pageNavigation.state }));
    rerender(list('e1', 'POP', pageNavigation.state));
    expect(activeViewport(container).scrollTop).toBe(260);
  });
});
