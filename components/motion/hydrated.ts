/** True once React has hydrated this element. Hydrated DOM nodes carry React's
 *  internal __reactFiber key; server HTML still awaiting hydration does not.
 *  Motion code must not touch an element (styles or attributes) before this,
 *  or React reports a hydration mismatch. Off-screen parts of a page can
 *  hydrate well after "load", so callers poll rather than wait once. */
export function isHydrated(el: Element): boolean {
  return Object.keys(el).some((k) => k.startsWith("__reactFiber"));
}
