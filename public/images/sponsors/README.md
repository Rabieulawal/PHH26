# Sponsor logos

Put sponsor logo files in this folder. Use SVG, PNG, JPG, WebP, or AVIF files, then add one row for each sponsor in `src/sponsors.tsv`.

The TSV columns are `name`, `image`, `link`, `width_px`, `height_px`, and `role`. Keep the header row, and put each sponsor on its own tab-separated line. You can edit the file in a plain text editor or a spreadsheet app. Lines beginning with `#` are examples or notes and are ignored.

Example row:

```text
Example sponsor	example-logo.svg	https://example.org	240	96	Infrastructure sponsor
```

The image value is the filename in this folder. Leave `link` blank for a logo without a link. The pixel values set the logo's maximum display box; logos stay contained within their responsive card. The role appears below the logo.
