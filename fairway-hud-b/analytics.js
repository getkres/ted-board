// Cookieless app analytics. Only categorical app activity leaves this page.
(function(){
 'use strict';
 var enabled=false;
 window.rvTrack=function(name,props){
  try { if(enabled && window.posthog && typeof window.posthog.capture==='function')window.posthog.capture(name,props); }
  catch(error) { /* Analytics must never interrupt the app. */ }
 };
 var el=document.currentScript;var key=el&&el.dataset.key;var host=el&&el.dataset.host;
 if(!key||!host||location.hostname!=='getkres.github.io'||!location.pathname.startsWith('/ted-board/fairway-hud-b/'))return;
 // Automatic visit events must not copy query strings, fragments, or referrers.
 function sanitizeProperties(props){
  Object.keys(props).forEach(function(key){
   if(/url|href/i.test(key))props[key]='https://getkres.github.io/ted-board/fairway-hud-b/';
   else if(/pathname/i.test(key))props[key]='/ted-board/fairway-hud-b/';
   else if(/referr|search|hash/i.test(key))props[key]='';
  });
  return props;
 }
 function go(){
 !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],o="init capture register register_once unregister opt_in_capturing opt_out_capturing has_opted_out_capturing".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
 window.posthog.init(key,{api_host:host,ip:false,sanitize_properties:sanitizeProperties,cookieless_mode:'always',person_profiles:'identified_only',capture_pageview:true,capture_pageleave:true,autocapture:false,capture_dead_clicks:false,rageclick:false,disable_session_recording:true,disable_surveys:true,capture_exceptions:false,capture_heatmaps:false,enable_heatmaps:false,capture_performance:{web_vitals:false,network_timing:false}});
 window.posthog.register({site:'rangeviewer',platform:'web',app_build:'dgc-fairway-hud-%2Fted-board%2Ffairway-hud-b%2F-2026-11-29-analytics'});
 enabled=true;window.rvAnalyticsReady=true;
 window.dispatchEvent(new Event('rv-analytics-ready'));
 }
 if(document.readyState==='complete')go();else window.addEventListener('load',go,{once:true});
})();
