# Winlandia.io Redesign - Quick Start Guide

## 🎉 What You Got

A complete premium editorial redesign with:

✅ **Fullscreen hero** with video/image support
✅ **Dark/light mode toggle** (fully functional)
✅ **Glassy navigation bar** (glassmorphism effect)
✅ **3 page templates**: Homepage, Article, Category
✅ **Complete component library**
✅ **Responsive design** (mobile-first)
✅ **Real placeholder images** (downloaded from Lorem Picsum)
✅ **Premium typography** (Cinzel, Cormorant, Lora)
✅ **Performance-optimized** (<60KB CSS total)

---

## 🚀 View It Right Now

### Option 1: Direct Open
Just **double-click `index.html`** in your browser.

### Option 2: Local Server (Recommended)
```bash
cd "/mnt/d/Websites/New folder (3)"
python3 -m http.server 8000
```
Then open: http://localhost:8000

---

## 🎨 Key Features to Test

### 1. Dark Mode Toggle
- Look for the **sun/moon button** in the top nav
- Click it to switch between light and dark
- Your preference is saved automatically
- Works across all pages

### 2. Fullscreen Hero
- Scroll down from the hero to see the effect
- The glassy navbar appears on scroll
- Click "Latest News" button to scroll smoothly

### 3. Glassmorphism Navbar
- Scroll down the page
- Notice the **blurred, translucent** header
- Works in both light and dark mode

### 4. Responsive Design
- Resize your browser window
- Everything adapts beautifully
- Mobile menu activates below 768px

---

## 📹 Adding Hero Video (Optional)

### Step 1: Download Video from Pexels

Go to: https://www.pexels.com/videos

**Recommended searches:**
- `helsinki skyline aerial` (professional, editorial)
- `finland parliament building` (credible, serious)
- `modern office working` (professional)
- `data visualization abstract` (tech-focused)
- `cityscape time lapse` (dynamic but subtle)

### Step 2: Download & Save

1. Pick a subtle, professional video (10-30 seconds)
2. Download "Full HD" (1920×1080)
3. Save as: `assets/hero-video.mp4`

### Step 3: Enable in Code

Open `index.html`, find line ~102, and change:

```html
<!-- FROM THIS: -->
<!-- <source src="assets/hero-video.mp4" type="video/mp4"> -->

<!-- TO THIS: -->
<source src="assets/hero-video.mp4" type="video/mp4">
```

Done! Video will autoplay, loop, and be muted.

---

## 🔧 Quick Customizations

### Change Accent Color

Edit `css/design-system.css` around line 42:

```css
--color-accent: #1a365d;  /* Change this! */
```

**Try these:**
- Deep burgundy: `#7c2d12`
- Forest green: `#1e4620`
- Navy blue: `#0f1f3d` (default)
- Teal: `#0d5e5e`

### Change Fonts

Edit `css/design-system.css` around line 18:

```css
--font-display: 'Cinzel', serif;              /* Headlines */
--font-heading: 'Cormorant Garamond', serif;  /* Subheads */
--font-body: 'Lora', serif;                   /* Body text */
```

Don't forget to update the Google Fonts link in HTML!

---

## 📝 About Navigation Links

**Why don't the links work?**

These are **HTML templates**. The navigation links (`/news`, `/analysis`) are placeholders.

**To make them work:**

### Option A: Create the Pages
Create these files in the same directory:
- `news.html`
- `analysis.html`
- `guides.html`
- etc.

Then copy the structure from `category.html` and customize.

### Option B: Integrate into CMS
If using WordPress, see `INTEGRATION-GUIDE.md` for complete examples.

### Option C: Use Category Page Template
Just duplicate `category.html` and rename it:
```bash
cp category.html news.html
cp category.html analysis.html
```

Then edit each to show different categories.

---

## 📂 File Structure Explained

```
├── index.html              ← Homepage (fullscreen hero)
├── article.html            ← Article template
├── category.html           ← Category listing template
├── css/
│   ├── design-system.css   ← Design tokens, variables
│   ├── components.css      ← UI components (cards, nav, footer)
│   ├── article.css         ← Article typography
│   ├── hero-fullscreen.css ← Fullscreen hero styles
│   └── dark-mode.css       ← Dark theme
├── js/
│   ├── theme-toggle.js     ← Dark mode functionality
│   └── placeholders.js     ← SVG placeholders (can remove in production)
├── assets/
│   └── *.jpg               ← Placeholder images (replace with yours)
```

---

## ✨ Next Steps

### 1. Replace Placeholder Images (Day 1)

Replace these with your own:
- `placeholder-featured.jpg` → Your featured article image
- `placeholder-1.jpg` through `placeholder-9.jpg` → Article thumbnails
- `author-maria.jpg` → Author headshots

**Recommended sizes:**
- Featured: 1200×720px
- Thumbnails: 800×480px
- Authors: 112×112px

### 2. Add Hero Video (Day 1-2)

Download from Pexels (see above), save as `assets/hero-video.mp4`.

### 3. Customize Colors/Fonts (Day 1)

See "Quick Customizations" above.

### 4. Create Category Pages (Day 2-3)

Duplicate `category.html` for each category:
- news.html
- analysis.html
- guides.html
- legislation.html
- technology.html
- opinion.html

### 5. Integrate into CMS (Week 1-2)

See `INTEGRATION-GUIDE.md` for:
- WordPress integration
- Custom CMS integration
- PHP examples
- Database queries

### 6. Optimize for Production (Before Launch)

```bash
# Minify CSS
npx csso css/design-system.css -o css/design-system.min.css
npx csso css/components.css -o css/components.min.css
npx csso css/article.css -o css/article.min.css
npx csso css/dark-mode.css -o css/dark-mode.min.css
npx csso css/hero-fullscreen.css -o css/hero-fullscreen.min.css
```

Then update HTML to use `.min.css` files.

**Compress images:**
- Use TinyPNG.com or ImageOptim
- Convert to WebP for modern browsers
- Target 80-85% quality

---

## 🎯 Performance Checklist

Before going live:

- [ ] Replace all placeholder images with real ones
- [ ] Compress images (WebP + JPEG fallback)
- [ ] Minify CSS files
- [ ] Add hero video (if using)
- [ ] Test dark mode on all pages
- [ ] Test on mobile devices
- [ ] Run Lighthouse audit (target 90+)
- [ ] Enable gzip/brotli on server
- [ ] Set cache headers for static assets

---

## 🆘 Common Issues

### Dark mode not working
- Check browser console for errors
- Ensure `js/theme-toggle.js` is loaded
- Clear localStorage and refresh

### Images not showing
- Check file paths (case-sensitive on Linux/Mac)
- Ensure `assets/` folder is in same directory as HTML
- Run from a local server, not `file://`

### Fonts look different
- Ensure Google Fonts link is in `<head>`
- Check internet connection
- Clear browser cache

### Navbar not glassy
- Ensure `css/components.css` is loaded after `design-system.css`
- Check if `backdrop-filter` is supported (all modern browsers)
- Try in Chrome/Firefox first

---

## 📚 Documentation

- **INTEGRATION-GUIDE.md** → Complete integration instructions
- **IMPLEMENTATION-NOTES.md** → Technical notes and tips
- **README.md** → Project overview

---

## 🎊 You're Ready!

Your site now has:
- Premium editorial design
- Modern dark mode
- Fullscreen hero with video support
- Glassy navigation
- Performance-optimized code
- Mobile-responsive layout
- Real placeholder images

**Open `index.html` in your browser and explore!**

Questions? Check the other .md files for detailed docs.

🚀 **Built with Claude Sonnet 4.5 | December 2025**
