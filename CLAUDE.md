# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Statamic 5** project running on **Laravel 12**. Statamic is a flat-first, Laravel + Git powered CMS. Content is stored as YAML/Markdown files in the `content/` directory rather than a traditional database (though an Eloquent driver is available).

## Development Commands

### Full Development Stack
```bash
composer dev      # Runs: artisan serve, queue:listen, pail logs, and vite dev concurrently
```

### Individual Services
```bash
php artisan serve           # Start Laravel development server
php artisan queue:listen    # Start queue worker
php artisan pail            # Tail logs
npm run dev                 # Start Vite dev server with hot-reload
npm run build               # Build assets for production
```

### Testing
```bash
composer test        # Run PHPUnit tests
php artisan test     # Alternative test runner
```

### Statamic CLI (via `php please`)
```bash
php please make:addon           # Generate a new addon
php please multisite            # Enable multi-site support
php please statamic:install     # Install Statamic
```

### Laravel Artisan
```bash
php artisan migrate --force     # Run database migrations
php artisan cache:clear         # Clear application cache
php artisan view:clear          # Clear compiled views
php artisan config:clear        # Clear configuration cache
```

## Architecture

### Content Structure (Flat-File)

- **`content/collections/`** - Entry content (Markdown with YAML frontmatter)
- **`content/taxonomies/`** - Taxonomy terms
- **`content/globals/`** - Global variables/sets
- **`content/assets/`** - Asset container definitions
- **`content/trees/`** - Structure/navigation trees
- **`content/navigation/`** - Navigation definitions

### Blueprints & Fieldsets

- **`resources/blueprints/`** - YAML schemas defining content structure for collections, taxonomies, assets, and users
- **`resources/fieldsets/`** - Reusable field groupings (YAML)

When creating new content types, define blueprints first in `resources/blueprints/`. Content entries reference their blueprint via the `blueprint` key in frontmatter.

### Templates (Antlers)

- **`resources/views/`** - Antlers templates (`.antlers.html` extension)
- **Layout** defined in `config/statamic/system.php` as `layout` (defaults to `layout.antlers.html`)
- Templates use `{{ template_content }}` tag to inject content

Content entries specify their template via the `template` key in frontmatter.

### Routes

Statamic routes are auto-generated based on collection configurations. Manual routes are defined in `routes/web.php` using `Route::statamic()`.

### Frontend Assets

- **Input**: `resources/css/site.css`, `resources/js/site.js`
- **Build tool**: Vite with Laravel plugin
- **CSS Framework**: Tailwind CSS v4 (using Vite plugin)
- **Output**: `public/build/` (hashed, versioned assets)

Use `{{ vite src="..." }}` Antlers tag to reference assets.

### CP (Control Panel) Customization

- **`resources/js/cp.js`** - CP-specific JavaScript
- **`resources/css/cp.css`** - CP-specific styles
- **`resources/js/components/`** - Custom Vue components (e.g., custom fieldtypes)

### Configuration

- **`config/statamic/`** - All Statamic-specific settings
- Key configs:
  - `system.php` - Core settings (addons path, blueprints path, layout, etc.)
  - `cp.php` - Control Panel configuration
  - `eloquent-driver.php` - Database driver configuration (if using DB instead of flat-files)
  - `ssg.php` - Static Site Generation settings

## Static Site Generation (SSG)

The project includes `statamic/ssg` for generating static HTML exports. Configure via `config/statamic/ssg.php`.

## Multi-Site

Multi-site support exists but is disabled (`multisite => false` in `config/statamic/system.php`). Enable via `php please multisite`.

## Important Notes

- Statamic uses Antlers templating language, not Blade (though Blade is available for Laravel components)
- Content is version-controlled via Git (`.md` files in `content/`)
- The Control Panel is at `/cp` - default admin user is created via `php artisan statamic:install`
- Blueprints define the schema - content entries must conform to their assigned blueprint
- When modifying blueprints, clear the cache: `php artisan cache:clear`
