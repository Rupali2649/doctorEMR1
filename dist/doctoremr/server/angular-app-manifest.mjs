
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "redirectTo": "/login",
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/login"
  },
  {
    "renderMode": 2,
    "route": "/dashboard1"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 21995, hash: 'dcdad67d11a4005d1ddb00d04b50d5a51da718983d552b2a8a0f73760d65bc1a', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 22515, hash: '40f7688858d203476b4cf7d7b62d4c17417dd67702a0711f1f11bd3c5d459115', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'login/index.html': {size: 24286, hash: '998f24ac02dc557c44d16fb6fccb6c2075755d259d6557170805e995646d7822', text: () => import('./assets-chunks/login_index_html.mjs').then(m => m.default)},
    'dashboard1/index.html': {size: 40637, hash: 'f7cd06a5ea1f0c48099e0e74ce2fb2118e34ff33e8c164cb5fb47281b2ac0fd1', text: () => import('./assets-chunks/dashboard1_index_html.mjs').then(m => m.default)}
  },
};
