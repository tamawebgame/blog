import slugify from 'slugify';

/** @param {string} tag */
export function tagToSlug(tag) {
  return slugify(tag, { lower: true, strict: true });
}

/** @param {string} tagSlug @param {string[]} knownTags */
export function tagFromSlug(tagSlug, knownTags) {
  const normalized = tagSlug.toLowerCase();
  return knownTags.find((tag) => tagToSlug(tag) === normalized) ?? null;
}