// First-party application code. A dependency's vulnerable function should be
// reachable only if THIS code calls it (directly or transitively).
const minimatch = require("minimatch");
const cookie = require("cookie");

// TWO first-party entry points reach the vulnerable minimatch.braceExpand through
// a shared helper, so it is REACHABLE (a fully resolved call path).
function expand(pattern) {
  return doExpand(pattern);
}

function alsoExpand(pattern) {
  return doExpand(pattern);
}

function doExpand(pattern) {
  return minimatch.braceExpand(pattern);
}

// Dynamic dispatch into cookie: CodeQL cannot resolve which cookie method runs,
// so the vulnerable cookie.parse is only POTENTIALLY reachable - the call path
// has a hole (an unresolved/computed call into the cookie package).
function callCookie(method, value) {
  return cookie[method](value);
}

console.log(expand("{a,b}"));
console.log(alsoExpand("{c,d}"));
console.log(callCookie("serialize", "sid=abc"));
