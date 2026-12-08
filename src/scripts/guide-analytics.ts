import type { CaptureResult } from 'posthog-js/dist/module.slim.no-external';

import { actionFields } from './guide-action';

const preference = 'ae-guide-analytics';
const project = import.meta.env.PUBLIC_APPLIANCE_POSTHOG_KEY;
const production = location.origin === 'https://applianceerrors.com';
const toggle = document.querySelector<HTMLInputElement>('#guide-analytics-consent');
let client: typeof import('posthog-js/dist/module.slim.no-external').default | undefined;
let starting = false;

function allowed() {
  try {
    return production && Boolean(project) && navigator.doNotTrack !== '1' &&
      !(navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl &&
      localStorage.getItem(preference) === 'yes';
  } catch {
    return false;
  }
}

function pageEvent(event: CaptureResult | null) {
  if (!event || !allowed()) return null;
  const custom = Object.hasOwn(actionFields, event.event);
  if (!custom && !['$pageview', '$pageleave'].includes(event.event)) return null;
  const props: Record<string, unknown> = {};
  for (const key of ['token', 'distinct_id', '$session_id', '$window_id', '$lib', '$lib_version',
    '$device_type', '$browser', '$os', '$prev_pageview_duration', '$process_person_profile']) {
    if (key in event.properties) props[key] = event.properties[key];
  }
  if (custom) {
    for (const key of actionFields[event.event as keyof typeof actionFields]) {
      if (key in event.properties) props[key] = event.properties[key];
    }
  }
  const referrer = document.referrer ? new URL(document.referrer) : null;
  return {
    uuid: event.uuid, timestamp: event.timestamp, event: event.event,
    properties: {
      ...props, $current_url: location.origin + location.pathname, $host: location.hostname,
      $pathname: location.pathname, $referrer: referrer?.origin || '$direct',
      $referring_domain: referrer?.hostname || '$direct', app_space: 'applianceerrors',
    },
  };
}

const pending: {name:string; fields:Record<string,string|number>}[] = [];
window.addEventListener('ae:guide-action', e => {
  const {name, fields} = (e as CustomEvent).detail;
  if (!allowed() || !Object.hasOwn(actionFields,name)) return;
  if (client) client.capture(name,fields);
  else if (pending.length < 20) pending.push({name,fields});
});

async function applyConsent() {
  if (toggle) toggle.checked = allowed();
  if (!allowed()) {
    pending.length = 0;
    if (client && !client.has_opted_out_capturing()) client.opt_out_capturing();
    return;
  }
  if (client) {
    if (client.has_opted_out_capturing()) {
      client.opt_in_capturing();
      client.capture('$pageview');
    }
    return;
  }
  if (starting) return;
  starting = true;
  try {
    const { default: sdk } = await import('posthog-js/dist/module.slim.no-external');
    if (!allowed()) return;
    client = sdk.init(project, {
      api_host: 'https://events.applianceerrors.com', persistence: 'sessionStorage',
      advanced_disable_flags: true, disable_external_dependency_loading: true,
      autocapture: false, capture_pageview: false, capture_pageleave: true,
      disable_session_recording: true, disable_surveys: true, person_profiles: 'never',
      capture_performance: false, capture_exceptions: false, ip: false, respect_dnt: true,
      before_send: pageEvent,
    });
    if (client?.has_opted_out_capturing()) client.opt_in_capturing();
    client?.capture('$pageview');
    for (const {name,fields} of pending.splice(0)) client?.capture(name,fields);
  } finally { starting = false; }
}

const privacySignal = navigator.doNotTrack === '1' ||
  (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl;
if (toggle) {
  toggle.disabled = !production || !project || Boolean(privacySignal);
  toggle.addEventListener('change', () => {
    try { localStorage.setItem(preference, toggle.checked ? 'yes' : 'no'); }
    catch { toggle.checked = false; }
    void applyConsent().catch(() => {});
  });
}
window.addEventListener('storage', e => {
  if (e.key === preference || e.key === null) void applyConsent().catch(() => {});
});
void applyConsent().catch(() => {});
