## BlockNote Mendix Pluggable Widget
[BlockNote](https://github.com/TypeCellOS/BlockNote) 📒 is an "open source Block-Based React rich text editor. Easily add a modern text editing experience to your app.". **All credits for the library go to [BlockNote](https://github.com/TypeCellOS/BlockNote)'s contributors.**

The Block Note is used by [Docs](https://docs.numerique.gouv.fr/login/), a joint effort from the French 🇫🇷 and German 🇩🇪 governments, described as a way to "Collaborate and write in real time, without layout constraints". It is an alternative to Notion, Confluence, Google Docs, among others.

Now, [BlockNote](https://github.com/TypeCellOS/BlockNote) is available as a Mendix Widget 🚀, allowing you to bring the minimalistic, yet powerful editor to your Mendix Web applications.

<img alt="Mendix Pluggable Widget Block Note Logo" src="https://github.com/StoneworxNL/block-note-mendix/blob/main/images/logo.jpeg" width="65px"/>

## Requirements

| Widget version | Studio Pro / Mendix | React (supplied by Mendix) |
| --- | --- | --- |
| **3.x** | **11.10.0 or newer** | 19.2 |
| 2.4.x | 10.x and 11.x | 18.2 / 19 |

-   **3.x requires Studio Pro 11.10.0 or newer.** It uses Mantine 9, which needs React 19.2, and Mendix ships React 19.2
    from Studio Pro 11.10.0 onwards. Studio Pro 11.12.5 and 11.12.6 have been verified.
-   **On Mendix 10, stay on 2.4.x.** Mendix 10 ships React 18, which 3.x does not support. Use the
    [V2.4.0 release](https://github.com/StoneworxNL/block-note-mendix/releases/tag/V2.4.0).

## Features
Mendix pluggable widget where you can simply add an editor to your web application.
From [BlockNote (Github README), ](https://github.com/TypeCellOS/BlockNote)we can see all of the features and components provided by the editor. Some of them are:

*   Animations;

*   Helpful Placeholders;

*   Drag and Drop Blocks;

*   Nesting / indentation with tab and shift+tab;

*   Slash (/) menu;

*   Format menu;

*   Ctrl+Z, Ctrl+Y to undo and redo, respectively;

*   Editable and View-only modes;

*   Right-to-left writing (Arabic, Hebrew, Persian, Urdu): set **Text direction** to *Right to left*, or leave it on
    *Auto* to follow the page's own direction. Menus, the drag handle and table handles open on the correct side;

*   Paste from Word, Excel and Google Sheets, keeping tables, lists and formatting;

*   Accessible lists and indentation: screen readers hear list position and Tab / Shift+Tab nesting;

*   Resizable/responsive;

*   Option to preload and save content (JSON);

*   Customize scss. The editor is wrapped by the css classes below:

    *   .blocknote-mendix-wrapper
    *   .blocknote-mx-dark (for dark mode only)


### Light
![Light Mode](https://github.com/StoneworxNL/block-note-mendix/blob/main/images/lightmodedemo.png)
![Light Mode (full-page)](https://github.com/StoneworxNL/block-note-mendix/blob/main/images/fullscreendemo.png)

### Dark
![Dark Mode](https://github.com/StoneworxNL/block-note-mendix/blob/main/images/darkmodedemo.png)

### View-only
![View-only Mode](https://github.com/StoneworxNL/block-note-mendix/blob/main/images/viewmodedemo.png)

## Usage
1. Create a database entity with a String attribute to store the document. Set the attribute length to **unlimited**: Mendix strings default to 200 characters, and a document is usually several kilobytes, so with the default the first save fails.
2. Add a dataview to a page and fetch the aforementioned configuration.
3. Inside the dataview, add the block-note widget.
4. Set it as editable (Yes) or Read-only (No), set the theme (light or dark), and add a Save action. There's also an attribute configuration, to load an initial configuration and save it afterwards.

![Usage in Mendix Studio Pro](https://github.com/StoneworxNL/block-note-mendix/blob/main/images/studioproconfig.png)


## Development

```bash
npm install
npm test      # jest, jsdom
npm run lint
npm run build
```

Unit tests live next to the code they cover, in `src/**/__tests__/*.spec.tsx`, and
run on every pull request via GitHub Actions.

Three things about the setup are worth knowing before changing it:

- **React is a peer dependency, `^19.2.0`.** The Mendix client supplies
  React at runtime and it is external in the bundle, so the widget never ships a
  copy. It is declared (rather than left out) because the test suite needs a real
  React to render against, and set to `^19.2.0` because that is what the Mendix
  client bundles from Studio Pro 11.10.0 onwards and what Mantine 9 requires. Do
  not move it into `devDependencies` or add `react`/`react-dom` to
  `overrides`/`resolutions`: the Pluggable Widgets Tools migration check scans
  those four fields and will interrupt `npm run lint` and `npm run build` with a
  prompt to "fix" it. (`@types/react` and `@types/react-dom` are in there on
  purpose, at the versions that check expects.)
  The Mendix client registers `react-dom` but not `react-dom/client`, and on
  React 19 `react-dom` no longer has `createRoot`. `rollup.config.mjs` maps
  `react-dom/client` to a shim that throws a clear error if that is ever needed.
  The widget does not call it today, and CI checks the bundle stays that way.
- **`@y/y` is pinned in `overrides`/`resolutions` but never installed.**
  `@blocknote/core` optionally peer-depends on `@y/y` for collaborative editing,
  which this widget does not use. Every published `@y/y` is a prerelease, and
  `@y/protocols` asks for `"*"`, which semver does not match against a
  prerelease-only package — so npm cannot resolve the chain and any `npm install`
  that re-resolves BlockNote fails with `ERESOLVE`. Naming a concrete version
  satisfies the check without pulling the collaboration packages into the tree.
  Removing the pin breaks `npm install` (though not `npm ci`, which works from
  the lockfile).
- **The editor is mocked in tests.** The CommonJS build of `@blocknote/core`
  expects a default export from `@tiptap/core` that Tiptap 3 does not provide, so
  it cannot be required under jest without experimental ESM mode. The tests cover
  the widget's own save/load state machine, not BlockNote itself.

## Demo project
- [Mendix app running on the cloud](https://block-note-demo-sandbox.mxapps.io/index.html?profile=Responsive)
- [Mendix demo scss (.scss)](https://github.com/StoneworxNL/block-note-mendix/blob/main/demo/demo.scss)

## Issues, suggestions and feature requests
Minor issue with the Code Block, where the code is all coloured black, so there's no colour to distinguish different parts of a code snippet.
We are working on improving it and adding features to make this widget more flexible for different purposes. Feel free to suggest new features to us and report issues.

## License

BlockNote (the library upon this widget is based on) is licensed under the [MPL 2.0 license](https://fossa.com/blog/open-source-software-licenses-101-mozilla-public-license-2-0/), which allows you to use BlockNote in commercial (and closed-source) applications. If you make changes to the [BlockNote source files](https://github.com/TypeCellOS/BlockNote), you are expected to publish these changes, so that the rest of the community can benefit as well.

⚠️ If you download this widget from the Mendix Marketplace and **change the Block Note's source code, not the widget's code itself**, you are expected to publish them [here](https://github.com/TypeCellOS/BlockNote), as per the license mentioned above.

The widget itself is under MIT.
### Third-party licenses

-   The widget bundles `@blocknote/core`, `@blocknote/react` and `@blocknote/mantine`, which are licensed under
    MPL-2.0. They are used unmodified; their source is at
    [github.com/TypeCellOS/BlockNote](https://github.com/TypeCellOS/BlockNote).
-   All other bundled packages are MIT. The full license texts of every bundled package are in `dependencies.txt`
    inside the `.mpk`.
-   The `@blocknote/xl-*` packages (AI, multi-column, PDF/DOCX/ODT export, …) are GPL-3.0 or commercially licensed
    and are not used by this widget. Do not add them.
