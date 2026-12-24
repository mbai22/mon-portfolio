<?php
// Blog articles and "not found" pages (see .htaccess).
//   /blog/<slug>   the site's shell (app.html) with the article's title, meta and text, so search
//                  engines and link previews (WhatsApp, Facebook) see it without JavaScript.
//                  Articles published from /admin work straight away, without a new build.
//   anything else  404: the shell shows the "page not found" screen

declare(strict_types=1);
require __DIR__ . '/_lib.php';
require __DIR__ . '/_posts.php';

const SITE = 'https://willydev.online';

header('Content-Type: text/html; charset=utf-8');
header_remove('Cache-Control');
header('Cache-Control: no-cache');

$shell = (string) @file_get_contents(web_root() . '/app.html');
$slug = $_GET['post'] ?? '';
$posts = blog_posts();
$post = null;
foreach ($posts as $p) {
    if ($slug !== '' && $p['slug'] === $slug) {
        $post = $p;
        break;
    }
}
if ($post === null || $shell === '') {
    http_response_code($shell === '' ? 500 : 404);
    echo $shell;
    exit;
}

function e(string $s): string
{
    return htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function script_json($data): string
{
    return (string) json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP | JSON_INVALID_UTF8_SUBSTITUTE);
}

$url = SITE . '/blog/' . $slug;
$title = $post['title'] . ' | Willy Dev';
$description = $post['description'];
$image = $post['image'];
if ($image !== '' && $image[0] === '/') {
    $image = SITE . $image;
}

$swap = static function (string $pattern, string $html) use (&$shell): void {
    $shell = (string) preg_replace_callback($pattern, static fn () => $html, $shell, 1);
};
$swap('#<title>[^<]*</title>#', '<title>' . e($title) . '</title><link rel="canonical" href="' . e($url) . '" />');
$swap('#<meta name="robots"[^>]*>#', '<meta name="robots" content="index, follow, max-image-preview:large" />');
$metas = [
    'name="description"' => $description,
    'property="og:type"' => 'article',
    'property="og:url"' => $url,
    'property="og:title"' => $title,
    'property="og:description"' => $description,
    'name="twitter:title"' => $title,
    'name="twitter:description"' => $description,
];
if ($image !== '') {
    $metas['property="og:image"'] = $image;
    $metas['name="twitter:image"'] = $image;
    // Size and alt text of the default portrait
    $swap('#<meta property="og:image:width"[^>]*>#', '');
    $swap('#<meta property="og:image:height"[^>]*>#', '');
    $swap('#<meta property="og:image:alt"[^>]*>#', '');
}
foreach ($metas as $attr => $value) {
    $swap('#<meta ' . $attr . '[^>]*>#', '<meta ' . $attr . ' content="' . e($value) . '" />');
}

// Same block as src/pages/BlogPostPage.jsx, which replaces it in the browser
$jsonLd = array_filter([
    '@context' => 'https://schema.org',
    '@type' => 'BlogPosting',
    'headline' => $post['title'],
    'description' => $description,
    'image' => $image !== '' ? [$image] : null,
    'datePublished' => $post['date'],
    'dateModified' => $post['updated'] ?: $post['date'],
    'inLanguage' => 'fr-FR',
    'url' => $url,
    'mainEntityOfPage' => ['@type' => 'WebPage', '@id' => $url],
    'author' => ['@id' => SITE . '/#person', '@type' => 'Person', 'name' => 'Willy Dev', 'url' => SITE . '/'],
    'publisher' => ['@id' => SITE . '/#person'],
]);
$head = '<script type="application/ld+json" data-page-meta>' . script_json($jsonLd) . '</script>';
// Articles edited in /admin: given to the app so it shows the article without waiting for the API
$edited = load_content()['posts'] ?? null;
if (is_array($edited)) {
    $head .= '<script>window.__CONTENT__=' . script_json(['posts' => $edited]) . '</script>';
}
$shell = str_replace('</head>', $head . '</head>', $shell);

$body = '';
foreach ($post['body'] as $block) {
    if (is_string($block)) {
        $body .= '<p>' . e($block) . '</p>';
    } elseif (is_array($block) && is_string($block['h2'] ?? null)) {
        $body .= '<h2>' . e($block['h2']) . '</h2>';
    } elseif (is_array($block) && is_array($block['list'] ?? null)) {
        $body .= '<ul><li>' . implode('</li><li>', array_map(static fn ($i) => e((string) $i), $block['list'])) . '</li></ul>';
    }
}
$more = '';
foreach ($posts as $p) {
    if ($p['slug'] !== $slug) {
        $more .= '<li><a href="/blog/' . e($p['slug']) . '">' . e($p['title']) . '</a></li>';
    }
}
$html = '<main><article><header class="article-header section-darker"><div class="container article-container">'
    . '<h1 class="article-title">' . e($post['title']) . '</h1>'
    . '<p class="article-meta">Par Willy Dev · <time datetime="' . e($post['date']) . '">' . e($post['date']) . '</time></p>'
    . '</div></header><div class="section-light article-main"><div class="container article-container">'
    . ($image !== '' ? '<img class="article-cover" src="' . e($image) . '" alt="' . e($post['imageAlt']) . '" width="1600" height="900" />' : '')
    . '<div class="article-body">' . $body . '<h2>À lire aussi</h2><ul>' . $more
    . '<li><a href="/">Willy Dev, développeur web et mobile à N’Djamena</a></li><li><a href="/portfolio">Portfolio</a></li>'
    . '<li><a href="/creation-site-internet-ndjamena">Création de site internet à N’Djamena</a></li>'
    . '<li><a href="/application-mobile-tchad">Application mobile au Tchad</a></li>'
    . '<li><a href="/logo-design-graphique-ndjamena">Logo et design graphique à N’Djamena</a></li>'
    . '<li><a href="/montage-video-ndjamena">Montage vidéo à N’Djamena</a></li></ul>'
    . '</div></div></div></article></main>';
$swap('#<noscript>\s*<h1>.*?</noscript>#s', '');
$shell = str_replace('<div id="root"></div>', '<div id="root" data-static>' . $html . '</div>', $shell);

echo $shell;
