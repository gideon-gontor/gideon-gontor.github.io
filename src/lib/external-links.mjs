const isExternal = (href) => typeof href === 'string' && /^https?:\/\//.test(href);

/**
 * Rehype plugin: links in articles that leave the site open in a new tab.
 * Pages use the ExternalLink component, which produces the same markup.
 */
export function rehypeExternalLinks() {
  const walk = (node) => {
    if (node.tagName === 'a' && isExternal(node.properties?.href)) {
      node.properties.target = '_blank';
      node.properties.rel = ['noopener'];
      node.children.push({
        type: 'element',
        tagName: 'span',
        properties: { className: ['sr-only'] },
        children: [{ type: 'text', value: ' (opens in a new tab)' }],
      });
      return;
    }
    node.children?.forEach(walk);
  };
  return walk;
}
