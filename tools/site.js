/* خواندن یک‌جای آدرس سایت از site.config.json */
const path = require('path');
function load() {
  const cfg = require(path.join(__dirname, '..', 'site.config.json'));
  const site = String((cfg && cfg.site) || '').replace(/\/+$/, '');
  const adminPath = '/' + String((cfg && cfg.adminPath) || '/admin').replace(/^\/+/, '');
  return { site, admin: site + adminPath };
}
module.exports = load();
