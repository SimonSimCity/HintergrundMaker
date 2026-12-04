# HintergrundMaker

Minimalistisches Desktop-Tool für Windows und macOS (**Rust + Tauri v2**) für Event-Techniker, das helle Hintergrundbilder mit einer pixelgenauen schwarzen Abdunklungsebene versieht und sauber als `Main` (Original) und `Key` (abgedunkelt für weiße Liedtexte) verwaltet — inklusive direktem **Blackmagic ATEM Media-Pool-Upload**.

## Download

Fertige Builds gibt es unter **[Releases](https://github.com/SimonSimCity/HintergrundMaker/releases)**:

- **Windows:** `HintergrundMaker.exe`
- **macOS (Apple Silicon & Intel):** `HintergrundMaker-macOS.dmg` bzw. `.zip`

Builds entstehen automatisch per GitHub Actions (`.github/workflows/build.yml`) bei jedem Push auf `main`. Sobald die Version in `src-tauri/Cargo.toml` erhöht wird, erstellt der Workflow automatisch den Tag `v<Version>` und ein Release mit beiden Dateien.

## Erster Start: Sicherheitswarnung

Die Builds sind (noch) nicht mit einem Entwickler-Zertifikat signiert. Deshalb warnen macOS und Windows beim ersten Start einer heruntergeladenen Datei. Die App ist dadurch nicht unsicher — es fehlt nur der Herkunftsnachweis. Die Freigabe ist pro Rechner nur **einmal** nötig.

### macOS: „Apple konnte nicht überprüfen, ob „HintergrundMaker“ frei von Schadsoftware ist …“

1. App einmal öffnen und die Meldung mit **Fertig** schließen.
2. **Systemeinstellungen → Datenschutz & Sicherheit** öffnen und nach unten scrollen.
3. Bei „HintergrundMaker wurde blockiert …“ auf **Trotzdem öffnen** klicken und mit dem Passwort bzw. Touch ID bestätigen.

Ab macOS 15 (Sequoia) funktioniert der frühere Weg über *Rechtsklick → Öffnen* nicht mehr. Alternativ im Terminal:

```bash
xattr -dr com.apple.quarantine /Applications/HintergrundMaker.app
```

### Windows: „Der Computer wurde durch Windows geschützt“ (SmartScreen)

Auf **Weitere Informationen** klicken, dann **Trotzdem ausführen**.

## Windows: Direkt starten (Standalone-EXE)

Einfach **`HintergrundMaker.exe`** (nur ~4,4 MB) doppelklicken — fertig.

- **Keine Installation nötig**, keine `.NET`-Runtime, keine VC++-Redistributable, keine Begleitdateien.
- Kann direkt auf beliebige Windows-10/11-Rechner kopiert und weitergegeben werden (nutzt die integrierte Windows-WebView2-Engine).
- Alle UI-Assets, Icons und Liedtext-Vorschau sind direkt in die `.exe` eingebettet.

## Funktionen

- **Side-by-Side Editor**: Links **Original (`Main`)**, rechts **Key (abgedunkelt)** mit realistischer weißer Liedtext-Vorschau (standardmäßig aktiv, jederzeit umschaltbar, wird nie exportiert).
- **Drag & Drop, Dateiauswahl & Zwischenablage (`Strg+V`)**: Unterstützt PNG, JPG, WebP, BMP, TIFF, GIF inkl. EXIF-Orientierung, ohne Quelldateien zu sperren.
- **Präziser Abdunklungs-Slider (`0–100 %`)**: Konfigurierbarer Standardwert, Schnell-Presets (`30 %`, `50 %`, `70 %`), Mausrad-Feinjustierung, Standard zurücksetzen/speichern.
- **Fullsize Live-Popup**: Eigenes Vorschaufenster mit Echtzeit-Synchronisation beim Schieben am Slider, Vollbild (`F11`/Doppelklick), Original-Vergleich (`Leertaste`), Liedtext-Toggle (`T`), „Immer im Vordergrund“ und Multi-Monitor-Wechsel.
- **Sauberer Export**: Optionaler Bildname oder automatische Nummerierung (`001`, `002`, …), 3 wählbare Ordnerstrukturen, verlustfreie 1:1-Kopie für `Main` bei Originalformat.
- **Bibliothek**: Übersicht aller exportierten Paare mit Suche, Sortierung, Klick-Wechsel zwischen `Key`/`Main`, **„Im Explorer“** (markiert Datei direkt), Live-Popup, erneutem Bearbeiten und minimalistischem Bestätigungsdialog beim Löschen.
- **Blackmagic ATEM Integration (UDP Port 9910)**:
  - **mDNS Auto-Discovery** (`_blackmagic._tcp.local.`) oder manuelle IP-Eingabe in den Einstellungen (`ATEM`-Tab) inkl. Verbindungstest.
  - Lädt `Main` und `Key` (Rec.709 10-bit YCbCr 4:2:2 + 12-bit Alpha, RLE-komprimiert) auf die nächsten **2 freien Slots** im Media Pool (überschreibt keine belegten Slots).
  - Option **„Direkt anwenden“**: Schaltet Media Player 1 auf `Main` und Media Player 2 auf `Key`.
- **Heller & Dunkler Modus**: Minimalistisches Design mit 1-Klick-Theme-Wechsel (Standard: Hell).
- **Mehrsprachig (Deutsch · English · Norsk)**: Direkt in den Einstellungen umschaltbar und dauerhaft gespeichert — inklusive passendem Liedtext-Vorschaubild für jede Sprache.

## Selbst kompilieren (Rust)

Voraussetzungen: [Rust (`rustup`)](https://rustup.rs/) und MSVC C++ Build Tools.

```powershell
# Unit-Tests ausführen (Bildverarbeitung, Export, Bibliothek, ATEM YUV/RLE/mDNS)
cargo test --manifest-path src-tauri\Cargo.toml

# Optimierte Standalone-EXE bauen
cargo build --release --manifest-path src-tauri\Cargo.toml
```

Die fertige Datei liegt unter `src-tauri\target\release\HintergrundMaker.exe`.

## macOS

Die App läuft auch unter macOS (Apple Silicon & Intel, ab macOS 11). Unterschiede zur Windows-Version:

- **Finder** statt Explorer („Im Finder anzeigen“ markiert die Datei direkt).
- Tastenkürzel mit **`⌘`** statt `Strg` (`⌘O`, `⌘S`, `⌘V`); Vollbild im Live-Popup mit **`⌃⌘F`** (oder Doppelklick).
- Beim ersten ATEM-Suchlauf fragt macOS nach Zugriff auf das **lokale Netzwerk** — bitte erlauben (nachträglich unter *Systemeinstellungen → Datenschutz & Sicherheit → Lokales Netzwerk*).

Voraussetzungen: [Rust (`rustup`)](https://rustup.rs/), Xcode Command Line Tools (`xcode-select --install`) und Node.js (für die Tauri-CLI via `npx`).

```bash
# Unit-Tests
cargo test --manifest-path src-tauri/Cargo.toml

# App-Bundle bauen (HintergrundMaker.app)
cd src-tauri && npx @tauri-apps/cli@2 build --bundles app
```

Das fertige Bundle liegt unter `src-tauri/target/release/bundle/macos/HintergrundMaker.app` und kann nach `/Programme` gezogen werden. Selbst gebaute Apps starten auf dem eigenen Mac ohne Warnung; wird das Bundle an andere Macs weitergegeben, siehe [Erster Start: Sicherheitswarnung](#erster-start-sicherheitswarnung).

> **Hinweis Linker-Fehler** (`tapi error: malformed file … unknown architecture arm64e.x1-macos`): Die Command Line Tools enthalten ein neueres Beta-SDK als der Linker unterstützt. Abhilfe: `export SDKROOT=$(xcrun --show-sdk-path --sdk macosx26.5)` bzw. das passende SDK unter `/Library/Developer/CommandLineTools/SDKs/` setzen.

## Einstellungen & Logs

- Benutzereinstellungen: `%APPDATA%\HintergrundMaker\settings.json` (macOS: `~/Library/Application Support/HintergrundMaker/settings.json`)
- Letztes ATEM-Protokoll (bei Bedarf zur Diagnose): `%APPDATA%\HintergrundMaker\atem_last.log` (macOS: `~/Library/Application Support/HintergrundMaker/atem_last.log`)
