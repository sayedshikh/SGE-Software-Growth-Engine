#!/usr/bin/env node
/**
 * SGE static site audit: links, fragments, metadata, sitemap and orphan pages.
 * Run from repository root: node tools/site-audit.mjs [site-directory]
 *
 * Pages marked robots=noindex are intentionally excluded from public sitemap
 * coverage and public orphan-page reporting. This is not access control.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[2] || 'site');
const baseUrl = 'https://sayedshikh.github.io/SGE-Software-Growth-Engine/';
const all = fs.readdirSync(root, { recursive: true }).map(x => String(x).replaceAll('\\', '/'));
const files = all.filter(x => x.endsWith('.html'));
const fileSet = new Set(all);
const htmlSet = new Set(files);
const issues = [];
const graph = new Map();
const decode = value => { try { return decodeURIComponent(value); } catch { return value; } };
const htmlByFile = new Map(files.map(file => [file, fs.readFileSync(path.join(root, file), 'utf8')]));
const isNoindex = html => /<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html);
const indexableFiles = files.filter(file => !isNoindex(htmlByFile.get(file)));
const noindexFiles = files.filter(file => isNoindex(htmlByFile.get(file)));

for (const file of files) {
  const html = htmlByFile.get(file);
  const refs = [...html.matchAll(/(?:href|src)\s*=\s*["']([^"']+)["']/gi)].map(match => match[1]);
  graph.set(file, new Set());
  for (const ref of refs) {
    if (/^(https?:|mailto:|tel:|javascript:|data:)/i.test(ref)) continue;
    if (ref.startsWith('#')) {
      const fragment = decode(ref.slice(1));
      const ids = new Set([...html.matchAll(/\b(?:id|name)=["']([^"']+)["']/gi)].map(match => match[1]));
      if (fragment && !ids.has(fragment)) issues.push({ type: 'missing-fragment', file, ref });
      continue;
    }
    const [rawPath, rawFragment] = ref.split('#');
    const clean = decode(rawPath.split('?')[0]);
    if (!clean) continue;
    let target = clean.startsWith('/') ? clean.slice(1) : path.normalize(path.join(path.dirname(file), clean));
    target = target.replaceAll('\\', '/');
    if (clean.endsWith('/') || target.endsWith('/')) target += 'index.html';
    if (!fileSet.has(target) && !htmlSet.has(target)) {
      issues.push({ type: 'missing-local-target', file, ref, target });
      continue;
    }
    if (target.endsWith('.html')) graph.get(file).add(target);
    if (rawFragment && target.endsWith('.html')) {
      const fragment = decode(rawFragment);
      const targetHtml = htmlByFile.get(target) || fs.readFileSync(path.join(root, target), 'utf8');
      const ids = new Set([...targetHtml.matchAll(/\b(?:id|name)=["']([^"']+)["']/gi)].map(match => match[1]));
      if (!ids.has(fragment)) issues.push({ type: 'missing-fragment', file, ref, target, fragment });
    }
  }
  if (!/<title[^>]*>\s*[^<]+\s*<\/title>/i.test(html)) issues.push({ type: 'missing-title', file });
  if (!/<meta[^>]*name=["']description["'][^>]*content=["'][^"']+["']/i.test(html)) issues.push({ type: 'missing-meta-description', file });
  if (!/<link[^>]*rel=["']canonical["'][^>]*href=/i.test(html)) issues.push({ type: 'missing-canonical', file });
}

const inbound = new Map(indexableFiles.map(file => [file, 0]));
for (const [source, links] of graph) {
  if (isNoindex(htmlByFile.get(source))) continue;
  for (const target of links) if (inbound.has(target)) inbound.set(target, inbound.get(target) + 1);
}
const orphanCandidates = [...inbound]
  .filter(([file, count]) => count === 0 && file !== 'index.html')
  .map(([file]) => file);

const sitemapPath = path.join(root, 'sitemap.xml');
let urls = [];
if (fs.existsSync(sitemapPath)) {
  urls = [...fs.readFileSync(sitemapPath, 'utf8').matchAll(/<loc>\s*(.*?)\s*<\/loc>/g)]
    .map(match => match[1].trim());
  const duplicates = urls.filter((url, index) => urls.indexOf(url) !== index);
  if (duplicates.length) issues.push({ type: 'duplicate-sitemap-urls', urls: [...new Set(duplicates)] });
  const entries = urls.map(url => url.replace(baseUrl, ''));
  for (const file of indexableFiles.map(value => value.replaceAll('\\', '/'))) {
    if (!entries.includes(file) && !(file === 'index.html' && entries.includes(''))) {
      issues.push({ type: 'html-not-in-sitemap', file });
    }
  }
  for (const entry of entries) {
    if (entry.endsWith('.html') && !htmlSet.has(entry)) issues.push({ type: 'sitemap-target-not-found', entry });
    if (htmlSet.has(entry) && isNoindex(htmlByFile.get(entry))) issues.push({ type: 'noindex-page-in-sitemap', entry });
  }
} else {
  issues.push({ type: 'missing-sitemap' });
}

const blocking = issues.filter(issue => !['missing-title', 'missing-meta-description', 'missing-canonical'].includes(issue.type));
console.log(JSON.stringify({
  htmlCount: files.length,
  indexableHtmlCount: indexableFiles.length,
  noindexHtmlCount: noindexFiles.length,
  sitemapCount: urls.length,
  internalPageEdges: [...graph.values()].reduce((count, links) => count + links.size, 0),
  orphanCandidates,
  issueCount: issues.length,
  blockingIssueCount: blocking.length,
  issues
}, null, 2));
process.exitCode = blocking.length ? 1 : 0;
