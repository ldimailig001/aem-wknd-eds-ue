/* eslint-disable */
/* global WebImporter */
/**
 * Parser for columns-featured. Base block: columns.
 * Source: https://www.wknd.site/us/en.html (.teaser.cmp-teaser--featured)
 * Generated: 2026-07-30
 *
 * Block library structure (Columns block):
 *   - First row = block name (added by createBlock)
 *   - Second row = one row with N cells (one per column)
 *   NOTE (xwalk): Columns blocks do NOT use field:* hints — cells hold default content only.
 *
 * This featured teaser maps to a 2-column layout:
 *   col 1: image
 *   col 2: eyebrow/pretitle + heading + description + CTA
 */
export default function parse(element, { document }) {
  // INPUT extraction — selectors validated against source.html
  const img = element.querySelector('.cmp-teaser__image img, .cmp-image img, img');
  const eyebrow = element.querySelector('.cmp-teaser__pretitle, [class*="pretitle"], [class*="eyebrow"]');
  const heading = element.querySelector('.cmp-teaser__title, h1, h2, h3');
  const description = element.querySelector('.cmp-teaser__description, [class*="description"]');
  const cta = element.querySelector('.cmp-teaser__action-link, .cmp-teaser__action-container a, a');

  // Empty-block guard
  if (!heading && !description && !img) {
    element.replaceWith(...element.childNodes);
    return;
  }

  // Column 1: image
  const imageCell = [];
  if (img) imageCell.push(img);

  // Column 2: textual content
  const contentCell = [];
  if (eyebrow) contentCell.push(eyebrow);
  if (heading) contentCell.push(heading);
  if (description) contentCell.push(description);
  if (cta) contentCell.push(cta);

  // Single content row with 2 cells (columns). Pad empty cells rather than omit.
  const cells = [[imageCell, contentCell]];

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-featured', cells });
  element.replaceWith(block);
}
