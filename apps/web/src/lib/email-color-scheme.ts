/** Color scheme an email preview can be pinned to. */
export type EmailPreviewScheme = "light" | "dark";

const PREFERS_SCHEME_QUERY = /\(\s*prefers-color-scheme\s*:\s*(light|dark)\s*\)/gi;

/**
 * Pins the `prefers-color-scheme` media queries inside email HTML to one scheme.
 *
 * Inside an `<iframe srcDoc>` the media query follows the viewer's OS setting, and the
 * iframe element's own `color-scheme` style does not change that. Rewriting each
 * `(prefers-color-scheme: …)` condition to always match (or never match) makes the preview
 * follow the app theme or the preview toggle instead. The rewrite only touches the string
 * handed to the preview; the stored template or rendered body is never modified.
 *
 * @param html Email HTML, as stored or rendered.
 * @param scheme Scheme the preview should display.
 * @returns HTML whose scheme media queries resolve to `scheme`. Input without such
 * queries is returned unchanged.
 */
export function pinEmailColorScheme(html: string, scheme: EmailPreviewScheme): string {
  return html.replace(PREFERS_SCHEME_QUERY, (_match, queried: string) =>
    queried.toLowerCase() === scheme ? "(min-width: 0px)" : "(min-width: 100000px)",
  );
}
