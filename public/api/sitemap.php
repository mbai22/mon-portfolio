<?php
// /sitemap.xml (see .htaccess): the site's pages and every article, including those added in /admin

declare(strict_types=1);
require __DIR__ . '/_lib.php';
require __DIR__ . '/_posts.php';

header('Content-Type: application/xml; charset=utf-8');

$urls = '';
// Written by scripts/prerender.mjs: for each page, its address in every language
$pages = json_decode((string) @file_get_contents(__DIR__ . '/_pages.json'), true) ?: [];
foreach ($pages as $versions) {
    $links = '';
    foreach ($versions as $v) {
        $links .= "    <xhtml:link rel=\"alternate\" hreflang=\"{$v['lang']}\" href=\"{$v['href']}\"/>\n";
    }
    foreach (array_unique(array_column($versions, 'href')) as $href) {
        $urls .= "  <url>\n    <loc>$href</loc>\n$links  </url>\n";
    }
}
foreach (blog_posts() as $p) {
    $date = $p['updated'] ?: $p['date'];
    $lastmod = preg_match('/^\d{4}-\d{2}-\d{2}$/', $date) ? "<lastmod>$date</lastmod>" : '';
    $urls .= "  <url><loc>https://willydev.online/blog/{$p['slug']}</loc>$lastmod</url>\n";
}
echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n"
    . '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' . "\n" . $urls . "</urlset>\n";
