# Security policy

DevGo is an independent project. The official website is
https://devgobrowser.com/ and the official download is served from that
domain, with a published SHA-256 checksum for each release. DevGo is also
listed on Uptodown and APKPure; APKPure may lag behind the current release.
The release signing certificate SHA-256 is:
`37:79:1E:04:B7:0C:9C:90:CB:79:6B:E8:28:A6:9E:A7:73:31:76:A5:BB:F7:B7:0C:97:A4:C4:43:F9:49:69:A3`

## Reporting a vulnerability

Please use GitHub's private vulnerability reporting if it is available on
this repository (Security tab → "Report a vulnerability"). If it is not
available, open an issue stating only that you found a security problem —
do not post technical or exploit details, personal data, or passwords in a
public issue — and wait for instructions.

## Verifying a download

Download from the official website's download page (or Uptodown), then
verify the APK's SHA-256 against the checksum published on the website
before installing. If the checksum differs, delete the file
and do not install it.

Machine-readable contact: https://devgobrowser.com/.well-known/security.txt
(email support@devgobrowser.com). Some stores display the signing
certificate's MD5 fingerprint (`027b7772dac6ba2451f88a5797c0469a`); it is
the same certificate as the SHA-256 above. Verify against the SHA-256.

## Shield filter sources

Verified against the DevGo 2.0.0 source catalog:

- Bundled and on by default, authored for DevGo (MIT): "DevGo starter:
  advertising" (62 network rules) and "DevGo starter: trackers" (68 rules).
  "DevGo strict tracker additions" (35 rules) loads only in Strict tracking
  mode. Tag managers and CDNs are deliberately not listed.
- Optional, off by default, downloaded only if the user switches them on
  (HTTPS only, validated, last-good copy kept; manual or at most every
  7 days while enabled): EasyList and EasyPrivacy (https://easylist.to,
  GPLv3+ / CC BY-SA 3.0 dual) and Peter Lowe's ad server list
  (https://pgl.yoyo.org/adservers/, free for personal use with attribution).
  DevGo does not bundle their text.
- Phishing/malware hosts, on by default and matched on the device (the
  checked address is never sent anywhere): abuse.ch URLhaus
  (https://urlhaus.abuse.ch, CC0) and Phishing.Database active domains
  (https://github.com/mitchellkrogza/Phishing.Database, MIT). Each list can
  be switched off.
- Users can add custom HTTPS lists/rules. Backend-advertised ad lists
  download only after a SHA-256 match and validation and are block-only
  (exception rules dropped). No blocking-rate percentage is claimed; none
  has been independently measured.

## Threat model

DevGo reduces requests to known ad/tracker hosts on websites, pop-ups
without a tap, repeated automatic redirects, opening known
phishing/malware hosts (local check, warning first), and plain-HTTP
exposure (HTTPS first, insecure pages marked; not HTTPS-only). Private
tabs isolate local data and disable DevTools and ads there.

DevGo does not protect against a compromised device, malware already
installed, a trusted site misusing data the user gives it, downloads the
user opens, phishing hosts not yet listed, or network-level observation.
It is not a VPN, proxy, Tor client or anonymity tool and does not hide the
IP address or the user from websites or the network provider. It runs on
Android WebView, so WebView updates matter. Labelled start-page ads
(Start.io/sponsored, never in private tabs or injected into websites),
always-on install counting via an installation identifier, and optional
off-by-default usage statistics remain disclosed data flows; DevGo is not
ad-free or no-tracking. No independent security audit or certification is
claimed.
