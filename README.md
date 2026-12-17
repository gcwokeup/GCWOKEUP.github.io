# gcwokeup.com

Gino Capio's personal site: one page with skills and contact links. Built with Jekyll and hosted on GitHub Pages.

- `index.markdown` is the page.
- `_layouts/default.html` is the header, footer and `<head>`.
- `_includes/dancer.svg` is the dancer and his laptop. Each pose is a set of joint angles in `assets/css/style.scss`.
- `assets/css/style.scss` is the styling. Light mode is awake, dark mode is asleep.
- `assets/js/site.js` runs the light and dark mode button and the dancer's moves.

## Run it locally

```bash
bundle install
bundle exec jekyll serve
```

Then open <http://127.0.0.1:4000>.

## Publish

Pushing to `main` publishes the site.
