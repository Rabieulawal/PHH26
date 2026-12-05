import './style.css';
import sponsorsConfig from './sponsors.tsv?raw';

const galleryToggle = document.querySelector('.maker-gallery__toggle');
const galleryTrack = document.querySelector('#maker-gallery-track');

if (galleryToggle && galleryTrack) {
  const toggleIcon = galleryToggle.querySelector('span');

  galleryToggle.addEventListener('click', () => {
    const paused = galleryTrack.classList.toggle('is-paused');
    galleryToggle.setAttribute('aria-pressed', String(paused));

    if (toggleIcon) toggleIcon.textContent = paused ? '▶' : 'Ⅱ';
  });
}

const sponsorsList = document.querySelector('#sponsors-list');
const sponsorsEmptyMessage = document.querySelector('.partners__empty');

if (sponsorsList && sponsorsEmptyMessage) {
  const lines = sponsorsConfig
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'));
  const [headerLine, ...sponsorLines] = lines;
  const headers = headerLine?.split('\t').map((header) => header.trim()) ?? [];
  const sponsors = sponsorLines
    .map((line) => {
      const values = line.split('\t');
      return Object.fromEntries(headers.map((header, index) => [header, values[index]?.trim() ?? '']));
    })
    .filter((sponsor) => sponsor.name && /^[\w.-]+\.(?:svg|png|jpe?g|webp|avif)$/i.test(sponsor.image));

  const parsePixels = (value, fallback) => {
    if (!/^\d+$/.test(value ?? '')) return fallback;
    return Math.min(Math.max(Number(value), 24), 1200);
  };

  const safeWebsite = (value) => {
    try {
      const url = new URL(value);
      return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
    } catch {
      return '';
    }
  };

  for (const sponsor of sponsors) {
    const item = document.createElement('li');
    item.className = 'sponsors__item';

    const logo = document.createElement('img');
    logo.className = 'sponsors__logo';
    logo.src = `/images/sponsors/${sponsor.image}`;
    logo.alt = sponsor.name;
    logo.width = parsePixels(sponsor.width_px, 240);
    logo.height = parsePixels(sponsor.height_px, 96);
    logo.style.setProperty('--sponsor-logo-width', `${logo.width}px`);
    logo.style.setProperty('--sponsor-logo-height', `${logo.height}px`);
    logo.loading = 'lazy';
    logo.decoding = 'async';

    const website = safeWebsite(sponsor.link);
    if (website) {
      const link = document.createElement('a');
      link.className = 'sponsors__logo-link';
      link.href = website;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', `${sponsor.name} website (opens in a new tab)`);
      link.append(logo);
      item.append(link);
    } else {
      item.append(logo);
    }

    if (sponsor.role) {
      const role = document.createElement('p');
      role.className = 'sponsors__role';
      role.textContent = sponsor.role;
      item.append(role);
    }

    sponsorsList.append(item);
  }

  if (sponsors.length > 0) {
    sponsorsList.hidden = false;
    sponsorsEmptyMessage.hidden = true;
  }
}
