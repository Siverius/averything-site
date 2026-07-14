#!/usr/bin/env node

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, extname, join, normalize, relative, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const errors = [];
const warnings = [];

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name === ".git") return [];
    const path = join(directory, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}

function attributes(tag) {
  return Object.fromEntries(
    [...tag.matchAll(/([:\w-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)]
      .slice(1)
      .map((match) => [match[1].toLowerCase(), match[2] ?? match[3] ?? match[4] ?? ""]),
  );
}

const files = walk(root);
const htmlFiles = files.filter((path) => extname(path) === ".html");
const idsByFile = new Map();
const titles = new Map();
const canonicals = new Map();

for (const file of htmlFiles) {
  const name = relative(root, file);
  const source = readFileSync(file, "utf8");
  const ids = [...source.matchAll(/\sid=["']([^"']+)["']/g)].map((match) => match[1]);
  idsByFile.set(file, new Set(ids));

  for (const id of ids) {
    if (ids.filter((candidate) => candidate === id).length > 1) errors.push(`${name}: duplicate id "${id}"`);
  }

  const h1Count = (source.match(/<h1(?:\s|>)/g) ?? []).length;
  if (h1Count !== 1) errors.push(`${name}: expected one h1, found ${h1Count}`);
  if (!/^<!doctype html>/i.test(source)) errors.push(`${name}: missing HTML doctype`);
  if (!/<html\s[^>]*lang=["']en["']/i.test(source)) errors.push(`${name}: missing lang="en"`);
  if (!/<meta\s[^>]*name=["']viewport["']/i.test(source)) errors.push(`${name}: missing viewport metadata`);
  if (!/<meta\s[^>]*name=["']description["']/i.test(source)) errors.push(`${name}: missing meta description`);
  if (!/<link\s[^>]*rel=["']canonical["']/i.test(source)) errors.push(`${name}: missing canonical link`);
  const googleTagLoaderCount = (source.match(/googletagmanager[.]com\/gtag\/js[?]id=G-RL3QZ7V197/g) ?? []).length;
  const googleTagConfigCount = (source.match(/gtag\(['"]config['"],\s*['"]G-RL3QZ7V197['"]\)/g) ?? []).length;
  if (googleTagLoaderCount !== 1 || googleTagConfigCount !== 1) {
    errors.push(`${name}: expected exactly one Google tag for G-RL3QZ7V197`);
  }
  if (!/<head>\s*<!-- Google tag \(gtag[.]js\) -->/i.test(source)) {
    errors.push(`${name}: Google tag must appear immediately after <head>`);
  }
  const analyticsScripts = [...source.matchAll(/<script\s+src=["']([^"']*assets\/analytics[.]js)["']\s+defer><\/script>/gi)];
  if (analyticsScripts.length !== 1) errors.push(`${name}: expected exactly one deferred analytics.js script`);
  if (/\sonclick\s*=/i.test(source)) errors.push(`${name}: inline onclick handlers are not allowed`);
  if (/support@chlobystop[.]pl/i.test(source)) errors.push(`${name}: contains obsolete support email`);
  const title = source.match(/<title>([^<]+)<\/title>/i)?.[1];
  const canonical = source.match(/<link\s[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)?.[1];
  if (!title) errors.push(`${name}: missing or empty title`);
  else if (titles.has(title)) errors.push(`${name}: title duplicates ${titles.get(title)}`);
  else titles.set(title, name);
  if (!canonical) errors.push(`${name}: missing or malformed canonical URL`);
  else if (canonicals.has(canonical)) errors.push(`${name}: canonical URL duplicates ${canonicals.get(canonical)}`);
  else canonicals.set(canonical, name);

  for (const match of source.matchAll(/<img\b[^>]*>/gi)) {
    const attrs = attributes(match[0]);
    if (!("alt" in attrs)) errors.push(`${name}: image missing alt: ${match[0]}`);
    if (!("width" in attrs) || !("height" in attrs)) errors.push(`${name}: image missing width/height: ${match[0]}`);
  }

  for (const match of source.matchAll(/<(?:a|link|img|script)\b[^>]*>/gi)) {
    const attrs = attributes(match[0]);
    const rawTarget = attrs.href ?? attrs.src;
    if (rawTarget === undefined) continue;
    if (rawTarget === "" || rawTarget === "#") errors.push(`${name}: empty or placeholder target in ${match[0]}`);
    if (/^(?:https?:|mailto:|data:)/i.test(rawTarget)) continue;

    const [targetPath, fragment] = rawTarget.split("#", 2);
    const resolved = targetPath ? normalize(resolve(dirname(file), targetPath)) : file;
    let target = resolved;
    if (existsSync(resolved) && !extname(resolved)) target = join(resolved, "index.html");
    if (!existsSync(target)) {
      errors.push(`${name}: missing local target "${rawTarget}"`);
      continue;
    }
    if (fragment && extname(target) === ".html") {
      const targetIds = idsByFile.get(target) ?? new Set(
        [...readFileSync(target, "utf8").matchAll(/\sid=["']([^"']+)["']/g)].map((item) => item[1]),
      );
      if (!targetIds.has(fragment)) errors.push(`${name}: missing fragment "#${fragment}" in ${relative(root, target)}`);
    }
  }

  for (const match of source.matchAll(/<script\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/gi)) {
    try {
      JSON.parse(match[1]);
    } catch (error) {
      errors.push(`${name}: invalid JSON-LD (${error.message})`);
    }
  }
}

const stylesheet = readFileSync(join(root, "styles.css"), "utf8");
const openingBraces = (stylesheet.match(/{/g) ?? []).length;
const closingBraces = (stylesheet.match(/}/g) ?? []).length;
if (openingBraces !== closingBraces) errors.push(`styles.css: unbalanced braces (${openingBraces}/${closingBraces})`);

const sitemap = readFileSync(join(root, "sitemap.xml"), "utf8");
const sitemapLocations = [...sitemap.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)].map((match) => match[1]);
if (!sitemap.startsWith("<?xml")) errors.push("sitemap.xml: missing XML declaration");
if (!/<urlset\s[^>]*xmlns="http:\/\/www[.]sitemaps[.]org\/schemas\/sitemap\/0[.]9"/.test(sitemap)) errors.push("sitemap.xml: invalid urlset namespace");
if (new Set(sitemapLocations).size !== sitemapLocations.length) errors.push("sitemap.xml: duplicate locations");
if (sitemapLocations.length !== htmlFiles.length) warnings.push(`sitemap.xml: contains ${sitemapLocations.length} locations for ${htmlFiles.length} HTML files`);

for (const file of files.filter((path) => !path.includes(`${join(root, "scripts")}/`))) {
  if (!/[.](?:html|css|xml|txt|svg)$/.test(file)) continue;
  const source = readFileSync(file, "utf8");
  if (/href\s*=\s*["'](?:#|)["']/i.test(source)) errors.push(`${relative(root, file)}: contains an empty or hash-only href`);
  if (/\b(?:TODO|FIXME)\b/.test(source)) warnings.push(`${relative(root, file)}: contains TODO/FIXME`);
  if (/\blocalhost\b/i.test(source)) warnings.push(`${relative(root, file)}: contains localhost`);
  if (/example[.]com/i.test(source)) warnings.push(`${relative(root, file)}: contains example.com`);
}

if (warnings.length) {
  console.warn(`Warnings (${warnings.length}):`);
  for (const warning of warnings) console.warn(`- ${warning}`);
}

if (errors.length) {
  console.error(`Errors (${errors.length}):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Validation passed: ${htmlFiles.length} HTML files, local targets, fragments, images, JSON-LD, and CSS structure checked.`);
}
