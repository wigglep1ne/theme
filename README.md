# wigglep1ne Hugo theme

Shared presentation for the `aboutme` and `blog` Hugo sites.

The theme contains the shared base, page and list layouts, navigation, metadata, analytics, CSS, JavaScript, and favicon files. Each site keeps its own homepage and section-specific layouts.

## Requirements

- Hugo 0.170.1 or newer
- Hugo Modules and Go 1.27 or newer

## Import

Add the pinned module to a site's `hugo.toml`:

```toml
[[module.imports]]
  path = "github.com/wigglep1ne/theme"
  version = "v0.1.2"
```

The site config provides its own title, author, description, social links, menus, and optional `brandURL`, Umami settings, and contact email.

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
