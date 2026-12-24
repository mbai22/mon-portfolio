<?php
// Published articles, newest first: those saved in /admin, else the ones built into the site
// (_posts.json, written by scripts/prerender.mjs). Used by page.php and sitemap.php.

declare(strict_types=1);

function blog_posts(): array
{
    $posts = load_content()['posts'] ?? null;
    if (!is_array($posts)) {
        $posts = json_decode((string) @file_get_contents(__DIR__ . '/_posts.json'), true);
    }
    $out = [];
    foreach (is_array($posts) ? $posts : [] as $p) {
        if (!is_array($p) || !is_string($p['slug'] ?? null) || !preg_match('/^[a-z0-9-]+$/', $p['slug'])) {
            continue;
        }
        $text = static fn (string $key): string => is_string($p[$key] ?? null) ? $p[$key] : '';
        $image = $text('image');
        if ($image === '' && $text('photo') !== '') {
            // Same cover as normalizePost() in src/data/posts.js
            $image = 'https://images.unsplash.com/photo-' . $text('photo') . '?w=1600&h=900&fit=crop&q=80';
        }
        $out[] = [
            'slug' => $p['slug'],
            'title' => $text('title'),
            'description' => $text('description'),
            'date' => substr($text('date'), 0, 10),
            'updated' => substr($text('updated'), 0, 10),
            'image' => $image,
            'imageAlt' => $text('imageAlt'),
            'body' => is_array($p['body'] ?? null) ? $p['body'] : [],
        ];
    }
    usort($out, static fn ($a, $b) => strcmp($b['date'], $a['date']));
    return $out;
}
