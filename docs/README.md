# Design sources

| File | What it is | Edit / render |
|---|---|---|
| `diagrams/sitemap.mmd` | Sitemap (Mermaid flowchart) | `npx @mermaid-js/mermaid-cli -i diagrams/sitemap.mmd -o img/sitemap.png` |
| `diagrams/sequence_contact_form.mmd` | Sequence diagram: language switch + contact form | same command with this file |
| `diagrams/class_components.mmd` | Class / component diagram of pages and JS modules | same command with this file |
| `diagrams/wireframes.svg` | Low-fidelity wireframes W-01…W-05 (desktop and mobile) | any SVG editor; `rsvg-convert -w 1800 diagrams/wireframes.svg -o img/wireframes.png` |
| `img/*.png` | Rendered versions used in the report | generated from the sources above |

Mermaid is MIT-licensed; the diagrams themselves are part of this project (MIT).
