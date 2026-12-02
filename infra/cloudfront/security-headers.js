// CloudFront Function: adds the security headers that AWS's managed policy lacks to every successful response.
// Runtime cloudfront-js-2.0. Attach it to the distribution's default cache behavior as "Viewer response".
//
// Why a function: the Free flat-rate plan allows only AWS-managed response headers policies, and none of them
// sets a Content-Security-Policy. The managed "SecurityHeadersPolicy" on the same behavior adds HSTS,
// X-Content-Type-Options, X-Frame-Options and Referrer-Policy; this function adds the rest.
// CloudFront skips viewer-response functions on 4xx/5xx responses, so 404.html carries the CSP in a <meta> tag
// (security-headers.test.mjs keeps the two in sync).
// No console.log here: function logs go to CloudWatch, which the plan does not cover.

var CSP = [
  "default-src 'none'", // block every kind of resource not allowed below
  "script-src 'self'", // only this site's own script files; no inline code, no eval
  "style-src 'self'",
  "img-src 'self'",
  "font-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'", // no other site may put this one in a frame (clickjacking)
].join('; ')

// Turn off browser features the site never uses, so injected code could not use them either.
var PERMISSIONS =
  'accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()'

// eslint-disable-next-line no-unused-vars -- CloudFront calls handler; nothing in this repo does
function handler(event) {
  var headers = event.response.headers
  headers['content-security-policy'] = { value: CSP }
  headers['permissions-policy'] = { value: PERMISSIONS }
  headers['cross-origin-opener-policy'] = { value: 'same-origin' }
  return event.response
}
