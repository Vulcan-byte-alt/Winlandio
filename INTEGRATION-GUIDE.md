# Winlandia.io - Visual Redesign Integration Guide

## Overview

This package contains a complete premium editorial redesign for Winlandia.io, built with modern, lightweight CSS and semantic HTML. The design system emphasizes editorial credibility, premium typography, and exceptional performance.

---

## 📁 File Structure

```
/
├── css/
│   ├── design-system.css    # Core design system (variables, typography, utilities)
│   ├── components.css        # Reusable UI components
│   └── article.css          # Article-specific typography styles
├── index.html               # Homepage template
├── article.html             # Article page template
├── category.html            # Category listing template
├── assets/                  # Images and media
└── INTEGRATION-GUIDE.md     # This file
```

---

## 🎨 Design Philosophy

### Editorial Credibility
- **Premium typography**: Cinzel (display), Cormorant Garamond (headings), Lora (body)
- **Monochrome-first**: Black, white, and grays with subtle accent color
- **Generous spacing**: Content breathes with consistent rhythm
- **Refined details**: Thin borders, elegant hover states, optical precision

### Performance-First
- **No frameworks**: Pure CSS, no Bootstrap/Tailwind bloat
- **Minimal JavaScript**: Only essential interactions (mobile menu)
- **Optimized fonts**: Google Fonts with `display=swap`
- **Lightweight**: Total CSS < 50KB uncompressed

---

## 🚀 Quick Start

### 1. Include Stylesheets

Add these in your HTML `<head>` in this exact order:

```html
<!-- Google Fonts -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap" rel="stylesheet">

<!-- Stylesheets -->
<link rel="stylesheet" href="/css/design-system.css">
<link rel="stylesheet" href="/css/components.css">

<!-- For article pages, add: -->
<link rel="stylesheet" href="/css/article.css">
```

### 2. Use Semantic HTML

All components use semantic HTML with BEM-style class names:

```html
<article class="article-card">
  <div class="article-card__image-wrapper">
    <img src="..." class="article-card__image">
  </div>
  <div class="article-card__content">
    <h3 class="article-card__title">...</h3>
  </div>
</article>
```

---

## 📐 Design System

### CSS Custom Properties

All design tokens are defined as CSS variables in `design-system.css`:

```css
/* Typography */
--font-display: 'Cinzel', serif;
--font-heading: 'Cormorant Garamond', serif;
--font-body: 'Lora', serif;
--font-ui: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Inter', sans-serif;

/* Type Scale */
--text-xs: 0.75rem;    /* 12px */
--text-sm: 0.875rem;   /* 14px */
--text-base: 1rem;     /* 16px */
--text-md: 1.125rem;   /* 18px */
/* ... up to --text-6xl */

/* Colors */
--color-black: #000000;
--color-gray-900: #0f0f0f;
/* ... through to --color-white */
--color-accent: #1a365d;

/* Spacing (8px base) */
--space-1: 0.25rem;  /* 4px */
--space-2: 0.5rem;   /* 8px */
/* ... up to --space-32 */
```

### Breakpoints

Mobile-first responsive design:

- **Base**: < 640px (mobile)
- **sm**: 640px+ (large phones)
- **md**: 768px+ (tablets)
- **lg**: 1024px+ (desktops)
- **xl**: 1280px+ (large desktops)

```css
/* Example usage */
@media (min-width: 768px) {
  .article-card__title {
    font-size: var(--text-2xl);
  }
}
```

---

## 🧩 Component Library

### Article Card

The most important component—used across homepage, category pages, and related articles.

```html
<article class="article-card">
  <div class="article-card__image-wrapper">
    <img src="..." alt="..." class="article-card__image">
  </div>
  <div class="article-card__content">
    <div class="article-card__meta">
      <a href="/category/analysis" class="category-badge category-badge--accent">Analysis</a>
      <span class="article-card__date">Dec 23, 2025</span>
      <span class="article-card__reading-time">8 min read</span>
    </div>
    <h3 class="article-card__title">
      <a href="/article">Article Title Goes Here</a>
    </h3>
    <p class="article-card__excerpt">
      Brief excerpt of the article content...
    </p>
    <div class="article-card__author">By Author Name</div>
  </div>
</article>
```

**Variants:**
- `.article-card--featured` - Featured article style (larger type, top border)
- `.article-card--horizontal` - Horizontal layout (image left, content right)

### Category Badge

```html
<a href="/category/analysis" class="category-badge">News</a>
<a href="/category/analysis" class="category-badge category-badge--accent">Analysis</a>
```

### Author Byline

```html
<div class="author-byline">
  <img src="..." alt="..." class="author-byline__avatar">
  <div class="author-byline__info">
    <div class="author-byline__name">Maria Virtanen</div>
    <div class="author-byline__meta">
      <span class="author-byline__date">December 23, 2025</span>
      <span class="author-byline__reading-time">8 min read</span>
    </div>
  </div>
</div>
```

### Article Grids

```html
<!-- 2-column grid -->
<div class="article-grid article-grid--2-col">
  <article class="article-card">...</article>
  <article class="article-card">...</article>
</div>

<!-- 3-column grid -->
<div class="article-grid article-grid--3-col">
  <article class="article-card">...</article>
  <article class="article-card">...</article>
  <article class="article-card">...</article>
</div>
```

### Section Header

```html
<div class="section-header">
  <h2 class="section-title">Latest</h2>
  <a href="/news" class="section-link">View All News →</a>
</div>
```

### Pull Quote

```html
<div class="pull-quote">
  <p class="pull-quote__text">
    Your compelling quote goes here in elegant italics.
  </p>
  <div class="pull-quote__attribution">— Dr. Name, Title</div>
</div>
```

### Key Takeaway Box

```html
<div class="key-takeaway">
  <div class="key-takeaway__title">Key Insight</div>
  <div class="key-takeaway__content">
    <p>Important information highlighted for readers...</p>
  </div>
</div>
```

### Tags

```html
<ul class="tag-list">
  <li><a href="/tag/regulation" class="tag">Regulation</a></li>
  <li><a href="/tag/licensing" class="tag">Licensing</a></li>
</ul>
```

### Pagination

```html
<nav class="pagination" aria-label="Pagination">
  <a href="#" class="pagination__link" disabled>← Previous</a>
  <a href="#" class="pagination__link active">1</a>
  <a href="#" class="pagination__link">2</a>
  <a href="#" class="pagination__link">Next →</a>
</nav>
```

---

## 📄 Page Templates

### Homepage (index.html)

**Sections:**
1. Site header with navigation
2. Hero section (tagline + mission statement)
3. Featured article (large card)
4. Latest news (3-column grid)
5. Analysis section (2-column grid)
6. Guides section (3-column grid, no images)
7. Newsletter signup
8. Footer

**CMS Integration Points:**
- Featured article: Pull most recent "featured" flagged article
- Latest: Pull 3 most recent articles, any category
- Analysis: Pull 2 most recent from "Analysis" category
- Guides: Pull 3 most recent from "Guides" category

### Article Page (article.html)

**Structure:**
1. Site header
2. Article header (category, title, subtitle, author byline)
3. Featured image with caption
4. Article body (`.article-content` wrapper)
5. Article footer (tags, share buttons, author bio)
6. Related articles (3-column grid)
7. Newsletter signup
8. Footer

**Special Features:**
- **Drop cap**: First letter of first paragraph auto-styled
- **Premium typography**: Optimized line-height and spacing
- **Pull quotes**: Use `.pull-quote` for highlighted quotes
- **Key takeaways**: Use `.key-takeaway` for important insights

### Category Page (category.html)

**Structure:**
1. Site header
2. Category hero (category name + description)
3. Featured article from category
4. Article grid (9 articles, 3 columns)
5. Pagination
6. Newsletter signup
7. Footer

---

## 🎯 CMS Integration

### WordPress Integration

#### 1. Enqueue Stylesheets

Add to your theme's `functions.php`:

```php
function winlandia_enqueue_styles() {
    // Design System
    wp_enqueue_style('winlandia-design-system',
        get_template_directory_uri() . '/css/design-system.css',
        array(), '1.0.0'
    );

    // Components
    wp_enqueue_style('winlandia-components',
        get_template_directory_uri() . '/css/components.css',
        array('winlandia-design-system'), '1.0.0'
    );

    // Article styles (only on single posts)
    if (is_single()) {
        wp_enqueue_style('winlandia-article',
            get_template_directory_uri() . '/css/article.css',
            array('winlandia-components'), '1.0.0'
        );
    }

    // Google Fonts
    wp_enqueue_style('winlandia-fonts',
        'https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap',
        array(), null
    );
}
add_action('wp_enqueue_scripts', 'winlandia_enqueue_styles');
```

#### 2. Article Card Loop

```php
<?php if (have_posts()) : ?>
    <div class="article-grid article-grid--3-col">
        <?php while (have_posts()) : the_post(); ?>
            <article class="article-card">
                <div class="article-card__image-wrapper">
                    <?php if (has_post_thumbnail()) : ?>
                        <a href="<?php the_permalink(); ?>">
                            <?php the_post_thumbnail('medium_large', [
                                'class' => 'article-card__image'
                            ]); ?>
                        </a>
                    <?php endif; ?>
                </div>
                <div class="article-card__content">
                    <div class="article-card__meta">
                        <?php
                        $category = get_the_category()[0];
                        $badge_class = ($category->slug === 'analysis')
                            ? 'category-badge category-badge--accent'
                            : 'category-badge';
                        ?>
                        <a href="<?php echo get_category_link($category); ?>"
                           class="<?php echo $badge_class; ?>">
                            <?php echo $category->name; ?>
                        </a>
                        <span class="article-card__date">
                            <?php echo get_the_date('M j, Y'); ?>
                        </span>
                        <?php
                        $reading_time = get_post_meta(get_the_ID(), 'reading_time', true);
                        if ($reading_time) :
                        ?>
                            <span class="article-card__reading-time">
                                <?php echo $reading_time; ?> min read
                            </span>
                        <?php endif; ?>
                    </div>
                    <h3 class="article-card__title">
                        <a href="<?php the_permalink(); ?>">
                            <?php the_title(); ?>
                        </a>
                    </h3>
                    <p class="article-card__excerpt">
                        <?php echo wp_trim_words(get_the_excerpt(), 25); ?>
                    </p>
                    <div class="article-card__author">
                        By <?php the_author(); ?>
                    </div>
                </div>
            </article>
        <?php endwhile; ?>
    </div>
<?php endif; ?>
```

#### 3. Single Post Template

Create `single.php`:

```php
<?php get_header(); ?>

<?php while (have_posts()) : the_post(); ?>
<article>
    <header class="article-header">
        <div class="article__category">
            <?php
            $category = get_the_category()[0];
            ?>
            <a href="<?php echo get_category_link($category); ?>"
               class="category-badge category-badge--accent">
                <?php echo $category->name; ?>
            </a>
        </div>

        <h1 class="article__title"><?php the_title(); ?></h1>

        <?php
        $subtitle = get_post_meta(get_the_ID(), 'subtitle', true);
        if ($subtitle) :
        ?>
            <p class="article__subtitle"><?php echo $subtitle; ?></p>
        <?php endif; ?>

        <div class="author-byline">
            <?php echo get_avatar(get_the_author_meta('ID'), 56, '', '', [
                'class' => 'author-byline__avatar'
            ]); ?>
            <div class="author-byline__info">
                <div class="author-byline__name">
                    <?php the_author(); ?>
                </div>
                <div class="author-byline__meta">
                    <span class="author-byline__date">
                        <?php echo get_the_date('F j, Y'); ?>
                    </span>
                    <?php
                    $reading_time = get_post_meta(get_the_ID(), 'reading_time', true);
                    if ($reading_time) :
                    ?>
                        <span class="author-byline__reading-time">
                            <?php echo $reading_time; ?> min read
                        </span>
                    <?php endif; ?>
                </div>
            </div>
        </div>
    </header>

    <?php if (has_post_thumbnail()) : ?>
    <div class="article__featured-image">
        <?php the_post_thumbnail('full'); ?>
        <?php
        $caption = get_post(get_post_thumbnail_id())->post_excerpt;
        if ($caption) :
        ?>
            <p class="article__image-caption"><?php echo $caption; ?></p>
        <?php endif; ?>
    </div>
    <?php endif; ?>

    <div class="article-body">
        <div class="article-content">
            <?php the_content(); ?>
        </div>
    </div>

    <footer class="article-footer">
        <div class="article-tags">
            <span class="article-tags__label">Topics</span>
            <?php
            $tags = get_the_tags();
            if ($tags) :
            ?>
                <ul class="tag-list">
                    <?php foreach ($tags as $tag) : ?>
                        <li>
                            <a href="<?php echo get_tag_link($tag); ?>" class="tag">
                                <?php echo $tag->name; ?>
                            </a>
                        </li>
                    <?php endforeach; ?>
                </ul>
            <?php endif; ?>
        </div>
    </footer>
</article>
<?php endwhile; ?>

<?php get_footer(); ?>
```

---

## ⚡ Performance Optimization

### 1. Font Loading

Fonts are already optimized with `display=swap`. For further optimization:

```html
<!-- Add to <head> -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
```

### 2. CSS Minification

Minify CSS files in production:

```bash
# Using npm package
npx csso css/design-system.css -o css/design-system.min.css
npx csso css/components.css -o css/components.min.css
npx csso css/article.css -o css/article.min.css
```

### 3. Image Optimization

**Recommended sizes:**
- Featured article image: 1200×720px (5:3 ratio)
- Article card thumbnail: 800×480px (5:3 ratio)
- Author avatar: 112×112px (56px displayed, 2x for retina)

**Format:**
- Use WebP with JPEG fallback
- Target 80-85% quality
- Implement lazy loading

```html
<picture>
  <source srcset="image.webp" type="image/webp">
  <img src="image.jpg" alt="..." loading="lazy">
</picture>
```

### 4. Critical CSS

For maximum performance, inline critical CSS in `<head>`:

1. Extract above-the-fold styles
2. Inline in `<style>` tag
3. Load full CSS asynchronously

---

## 🎨 Customization

### Changing Accent Color

Edit in `design-system.css`:

```css
:root {
  --color-accent: #1a365d;        /* Change this */
  --color-accent-light: #2d4a7c;  /* Lighter version */
  --color-accent-dark: #0f1f3d;   /* Darker version */
}
```

### Changing Fonts

Edit in `design-system.css`:

```css
:root {
  --font-display: 'Cinzel', serif;              /* Display headlines */
  --font-heading: 'Cormorant Garamond', serif;  /* Article headings */
  --font-body: 'Lora', serif;                   /* Body text */
  --font-ui: -apple-system, ..., sans-serif;    /* UI elements */
}
```

Don't forget to update the Google Fonts link in HTML!

### Adjusting Spacing

All spacing uses an 8px base system. Adjust in `design-system.css`:

```css
:root {
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px - base unit */
  --space-3: 0.75rem;   /* 12px */
  /* etc. */
}
```

---

## 📱 Mobile Menu Enhancement

The current mobile menu is minimal. For a better UX, consider:

### Option 1: Slide-in Menu

```css
.main-nav {
  position: fixed;
  top: 0;
  right: -100%;
  width: 80%;
  max-width: 300px;
  height: 100vh;
  background: white;
  transition: right 0.3s ease;
  z-index: 1000;
}

.main-nav.is-open {
  right: 0;
}
```

### Option 2: Dropdown Menu

```css
@media (max-width: 767px) {
  .main-nav {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: white;
    flex-direction: column;
    border-bottom: 1px solid var(--color-border);
    display: none;
  }

  .main-nav.is-open {
    display: flex;
  }
}
```

---

## ✅ Performance Checklist

Before going live, verify:

- [ ] **CSS minified** for production
- [ ] **Images optimized** (WebP + compression)
- [ ] **Fonts loading** with `display=swap`
- [ ] **Lazy loading** enabled for images
- [ ] **Unused CSS purged** (if using build tools)
- [ ] **Gzip/Brotli** compression enabled on server
- [ ] **Browser caching** configured for static assets
- [ ] **CDN setup** for fonts and images
- [ ] **Core Web Vitals** tested (Lighthouse/PageSpeed)

**Target metrics:**
- LCP (Largest Contentful Paint): < 2.5s
- FID (First Input Delay): < 100ms
- CLS (Cumulative Layout Shift): < 0.1
- Total page weight: < 500KB (homepage)

---

## 🐛 Troubleshooting

### Fonts not loading
- Check `preconnect` links in `<head>`
- Verify Google Fonts URL is correct
- Check browser console for CORS errors

### Layout breaking on mobile
- Ensure viewport meta tag: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
- Check for fixed-width elements
- Test in Chrome DevTools responsive mode

### Images stretching/distorting
- Use correct aspect ratio: 5:3 (1200×720px)
- Ensure `object-fit: cover` on `.article-card__image`

### Spacing looks wrong
- Verify all three CSS files are loaded in order
- Check for conflicting custom CSS
- Use browser DevTools to inspect computed values

---

## 📞 Support & Questions

If you need clarification on any component or integration:

1. Check component examples in HTML templates
2. Review CSS comments in `components.css`
3. Inspect live examples in browser DevTools
4. Reference this guide's code samples

---

## 🎉 Final Notes

This design system prioritizes:

✅ **Editorial credibility** - Looks like a real publication, not marketing
✅ **Performance** - Fast load times, minimal resources
✅ **Maintainability** - Clear naming, modular components
✅ **Flexibility** - Easy to customize via CSS variables
✅ **Accessibility** - Semantic HTML, proper ARIA labels
✅ **Mobile-first** - Responsive across all devices

You now have everything needed to implement a premium editorial design that will position Winlandia.io as the authoritative voice in Finnish iGaming.

Good luck with the integration! 🚀
