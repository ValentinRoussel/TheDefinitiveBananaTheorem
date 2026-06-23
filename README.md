# The Banana Theorem — Version 3

An English, responsive educational website inspired by the supplied visual mockups.

## Open the website

Open `index.html` directly in a modern browser.

## Add a PDF automatically

Place it in:

```text
documents/<domain>/<level>/<type>/<filename>.pdf
```

Example:

```text
documents/geometry/L1/worksheet/worksheet-01-squares.pdf
```

Then run `npm run catalog`, or let the included GitHub Action do it after
each push. On GitHub, enable **Settings → Actions → General → Workflow
permissions → Read and write permissions** once.

## Included

- Home manifesto in English
- Responsive Home, Bananas and Orchard pages
- Search, filtering and sorting
- Locally generated demonstration PDFs
- Legal Notice and Privacy pages
- LinkedIn contact link
- Transparent hero illustration for seamless integration with the page background
- Extended applied mathematics catalogue
- Music, Movies and Others collections in the Orchard
- Inspiration credit to *Mathematica* by David Bessis
- Folder-driven automatic PDF catalogue

All original website content is attributed to Valentin ROUSSEL and intentionally shared for broad reuse.

## Publication

The repository includes a GitHub Pages workflow. Every push to `main`
publishes the website automatically.

After creating the GitHub repository, select **Settings → Pages → Source →
GitHub Actions**. The deployed address will then be shown in the workflow
summary and in the repository’s Deployments section.
