import { assetUrl } from './assetUrl.js';

function resolveMarkdownSrc(src) {
  if (!src) return src;
  if (src.startsWith('http://') || src.startsWith('https://')) return src;
  return assetUrl(src.replace(/^\//, ''));
}

export const markdownComponents = {
  img: ({ src, alt, node: _node, ...props }) => (
    <img src={resolveMarkdownSrc(src)} alt={alt ?? ''} {...props} />
  ),
};