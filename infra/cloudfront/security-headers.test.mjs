// Checks the CloudFront security-headers function, and that 404.html's <meta> CSP matches it.
// Run: npm test
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const code = readFileSync(new URL('./security-headers.js', import.meta.url), 'utf8')
const handler = new Function(`${code}; return handler`)()

const response = handler({ response: { statusCode: 200, headers: { 'content-type': { value: 'text/html' } } } })
const csp = response.headers['content-security-policy'].value
assert.match(csp, /^default-src 'none';/)
assert.doesNotMatch(csp, /unsafe-|\*|https?:/, 'CSP must stay strict: no unsafe-*, wildcards, or other origins')
assert.match(response.headers['permissions-policy'].value, /camera=\(\)/)
assert.equal(response.headers['content-type'].value, 'text/html', 'existing headers are kept')

// CloudFront runs no viewer-response function on the 404 page, so it relies on its <meta> CSP.
// Browsers ignore frame-ancestors in <meta>; X-Frame-Options from the managed policy covers framing there.
const page = readFileSync(new URL('../../404.html', import.meta.url), 'utf8')
const meta = page.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)?.[1]
assert.equal(meta, csp.replace("; frame-ancestors 'none'", ''), '404.html <meta> CSP is out of sync')

console.log('security headers: ok')
