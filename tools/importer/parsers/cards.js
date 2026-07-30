/* eslint-disable */
/* global WebImporter */
/**
 * Parser for cards. Base block: cards (container).
 * Source: https://www.wknd.site/us/en.html (.image-list.list)
 * Generated: 2026-07-30
 *
 * Block library structure (container block):
 *   - First row = block name (added by createBlock)
 *   - Each subsequent row = one card, with 2 cells:
 *       cell 1: image (image field; imageAlt collapsed into <img alt>)
 *       cell 2: text  (richtext: linked title + description)
 * xwalk field hints (from blocks/cards/_cards.json, model card):
 *   image (reference), text (richtext)
 */
export default function parse(element, { document }) {
  // Each list item is a card.
  const items = Array.from(element.querySelectorAll('.cmp-image-list__item, li'));

  const cells = [];

  items.forEach((item) => {
    // INPUT extraction — selectors validated against source.html
    const img = item.querySelector('.cmp-image-list__item-image img, .cmp-image img, img');
    const titleLink = item.querySelector('.cmp-image-list__item-title-link');
    const titleText = item.querySelector('.cmp-image-list__item-title');
    const description = item.querySelector('.cmp-image-list__item-description, [class*="description"]');

    // Skip items with no meaningful content
    if (!img && !titleText && !description) return;

    // Cell 1: image (imageAlt collapsed into the img alt attribute).
    // Include the cell even when empty (library note: empty image cell still kept).
    const imageCell = document.createDocumentFragment();
    imageCell.appendChild(document.createComment(' field:image '));
    if (img) imageCell.appendChild(img);

    // Cell 2: text (richtext) — linked title as heading + description.
    const contentCell = document.createDocumentFragment();
    contentCell.appendChild(document.createComment(' field:text '));
    if (titleText) {
      const heading = document.createElement('h3');
      const href = titleLink ? titleLink.getAttribute('href') : null;
      if (href) {
        const a = document.createElement('a');
        a.setAttribute('href', href);
        a.textContent = titleText.textContent.trim();
        heading.appendChild(a);
      } else {
        heading.textContent = titleText.textContent.trim();
      }
      contentCell.appendChild(heading);
    }
    if (description) {
      const p = document.createElement('p');
      p.textContent = description.textContent.trim();
      contentCell.appendChild(p);
    }

    cells.push([imageCell, contentCell]);
  });

  // Empty-block guard
  if (cells.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards', cells });
  element.replaceWith(block);
}
