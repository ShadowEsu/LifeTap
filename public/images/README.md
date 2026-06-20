# LifeTap image assets

Drop your photos here. The site reads paths from `src/constants/images.ts`.

| Folder | File | Used in | Recommended size |
|--------|------|---------|------------------|
| `hero/` | `hero.jpg` | Hero section | 1200×900, product on cream bg |
| `product/` | `device.jpg` | Product close-ups | 800×800 |
| `sms/` | `screenshot.jpg` | SMS section | 600×1200, phone screenshot |
| `og/` | `og-image.jpg` | Social share preview | 1200×630 |

## Quick start

```bash
# Example — after you have files:
cp ~/Downloads/lifetap-hero.jpg public/images/hero/hero.jpg
cp ~/Downloads/sms-shot.png public/images/sms/screenshot.jpg
```

Formats: `.jpg`, `.png`, `.webp`. Keep files under 500KB when possible.

After adding images, restart the dev server if they don't appear immediately.
