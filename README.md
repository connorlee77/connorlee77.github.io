# Connor Lee — Personal Academic Website

Source for [connorlee77.github.io](https://connorlee77.github.io/), built with Jekyll (originally based on [al-folio](https://github.com/alshedivat/al-folio)).

## Local Development

```bash
export PATH="/opt/homebrew/opt/ruby@3.2/bin:$PATH"
bundle install
bundle exec jekyll serve --livereload
```

Site runs at `http://127.0.0.1:4000/`. Pushing to `master` automatically builds and deploys via GitHub Actions.
