import { guideAction } from './guide-action';

document.addEventListener('click', event => {
  const link = event.target instanceof Element && event.target.closest('a[href]');
  if (!(link instanceof HTMLAnchorElement)) return;
  const url = new URL(link.href);
  if (!/^https?:$/.test(url.protocol) || !/(^|\.)(partselect\.com|repairclinic\.com|amazon\.com)$/i.test(url.hostname)) return;
  guideAction('retailer_outbound', {retailer:url.hostname, guide_id:location.pathname});
}, {passive:true});
