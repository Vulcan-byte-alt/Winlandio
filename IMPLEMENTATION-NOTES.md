# Implementation Notes

## Navigation Links

The navigation links in the templates (News, Analysis, Guides, etc.) use **placeholder URLs** like `/news`, `/analysis`, etc.

**These are templates - you need to update the URLs to match your CMS structure:**

### WordPress Example:
```html
<a href="<?php echo get_category_link(get_cat_ID('News')); ?>" class="main-nav__link">News</a>
<a href="<?php echo get_category_link(get_cat_ID('Analysis')); ?>" class="main-nav__link">Analysis</a>
```

### Custom CMS Example:
```html
<a href="/category/news" class="main-nav__link">News</a>
<a href="/category/analysis" class="main-nav__link">Analysis</a>
<a href="/category/guides" class="main-nav__link">Guides</a>
```

### Static Site Example:
If you're building static pages, create these pages:
- `news.html`
- `analysis.html`
- `guides.html`
- etc.

Then link to them:
```html
<a href="news.html" class="main-nav__link">News</a>
<a href="analysis.html" class="main-nav__link">Analysis</a>
```

---

## Pexels Video Search Terms

For the fullscreen hero video background, download videos from **Pexels** (free, no attribution required):

### Recommended Searches for iGaming Editorial Site:

**Professional/Editorial:**
- `helsinki skyline aerial`
- `finland parliament building`
- `modern office working`
- `business people meeting`
- `data visualization abstract`
- `cityscape time lapse`
- `technology circuit board`

**Subtle iGaming (if you want gaming elements):**
- `poker chips close up` (very subtle, classy)
- `abstract light patterns`
- `geometric shapes motion`

**Best Practices for Hero Videos:**
- **Duration**: 10-30 seconds (will loop)
- **File size**: Aim for <5MB (compress with HandBrake or ffmpeg)
- **Resolution**: 1920×1080 (Full HD)
- **Format**: MP4 (H.264 codec)
- **Frame rate**: 30fps
- **No sound needed** (muted by default)

### How to Download from Pexels:

1. Go to https://www.pexels.com/videos
2. Search for one of the terms above
3. Pick a subtle, professional video (avoid flashy/distracting)
4. Download "Full HD" or "HD" version
5. Save as `assets/hero-video.mp4`
6. Update the video source in `index.html`:

```html
<source src="assets/hero-video.mp4" type="video/mp4">
```

### Video Compression (Optional):

If file is too large, compress it:

```bash
# Using ffmpeg
ffmpeg -i hero-video.mp4 -vcodec h264 -crf 28 -preset slow hero-video-compressed.mp4
```

---

## Dark Mode

Dark mode toggle is **fully functional** and uses `localStorage` to remember user preference.

- Click the sun/moon toggle in the header
- Preference is saved and persists across page loads
- Smooth transitions between themes
- Works on all pages

---

## Fullscreen Hero

The hero section is now **full viewport height** with:
- Background image/video support
- Centered content overlay
- Dark gradient for text readability
- Responsive on all devices
- Smooth scroll indicator

**To use your own background image:**
Replace `assets/article-featured.jpg` with your own hero image (recommended size: 1920×1080).

**To add video:**
Uncomment the video source line and add your MP4 file.

---

## Testing the Site

**View locally:**
```bash
# Simple HTTP server (Python 3)
cd "/path/to/New folder (3)"
python3 -m http.server 8000

# Then open: http://localhost:8000
```

**Or just open `index.html` directly in your browser** (Chrome, Firefox, Safari).

---

## Performance Tips

1. **Compress images**: Use TinyPNG or ImageOptim
2. **Optimize video**: Keep under 5MB, compress with HandBrake
3. **Lazy load**: Add `loading="lazy"` to images below fold
4. **Minify CSS**: Use csso or cssnano for production

---

## Browser Compatibility

✅ Chrome 90+ (full support)
✅ Firefox 88+ (full support)
✅ Safari 14+ (full support)
✅ Edge 90+ (full support)

The glassmorphism (`backdrop-filter`) is supported in all modern browsers.

---

## Need Help?

Check the `INTEGRATION-GUIDE.md` for detailed integration instructions.
