---
name: product-manager
description: Manage and update the products database (products.json) for the Achadinhos por Aí website. Use this skill to add new products, update prices, change featured status, or create new categories while maintaining JSON integrity.
---

# Product Manager Skill

This skill provides a structured workflow for managing the `products.json` file located in `src/data/products.json`.

## Core Responsibilities

1. **Add/Update Products**: Insert new items or update existing ones with fresh data from Amazon links.
2. **Category Management**: Create or rename product categories.
3. **Data Integrity**: Ensure the JSON structure remains valid and follows the defined schema.
4. **Consistency**: Keep the Home Page (featured products) and Reviews Page synced.

## Workflow

### 1. Researching Product Data
Always use `web_fetch` or `google_web_search` to get accurate:
- Official name and current price.
- Main product image URL from Amazon.
- Pros, cons, and technical specifications.

### 2. Updating JSON
- Load the current `src/data/products.json`.
- Refer to [schema.md](references/schema.md) for field definitions.
- When adding products, always preserve existing items unless explicitly asked to remove them.
- If a product is a "best seller," consider setting `"featured": true`.

### 3. Validating Changes
- After updating the file, perform a trial parse of the JSON to ensure no syntax errors were introduced.
- Verify that the `slug` in `categories` exactly matches the key in the `products` object.
- Verify that the `icon` is a valid Lucide icon name.

## Helpful Tips
- **Image URLs**: Look for `m.media-amazon.com` links for the highest quality.
- **Icon Mapping**:
  - Beauty -> `Sparkles`
  - Tech -> `Laptop`
  - Phones -> `Smartphone`
  - Games -> `Gamepad2`
  - Home -> `Home`
- **Descriptions**: Keep the `description` field (used for Home Page cards) under 80 characters for better UI fit.
