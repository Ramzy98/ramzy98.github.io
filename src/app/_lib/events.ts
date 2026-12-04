/**
 * The command palette is mounted once in the layout.
 * Anything on the page can open it by dispatching this window event.
 */
export const OPEN_PALETTE_EVENT = 'palette:open';

export function openCommandPalette() {
  window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));
}
