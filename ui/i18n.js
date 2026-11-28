(() => {
  const LYRICS_OVERLAYS = {
    de: "assets/lyrics-overlay-de.png",
    en: "assets/lyrics-overlay-en.png",
    no: "assets/lyrics-overlay-no.png"
  };

  const LOCALES = {
    de: "de",
    en: "en",
    no: "nb"
  };

  const TRANSLATIONS = {
    de: {
      // Topbar & Tabs
      "tab.editor": "Editor",
      "tab.library": "Bibliothek",
      "tab.libraryCount": "Bibliothek  {count}",
      "theme.toDark": "Dunkler Modus",
      "theme.toLight": "Heller Modus",
      "topbar.openFolder": "Ausgabeordner im Explorer öffnen",
      "topbar.settings": "Einstellungen",

      // Dropzone & Drag
      "drop.title": "Bild hierher ziehen",
      "drop.chooseFile": "Datei auswählen",
      "drop.hint": "PNG · JPG · WebP · BMP · Strg+V",
      "drop.release": "Loslassen zum Öffnen",
      "clipboard.fileName": "Zwischenablage.png",

      // Editor Stage & Dock
      "stage.original": "ORIGINAL",
      "stage.key": "KEY",
      "stage.lyrics": "Liedtext",
      "stage.lyricsTitle": "Liedtext-Vorschau ein-/ausblenden (wird nicht exportiert)",
      "dock.image": "Bild",
      "dock.imageTitle": "Anderes Bild auswählen (Strg+O)",
      "dock.darkness": "Abdunklung",
      "dock.resetDefault": "Auf Standard zurücksetzen ({val} %)",
      "dock.saveDefault": "Aktuellen Wert als Standard speichern",
      "dock.livePopup": "Live-Popup",
      "dock.livePopupTitle": "Key-Vorschau live in voller Größe öffnen",
      "dock.export": "Exportieren",
      "dock.exporting": "Exportiere…",
      "dock.exportTitle": "Main und Key exportieren (Strg+S)",

      // Library
      "lib.title": "Bibliothek",
      "lib.searchPlaceholder": "Suchen…",
      "lib.sortNewest": "Neueste zuerst",
      "lib.sortNameAsc": "Name (A–Z)",
      "lib.sortNameDesc": "Name (Z–A)",
      "lib.refreshTitle": "Aktualisieren",
      "lib.openExplorer": "Im Explorer öffnen",
      "lib.emptyTitle": "Keine Hintergründe vorhanden",
      "lib.goToEditor": "Zum Editor",
      "lib.thumbToggleTitle": "Klicken: Key / Main wechseln",
      "lib.explorerBtn": "Im Explorer",
      "lib.explorerBtnTitle": "Im Windows Explorer anzeigen",
      "lib.popupBtnTitle": "Fullsize ansehen",
      "lib.editBtnTitle": "Im Editor öffnen",
      "lib.deleteBtnTitle": "Löschen",
      "lib.deleteConfirmTitle": "Hintergrund löschen",
      "lib.deleteConfirmMsg": "„{name}“ (Main & Key) wird dauerhaft aus dem Ausgabeordner entfernt.",
      "lib.deleteConfirmOk": "Löschen",
      "lib.deletedToast": "„{name}“ gelöscht",
      "lib.deleteFailed": "Löschen fehlgeschlagen.",

      // Export Modal
      "export.title": "Exportieren",
      "export.namePlaceholder": "Name (optional)",
      "export.atemUpload": "Auf ATEM hochladen",
      "export.atemNotConfigured": "nicht eingerichtet",
      "export.atemApply": "Direkt anwenden (MP 1 Main · MP 2 Key)",
      "export.atemHintApply": "Freie Slots im Medienpool · MP 1 = Main · MP 2 = Key",
      "export.atemHintPool": "Legt Main und Key auf die nächsten freien Slots im Medienpool",
      "export.atemNoIp": "Keine ATEM IP in den Einstellungen hinterlegt.",
      "export.conflict": "Existiert bereits — wird überschrieben.",
      "export.autoNumber": "Ohne Name (#{num})",
      "export.cancel": "Abbrechen",
      "export.confirm": "Exportieren",
      "export.failed": "Export fehlgeschlagen.",
      "export.savedToast": "„{name}“ gespeichert",
      "export.savedAtemPool": "„{name}“ gespeichert · ATEM Slot {main} & {key}",
      "export.savedAtemApplied": "„{name}“ gespeichert · ATEM Slot {main} & {key} (MP 1/2 aktiv)",
      "export.savedAtemError": "Lokal gespeichert · ATEM: {error}",
      "export.errorGeneric": "Fehler",

      // Settings Modal
      "settings.title": "Einstellungen",
      "settings.tabGeneral": "Allgemein",
      "settings.tabAtem": "ATEM",
      "settings.appearance": "Erscheinungsbild",
      "settings.themeLight": "Hell",
      "settings.themeDark": "Dunkel",
      "settings.language": "Sprache",
      "settings.defaultDarkness": "Standard-Abdunklung",
      "settings.showLyricsDefault": "Liedtext standardmäßig auf Key-Vorschau anzeigen",
      "settings.outputFolder": "Ausgabeordner",
      "settings.pathPlaceholder": "Pfad",
      "settings.browse": "Wählen…",
      "settings.folderStructure": "Ordnerstruktur",
      "settings.structSubfolder": "Unterordner pro Bild",
      "settings.structFlat": "Flach im Ordner",
      "settings.structSeparate": "Getrennt (Main / Key)",
      "settings.format": "Format",
      "settings.formatKeep": "Originalformat",
      "settings.formatPng": "PNG",
      "settings.formatJpg": "JPG (95 %)",
      "settings.numbering": "Nummerierung (ohne Namen)",
      "settings.prefix": "Präfix (optional)",
      "settings.prefixPlaceholder": "Kein Präfix",
      "settings.digits": "Stellen",
      "settings.digits1": "1 (1, 2)",
      "settings.digits2": "2 (01, 02)",
      "settings.digits3": "3 (001, 002)",
      "settings.digits4": "4 (0001)",
      "settings.atemConnection": "ATEM Verbindung",
      "settings.atemIpLabel": "IP-Adresse",
      "settings.atemTest": "Verbindung testen",
      "settings.atemTesting": "Verbinde…",
      "settings.atemEnterIp": "Bitte zuerst eine IP-Adresse angeben.",
      "settings.atemStatusOk": "{name} · {mode} · {free}/{total} Slots frei",
      "settings.atemScanTitle": "Im Netzwerk suchen",
      "settings.atemScanBtn": "Suchen",
      "settings.atemScanningBtn": "Suche…",
      "settings.atemScanIdle": "Findet Blackmagic ATEM Switcher automatisch per mDNS im lokalen Netzwerk.",
      "settings.atemScanRunning": "Suche im lokalen Netzwerk (mDNS)…",
      "settings.atemScanNone": "Kein ATEM automatisch gefunden. IP-Adresse oben manuell eintragen.",
      "settings.atemScanOne": "1 ATEM gefunden — zum Übernehmen anklicken:",
      "settings.atemScanMany": "{count} ATEM-Geräte gefunden — zum Übernehmen anklicken:",
      "settings.atemScanPicked": "{name} ({ip}) übernommen.",
      "settings.atemScanError": "Suche fehlgeschlagen: {error}",
      "settings.atemDefaultsTitle": "Export-Standard",
      "settings.atemUploadDefault": "Beim Export standardmäßig auf ATEM hochladen",
      "settings.atemApplyDefault": "Direkt anwenden (MP 1 → Main · MP 2 → Key)",
      "settings.reset": "Zurücksetzen",
      "settings.cancel": "Abbrechen",
      "settings.save": "Speichern",
      "settings.savedToast": "Einstellungen gespeichert",
      "settings.resetToast": "Standardwerte wiederhergestellt",
      "settings.defaultUpdatedToast": "Standard auf {val} % gesetzt",

      // Confirm & Toast
      "confirm.title": "Bestätigen",
      "confirm.cancel": "Abbrechen",
      "toast.explorer": "Explorer",

      // Live Popup
      "popup.docTitle": "Live-Vorschau — HintergrundMaker",
      "popup.live": "LIVE",
      "popup.preview": "Vorschau",
      "popup.original": "Original",
      "popup.originalTitle": "Gedrückt halten für Original (Leertaste)",
      "popup.lyrics": "Liedtext",
      "popup.lyricsTitle": "Liedtext umschalten (T)",
      "popup.monitor": "Bildschirm",
      "popup.monitorTitle": "Auf nächsten Bildschirm verschieben",
      "popup.fullscreen": "Vollbild",
      "popup.window": "Fenster",
      "popup.fullscreenTitle": "Vollbild umschalten (F11 / Doppelklick)",
      "popup.topmost": "Oben",
      "popup.topmostTitle": "Immer im Vordergrund",
      "popup.closeTitle": "Schließen (Esc)",

      // Progress translation map
      "progress.exporting": "Exportiere…",
      "progress.atemConnecting": "Verbinde mit ATEM…",
      "progress.atemEncoding": "Kodiere für ATEM…",
      "progress.atemUploadingMain": "Lade Main hoch…",
      "progress.atemUploadingKey": "Lade Key hoch…",
      "progress.atemApplying": "Aktiviere MP 1/2…"
    },

    en: {
      // Topbar & Tabs
      "tab.editor": "Editor",
      "tab.library": "Library",
      "tab.libraryCount": "Library  {count}",
      "theme.toDark": "Dark Mode",
      "theme.toLight": "Light Mode",
      "topbar.openFolder": "Open output folder in Explorer",
      "topbar.settings": "Settings",

      // Dropzone & Drag
      "drop.title": "Drop an image here",
      "drop.chooseFile": "Choose file",
      "drop.hint": "PNG · JPG · WebP · BMP · Ctrl+V",
      "drop.release": "Release to open",
      "clipboard.fileName": "Clipboard.png",

      // Editor Stage & Dock
      "stage.original": "ORIGINAL",
      "stage.key": "KEY",
      "stage.lyrics": "Lyrics",
      "stage.lyricsTitle": "Toggle lyrics preview overlay (never exported)",
      "dock.image": "Image",
      "dock.imageTitle": "Choose another image (Ctrl+O)",
      "dock.darkness": "Darkness",
      "dock.resetDefault": "Reset to default ({val} %)",
      "dock.saveDefault": "Save current value as default",
      "dock.livePopup": "Live Popup",
      "dock.livePopupTitle": "Open full-size live Key preview",
      "dock.export": "Export",
      "dock.exporting": "Exporting…",
      "dock.exportTitle": "Export Main and Key (Ctrl+S)",

      // Library
      "lib.title": "Library",
      "lib.searchPlaceholder": "Search…",
      "lib.sortNewest": "Newest first",
      "lib.sortNameAsc": "Name (A–Z)",
      "lib.sortNameDesc": "Name (Z–A)",
      "lib.refreshTitle": "Refresh",
      "lib.openExplorer": "Open in Explorer",
      "lib.emptyTitle": "No backgrounds yet",
      "lib.goToEditor": "Go to Editor",
      "lib.thumbToggleTitle": "Click to toggle Key / Main",
      "lib.explorerBtn": "Explorer",
      "lib.explorerBtnTitle": "Reveal in Windows Explorer",
      "lib.popupBtnTitle": "View full size",
      "lib.editBtnTitle": "Open in Editor",
      "lib.deleteBtnTitle": "Delete",
      "lib.deleteConfirmTitle": "Delete background",
      "lib.deleteConfirmMsg": "“{name}” (Main & Key) will be permanently deleted from the output folder.",
      "lib.deleteConfirmOk": "Delete",
      "lib.deletedToast": "Deleted “{name}”",
      "lib.deleteFailed": "Failed to delete.",

      // Export Modal
      "export.title": "Export",
      "export.namePlaceholder": "Name (optional)",
      "export.atemUpload": "Upload to ATEM",
      "export.atemNotConfigured": "not configured",
      "export.atemApply": "Apply directly (MP 1 Main · MP 2 Key)",
      "export.atemHintApply": "Free Media Pool slots · MP 1 = Main · MP 2 = Key",
      "export.atemHintPool": "Uploads Main and Key to the next free Media Pool slots",
      "export.atemNoIp": "No ATEM IP configured in Settings.",
      "export.conflict": "Already exists — will be overwritten.",
      "export.autoNumber": "No name (#{num})",
      "export.cancel": "Cancel",
      "export.confirm": "Export",
      "export.failed": "Export failed.",
      "export.savedToast": "Saved “{name}”",
      "export.savedAtemPool": "Saved “{name}” · ATEM Slot {main} & {key}",
      "export.savedAtemApplied": "Saved “{name}” · ATEM Slot {main} & {key} (MP 1/2 active)",
      "export.savedAtemError": "Saved locally · ATEM: {error}",
      "export.errorGeneric": "Error",

      // Settings Modal
      "settings.title": "Settings",
      "settings.tabGeneral": "General",
      "settings.tabAtem": "ATEM",
      "settings.appearance": "Appearance",
      "settings.themeLight": "Light",
      "settings.themeDark": "Dark",
      "settings.language": "Language",
      "settings.defaultDarkness": "Default Darkness",
      "settings.showLyricsDefault": "Show lyrics overlay on Key preview by default",
      "settings.outputFolder": "Output Folder",
      "settings.pathPlaceholder": "Path",
      "settings.browse": "Browse…",
      "settings.folderStructure": "Folder Structure",
      "settings.structSubfolder": "Subfolder per image",
      "settings.structFlat": "Flat in folder",
      "settings.structSeparate": "Separate (Main / Key)",
      "settings.format": "Format",
      "settings.formatKeep": "Original format",
      "settings.formatPng": "PNG",
      "settings.formatJpg": "JPG (95%)",
      "settings.numbering": "Auto-Numbering (no name)",
      "settings.prefix": "Prefix (optional)",
      "settings.prefixPlaceholder": "No prefix",
      "settings.digits": "Digits",
      "settings.digits1": "1 (1, 2)",
      "settings.digits2": "2 (01, 02)",
      "settings.digits3": "3 (001, 002)",
      "settings.digits4": "4 (0001)",
      "settings.atemConnection": "ATEM Connection",
      "settings.atemIpLabel": "IP Address",
      "settings.atemTest": "Test connection",
      "settings.atemTesting": "Connecting…",
      "settings.atemEnterIp": "Please enter an IP address first.",
      "settings.atemStatusOk": "{name} · {mode} · {free}/{total} slots free",
      "settings.atemScanTitle": "Discover on network",
      "settings.atemScanBtn": "Scan",
      "settings.atemScanningBtn": "Scanning…",
      "settings.atemScanIdle": "Automatically finds Blackmagic ATEM switchers via mDNS on the local network.",
      "settings.atemScanRunning": "Scanning local network (mDNS)…",
      "settings.atemScanNone": "No ATEM found automatically. Enter the IP address manually above.",
      "settings.atemScanOne": "1 ATEM found — click to apply:",
      "settings.atemScanMany": "{count} ATEM devices found — click to apply:",
      "settings.atemScanPicked": "{name} ({ip}) selected.",
      "settings.atemScanError": "Discovery failed: {error}",
      "settings.atemDefaultsTitle": "Export Defaults",
      "settings.atemUploadDefault": "Upload to ATEM by default on export",
      "settings.atemApplyDefault": "Apply directly (MP 1 → Main · MP 2 → Key)",
      "settings.reset": "Reset",
      "settings.cancel": "Cancel",
      "settings.save": "Save",
      "settings.savedToast": "Settings saved",
      "settings.resetToast": "Defaults restored",
      "settings.defaultUpdatedToast": "Default set to {val} %",

      // Confirm & Toast
      "confirm.title": "Confirm",
      "confirm.cancel": "Cancel",
      "toast.explorer": "Explorer",

      // Live Popup
      "popup.docTitle": "Live Preview — HintergrundMaker",
      "popup.live": "LIVE",
      "popup.preview": "Preview",
      "popup.original": "Original",
      "popup.originalTitle": "Hold for Original (Space)",
      "popup.lyrics": "Lyrics",
      "popup.lyricsTitle": "Toggle lyrics (T)",
      "popup.monitor": "Monitor",
      "popup.monitorTitle": "Move to next monitor",
      "popup.fullscreen": "Fullscreen",
      "popup.window": "Window",
      "popup.fullscreenTitle": "Toggle fullscreen (F11 / Double-click)",
      "popup.topmost": "On Top",
      "popup.topmostTitle": "Always on top",
      "popup.closeTitle": "Close (Esc)",

      // Progress translation map
      "progress.exporting": "Exporting…",
      "progress.atemConnecting": "Connecting to ATEM…",
      "progress.atemEncoding": "Encoding for ATEM…",
      "progress.atemUploadingMain": "Uploading Main…",
      "progress.atemUploadingKey": "Uploading Key…",
      "progress.atemApplying": "Applying MP 1/2…"
    },

    no: {
      // Topbar & Tabs
      "tab.editor": "Redigering",
      "tab.library": "Bibliotek",
      "tab.libraryCount": "Bibliotek  {count}",
      "theme.toDark": "Mørk modus",
      "theme.toLight": "Lys modus",
      "topbar.openFolder": "Åpne utdatamappe i Utforsker",
      "topbar.settings": "Innstillinger",

      // Dropzone & Drag
      "drop.title": "Dra et bilde hit",
      "drop.chooseFile": "Velg fil",
      "drop.hint": "PNG · JPG · WebP · BMP · Ctrl+V",
      "drop.release": "Slipp for å åpne",
      "clipboard.fileName": "Utklippstavle.png",

      // Editor Stage & Dock
      "stage.original": "ORIGINAL",
      "stage.key": "KEY",
      "stage.lyrics": "Sangtekst",
      "stage.lyricsTitle": "Vis/skjul sangtekst-forhåndsvisning (eksporteres ikke)",
      "dock.image": "Bilde",
      "dock.imageTitle": "Velg et annet bilde (Ctrl+O)",
      "dock.darkness": "Mørkning",
      "dock.resetDefault": "Tilbakestill til standard ({val} %)",
      "dock.saveDefault": "Lagre nåværende verdi som standard",
      "dock.livePopup": "Live-vindu",
      "dock.livePopupTitle": "Åpne Key-forhåndsvisning i full størrelse",
      "dock.export": "Eksporter",
      "dock.exporting": "Eksporterer…",
      "dock.exportTitle": "Eksporter Main og Key (Ctrl+S)",

      // Library
      "lib.title": "Bibliotek",
      "lib.searchPlaceholder": "Søk…",
      "lib.sortNewest": "Nyeste først",
      "lib.sortNameAsc": "Navn (A–Å)",
      "lib.sortNameDesc": "Navn (Å–A)",
      "lib.refreshTitle": "Oppdater",
      "lib.openExplorer": "Åpne i Utforsker",
      "lib.emptyTitle": "Ingen bakgrunner ennå",
      "lib.goToEditor": "Til redigering",
      "lib.thumbToggleTitle": "Klikk: bytt Key / Main",
      "lib.explorerBtn": "Utforsker",
      "lib.explorerBtnTitle": "Vis i Windows Utforsker",
      "lib.popupBtnTitle": "Vis i full størrelse",
      "lib.editBtnTitle": "Åpne i redigering",
      "lib.deleteBtnTitle": "Slett",
      "lib.deleteConfirmTitle": "Slett bakgrunn",
      "lib.deleteConfirmMsg": "«{name}» (Main & Key) blir permanent slettet fra utdatamappen.",
      "lib.deleteConfirmOk": "Slett",
      "lib.deletedToast": "«{name}» slettet",
      "lib.deleteFailed": "Kunne ikke slette.",

      // Export Modal
      "export.title": "Eksporter",
      "export.namePlaceholder": "Navn (valgfritt)",
      "export.atemUpload": "Last opp til ATEM",
      "export.atemNotConfigured": "ikke satt opp",
      "export.atemApply": "Bruk direkte (MP 1 Main · MP 2 Key)",
      "export.atemHintApply": "Ledige plasser i mediepoolen · MP 1 = Main · MP 2 = Key",
      "export.atemHintPool": "Legger Main og Key på neste ledige plasser i mediepoolen",
      "export.atemNoIp": "Ingen ATEM-IP angitt i innstillingene.",
      "export.conflict": "Finnes allerede — blir overskrevet.",
      "export.autoNumber": "Uten navn (#{num})",
      "export.cancel": "Avbryt",
      "export.confirm": "Eksporter",
      "export.failed": "Eksport mislyktes.",
      "export.savedToast": "«{name}» lagret",
      "export.savedAtemPool": "«{name}» lagret · ATEM plass {main} & {key}",
      "export.savedAtemApplied": "«{name}» lagret · ATEM plass {main} & {key} (MP 1/2 aktiv)",
      "export.savedAtemError": "Lagret lokalt · ATEM: {error}",
      "export.errorGeneric": "Feil",

      // Settings Modal
      "settings.title": "Innstillinger",
      "settings.tabGeneral": "Generelt",
      "settings.tabAtem": "ATEM",
      "settings.appearance": "Utseende",
      "settings.themeLight": "Lys",
      "settings.themeDark": "Mørk",
      "settings.language": "Språk",
      "settings.defaultDarkness": "Standard mørkning",
      "settings.showLyricsDefault": "Vis sangtekst på Key-forhåndsvisning som standard",
      "settings.outputFolder": "Utdatamappe",
      "settings.pathPlaceholder": "Sti",
      "settings.browse": "Velg…",
      "settings.folderStructure": "Mappestruktur",
      "settings.structSubfolder": "Undermappe per bilde",
      "settings.structFlat": "Flatt i mappen",
      "settings.structSeparate": "Adskilt (Main / Key)",
      "settings.format": "Format",
      "settings.formatKeep": "Originalformat",
      "settings.formatPng": "PNG",
      "settings.formatJpg": "JPG (95 %)",
      "settings.numbering": "Nummerering (uten navn)",
      "settings.prefix": "Prefiks (valgfritt)",
      "settings.prefixPlaceholder": "Ingen prefiks",
      "settings.digits": "Sifre",
      "settings.digits1": "1 (1, 2)",
      "settings.digits2": "2 (01, 02)",
      "settings.digits3": "3 (001, 002)",
      "settings.digits4": "4 (0001)",
      "settings.atemConnection": "ATEM-tilkobling",
      "settings.atemIpLabel": "IP-adresse",
      "settings.atemTest": "Test tilkobling",
      "settings.atemTesting": "Kobler til…",
      "settings.atemEnterIp": "Skriv inn en IP-adresse først.",
      "settings.atemStatusOk": "{name} · {mode} · {free}/{total} plasser ledige",
      "settings.atemScanTitle": "Søk i nettverk",
      "settings.atemScanBtn": "Søk",
      "settings.atemScanningBtn": "Søker…",
      "settings.atemScanIdle": "Finner Blackmagic ATEM-svitsjere automatisk via mDNS i lokalnettet.",
      "settings.atemScanRunning": "Søker i lokalnettet (mDNS)…",
      "settings.atemScanNone": "Ingen ATEM funnet automatisk. Skriv inn IP-adressen manuelt over.",
      "settings.atemScanOne": "1 ATEM funnet — klikk for å velge:",
      "settings.atemScanMany": "{count} ATEM-enheter funnet — klikk for å velge:",
      "settings.atemScanPicked": "{name} ({ip}) valgt.",
      "settings.atemScanError": "Søk mislyktes: {error}",
      "settings.atemDefaultsTitle": "Eksportstandard",
      "settings.atemUploadDefault": "Last opp til ATEM som standard ved eksport",
      "settings.atemApplyDefault": "Bruk direkte (MP 1 → Main · MP 2 → Key)",
      "settings.reset": "Tilbakestill",
      "settings.cancel": "Avbryt",
      "settings.save": "Lagre",
      "settings.savedToast": "Innstillinger lagret",
      "settings.resetToast": "Standardverdier gjenopprettet",
      "settings.defaultUpdatedToast": "Standard satt til {val} %",

      // Confirm & Toast
      "confirm.title": "Bekreft",
      "confirm.cancel": "Avbryt",
      "toast.explorer": "Utforsker",

      // Live Popup
      "popup.docTitle": "Forhåndsvisning — HintergrundMaker",
      "popup.live": "LIVE",
      "popup.preview": "Forhåndsvisning",
      "popup.original": "Original",
      "popup.originalTitle": "Hold inne for Original (Mellomrom)",
      "popup.lyrics": "Sangtekst",
      "popup.lyricsTitle": "Vis/skjul sangtekst (T)",
      "popup.monitor": "Skjerm",
      "popup.monitorTitle": "Flytt til neste skjerm",
      "popup.fullscreen": "Fullskjerm",
      "popup.window": "Vindu",
      "popup.fullscreenTitle": "Bytt fullskjerm (F11 / Dobbeltklikk)",
      "popup.topmost": "Øverst",
      "popup.topmostTitle": "Alltid øverst",
      "popup.closeTitle": "Lukk (Esc)",

      // Progress translation map
      "progress.exporting": "Eksporterer…",
      "progress.atemConnecting": "Kobler til ATEM…",
      "progress.atemEncoding": "Koder for ATEM…",
      "progress.atemUploadingMain": "Laster opp Main…",
      "progress.atemUploadingKey": "Laster opp Key…",
      "progress.atemApplying": "Aktiverer MP 1/2…"
    }
  };

  const IS_MAC = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || "");

  // Plattformspezifische Begriffe: unter macOS Finder statt Explorer, ⌘ statt Strg/Ctrl, ⌃⌘F statt F11.
  const MAC_REPLACEMENTS = [
    [/Windows Explorer|Windows Utforsker/g, "Finder"],
    [/Explorer|Utforsker/g, "Finder"],
    [/(Strg|Ctrl)\+/g, "⌘"],
    [/F11/g, "⌃⌘F"]
  ];

  function platformize(str) {
    if (!IS_MAC || typeof str !== "string") return str;
    for (const [re, sub] of MAC_REPLACEMENTS) str = str.replace(re, sub);
    return str;
  }

  function normalizeLang(lang) {
    return lang && TRANSLATIONS[lang] ? lang : "de";
  }

  function t(lang, key, vars = null) {
    const code = normalizeLang(lang);
    let str = platformize(TRANSLATIONS[code][key] ?? TRANSLATIONS.de[key] ?? key);
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        str = str.replaceAll(`{${k}}`, String(v));
      }
    }
    return str;
  }

  function getLyricsOverlaySrc(lang) {
    const code = normalizeLang(lang);
    return LYRICS_OVERLAYS[code] || LYRICS_OVERLAYS.de;
  }

  function getLocale(lang) {
    return LOCALES[normalizeLang(lang)] || "de";
  }

  function translateProgress(lang, raw) {
    if (!raw) return t(lang, "progress.exporting");
    const lower = String(raw).toLowerCase();
    if (lower.includes("verbinde")) return t(lang, "progress.atemConnecting");
    if (lower.includes("kodiere") || lower.includes("konvertiere") || lower.includes("bereite")) return t(lang, "progress.atemEncoding");
    if (lower.includes("main")) return t(lang, "progress.atemUploadingMain");
    if (lower.includes("key")) return t(lang, "progress.atemUploadingKey");
    if (lower.includes("media player") || lower.includes("mp")) return t(lang, "progress.atemApplying");
    if (lower.includes("export")) return t(lang, "progress.exporting");
    return raw;
  }

  function applyDom(lang) {
    const code = normalizeLang(lang);
    document.documentElement.lang = getLocale(code);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(code, el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      el.title = t(code, el.dataset.i18nTitle);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.placeholder = t(code, el.dataset.i18nPlaceholder);
    });

    const overlaySrc = getLyricsOverlaySrc(code);
    document.querySelectorAll(".lyrics-overlay").forEach((img) => {
      if (img.getAttribute("src") !== overlaySrc) {
        img.setAttribute("src", overlaySrc);
      }
    });
  }

  window.HGM_I18N = {
    IS_MAC,
    LYRICS_OVERLAYS,
    normalizeLang,
    t,
    getLyricsOverlaySrc,
    getLocale,
    translateProgress,
    applyDom
  };
})();
