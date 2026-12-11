# DevGo

**DevGo is the Android browser with real developer tools.**

**DevGo متصفح أندرويد بأدوات مطور حقيقية.**

DevGo is a native Android browser with an integrated developer-tools panel for inspecting and debugging websites directly on your phone. It is built for developers, testers, and curious users who want browser internals available without moving to a desktop first.

## Highlights

- **Real DevTools** — Console, Network, Elements, Debugger, and Performance tools for the page you are viewing.
- **Shield protection** — built-in ad and tracking protection for web pages.
- **Private tabs** — browse in private tabs without adding that activity to the normal browsing surfaces.
- **Shortcuts start page** — frequent and manually added sites in one compact grid.
- **Arabic and RTL support** — the interface supports Arabic and right-to-left layouts.
- **Reading mode** — a calmer view for long-form pages.
- **Downloads** — download files from the browser and manage them in the app.
- **Everything open** — there is no Pro tier and no feature paywall. DevTools and the other features are available to everyone.

DevGo is supported by Start.io native ad cards on the start page. Ads are not shown in private tabs.

## Download

Download the latest release APK from [GitHub Releases](https://github.com/HassenAhmed/DevGo/releases/latest).

## Screenshots

Real device screenshots will be added by the project owner.

<!-- Owner: add real screenshots here, for example:
![DevGo start page](docs/screenshots/start-page.png)
![DevGo DevTools](docs/screenshots/devtools.png)
![DevGo Shield](docs/screenshots/shield.png)
Do not replace these placeholders with generated or mocked UI images. -->

Suggested screenshots:

- Start page with Shortcuts
- DevTools Console or Network panel
- Elements inspection
- Shield protection
- Private tab
- Arabic RTL interface

## Privacy

DevGo uses a Cloudflare-hosted backend for remote configuration. App installations are counted anonymously and that counting is always on; usage statistics are optional and are sent only if the user turns them on. Firebase App Check is used to help protect backend requests. The app also embeds the Start.io SDK for native ads on the start page, and shows owner-controlled cards clearly labelled "Sponsored" below the Shortcuts (never in Private tabs), for which only aggregate, anonymous impression and click counts are kept. This website counts page visits only in aggregate (day, page and country), with no cookies and no IP address or other identifier stored.

Privacy policy: https://hassenahmed.github.io/DevGo/#/privacy

Start.io's own privacy policy: https://www.start.io/policy/privacy-policy-site/

## Source

DevGo's source code is maintained in a private repository. This public repository hosts the project page, privacy policy, and release downloads. Release signing is owner-controlled; signing keys are never published.

## Project notes

- Android package: `com.devbrowser.app`
- Version: `1.0.0`
- Minimum Android version: API 24
- The DevTools implementation is a real in-app toolset, not a static mockup. Some capabilities depend on Android WebView and Chrome DevTools Protocol availability, and the app labels platform limitations where they apply.

## License

Source-available. All rights reserved unless the project owner publishes a different license.

> Owner decision pending: choose and publish an explicit license before presenting this repository as open source.
