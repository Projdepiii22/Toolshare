# ToolShare Design System

Source of truth: [`tailwind.config.js`](./tailwind.config.js) and [`src/index.css`](./src/index.css).

## Typography
- **Headings (`font-heading`)**: `"Space Grotesk", system-ui, sans-serif` (applied to `h1`–`h6` in `src/index.css`)
- **Body (`font-sans`)**: `"DM Sans", system-ui, sans-serif`

## Color Tokens

### Backgrounds & Surfaces
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `cream` | `#FDF8F2` | Default page canvas |
| `cream-soft` | `#FBF8F3` | Read cards & subtle surfaces |
| `cream-warm` | `#F7F1E9` | Footer background & warm bands |
| `sand` | `#F5F0EA` | Muted fills, inputs, hover surfaces |
| `sand-light` | `#F4EBE4` | Soft badge/icon fills |
| `sand-pill` | `#EFE7DC` | Pills & count badges |
| `sand-border` | `#EAE2D9` | Card & layout borders |
| `sand-divider` | `#E6DDD2` | Hairline dividers & rings |
| `sand-muted` | `#D5CCC2` | Disabled/secondary borders |
| `sand-hover` | `#DDD4CA` | Hover borders |
| `line` | `#F1EBE3` | Soft lines & subtle fills |
| `oat` | `#F5EFE7` | Warm light fills |
| `edge` | `#E9E0D3` | Card edges |
| `paper` | `#FAF6F0` | Paper-like panels |
| `linen` | `#F7F3ED` | Light linen surfaces |
| `parchment` | `#F2ECE3` | Parchment surfaces |
| `espresso` | `#241810` | Darkest brown (text on tan, dark bands) |

### Brand Accents & Earth Tones
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `tan` | `#D7C4A3` | Accent tan |
| `tan-light` | `#DFCDAF` | Owner earnings banner highlight |
| `tan-deep` | `#C8AE84` | Deep tan trim |
| `tan-text` | `#8C5E35` | Warm eyebrow / secondary action text |
| `tan-pale` | `#E5C9A3` | Pale tan highlights |
| `brown` | `#473328` | Secondary dark brown / hover |
| `brown-dark` | `#3D2B1F` | Primary CTAs, active tabs, logo tile |
| `brown-darker` | `#2E2017` | Primary CTA hover |
| `brown-band` | `#473528` | Dark editorial feature band |
| `coral` | `#DF6A42` | Rating stars & warm coral accents |
| `coral-soft` | `#F28B66` | Soft coral highlight |

### Text & Ink
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `ink` | `#2B211B` | Primary headings & ink |
| `ink-body` | `#5C4E44` | Standard body copy & nav links |
| `ink-muted` | `#7D7065` | Subtitles & metadata |
| `ink-subtle` | `#8C7F73` | Captions, timestamps, placeholders |

## Shadows
- `shadow-search`: `0 8px 30px rgba(43, 33, 27, 0.06)`
- `shadow-card`: `0 2px 10px rgba(43, 33, 27, 0.03)`
- `shadow-card-hover`: `0 10px 28px rgba(43, 33, 27, 0.07)`
- `shadow-hero`: `0 16px 40px rgba(43, 33, 27, 0.09)`
- `shadow-earn`: `0 14px 40px rgba(71, 53, 40, 0.09)`
- `shadow-panel`: `0 10px 30px rgba(43, 33, 27, 0.1)`
- `shadow-popover`: `0 20px 50px rgba(43, 33, 27, 0.14)`
- `shadow-float`: `0 20px 50px rgba(43, 33, 27, 0.08)`

## Layout & Patterns
- **Page container**: `max-w-[1200px] mx-auto px-4 lg:px-6`
- **Navbar**: Sticky top bar (`h-[70px]`), desktop navigation (`lg:flex`, collapses to mobile drawer `< 1024px`), shared notifications popover, and user avatar dropdown (`My Profile`, `Logout`).
- **Cards**: `bg-white rounded-2xl border border-sand-border shadow-card` (`rounded-xl` for compact cards like `ToolCard` and `NotificationCard`).
- **Media fallback**: `PlaceholderImage` renders a neutral warm fallback container when `/images/...` assets are not present on disk.
- **Form inputs & validation**: Inline error text (`text-red-600`) paired with `border-red-500` using React Hook Form + Zod.
