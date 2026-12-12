# Abdul Rehman, HSE Officer portfolio + field notes

Astro site. It uses the parent folder's `node_modules`.

```bash
# from "claude site Design"
npx astro dev --root abdul-rehman-hse --port 4332
npx astro build --root abdul-rehman-hse                        # output in abdul-rehman-hse/dist
SITE_URL=https://your-domain npx astro build --root abdul-rehman-hse   # adds canonical URLs + sitemap
```

## Where things live

- `src/pages/index.astro`: the homepage (hero, experience, certifications, skills, contact).
- `src/content/blog/*.md`: one file per post. The file name becomes the URL (`/blog/<file-name>/`).
- `src/pages/blog/`: the blog list and the article template.
- `src/layouts/Base.astro`: head, nav, footer and shared scripts.
- `public/assets/`: the CV PDF, the portrait and the blog photos (Unsplash License; each one is credited on the page).
- `GEO-ANALYSIS.md`: AI-search readiness report and remaining tasks.
- `archive/`: the old single-file HTML version.

## Adding a post

1. Copy an existing `.md` file in `src/content/blog/`. Change the frontmatter (title, description, date, category, field, readTime, order, cover, sources).
2. Start with a plain one-line definition. Write headings as questions. List every source you used.
3. Avoid the patterns in Wikipedia's "Signs of AI writing" guide: rule-of-three flourishes, "not X but Y" lines, bold "Label:" lists, "In summary" endings, curly quotes and puffed-up words.
