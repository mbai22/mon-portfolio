<?php
// /sitemap.xml (see .htaccess): the site's pages and every article, including those added in /admin

declare(strict_types=1);
require __DIR__ . '/_lib.php';
require __DIR__ . '/_posts.php';

header('Content-Type: application/xml; charset=utf-8');

$urls = '';
$pages = [
    '/', '/creation-site-internet-ndjamena', '/application-mobile-tchad', '/logo-design-graphique-ndjamena',
    '/montage-video-ndjamena', '/portfolio', '/devis', '/rendez-vous', '/audit',
];
foreach ($pages as $path) {
    $urls .= "  <url><loc>https://willydev.online$path</loc></url>\n";
}
foreach (blog_posts() as $p) {
    $date = $p['updated'] ?: $p['date'];
    $lastmod = preg_match('/^\d{4}-\d{2}-\d{2}$/', $date) ? "<lastmod>$date</lastmod>" : '';
    $urls .= "  <url><loc>https://willydev.online/blog/{$p['slug']}</loc>$lastmod</url>\n";
}
echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n"
    . '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n" . $urls . "</urlset>\n";
