# Portfolio Projects

Edit project metadata in **`src/content/projects.json`**. No code changes needed to add or update projects.

## Update a project

1. Open `src/content/projects.json`
2. Edit any field (name, results, tags, links, etc.)
3. Save — the site picks up changes on refresh in dev mode

## Add a real project image

1. Add your image to `public/projects/` (e.g. `restaurant-group.jpg`)
2. Update the `image` field in `projects.json`:

```json
"image": "/projects/restaurant-group.jpg"
```

Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`, `.svg`

**Tip:** Keep the same filename as the project `slug` for consistency.

## Add a new project

Copy an existing entry in `projects.json`, change the `id`, `slug`, and fields, then add a matching image in `public/projects/`.

| Field | Description |
|-------|-------------|
| `slug` | URL-safe ID — also used as the image filename |
| `featured` | `true` for a full-width hero card |
| `image` | Path under `/public` (starts with `/projects/`) |
| `websiteLink` | Live site URL (optional) |
