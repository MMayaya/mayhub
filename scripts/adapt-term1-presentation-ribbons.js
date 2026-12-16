#!/usr/bin/env node
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const siteRoot = path.resolve(__dirname, '..');
const referenceFile = path.join(siteRoot, 'Geography/Term-3/Grade-11/Notes/notes.html');
const reference = fs.readFileSync(referenceFile, 'utf8').replace(/\r\n/g, '\n');
const stylesheet = reference.match(/<style>([\s\S]*?)<\/style>/)[1].trim();
const controls = [...reference.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].find(match => match[1].includes('const compactLayout ='));
if (!controls) throw new Error('The reference presentation controls were not found');
const registry = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(siteRoot, 'lesson-plans-data.js'), 'utf8'), registry);
const plans = registry.window.MAY_LESSON_PLANS || [];
const subjects = [['Geography', 'Geography'], ['Life-Sciences', 'Life Sciences'], ['Social-Sciences', 'Social Sciences']];
const escapeHtml = text => String(text).replace(/[&<>"']/g, character => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[character]);
const urlPath = file => '/' + path.relative(siteRoot, file).split(path.sep).map(encodeURIComponent).join('/');
function usableHtml(file, visited = new Set()) {
    if (!fs.existsSync(file) || visited.has(file)) return false;
    visited.add(file);
    const html = fs.readFileSync(file, 'utf8');
    const redirect = html.match(/<meta[^>]*http-equiv="refresh"[^>]*content="[^";]*;\s*url=([^";]+)"/i);
    if (redirect) return usableHtml(path.resolve(path.dirname(file), decodeURIComponent(redirect[1])), visited);
    if (!/<html[\s>]/i.test(html)) return false;
    for (const match of html.matchAll(/<(?:script|link)\b[^>]*(?:src|href)="([^"#]+)"/gi)) {
        if (/^(?:https?:|data:|mailto:)/i.test(match[1])) continue;
        const asset = match[1].split(/[?#]/)[0];
        if (!fs.existsSync(path.resolve(path.dirname(file), decodeURIComponent(asset)))) return false;
    }
    if (/book\.pdf/.test(html) && !fs.existsSync(path.join(path.dirname(file), 'data/book.pdf'))) return false;
    return true;
}
function playerSource(source, canonical) {
    source = source.replace(/<!-- Google tag \(gtag\.js\) -->\s*/gi, '');
    source = source.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (whole, attributes, body) => {
        if (/googletagmanager\.com\/gtag\/js/.test(attributes)) return '';
        if (/gtag\s*\(\s*['"]config['"]\s*,\s*['"]G-8GCWSKNDL7['"]/.test(body)) {
            if (/PresentationPlayer|presInfo/.test(body)) throw new Error('Analytics and player code must be separated before migration');
            return '';
        }
        return whole;
    });
    if (/googletagmanager\.com|gtag\s*\(/.test(source)) throw new Error('Review remaining analytics code in a presentation player');
    const additions = [];
    const robots = '<meta name="robots" content="noindex,follow">';
    if (/<meta[^>]*name="robots"[^>]*>/i.test(source)) source = source.replace(/<meta[^>]*name="robots"[^>]*>/i, robots);
    else additions.push(robots);
    const canonicalTag = '<link rel="canonical" href="' + canonical + '">';
    if (/<link[^>]*rel="canonical"[^>]*>/i.test(source)) source = source.replace(/<link[^>]*rel="canonical"[^>]*>/i, canonicalTag);
    else additions.push(canonicalTag);
    if (additions.length) source = source.replace(/<head>/i, '<head>\n' + additions.join('\n'));
    return source;
}
const configs = [];
for (const [folder, subject] of subjects) {
    const term = path.join(siteRoot, folder, 'Term-1');
    if (!fs.existsSync(term)) continue;
    for (const gradeFolder of fs.readdirSync(term)) {
        const grade = Number(/^Grade-(\d+)$/.exec(gradeFolder)?.[1]);
        const root = path.join(term, gradeFolder);
        const notesFile = path.join(root, 'Notes/notes.html');
        if (!grade || !fs.existsSync(notesFile)) continue;
        const links = [];
        for (const [label, relative] of [['Games','Games/games.html'], ['Activities','Activities/activities.html']]) {
            if (usableHtml(path.join(root, relative))) links.push({ label, href:'../' + relative });
        }
        const lessonPlans = plans.filter(plan => plan.subject === subject && plan.grade === grade && plan.term === 1);
        if (lessonPlans.length && lessonPlans.every(plan => fs.existsSync(path.join(siteRoot, decodeURIComponent(plan.href))))) {
            links.push({ label:'Lesson Plans', href:'../../../../index.html#details-' + subject.replace(/\s+/g, '-') + '-grade-' + grade + '-term-1-lesson-plans' });
        }
        if (usableHtml(path.join(root, 'LearningForum/LForum.html'))) links.push({ label:'Learning Forum', href:'../LearningForum/LForum.html' });
        configs.push({ folder, subject, grade, root, notesFile, links });
    }
}
if (configs.length !== 8) throw new Error('Expected eight Term 1 presentations; review the inventory before changing the scope');
// Optional grade roots let freshly exported presentations be updated on their own.
const requestedRoots = new Set(process.argv.slice(2).map(root => path.resolve(siteRoot, root)));
const selectedConfigs = requestedRoots.size ? configs.filter(config => requestedRoots.has(config.root)) : configs;
if (requestedRoots.size && selectedConfigs.length !== requestedRoots.size) {
    throw new Error('A requested grade root does not contain a supported Term 1 presentation');
}
fs.writeFileSync(path.join(siteRoot, 'presentation-ribbon.css'), '/* Shared Term 1 presentation ribbon, adapted from Grade 11 Geography Term 3. */\n' + stylesheet + '\n');
fs.writeFileSync(path.join(siteRoot, 'presentation-ribbon.js'), '// Shared Term 1 presentation controls.\n' + controls[1].trim() + '\n');
const cachedFiles = ['presentation-ribbon.css', 'presentation-ribbon.js'].map(file => path.join(siteRoot, file));
for (const config of selectedConfigs) {
    const title = 'Grade ' + config.grade + ' ' + config.subject + ' Term 1 Presentation';
    const playerFile = path.join(path.dirname(config.notesFile), 'presentation-player.html');
    const existing = fs.readFileSync(config.notesFile, 'utf8');
    const wrapped = /class="mayhub-belt"/.test(existing);
    const original = wrapped ? fs.readFileSync(playerFile, 'utf8') : existing;
    if (!/PresentationPlayer\.start/.test(original)) throw new Error('Missing iSpring player in ' + config.notesFile);
    const canonical = 'https://maylearninghub.co.za' + urlPath(config.notesFile);
    fs.writeFileSync(playerFile, playerSource(original, canonical));
    let shell = reference.replaceAll('Grade 11 Geography Term 3', title.replace(' Presentation', ''));
    shell = shell.replace(/<link rel="canonical" href="[^"]+">/, '<link rel="canonical" href="' + canonical + '">');
    shell = shell.replace(/<meta name="description" content="[^"]+">/, '<meta name="description" content="' + escapeHtml('Explore the ' + title + ' and available Term 1 resources from May Learning Hub.') + '">');
    shell = shell.replace(/    <span class="mayhub-divider"[\s\S]*?\n  <\/nav>/, '    <span class="mayhub-divider" aria-hidden="true"></span>\n' + config.links.map(link => '    <a class="mayhub-link resource-link" href="' + escapeHtml(link.href) + '">' + link.label + '</a>').join('\n') + '\n  </nav>');
    shell = shell.replace(/<style>[\s\S]*?<\/style>/, '<link rel="stylesheet" href="../../../../presentation-ribbon.css">');
    shell = shell.replace(controls[0], '<script src="../../../../presentation-ribbon.js"></script>');
    shell = shell.replace('src="data/presentation-player.html"', 'src="presentation-player.html"');
    shell = shell.replace("gtag('config', 'G-8GCWSKNDL7');", "gtag('config', 'G-8GCWSKNDL7', { page_title: " + JSON.stringify(title + ' | May Learning Hub') + ' });');
    fs.writeFileSync(config.notesFile, shell);
    cachedFiles.push(config.notesFile, playerFile);
    console.log(JSON.stringify({ presentation: title, resources: config.links.map(link => link.label), player: path.relative(siteRoot, playerFile).split(path.sep).join('/') }));
}
const workerFile = path.join(siteRoot, 'sw.js');
let worker = fs.readFileSync(workerFile, 'utf8');
worker = worker.replace(/const SERVICE_WORKER_VERSION = '[^']+';/, "const SERVICE_WORKER_VERSION = '138-term1-widescreen-presentation-ribbons';");
const assetLines = [...new Set(cachedFiles.map(urlPath))].filter(asset => !worker.includes("'" + asset + "'"));
// Each new resource is precached and refreshed through the existing network-first paths.
const lines = assetLines.map(asset => "  '" + asset + "',").join('\n');
if (lines) worker = worker.replace('const CORE_ASSETS = [\n', 'const CORE_ASSETS = [\n' + lines + '\n').replace('const CORE_NETWORK_FIRST_PATHS = new Set([\n', 'const CORE_NETWORK_FIRST_PATHS = new Set([\n' + lines + '\n');
fs.writeFileSync(workerFile, worker);
