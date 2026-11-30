const setMeta = (selector, attribute, value) => {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    const [nameAttribute, nameValue] = selector.match(/^meta\[([^\]=]+)="([^"]+)"\]$/)?.slice(1) || [];
    if (nameAttribute && nameValue) element.setAttribute(nameAttribute, nameValue);
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
};

export const setPageMetadata = ({ title, description, path = '/', image = '/social-card.png' }) => {
  const origin = window.location.origin;
  const url = new URL(path, origin).href;
  const imageUrl = new URL(image, origin).href;

  document.title = title;
  setMeta('meta[name="description"]', 'content', description);
  setMeta('meta[property="og:title"]', 'content', title);
  setMeta('meta[property="og:description"]', 'content', description);
  setMeta('meta[property="og:url"]', 'content', url);
  setMeta('meta[property="og:image"]', 'content', imageUrl);
  setMeta('meta[name="twitter:title"]', 'content', title);
  setMeta('meta[name="twitter:description"]', 'content', description);
  setMeta('meta[name="twitter:image"]', 'content', imageUrl);

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = url;
};
