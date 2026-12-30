import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
test('announced event is visible without JavaScript and linked from hero',()=>{
  assert.match(html, /class="hero-show"[\s\S]*?SEE US LIVE![\s\S]*?January 23 · 7 pm[\s\S]*?href="#factory-underground-2027"/);
  const event=html.match(/<article class="show-row" id="factory-underground-2027"[\s\S]*?<\/article>/)?.[0];
  assert.ok(event);
  for(const detail of ['Saturday · 2027','Jan 23','7 pm','Factory Underground Studio','16 Isaacs Street, Norwalk, CT 06850','$10 admission.','Refreshments will be served.']) assert.ok(event.includes(detail),detail);
  assert.match(event,/href="https:\/\/factoryundergroundstudio.com\/contact"/);
  assert.doesNotMatch(html,/First reunion show · details coming soon/);
});
test('show metadata matches the published event and uses existing band logo',()=>{
  const event=JSON.parse(html.match(/<script type="application\/ld\+json" id="upcoming-show">([\s\S]*?)<\/script>/)[1]);
  assert.equal(event['@type'],'MusicEvent');
  assert.equal(event.startDate,'2027-01-23T19:00:00-05:00');
  assert.equal(event.location.address.streetAddress,'16 Isaacs Street');
  assert.equal(event.location.address.addressLocality,'Norwalk');
  assert.equal(event.performer['@id'],'https://thegivect.com/#the-give');
  assert.equal(event.url,'https://thegivect.com/#factory-underground-2027');
  assert.equal(event.image,'https://thegivect.com/assets/the-give-logo-sarah.jpg');
  assert.ok(html.includes('<meta property="og:image" content="'+event.image+'">'));
  assert.ok(readFileSync(new URL('../assets/the-give-logo-sarah.jpg',import.meta.url)).length>0);
});
