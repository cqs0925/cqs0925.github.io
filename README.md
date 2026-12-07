# cqs0925.github.io

Qiushuo Cheng's academic website, built with [Jekyll](https://jekyllrb.com/)
and a custom responsive design. Published with GitHub Pages.

## Run locally

```sh
bundle install
bundle exec jekyll serve
```

Then open <http://localhost:4000>.

## Update content

- Edit the biography in [index.html](./index.html) and profile details in
  [_config.yml](./_config.yml). Keep `description`, `job_title`, and
  `affiliation` current: they also supply search metadata and structured data.
- Add publications to [_data/papers.yml](./_data/papers.yml), oldest first.
  The page groups every paper by `year`, with the newest year first and
  entries in reverse order within each year, without topic filtering.
  The year selection bar is generated from the publication data. It selects
  the newest year by default and shows one year at a time, without repeating
  the selected year's heading; all papers stay readable when JavaScript is
  disabled.
  Set `venue` to the full conference or journal name. For conferences, set
  `venue_abbr` to show the abbreviation in parentheses; only the abbreviation
  is bold. Journal names remain bold.
  Store the publication year separately in `year`, displayed in normal weight.
  Use optional `venue_note` for text such as `(IF = 7.8)`, and optional `links`
  for resources such as code or data.
- Set `image` to a PNG or animated GIF in
  [assets/images/papers/](./assets/images/papers/). On desktop, media occupy
  the left 50% and paper details the right 50%; on mobile, media appear above
  the details. A thin line separates publications. Include `image_width` and `image_height` for the original
  dimensions. Demos adapt to the screen width. Set `show_demo: false` to hide
  an entry's media while preserving its source files and image metadata;
  the ICPR entry currently uses this setting. Figure PDF links are not shown.
- Adjust the design in [assets/css/site.css](./assets/css/site.css).
  The Alegreya font is hosted in [assets/fonts/](./assets/fonts/), with regular
  and bold weights and its Open Font License. The previous Source Sans 3 font
  is retained. [profile-full.jpg](./assets/images/profile-full.jpg) is an
  uncropped preview of the original photo in
  [personal.pdf](./assets/images/personal.pdf),
  displayed at its original aspect ratio. The previous
  square [profile.jpg](./assets/images/profile.jpg) is retained for social
  previews. All publications remain readable when JavaScript is disabled.

Build with `bundle exec jekyll build` before publishing changes to `main`.

## Google Search

- [robots.txt](./robots.txt) allows crawling and points to the single-page
  [sitemap.xml](./sitemap.xml). The sitemap contains only the canonical homepage.
- `google_site_verification` in [_config.yml](./_config.yml) is the public
  verification token for the owner's Search Console account. Keep it in the
  deployed homepage after verification.
- After publishing, verify the `https://cqs0925.github.io/` URL-prefix property
  in Google Search Console, submit `sitemap.xml`, and inspect the homepage URL.
  Use Request indexing after confirming that the live page is accessible.
  The site must be deployed before Google can see local changes; submitting
  a sitemap or an indexing request does not guarantee inclusion or ranking.
- Restart `jekyll serve` or `jekyll build --watch` after editing `_config.yml`.
