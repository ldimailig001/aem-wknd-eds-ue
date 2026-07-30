/* eslint-disable */
/* global WebImporter */
/**
 * Parser for carousel-hero. Base block: carousel (container).
 * Source: https://www.wknd.site/us/en.html (.carousel.cmp-carousel--hero)
 * Generated: 2026-07-30
 *
 * Block library structure (container block):
 *   - First row = block name (added by createBlock)
 *   - Each subsequent row = one slide, with 2 cells:
 *       cell 1: media_image  (image; media_imageAlt collapsed into <img alt>)
 *       cell 2: content_text (richtext: heading + description + CTA)
 * xwalk field hints (from blocks/carousel-hero/_carousel-hero.json, model carousel-hero-item):
 *   media_image (reference) + media_imageAlt (collapsed), content_text (richtext)
 */
export default function parse(element, { document }) {
  // Each carousel item in the source is a slide.
  const items = Array.from(element.querySelectorAll('.cmp-carousel__item'));

  const cells = [];

  items.forEach((item) => {
    // INPUT extraction — selectors validated against source.html
    const img = item.querySelector('.cmp-teaser__image img, .cmp-image img, img');
    const heading = item.querySelector('.cmp-teaser__title, h1, h2, h3');
    const description = item.querySelector('.cmp-teaser__description, [class*="description"]');
    const cta = item.querySelector('.cmp-teaser__action-link, .cmp-teaser__action-container a, a');

    // Skip slides with no meaningful content
    if (!img && !heading && !description) return;

    // Cell 1: media_image (media_imageAlt is collapsed into the img alt attribute)
    const imageCell = document.createDocumentFragment();
    imageCell.appendChild(document.createComment(' field:media_image '));
    if (img) imageCell.appendChild(img);

    // Cell 2: content_text (richtext) — heading, description, CTA grouped together
    const contentCell = document.createDocumentFragment();
    contentCell.appendChild(document.createComment(' field:content_text '));
    if (heading) contentCell.appendChild(heading);
    if (description) contentCell.appendChild(description);
    if (cta) contentCell.appendChild(cta);

    cells.push([imageCell, contentCell]);
  });

  // Empty-block guard
  if (cells.length === 0) {
    element.replaceWith(...element.childNodes);
    return;
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'carousel-hero', cells });
  element.replaceWith(block);
}
