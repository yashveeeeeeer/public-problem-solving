# Public Problem Solving

A shared frontend for connecting public problems, projects, research, and open data. Starting with air quality, with room to grow into other public problems.

This is a small foundation: a homepage and two editable catalogs. Data stays in its source repositories; the site currently links to sources rather than importing their datasets.

## Philosophy

Our [philosophical backbone](docs/philosophy.md) sets out the principles behind the project: public agency, shared knowledge, cooperation, and learning through action.

## Structure

```text
index.html          Homepage and navigation
src/main.js         Catalog rendering and project-to-source links
src/styles.css      Shared styles
data/projects.json  Our projects (empty until the first is added)
data/sources.json   Public repositories and data references
docs/philosophy.md  The project's philosophical backbone
```

## Add a project or source

Add an entry to the matching JSON array with `id`, `name`, `description`, `url`, and `topics` (an array of strings). Use a unique lowercase, hyphenated ID and an HTTPS URL. Projects can also include `sourceIds`, an array of IDs from `sources.json`, to link related data sources.

Start with a small, useful contribution. Open an issue to discuss a public problem, or a pull request to add a project, source, or frontend improvement. Keep sources traceable and methods documented. Check each source's own license before reusing its data or code.

The working name and structure can evolve as projects grow. Code in this repository is [MIT licensed](LICENSE); linked resources retain their own licenses.
