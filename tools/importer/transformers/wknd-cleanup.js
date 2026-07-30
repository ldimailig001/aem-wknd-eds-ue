/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: WKND site-wide cleanup.
 *
 * Removes non-authorable AEM site chrome so the import contains only
 * page-level authorable content (hero carousel, featured teaser, card lists,
 * and default-content headings/teasers/buttons that live inside <main>).
 *
 * Every selector below was verified against migration-work/cleaned.html.
 */
const TransformHook = {
  beforeTransform: 'beforeTransform',
  afterTransform: 'afterTransform',
};

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Tracking / third-party widgets. Does not affect block parsing, but
    // removing early keeps the DOM clean.
    // Found in cleaned.html: <iframe id="destination_publishing_iframe_wkndsite_0" ...> (Adobe demdex ID syncing)
    WebImporter.DOMUtils.remove(element, [
      '#destination_publishing_iframe_wkndsite_0',
    ]);
  }

  if (hookName === TransformHook.afterTransform) {
    // Non-authorable site chrome (header/footer experience fragments and
    // mobile navigation). These are added by the site shell, not authored
    // per page.
    // Found in cleaned.html:
    //   <header class="experiencefragment cmp-experiencefragment--header ...">  (line 5)
    //   <footer class="experiencefragment cmp-experiencefragment--footer ...">  (line 471)
    //   <div id="toggleNav"> ... </div>                                         (line 568)
    //   <div id="mobileNav" class="cmp-navigation--mobile"> ... </div>          (line 574)
    // NOTE: the nested <main class="container responsivegrid ...">/<div class="cmp-container">
    // wrappers hold the actual authorable content and are intentionally left in place.
    WebImporter.DOMUtils.remove(element, [
      'header.cmp-experiencefragment--header',
      'footer.cmp-experiencefragment--footer',
      '#toggleNav',
      '#mobileNav',
    ]);

    // Safe, non-authorable leftover elements.
    // Found in cleaned.html: stray empty <meta> tags inside .cmp-image blocks
    // (e.g. lines 183, 204, 227, 271, 334, 378), plus any remaining iframes.
    WebImporter.DOMUtils.remove(element, [
      'iframe',
      'meta',
      'noscript',
    ]);
  }
}
