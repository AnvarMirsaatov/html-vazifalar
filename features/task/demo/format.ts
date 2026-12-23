// The browser receives layout data only: text, native controls and references
// to computed properties. No original selectors, templates, scripts or forms' destinations.
export const tags =
  "div section p h1 h2 h3 h4 h5 h6 b strong u mark span em i br hr ul ol li code a img iframe video source form label input select option button textarea table thead tbody tfoot th tr td".split(
    " ",
  );
export const attributes =
  "id for name type required disabled selected checked placeholder min max minlength maxlength step multiple accept value cols rows width height border colspan rowspan title alt href src controls muted loop data-flow data-jump".split(
    " ",
  );

export type DemoNode =
  | string
  | [
      tag: number,
      attrs: Record<string, string>,
      styles: number[],
      children: DemoNode[],
    ];
export type DemoLayout = {
  rules: [property: string, value: string, state: string][];
  body: DemoNode;
};
