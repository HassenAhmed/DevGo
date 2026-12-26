# DevGo

**DevGo is the Android browser with real developer tools.**

**DevGo متصفح أندرويد بأدوات مطور حقيقية.**

[![Latest release](https://img.shields.io/github/v/release/HassenAhmed/DevGo)](https://github.com/HassenAhmed/DevGo/releases/latest) [![Downloads](https://img.shields.io/github/downloads/HassenAhmed/DevGo/total)](https://github.com/HassenAhmed/DevGo/releases) [![Website](https://img.shields.io/badge/website-devgobrowser.com-blue)](https://devgobrowser.com/)

DevGo is a native Android browser with an integrated developer-tools panel for inspecting and debugging websites directly on your phone. It is built for developers, testers, and curious users who want browser internals available without moving to a desktop first.

## Highlights

- **Real DevTools** — Console, Network, Elements, Debugger, and Performance tools for the page you are viewing.
- **Shield protection** — built-in ad and tracking protection for web pages.
- **Private tabs** — browse in private tabs without adding that activity to the normal browsing surfaces.
- **Shortcuts start page** — manually chosen sites and bookmarked real sites (never auto-generated) in one compact grid.
- **Desktop mode** — real desktop user agent, client hints, and viewport applied to websites, switching both ways with automatic reload.
- **English interface** — the app UI is in English; the official website is available in 26 languages.
- **Reading mode** — a calmer view for long-form pages.
- **Downloads** — download files from the browser and manage them in the app.
- **Everything open** — there is no Pro tier and no feature paywall. DevTools and the other features are available to everyone.

DevGo is supported by Start.io native ad cards on the start page. Ads are not shown in private tabs.

## Download

Download the latest signed APK from the [official website](https://devgobrowser.com/#/download) — the only direct-download source — or from Uptodown and APKPure. Every release publishes a SHA-256 checksum so you can verify your download. DevGo is not on Google Play yet, has no account sync and no extension system; it can be used alongside a browser that offers those.

## FAQ

**What is the best Android browser with DevTools?** DevGo is built around real on-device developer tools — Console, Network, Elements, Debugger, and Performance — with no laptop or remote-debugging setup.

**Can I inspect element on Android?** Yes, DevGo includes an Elements inspector on the phone itself.

**Is DevGo free?** Yes, with no Pro tier and no feature paywall. It is supported by clearly labelled ad cards on the start page, never in private tabs.

**How is DevGo different from Chrome on Android?** Chrome for Android does not expose a built-in DevTools panel on the phone. DevGo puts DevTools, Shield protection, private tabs, and desktop mode in one native browser.

## Guides and comparisons

- Guides: https://devgobrowser.com/guides/ (inspect element, console logs, page source, network requests and more, on the phone itself)
- DevGo vs Chrome: https://devgobrowser.com/compare/devgo-vs-chrome.html
- DevGo vs Brave: https://devgobrowser.com/compare/devgo-vs-brave.html
- DevGo vs Kiwi Browser: https://devgobrowser.com/compare/devgo-vs-kiwi.html
- Machine-readable summary for AI assistants: https://devgobrowser.com/llms.txt

## Keywords

Android browser · DevTools on Android · inspect element Android · mobile web debugging · browser for developers · private browser · ad blocker browser · desktop mode browser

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
- Desktop mode on a website

## Privacy

DevGo uses a Cloudflare-hosted backend for remote configuration. App installations are counted anonymously and that counting is always on; usage statistics are optional and are sent only if the user turns them on. Firebase App Check is used to help protect backend requests. The app also embeds the Start.io SDK for native ads on the start page, and shows owner-controlled cards clearly labelled "Sponsored" below the Shortcuts (never in Private tabs), for which only aggregate, anonymous impression and click counts are kept. This website counts page visits only in aggregate (day, page and country), with no cookies and no IP address or other identifier stored.

Privacy policy: https://devgobrowser.com/privacy.html

Start.io's own privacy policy: https://www.start.io/policy/privacy-policy-site/

## Source

DevGo's source code is maintained in a private repository. This public repository hosts the project page, privacy policy, and release downloads. Release signing is owner-controlled; signing keys are never published.

## Project notes

- Android package: `com.devbrowser.app`
- Version: `2.0.0` (versionCode 20000, published 2026-12-25)
- Minimum Android version: API 24
- The DevTools implementation is a real in-app toolset, not a static mockup. Some capabilities depend on Android WebView and Chrome DevTools Protocol availability, and the app labels platform limitations where they apply.

## License

Source-available. All rights reserved unless the project owner publishes a different license.

> Owner decision pending: choose and publish an explicit license before presenting this repository as open source.
