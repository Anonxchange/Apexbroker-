export function applyRouteStylesheet(path: string) {
  const isFutures = path === '/futures';
  const apexLink = document.getElementById('apex-css') as HTMLLinkElement | null;
  const futuresLink = document.getElementById('futures-css') as HTMLLinkElement | null;

  if (apexLink) {
    apexLink.media = isFutures ? 'not all' : 'all';
    apexLink.disabled = isFutures;
  }

  if (futuresLink) {
    futuresLink.media = isFutures ? 'all' : 'not all';
    futuresLink.disabled = !isFutures;
  }
}
