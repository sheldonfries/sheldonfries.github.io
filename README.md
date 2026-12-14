# sheldonfries.com

Source for my [personal website](https://sheldonfries.com): a one-page résumé-style home page plus a small blog of research write-ups.

It's a [Jekyll](https://jekyllrb.com/) site hosted on [GitHub Pages](https://pages.github.com/). GitHub builds it on every push to `master`, so nothing needs to be installed to publish changes.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | Home page |
| `blog/index.html` | Blog index (lists everything in `_posts/`) |
| `_posts/` | Published posts, in Markdown |
| `_hidden_posts/` | Old posts kept for reference; not published |
| `_layouts/` | `default` (page shell) and `post` |
| `_includes/` | Shared head, top bar, footer, icon sprite and the home page map |
| `css/site.css` | All styles, including light/dark themes |
| `assets/site.js` | Theme toggle and the sticky section index |
| `fonts/` | Self-hosted Source Serif 4 and Source Sans 3 (SIL Open Font License) |

## Writing a post

Add a Markdown file to `_posts/` named `YYYY-M-D-Title-Of-Post.md`, with front matter like:

```yaml
---
layout: post
title: Title of the post
kind: Research
authors: Sheldon Fries, Co-Author
description: One-line summary shown on the blog index and in search results.
---
```

`kind`, `authors` and `description` are optional. Top-level `#` headings become the post's contents list. The post is published at `/blog/Title-Of-Post/`.

## Running locally (optional)

With Ruby installed:

```sh
bundle install
bundle exec jekyll serve
```

Or with Docker, without installing Ruby:

```sh
docker run --rm -it -p 4000:4000 -v "$PWD":/srv/jekyll jekyll/jekyll jekyll serve
```

Then open http://localhost:4000.

## Credits

Icons from [Font Awesome Free](https://fontawesome.com/license/free) (CC BY 4.0). Map data from [Natural Earth](https://www.naturalearthdata.com/) (public domain).
