# ShiftLog website

GitHub Pages serves the main branch from the root of the support repository. All product pages and worked examples are static HTML.

- Five product pages use English at the root and Traditional Chinese, Japanese, Korean and German at zh-tw.html, ja.html, ko.html and de.html.
- Each language has a rotating-shift calculator (2 on / 2 off, 4 on / 2 off, 4 on / 4 off) and an overnight-hours calculator. The schedule link stores only the date, cycle day and pattern in the fragment. Older links without a pattern still use 2 on / 2 off.
- sitemap.xml and its plain-text mirror sitemap.txt list all 15 canonical pages. Keep language links reciprocal within each set of five. The homepage still handles old language queries and support and privacy pages still use the lang parameter.
- Store links and Smart App Banners keep the shiftlog_web campaign. The calculators run locally without analytics scripts, cookies or server-side storage.
