# SEO Metadata & Schema

> **Refinement Note**  
> This document was refined for clarity and consistency.  
> No changes were made to scope, SEO strategy, or metadata specifications.

**Project:** Clement & Co. Website  
**Target:** Luxury Watch Enthusiasts  
**Document Version:** 1.0

---

## 1. Homepage

**Title:** Clement & Co. | Where Time Finds Its Legacy  
**Description:** Discover Clement & Co., the pinnacle of European horology. Explore our collection of Swiss-engineered luxury timepieces, crafted for those who define their own legacy.  
**Keywords:** luxury watches, swiss made, automatic watch, clement and co, horology

**Open Graph:**
- `og:title`: Clement & Co. | Where Time Finds Its Legacy
- `og:description`: Discover the pinnacle of European horology.
- `og:image`: `https://clementandco.com/assets/og-home.jpg` (1200x630)

---

## 2. Product Page (Template)

**Title:** [Product Name] | [Collection] | Clement & Co.  
**Description:** [Product Name] from the [Collection] collection. Featuring [Movement Type], [Case Material], and [Strap Material]. A testament to precision and style.  
**Example:** Regent Marquise | Regent Collection | Clement & Co.

**JSON-LD Schema (Product):**
```json
{
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Regent Marquise",
  "image": [
    "https://clementandco.com/assets/products/regent-marquise-hero.jpg"
  ],
  "description": "A masterpiece of engineering...",
  "sku": "REG-MAR-001",
  "brand": {
    "@type": "Brand",
    "name": "Clement & Co."
  },
  "offers": {
    "@type": "Offer",
    "url": "https://clementandco.com/collections/regent/marquise",
    "priceCurrency": "USD",
    "price": "12500",
    "availability": "https://schema.org/InStock"
  }
}
```

---

## 3. Collection Page (Template)

**Title:** [Collection Name] Collection | Clement & Co.  
**Description:** Explore the [Collection Name] collection. [Collection Description].  
**Example:** Regent Collection | Clement & Co.
