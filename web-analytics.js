// Cloudflare Web Analytics is limited to the public canonical website.
// The site token is a public beacon identifier, not an API credential.
(() => {
  if (window.location.protocol !== 'https:' || window.location.hostname !== 'thegivect.com') return;
  const beacon = document.createElement('script');
  beacon.type = 'module';
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  beacon.setAttribute('data-cf-beacon', '{"token":"8c9fcfe1e02d44a9ba4f88e4b49c11c0"}');
  document.body.appendChild(beacon);
})();
