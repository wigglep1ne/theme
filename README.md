# wigglep1ne Hugo theme

Shared presentation for the `aboutme` and `blog` Hugo sites.

The theme contains shared home, contact, page, post, taxonomy, and section layouts; content archetypes; navigation; metadata; analytics; CSS; JavaScript; and favicon files. Sites provide their content and configure layout behavior in Hugo configuration.

## Requirements

- Hugo 0.170.1 or newer
- Hugo Modules and Go 1.27 or newer

## Import

Add the pinned module to a site's `hugo.toml`:

```toml
[[module.imports]]
  path = "github.com/wigglep1ne/theme"
  version = "v0.1.3"
```

Each site config provides its title, author, description, social links, menus, and layout options. A profile home can set `params.home.layout = "profile"` and `params.home.links`; a blog can set `params.home.layout = "posts"`, `params.blog.section`, pagination, search, and taxonomy options. A contact page reads its endpoint, fields, public-key URL, and encryption options from `params.contact`, including the OpenPGP library URL and integrity value.

The theme includes English interface text in `i18n/en.toml`. Sites can override those labels by defining the same translation IDs in their own `i18n` directory.

Add a root page at `content/contact.md` to use the theme contact layout. Hugo resolves the theme's `default` and `posts` archetypes when a project does not provide its own archetype.

The theme is licensed under GPL-3.0-only; see [LICENSE.txt](LICENSE.txt).

## Local development

When the site and theme repositories are checked out as sibling directories, point Hugo at the local theme source:

```sh
HUGO_MODULE_REPLACEMENTS="github.com/wigglep1ne/theme -> ../theme" hugo server
```

Cloudflare builds use the pinned public module version and do not need the sibling checkout.

## Obfuscation command

The module includes a command for obfuscating generated HTML, CSS, and JavaScript assets:

```sh
go run ./cmd/obfuscate -verbose ./public
```
