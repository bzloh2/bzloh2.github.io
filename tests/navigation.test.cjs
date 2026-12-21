const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const pages = ['index.html', 'socialmedia/index.html', 'gallery/index.html',
    'videos/index.html', 'marketing/index.html', 'downloads/index.html'];
const expectedLinks = ['mailto:brianzloh@gmail.com', '/', '/socialmedia/',
    '/gallery/', '/videos/', '/marketing/', '/downloads/'];

function renderNavigation(pathname) {
    let links;
    const nav = {
        setAttribute() {},
        set innerHTML(html) {
            links = [...html.matchAll(/<a href="([^"]+)" class="site-nav-link[^"]*"/g)]
                .map(([, href]) => ({
                    href,
                    getAttribute() { return href; },
                    setAttribute(name, value) { this[name] = value; }
                }));
        },
        querySelectorAll() { return links.filter(link => link.href.startsWith('/')); },
        classList: { toggle() {} }
    };
    const document = {
        createElement() { return nav; },
        body: { prepend() {} }
    };
    const window = { location: { pathname }, scrollY: 0, addEventListener() {} };
    vm.runInNewContext(read('js/nav.js'), { document, window });
    return links;
}

for (const page of pages) {
    const route = page.replace(/index\.html$/, '');
    const pathname = '/' + route;
    test(`shared navigation on ${pathname}`, () => {
        const html = read(page);
        assert.equal((html.match(/<script src="\/js\/nav\.js"><\/script>/g) || []).length, 1);
        assert.match(html, /href="(?:\/css\/nav\.css|(?:\.\.\/)?css\/nav\.css)"/);
        assert.doesNotMatch(html, /<nav\b[^>]*\bsite-nav\b/);
        for (const location of [pathname, pathname + 'index.html']) {
            const links = renderNavigation(location);
            assert.deepEqual(links.map(link => link.href), expectedLinks);
            assert.deepEqual(links.filter(link => link['aria-current'] === 'page')
                .map(link => link.href), [pathname]);
        }
    });
}
