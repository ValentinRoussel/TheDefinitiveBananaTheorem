# Adding a PDF to Bananas

Place each PDF in this structure:

```text
documents/<domain>/<level>/<type>/<filename>.pdf
```

Example:

```text
documents/geometry/L1/worksheet/worksheet-01-squares.pdf
```

Then run:

```bash
npm run catalog
```

The page automatically determines the section, title, level, type, page
count and real download link.

If this site is the root of a GitHub repository, the included workflow runs
the command automatically. Enable **Settings → Actions → General → Workflow
permissions → Read and write permissions** once.

Supported domains:

- `linear-algebra`
- `analysis`
- `geometry`
- `algebra`
- `probability-and-statistics`
- `numerical-analysis`
- `optimization`
- `signal-theory`
- `mathematical-modeling`
- `information-theory`
- `discrete-mathematics`
- `differential-equations`

Supported types: `course`, `worksheet`, `solutions`.
