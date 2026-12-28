# Third-party notices

Sepia builds on shadcn/ui (Radix Maia), Radix Primitives, Lucide and the open-source ecosystem below. The project is not affiliated with or endorsed by them. Upstream code, fonts and other materials retain their own licenses. The original software implementation is licensed separately in [LICENSE](LICENSE); see [content and identity scope](LICENSE-CONTENT.md).

## Source-derived components and icon notices

The following full notices are copied from the installed packages, without changing their copyright statements. shadcn/ui attribution covers the adapted component source, not only the CLI dependency. Radix and Lucide/Feather notices also cover relevant upstream material in the experience.

### shadcn/ui

Upstream: https://github.com/shadcn-ui/ui/blob/main/LICENSE.md

```text
MIT License

Copyright (c) 2023 shadcn

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### Radix Primitives

Upstream: https://github.com/radix-ui/primitives/blob/main/LICENSE

```text
MIT License

Copyright (c) 2022 WorkOS

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### Lucide / Feather

Upstream: https://github.com/lucide-icons/lucide/blob/main/LICENSE

```text
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Bundled fonts

The four fonts are distributed under SIL Open Font License 1.1. Their complete notices are preserved with the binaries:

- [Atkinson Hyperlegible Next](app/fonts/OFL-AtkinsonHyperlegibleNext.txt)
- [Atkinson Hyperlegible Mono](app/fonts/OFL-AtkinsonHyperlegibleMono.txt)
- [Inter](app/fonts/OFL-Inter.txt)
- [Geist Mono](app/fonts/OFL-GeistMono.txt)

## Direct dependencies

The following inventory records the installed package versions and their declared package metadata licenses. Dependencies are obtained using the lockfile; their original license and notice files must be retained when redistributed. This table is not a replacement for package license terms or a complete transitive dependency inventory.

| Package | Installed version | Declared license | Use |
| --- | --- | --- | --- |
| `class-variance-authority` | 0.7.1 | Apache-2.0 | Runtime |
| `cn` | 0.5.2 | MIT | Runtime |
| `lucide-react` | 1.86.0 | ISC | Runtime |
| `next` | 16.4.6 | MIT | Runtime |
| `next-themes` | 0.4.6 | MIT | Runtime |
| `radix-ui` | 1.8.1 | MIT | Runtime |
| `react` | 19.3.1 | MIT | Runtime |
| `react-dom` | 19.3.1 | MIT | Runtime |
| `shadcn` | 4.23.1 | MIT | Runtime |
| `tw-animate-css` | 1.4.0 | MIT | Runtime |
| `@axe-core/playwright` | 4.14.1 | MPL-2.0 | Development |
| `@playwright/test` | 1.65.2 | Apache-2.0 | Development |
| `@tailwindcss/postcss` | 4.3.5 | MIT | Development |
| `@types/node` | 20.19.43 | MIT | Development |
| `@types/react` | 19.3.3 | MIT | Development |
| `@types/react-dom` | 19.3.0 | MIT | Development |
| `eslint` | 9.39.5 | MIT | Development |
| `eslint-config-next` | 16.4.6 | MIT | Development |
| `prettier` | 3.10.1 | MIT | Development |
| `prettier-plugin-tailwindcss` | 0.8.1 | MIT | Development |
| `tailwindcss` | 4.3.5 | MIT | Development |
| `typescript` | 5.9.3 | Apache-2.0 | Development |

The repository does not include installed node_modules or production build artifacts. When distributing builds or packages, review the actual bundled dependencies and include their applicable notices. Research citations and other referenced materials retain their original terms; citation alone does not grant redistribution rights.

## Installed runtime graph spot-check

A local walk of installed runtime dependency and available peer/optional package metadata identified 325 package instances; no required dependency reference was unresolved in that walk. Metadata also included BlueOak-1.0.0, CC-BY-4.0 (caniuse-lite), and LGPL-3.0-or-later (@img/sharp-libvips-linux-x64, 1.3.5). The latter package's README identifies further native-library licenses. These are upstream materials, not covered by Sepia's MIT or content licenses.

This was a metadata check of the installed Linux tree, not an audit of every package text, platform-specific binary, client bundle or production deployment. The standard pnpm license inventory could not complete because of a missing local package-store index. Review actual redistributed artifacts and their corresponding upstream notices and obligations before distributing builds, and recheck the deployed bundle at the release gate.
