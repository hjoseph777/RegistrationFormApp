## Lab2Mobile – Registration Form (Expo) Project

## Project Metadata
- Author: Harry Joseph
- Created: 2025-09-23
- Platform: Expo (React Native + TypeScript + Expo Router)
- Package Manager: npm
- Minimum React Native version (from scaffold): 0.81.x
- Routing: File‑based via `expo-router`

## Overview
Lab2Mobile focuses on building and simplifying a reusable registration form component. It demonstrates a single `useState` object (`formData`) plus a conditional “Stored Information” display block.

## Important: Where your form code lives
- The form component is in `components/registration-form.tsx` and uses a single React `useState` hook to manage `{ name, email, password }`.


## Project Explorer
An interactive, click on collapsible view of the codebase. Click file names to open them.

<details open>
   <summary><strong>app/ – Routes & Navigation</strong></summary>

   - 📁 <strong>app</strong>
      - 📄 [`_layout.tsx`](app/_layout.tsx) – Root stack layout (provides modal + tabs context)
      - 📄 [`modal.tsx`](app/modal.tsx) – Example modal screen
      - 📁 <strong>(tabs)</strong>
         - 📄 [`_layout.tsx`](app/(tabs)/_layout.tsx) – Bottom tab navigator config
         - 🏠 [`index.tsx`](app/(tabs)/index.tsx) – Home/tab screen embedding `RegistrationForm`
         - 🔍 [`explore.tsx`](app/(tabs)/explore.tsx) – Explore screen
</details>

<details>
   <summary><strong>components/ – Reusable UI</strong></summary>

   - 📁 <strong>components</strong>
   - ️ [`parallax-scroll-view.tsx`](components/parallax-scroll-view.tsx) – Parallax header wrapper
   - 📝 [`registration-form.tsx`](components/registration-form.tsx) – Simplified registration form (single state object + display)
   - ✨ [`themed-text.tsx`](components/themed-text.tsx) – Theme aware text
      - 🎨 [`themed-view.tsx`](components/themed-view.tsx) – Theme aware container
      - 🔔 [`haptic-tab.tsx`](components/haptic-tab.tsx) – Haptic feedback for tabs
      - 🔗 [`external-link.tsx`](components/external-link.tsx) – External URL opener
      - 📁 ui
         - 📂 [`collapsible.tsx`](components/ui/collapsible.tsx) – Expand/collapse content region
         - 🧩 [`icon-symbol.tsx`](components/ui/icon-symbol.tsx) – Generic platform icon
         - 🧩 [`icon-symbol.ios.tsx`](components/ui/icon-symbol.ios.tsx) – iOS variant icon
</details>

<details>
   <summary><strong>constants/ & hooks/ – Theming & Utilities</strong></summary>

   - 🎛️ [`constants/theme.ts`](constants/theme.ts) – Theme tokens & palette
   - 🧵 Hooks:
      - [`hooks/use-color-scheme.ts`](hooks/use-color-scheme.ts) – Native color scheme
      - [`hooks/use-color-scheme.web.ts`](hooks/use-color-scheme.web.ts) – Web override
      - [`hooks/use-theme-color.ts`](hooks/use-theme-color.ts) – Resolve themed colors
</details>

<details>
   <summary><strong>Assets & Scripts</strong></summary>

   - 🖼️ `assets/images/` – Icons, splash, logos
   - 🛠️ [`scripts/reset-project.js`](scripts/reset-project.js) – Reset scaffold helper
</details>

<details>
   <summary><strong>Config & Meta</strong></summary>

   - ⚙️ [`app.json`](app.json) – Expo configuration (name, icons, splash)
   - 📦 [`package.json`](package.json) – Dependencies & scripts
   - 🧪 [`tsconfig.json`](tsconfig.json) – TypeScript compiler options
   - 🔍 [`eslint.config.js`](eslint.config.js) – Lint rules
   - 📝 [`README.md`](README.md) – Documentation (this file)
</details>

## File structure

```text
RegistrationFormApp
├── 📁 app/                          # Route definitions (file-based routing)
│   ├── 🧭 _layout.tsx               # Root layout (stack + modal host)
│   ├── 🪟 modal.tsx                 # Modal screen example
│   └── 🗂️ (tabs)/                   # Group (not in URL) for tab routes
│       ├── 🧭 _layout.tsx           # Bottom tab navigator config
│       ├── 🏠 index.tsx             # Home screen embedding form
│       └── 🔍 explore.tsx           # Explore screen placeholder
│
├── 📁 components/                   # Reusable UI & form component
│   ├── 👋 hello-wave.tsx            # Animated wave / greeting
│   ├── 🖼️ parallax-scroll-view.tsx  # Parallax scroll wrapper
│   ├── 📝 registration-form.tsx     # Simplified registration form
│   ├─  ✨ themed-text.tsx           # Theme aware <Text>
│   ├── 🎨 themed-view.tsx           # Theme aware <View>
│   ├── 🔔 haptic-tab.tsx            # Haptic feedback tab item
│   ├── 🔗 external-link.tsx         # External link component
│   └── 📁 ui/                       # Lower-level UI helpers
│       ├── 📂 collapsible.tsx       # Expand / collapse container
│       ├── 🧩 icon-symbol.tsx       # Generic icon symbol
│       └── 🧩 icon-symbol.ios.tsx   # iOS specific icon variant
│
├── 📁 constants/
│   └── 🎛️ theme.ts                 # Color palette & tokens
│
├── 📁 hooks/                        # Hooks for theme & color scheme
│   ├── 🌗 use-color-scheme.ts       # Native color scheme detection
│   ├── 🌐 use-color-scheme.web.ts   # Web override implementation
│   └── 🎛️ use-theme-color.ts        # Themed color resolver
│
├── 📁 assets/
│   └── 🖼️ images/                   # Icons, splash, logos
│
├── 📁 docs/
│   └── 🖼️ screenshots/              # Project screenshots for README
│
├── 📁 scripts/
│   └── 🛠️ reset-project.js          # Reset scaffold utility
│
├── ⚙️ app.json                      # Expo configuration (name, icons)
├── 📦 package.json                  # Dependencies & scripts
├── 🧾 tsconfig.json                 # TypeScript compiler options
├── 🔍 eslint.config.js              # Lint rules
└── 📝 README.md                     # Documentation (this file)
```

### Quick Code Reference
| Icon | Type | Path | Purpose |
|------|------|------|---------|
| 🧭 | Layout | [`app/_layout.tsx`](app/_layout.tsx) | Root navigation (stack + modal) |
| 🪟 | Modal | [`app/modal.tsx`](app/modal.tsx) | Example modal screen |
| 🧭 | Layout | [`app/(tabs)/_layout.tsx`](app/(tabs)/_layout.tsx) | Bottom tab navigator setup |
| 🏠 | Screen | [`app/(tabs)/index.tsx`](app/(tabs)/index.tsx) | Home screen (form container) |
| 🔍 | Screen | [`app/(tabs)/explore.tsx`](app/(tabs)/explore.tsx) | Explore placeholder |
| 📝 | Form | [`components/registration-form.tsx`](components/registration-form.tsx) | Simplified registration form |
| 🎛️ | Theme | [`constants/theme.ts`](constants/theme.ts) | Theme palette & tokens |
| 🎛️ | Hook | [`hooks/use-theme-color.ts`](hooks/use-theme-color.ts) | Themed color resolver |
| 🌗 | Hook | [`hooks/use-color-scheme.ts`](hooks/use-color-scheme.ts) | Native color scheme |
| 🌐 | Hook | [`hooks/use-color-scheme.web.ts`](hooks/use-color-scheme.web.ts) | Web color scheme override |
| 🖼️ | UI | [`components/parallax-scroll-view.tsx`](components/parallax-scroll-view.tsx) | Parallax scroll wrapper |
| ✨ | UI | [`components/themed-text.tsx`](components/themed-text.tsx) | Theme aware text |
| 🎨 | UI | [`components/themed-view.tsx`](components/themed-view.tsx) | Theme aware view |
| 🔔 | UI | [`components/haptic-tab.tsx`](components/haptic-tab.tsx) | Haptic tab item |
| 🔗 | UI | [`components/external-link.tsx`](components/external-link.tsx) | External link component |
| 📂 | Utility | [`components/ui/collapsible.tsx`](components/ui/collapsible.tsx) | Collapsible container |
| 🧩 | UI | [`components/ui/icon-symbol.tsx`](components/ui/icon-symbol.tsx) | Generic icon symbol |
| 🧩 | UI | [`components/ui/icon-symbol.ios.tsx`](components/ui/icon-symbol.ios.tsx) | iOS icon variant |
| 🛠️ | Script | [`scripts/reset-project.js`](scripts/reset-project.js) | Reset scaffold script |
| ⚙️ | Config | [`app.json`](app.json) | Expo config |
| 📦 | Config | [`package.json`](package.json) | Dependencies & scripts |
| 🧾 | Config | [`tsconfig.json`](tsconfig.json) | TypeScript compiler config |
| 🔍 | Config | [`eslint.config.js`](eslint.config.js) | Lint rules |
| 📝 | Docs | [`README.md`](README.md) | Documentation |

## Screenshots
Store device screenshots in `docs/screenshots/`. For example, after saving `docs/screenshots/android-home.png`, embed it here:

```markdown
![Android Home running app](docs/screenshots/android-home.png)
```

Live screenshot (rendered smaller):

<img src="screenshot.png" alt="App running on Android" width="400" />

Tips:
- Use PNG for clarity; keep width under ~1200px for GitHub.
- If the image looks too large in the README, add a smaller variant (e.g., `android-home@800w.png`).

