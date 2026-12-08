// The WinUI page transition (../winui/page-transition.css.ts) is opt-in because
// a router cannot tell a page change from a URL rewrite, and pages holding
// filter and selection state in the query string navigate on almost every
// interaction -- animating those would put a page transition on a checkbox.
// The mark rides on the history entry rather than the navigation call: what
// reads it is the render after the commit, and that also answers the back
// button, since returning to an entry reached by a page change is itself one.
//
// Local adaptation (UPSTREAM.md): Floway's module also exports
// `useEntryRewrite`, which reads react-router's location; the package binds no
// router, so only the marks and their readers are kept.
const PAGE_CHANGE = 'fwtPageChange';
const RESTORE_SCROLL = 'fwtRestoreScroll';

/** The subset of react-router's `NavigateOptions` the package hands a host router. */
export interface WinuiNavigateOptions {
  replace?: boolean | undefined;
  state?: unknown;
}

export const pageNavigation = { state: { [PAGE_CHANGE]: true } } as const satisfies WinuiNavigateOptions;
// An in-app back link pushes a new entry rather than popping history, so it
// carries its own mark to tell the destination page frame to restore the
// scroll position the user left on that route.
export const backNavigation = { state: { [PAGE_CHANGE]: true, [RESTORE_SCROLL]: true } } as const satisfies WinuiNavigateOptions;

export const isPageChange = (state: unknown): boolean =>
  typeof state === 'object' && state !== null && PAGE_CHANGE in state;

export const shouldRestoreScroll = (state: unknown): boolean =>
  typeof state === 'object' && state !== null && RESTORE_SCROLL in state;
