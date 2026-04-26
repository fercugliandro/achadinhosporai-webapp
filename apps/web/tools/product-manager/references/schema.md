# Products JSON Schema

The `products.json` file is the single source of truth for the Achadinhos por Aí website.

## File Structure

```json
{
  "categories": [
    {
      "name": "Display Name",
      "slug": "category-slug",
      "icon": "LucideIconName",
      "description": "Short description"
    }
  ],
  "products": {
    "category-slug": [
      {
        "name": "Full Product Name",
        "price": "R$ 0.000,00",
        "rating": 4.5,
        "image": "https://m.media-amazon.com/images/I/...",
        "featured": true,
        "description": "Short home page description",
        "pros": ["Pro 1", "Pro 2"],
        "cons": ["Con 1", "Con 2"],
        "specs": ["Spec 1", "Spec 2"],
        "amazonLink": "Full Amazon URL"
      }
    ]
  }
}
```

## Field Guidelines

- **rating**: Decimal between 0 and 5.
- **featured**: Boolean. Items with `true` appear on the Home Page.
- **icon**: Must match a valid Lucide React icon name (e.g., `Smartphone`, `Sparkles`, `Laptop`, `Gamepad2`).
- **slug**: Must be lowercase, no spaces, and match the key in the `products` object.
- **amazonLink**: Always use the full URL if possible for later shortening.
