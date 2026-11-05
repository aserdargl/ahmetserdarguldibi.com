(() => {
  'use strict';

  const SITE_HOSTS = ['ahmetserdarguldibi.com', 'www.ahmetserdarguldibi.com'];
  const PROJECT_TOKEN = 'phc_CsjeJRm4wNQXRQgQSMce6xWM7sMVMErLjost9JZiFcLp';
  const API_HOST = 'https://eu.i.posthog.com';
  const SDK_URL = `${API_HOST}/static/array.js`;
  const ALLOWED_EVENTS = new Set(['$pageview', '$pageleave', '$web_vitals']);
  const URL_PROPERTIES = ['$current_url', '$referrer', '$initial_current_url', '$initial_referrer', 'navigationURL'];

  if (!SITE_HOSTS.includes(window.location.hostname) || window.posthog) return;
  if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') {
    console.info('Site analytics is disabled by your browser privacy preference.');
    return;
  }

  const cleanUrl = (value) => {
    if (!value) return value;
    try {
      const url = new URL(value);
      return `${url.origin}${url.pathname}`;
    } catch {
      return '';
    }
  };

  const cleanUrlProperties = (properties) => {
    for (const key of URL_PROPERTIES) {
      if (key in properties) properties[key] = cleanUrl(properties[key]);
    }
  };

  // Send on the first real departure, before unload-only beacon delivery can be lost.
  const trackPageDeparture = (instance) => {
    let hasLeftPage = false;
    const captureDeparture = () => {
      if (hasLeftPage) return;
      hasLeftPage = true;
      instance.capture('$pageleave', {}, {send_instantly: true, transport: 'fetch'});
    };
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') captureDeparture();
    });
    window.addEventListener('pagehide', captureDeparture);
    window.addEventListener('pageshow', (event) => {
      if (event.persisted) hasLeftPage = false;
    });
  };

  // Queue initialization using the public PostHog HTML-snippet protocol.
  const posthog = window.posthog = [];
  posthog._i = [];
  posthog.__SV = 1;
  posthog.people = [];
  const config = {
    api_host: API_HOST,
    ui_host: 'https://eu.posthog.com',
    defaults: '2026-08-30',
    cookieless_mode: 'always',
    person_profiles: 'never',
    capture_pageview: true,
    capture_pageleave: false,
    loaded: trackPageDeparture,
    autocapture: false,
    rageclick: false,
    capture_dead_clicks: false,
    capture_heatmaps: false,
    capture_exceptions: false,
    capture_performance: {web_vitals: true, web_vitals_attribution: false},
    disable_session_recording: true,
    advanced_disable_feature_flags: true,
    before_send: (event) => {
      if (!ALLOWED_EVENTS.has(event.event)) return null;
      event.properties.site = 'ahmetserdarguldibi.com';
      cleanUrlProperties(event.properties);
      if (event.event === '$web_vitals') {
        for (const [key, metric] of Object.entries(event.properties)) {
          if (key.startsWith('$web_vitals_') && key.endsWith('_event') && metric) {
            cleanUrlProperties(metric);
          }
        }
      }
      return event;
    },
  };
  posthog._i.push([PROJECT_TOKEN, config, 'posthog']);

  const script = document.createElement('script');
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.src = SDK_URL;
  script.onerror = () => console.warn('Site analytics could not load; page content remains available.');
  document.head.appendChild(script);
})();
