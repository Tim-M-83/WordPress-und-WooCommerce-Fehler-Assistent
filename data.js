/* Globale Inhalts- und Diagnosedaten. Keine externen Datenquellen erforderlich. */
(function () {
  "use strict";

  const serviceUrl = "https://mediencenteressen.com/wordpress-woocommerce-fehler-assistent/";

  const step = (title, instruction, risk = "green", effort = "5–10 Min.") => ({ title, instruction, risk, effort });
  const cause = (title, explanation, check) => ({ title, explanation, check });

  window.APP_DATA = {
    config: {
      name: "WordPress & WooCommerce Fehler-Assistent",
      serviceUrl,
      storageKey: "wpwc-fehler-assistent-v1",
      version: "1.1.0"
    },

    riskLevels: {
      green: { label: "Grün", title: "Sichere Maßnahme", description: "In der Regel ohne tiefen technischen Eingriff möglich." },
      yellow: { label: "Gelb", title: "Mit Vorsicht", description: "Vorher Backup prüfen, Auswirkungen bedenken und Änderungen dokumentieren." },
      red: { label: "Rot", title: "Nur mit Backup oder Fachwissen", description: "Kann Website, Daten oder Bestellungen beeinflussen." }
    },

    urgencyLevels: {
      low: { label: "Niedrig", text: "Die Website ist grundsätzlich nutzbar; ein geplanter Termin reicht meist aus.", reaction: "Innerhalb der nächsten Tage prüfen" },
      medium: { label: "Mittel", text: "Eine einzelne Funktion ist gestört und sollte zeitnah geprüft werden.", reaction: "Innerhalb von 24–48 Stunden prüfen" },
      high: { label: "Hoch", text: "Wichtige Funktionen sind beeinträchtigt; Folgeschäden oder Ausfälle sind möglich.", reaction: "Noch heute prüfen" },
      critical: { label: "Kritisch", text: "Website, Backend oder Bestellprozess sind geschäftskritisch beeinträchtigt.", reaction: "Sofort reagieren" },
      security: { label: "Sicherheitskritisch", text: "Die Angaben enthalten Hinweise auf einen möglichen Sicherheitsvorfall.", reaction: "Sofort absichern und fachlich prüfen lassen" }
    },

    questions: {
      projectType: {
        label: "Welche Art von Projekt ist betroffen?", type: "single", required: true,
        options: [
          ["business-site", "WordPress-Unternehmenswebsite", "Klassische Website für Unternehmen oder Selbstständige"],
          ["blog", "WordPress-Blog / Magazin", "Beiträge, Kategorien und redaktionelle Inhalte"],
          ["elementor", "WordPress mit Elementor", "Website mit Elementor oder Elementor Pro"],
          ["pagebuilder", "WordPress mit Divi oder anderem Pagebuilder", "Visueller Editor, Theme- oder Template-System"],
          ["woocommerce", "WooCommerce-Shop", "Produkte, Warenkorb, Checkout und Bestellungen"],
          ["woocommerce-payment", "WooCommerce mit Zahlungsanbieter", "Shop mit PayPal, Stripe, Klarna, Mollie oder WooPayments"],
          ["membership", "Mitgliederbereich / Kursplattform", "Login, geschützte Inhalte oder Lernplattform"],
          ["multilingual", "Mehrsprachige WordPress-Seite", "Website mit mehreren Sprachen"],
          ["unsure", "Ich bin mir unsicher", "Der Assistent grenzt das Problem trotzdem ein"]
        ]
      },
      criticality: {
        label: "Wie kritisch ist das Problem aktuell?", type: "single", required: true,
        options: [
          ["site-offline", "Die komplette Website ist offline"], ["shop-blocked", "Der Shop kann keine Bestellungen annehmen"],
          ["backend-unreachable", "Das Backend ist nicht erreichbar"], ["function-broken", "Einzelne Funktionen sind gestört"],
          ["design-only", "Es betrifft nur Design / Darstellung"], ["unsure", "Ich bin mir unsicher"]
        ]
      },
      area: {
        label: "Wo tritt der Fehler hauptsächlich auf?", type: "single", required: true,
        options: [
          ["whole-site", "Komplette Website"], ["frontend", "WordPress-Frontend"], ["backend", "WordPress-Backend / Dashboard"],
          ["login", "Login-Bereich"], ["single-content", "Einzelne Seite oder Beitrag"], ["pagebuilder", "Elementor / Pagebuilder"],
          ["theme", "Theme / Design"], ["plugins", "Plugins"], ["contact-form", "Kontaktformular"],
          ["woocommerce", "WooCommerce allgemein"], ["products", "Produkte"], ["cart", "Warenkorb"], ["checkout", "Checkout"],
          ["payment", "Zahlung"], ["shipping", "Versand"], ["wc-email", "WooCommerce-E-Mails"], ["account", "Kundenkonto"],
          ["performance", "Performance / Ladezeit"], ["ssl", "SSL / Weiterleitungen"], ["database-hosting", "Datenbank / Hosting"],
          ["unknown", "Ich weiß es nicht"]
        ]
      },
      symptom: {
        label: "Welches Problem beschreibt den Fehler am besten?", type: "single", required: true,
        options: [
          ["critical-error", "Kritischer WordPress-Fehler"], ["white-screen", "Weiße Seite / White Screen"], ["http-500", "HTTP 500 Fehler"],
          ["404", "404-Fehler"], ["database-error", "Datenbankverbindungsfehler"], ["maintenance", "Wartungsmodus bleibt hängen"],
          ["redirect-loop", "Weiterleitungsschleife"], ["login-failed", "Login funktioniert nicht"], ["backend-slow", "Backend lädt sehr langsam"],
          ["elementor-not-loading", "Elementor lädt nicht"], ["layout-broken", "Design / Layout ist kaputt"], ["assets-missing", "CSS oder Bilder fehlen"],
          ["js-broken", "JavaScript-Funktionen funktionieren nicht"], ["form-not-sending", "Kontaktformular sendet nicht"],
          ["checkout-broken", "WooCommerce Checkout funktioniert nicht"], ["payment-missing", "Zahlungsart wird nicht angezeigt"],
          ["payment-fails", "Zahlung bricht ab"], ["shipping-missing", "Versandoptionen fehlen"], ["mail-missing", "Bestellmails kommen nicht an"],
          ["products-wrong", "Produkte werden falsch angezeigt"], ["cart-empties", "Warenkorb leert sich"], ["site-slow", "Website ist sehr langsam"],
          ["mobile-only", "Fehler nur mobil sichtbar"], ["users-only", "Fehler nur bei bestimmten Nutzern sichtbar"], ["other", "Sonstiger Fehler"]
        ]
      },
      changes: {
        label: "Was wurde kurz vor dem Fehler geändert?", type: "multi", required: true,
        options: [
          ["wordpress-update", "WordPress wurde aktualisiert"], ["woocommerce-update", "WooCommerce wurde aktualisiert"],
          ["plugin-update", "Ein Plugin wurde aktualisiert"], ["multiple-plugin-update", "Mehrere Plugins wurden aktualisiert"],
          ["new-plugin", "Ein neues Plugin wurde installiert"], ["plugin-deleted", "Ein Plugin wurde gelöscht"],
          ["theme-update", "Theme wurde aktualisiert"], ["theme-change", "Theme wurde gewechselt"], ["php-change", "PHP-Version wurde geändert"],
          ["hosting-change", "Hosting wurde geändert"], ["migration", "Website wurde umgezogen"], ["ssl-change", "SSL wurde aktiviert oder geändert"],
          ["cache-change", "Cache-/Speed-Plugin wurde eingerichtet"], ["cdn-change", "CDN wurde eingerichtet oder geändert"],
          ["payment-change", "Zahlungsanbieter wurde eingerichtet oder geändert"], ["shipping-change", "Versandregeln wurden geändert"],
          ["wc-settings-change", "WooCommerce-Einstellungen wurden geändert"], ["code-change", "Code wurde angepasst"],
          ["database-change", "Datenbank wurde bearbeitet"], ["none-known", "Keine Änderung bekannt"], ["unknown", "Ich weiß es nicht"]
        ]
      },
      onset: {
        label: "Wann ist der Fehler erstmals aufgetreten?", type: "single", required: true,
        options: [["now", "Gerade eben"], ["today", "Heute"], ["days", "Vor wenigen Tagen"], ["weeks", "Vor einigen Wochen"], ["after-update", "Nach einem Update"], ["gradual", "Schleichend / immer schlimmer"], ["unknown", "Unklar"]]
      },
      access: {
        label: "Worauf haben Sie aktuell Zugriff?", type: "multi", required: true,
        options: [["backend", "WordPress-Backend"], ["hosting", "Hosting-Kundenbereich"], ["ftp", "FTP / SFTP"], ["database", "Datenbank / phpMyAdmin"], ["email", "E-Mail-Postfach"], ["backup", "Backup-System"], ["staging", "Staging-Umgebung"], ["logs", "Fehlerprotokolle / Logs"], ["none", "Gar kein Zugriff"], ["unknown", "Ich bin mir unsicher"]]
      },
      backup: {
        label: "Gibt es ein aktuelles Backup?", type: "single", required: true,
        options: [["yes", "Ja, sicher vorhanden"], ["probably", "Vermutlich ja"], ["no", "Nein"], ["unknown", "Ich weiß es nicht"]]
      },
      experience: {
        label: "Wie sicher fühlen Sie sich bei technischen Änderungen?", type: "single", required: true,
        options: [["expert", "Sehr sicher"], ["some", "Etwas Erfahrung vorhanden"], ["unsure", "Eher unsicher"], ["none", "Gar keine Erfahrung"]]
      },
      shopAreas: {
        label: "Welcher Shop-Bereich ist betroffen?", type: "multi", required: true,
        options: [["products", "Produktseiten"], ["categories", "Kategorien"], ["cart", "Warenkorb"], ["checkout", "Checkout"], ["payment", "Zahlung"], ["shipping", "Versand"], ["coupons", "Gutscheine"], ["taxes", "Steuern"], ["emails", "Bestell-E-Mails"], ["account", "Kundenkonto"], ["subscriptions", "Abonnements"], ["digital", "Digitale Produkte"], ["variations", "Produktvarianten"], ["stock", "Lagerbestand"], ["interfaces", "Schnittstellen / Warenwirtschaft"], ["unknown", "Unklar"]]
      },
      paymentProvider: {
        label: "Welcher Zahlungsanbieter ist betroffen?", type: "single", required: true,
        options: [["paypal", "PayPal"], ["stripe", "Stripe"], ["klarna", "Klarna"], ["mollie", "Mollie"], ["woopayments", "WooPayments"], ["bank", "Banküberweisung"], ["invoice", "Rechnung"], ["multiple", "Mehrere Anbieter"], ["none", "Keine Zahlung betroffen"], ["unknown", "Ich weiß es nicht"]]
      },
      productScope: {
        label: "Bei welchen Produkten tritt der Fehler auf?", type: "single", required: true,
        options: [["all", "Bei allen Produkten"], ["some", "Nur bei bestimmten Produkten"], ["variations", "Nur bei Variantenprodukten"], ["digital", "Nur bei digitalen Produkten"], ["cart", "Nur im Warenkorb"], ["checkout", "Nur im Checkout"], ["unknown", "Unklar"]]
      },
      emailTypes: {
        label: "Welche E-Mails sind betroffen?", type: "multi", required: true,
        options: [["contact", "Kontaktformular-Mails"], ["customer-order", "Bestellbestätigung an Kunden"], ["admin-order", "Bestellbenachrichtigung an Shopbetreiber"], ["password", "Passwort-zurücksetzen-Mails"], ["registration", "Registrierungs-E-Mails"], ["admin", "Admin-Benachrichtigungen"], ["all", "Alle WordPress-Mails"], ["unknown", "Unklar"]]
      },
      emailBehavior: {
        label: "Was passiert mit den E-Mails?", type: "single", required: true,
        options: [["missing", "E-Mails kommen gar nicht an"], ["spam", "E-Mails landen im Spam"], ["delayed", "E-Mails kommen verspätet an"], ["some-recipients", "Nur manche Empfänger erhalten E-Mails"], ["wrong-sender", "Absender wirkt falsch"], ["form-error", "Fehlermeldung im Formular"], ["form-loading", "Formular lädt endlos"], ["unknown", "Unklar"]]
      },
      smtp: { label: "Wird ein SMTP-Plugin genutzt?", type: "single", required: true, options: [["yes", "Ja"], ["no", "Nein"], ["unknown", "Ich weiß es nicht"]] },
      slowAreas: {
        label: "Was ist langsam?", type: "multi", required: true,
        options: [["all", "Gesamte Website"], ["backend", "Nur WordPress-Backend"], ["shop", "Nur WooCommerce-Shop"], ["checkout", "Nur Checkout"], ["products", "Nur Produktseiten"], ["mobile", "Nur mobile Ansicht"], ["logged-in", "Nur nach Login"], ["unknown", "Unklar"]]
      },
      slowSince: { label: "Seit wann ist die Website langsam?", type: "single", required: true, options: [["sudden", "Plötzlich"], ["update", "Nach Update"], ["gradual", "Schleichend"], ["always", "Schon immer"], ["unknown", "Unklar"]] },
      optimizations: {
        label: "Welche Optimierungen sind aktiv?", type: "multi", required: true,
        options: [["cache", "Cache-Plugin"], ["images", "Bildoptimierung"], ["cdn", "CDN"], ["minify", "Minify / CSS-JS-Optimierung"], ["database", "Datenbankoptimierung"], ["woocommerce", "WooCommerce-Optimierung"], ["none", "Keine"], ["unknown", "Ich weiß es nicht"]]
      },
      security: {
        label: "Gibt es Hinweise auf einen Hack oder Sicherheitsvorfall?", type: "multi", required: true,
        options: [["redirects", "Unbekannte Weiterleitungen"], ["foreign-content", "Fremde Inhalte auf der Website"], ["unknown-admins", "Neue unbekannte Admin-Benutzer"], ["google-warning", "Warnung von Google"], ["host-warning", "Warnung vom Hosting-Anbieter"], ["spam-index", "Spam-Seiten im Index"], ["odd-files", "Ungewöhnliche Dateien"], ["login-attempts", "Extrem viele Login-Versuche"], ["blocked", "Website wurde gesperrt"], ["none", "Keine Hinweise"], ["unknown", "Ich weiß es nicht"]]
      }
    },

    profiles: [
      {
        id: "critical-after-update", title: "Kritischer WordPress-Fehler nach Update", shortDescription: "Ihre Angaben passen zu einem technischen Fehler, der häufig nach einer nicht vollständig kompatiblen Aktualisierung auftritt.",
        match: { symptoms: ["critical-error", "white-screen", "http-500"], areas: ["whole-site", "frontend", "backend"], changes: ["wordpress-update", "plugin-update", "multiple-plugin-update", "theme-update", "php-change"], projects: [] },
        riskLevel: "red", urgency: "high",
        likelyCauses: [cause("Plugin- oder Theme-Inkompatibilität", "Eine aktualisierte Erweiterung kann mit WordPress, PHP oder einer anderen Erweiterung kollidieren.", "Zeitpunkt des Fehlers mit Update-Protokoll und WordPress-Fehler-E-Mail vergleichen."), cause("PHP- oder Speicherproblem", "Neue Versionen benötigen teils mehr Speicher oder andere PHP-Versionen.", "PHP-Fehlerlog auf memory exhausted, fatal error oder deprecated-Hinweise prüfen."), cause("Unvollständige Aktualisierung", "Verbindungsabbruch oder Dateirechte können einzelne Dateien unvollständig hinterlassen.", "Update-Status, Wartungsmodus und Hosting-Logs kontrollieren."), cause("Beschädigter Cache", "Alte PHP-, Seiten- oder Objekt-Cache-Daten können nach Updates weiter ausgeliefert werden.", "Cache kontrolliert leeren und erneut testen.")],
        safeFirstSteps: [step("Backup-Stand bestätigen", "Prüfen Sie Datum, Umfang und Wiederherstellbarkeit des letzten Backups."), step("WordPress-Fehler-E-Mail prüfen", "Suchen Sie im Admin-Postfach nach einer E-Mail zum technischen Wiederherstellungsmodus."), step("Fehlerprotokoll ansehen", "Öffnen Sie das PHP- oder Server-Fehlerlog im Hosting-Kundenbereich."), step("Caches leeren", "Leeren Sie Hosting-, Plugin- und Browser-Cache, ohne Konfigurationen zu verändern.")],
        detailedSteps: ["Zeitpunkt des Ausfalls und zuletzt ausgeführte Updates notieren.", "Aktuelles vollständiges Backup und Zugriff auf Hosting oder FTP bestätigen.", "WordPress-Fehler-E-Mail sowie Hosting-Fehlerlog nach der zuerst genannten Datei durchsuchen.", "Auf einer Staging-Umgebung oder außerhalb aktiver Geschäftszeiten die zuletzt geänderte Erweiterung testweise deaktivieren.", "Website, Backend und zentrale Formulare bzw. Checkout erneut prüfen und Ergebnis dokumentieren."],
        avoid: ["Plugins oder Core-Dateien nicht wahllos per FTP löschen.", "PHP-Version oder wp-config.php nicht ohne Backup und Rückweg verändern.", "Ein altes Backup nicht blind über neue Bestellungen oder Inhalte spielen."],
        whenToGetHelp: ["Website und Backend sind gleichzeitig nicht erreichbar.", "Das Log nennt Core-, Datenbank- oder unbekannte Dateifehler.", "Kein geprüftes Backup oder kein sicherer Zugriff ist vorhanden."],
        reportHints: ["Genaue Uhrzeit des Fehlers", "Liste der Updates unmittelbar davor", "Erste relevante Zeilen aus dem PHP-Fehlerlog"]
      },
      {
        id: "plugin-conflict", title: "Möglicher Plugin-Konflikt", shortDescription: "Besonders wahrscheinlich ist eine Unverträglichkeit zwischen einer kürzlich geänderten Erweiterung, dem Theme oder einer Optimierung.",
        match: { symptoms: ["critical-error", "layout-broken", "js-broken", "users-only"], areas: ["plugins", "backend", "woocommerce", "frontend"], changes: ["plugin-update", "multiple-plugin-update", "new-plugin", "cache-change"] },
        riskLevel: "yellow", urgency: "medium",
        likelyCauses: [cause("Inkompatible Plugin-Version", "Plugin und WordPress, WooCommerce oder PHP passen möglicherweise nicht zusammen.", "Changelog und Kompatibilitätsangaben der zuletzt geänderten Erweiterung prüfen."), cause("Konflikt zwischen Erweiterungen", "Zwei Plugins greifen auf dieselbe Funktion, Session oder JavaScript-Ressource zu.", "Auf Staging nacheinander testen und nach jedem Schritt prüfen."), cause("Cache-/Minify-Konflikt", "Zusammengefasste oder verzögert geladene Skripte können Funktionen blockieren.", "Optimierung kontrolliert pausieren und Caches leeren."), cause("Veraltetes Theme", "Das Theme überschreibt möglicherweise Plugin-Templates oder nutzt veraltete Funktionen.", "Theme- und Template-Status im Systembericht prüfen.")],
        safeFirstSteps: [step("Änderungen dokumentieren", "Notieren Sie Plugin-Namen, Versionen und den exakten Fehlerzeitpunkt."), step("Privates Fenster testen", "Prüfen Sie die Funktion ohne bestehende Cookies und Browser-Cache."), step("Alle Caches leeren", "Leeren Sie Browser-, Plugin-, Hosting- und gegebenenfalls CDN-Cache."), step("Plugin kontrolliert testen", "Deaktivieren Sie nur die zuletzt geänderte Erweiterung und testen Sie erneut.", "yellow", "10–20 Min.")],
        detailedSteps: ["Backup prüfen und möglichst eine Staging-Kopie verwenden.", "Zuletzt installierte oder aktualisierte Plugins auflisten.", "Cache leeren und Minify/Combine vorübergehend pausieren.", "Zuerst nur das wahrscheinlichste Plugin testweise deaktivieren.", "Fehler erneut auslösen und Ergebnis samt Browser/URL dokumentieren.", "Plugin wieder aktivieren oder kompatible Version bzw. Alternative planen."],
        avoid: ["Nicht alle Plugins gleichzeitig auf einer aktiven Live-Seite deaktivieren.", "Plugin-Dateien nicht manuell löschen, solange eine normale Deaktivierung möglich ist.", "Nicht mehrere Variablen gleichzeitig ändern – sonst bleibt die Ursache unklar."],
        whenToGetHelp: ["Der Fehler betrifft Bestellungen, Zahlungen oder personenbezogene Daten.", "Die Website fällt beim Test vollständig aus.", "Ein Konflikt lässt sich auf Staging nicht eindeutig isolieren."], reportHints: ["Plugin-Liste mit Versionen", "Zuletzt aktualisierte Plugins", "Browser-Konsole oder Fehlerlog"]
      },
      {
        id: "theme-builder", title: "Theme- oder Pagebuilder-Problem", shortDescription: "Das Fehlerbild spricht für veraltete CSS-/JavaScript-Dateien, einen Template-Konflikt oder eine nicht passende Theme-/Builder-Version.",
        match: { symptoms: ["elementor-not-loading", "layout-broken", "assets-missing", "mobile-only", "js-broken"], areas: ["pagebuilder", "theme", "single-content"], changes: ["theme-update", "theme-change", "plugin-update", "cache-change", "cdn-change"], projects: ["elementor", "pagebuilder"] },
        riskLevel: "yellow", urgency: "medium",
        likelyCauses: [cause("Veralteter CSS-Cache", "Generierte Styles passen nicht mehr zur aktuellen Seite oder Builder-Version.", "CSS neu generieren und alle Cache-Ebenen leeren."), cause("Theme-/Builder-Inkompatibilität", "Theme, Pro-Addon und Pagebuilder können unterschiedliche Versionen verwenden.", "Versionen und Systemanforderungen vergleichen."), cause("CSS-/JS-Optimierung", "Minify, Combine oder verzögertes Laden verändert die Ausführungsreihenfolge.", "Optimierungsfunktionen einzeln testweise pausieren."), cause("Template-Überschreibung", "Theme oder Child-Theme überschreibt veraltete Templates.", "Systemstatus und Theme-Overrides kontrollieren.")],
        safeFirstSteps: [step("Caches leeren", "Leeren Sie Builder-, Cache-, Hosting- und Browser-Cache."), step("CSS neu generieren", "Nutzen Sie die Werkzeugfunktion Ihres Builders zur Regeneration von CSS/Dateien."), step("Inkognito und mobil testen", "Vergleichen Sie privates Fenster, Desktop und Smartphone."), step("Optimierung pausieren", "Deaktivieren Sie Minify/Combine nur testweise und leeren Sie danach den Cache.", "yellow")],
        detailedSteps: ["Betroffene URLs und Geräteansichten dokumentieren.", "Builder-Werkzeuge öffnen und CSS-/Dateien neu generieren.", "Alle Cache-Ebenen in sinnvoller Reihenfolge leeren.", "Theme-, Builder- und Pro-Addon-Versionen vergleichen.", "Auf Staging den abgesicherten Modus oder die Optimierungs-Ausnahmen testen."],
        avoid: ["Theme auf der Live-Seite nicht ohne Vorschau oder Backup wechseln.", "Custom CSS nicht vorschnell überschreiben.", "Nicht gleichzeitig Theme, Builder und Optimierung ändern."], whenToGetHelp: ["Globale Templates oder Shop-Seiten sind betroffen.", "Editor und Frontend sind gleichzeitig nicht nutzbar.", "Eigene Theme-/Child-Theme-Anpassungen müssen geprüft werden."], reportHints: ["Betroffene URLs", "Theme- und Builder-Version", "Screenshot Desktop/Mobil"]
      },
      {
        id: "wc-checkout", title: "WooCommerce Checkout-Problem", shortDescription: "Da der Bestellabschluss betroffen ist, sollten Cache, Sessions, Versand, Steuern und Checkout-Erweiterungen systematisch geprüft werden.",
        match: { symptoms: ["checkout-broken", "payment-fails", "payment-missing", "cart-empties", "js-broken"], areas: ["checkout", "cart", "woocommerce"], changes: ["woocommerce-update", "plugin-update", "wc-settings-change", "cache-change"], projects: ["woocommerce", "woocommerce-payment"] },
        riskLevel: "red", urgency: "high",
        likelyCauses: [cause("Cache auf dynamischen Shop-Seiten", "Warenkorb, Checkout und Mein Konto dürfen meist nicht statisch gecacht werden.", "Ausschlussregeln des Cache-Plugins und CDN prüfen."), cause("Checkout-/Payment-Konflikt", "Eine Erweiterung blockiert Validierung, Session oder JavaScript im Checkout.", "Browser-Konsole sowie WooCommerce- und Payment-Logs prüfen."), cause("Versand- oder Steuerregel", "Ohne passende Versandmethode oder vollständige Adresse kann der Abschluss blockieren.", "Testadresse und Versandzonen systematisch abgleichen."), cause("Fehlende Pflichtseiten / Endpunkte", "Checkout-Seite oder WooCommerce-Endpunkte sind möglicherweise falsch zugeordnet.", "WooCommerce-Erweitert-Seiteneinrichtung prüfen.")],
        safeFirstSteps: [step("Inkognito-Testbestellung", "Testen Sie mit einem klar gekennzeichneten Testprodukt und privatem Browserfenster."), step("Systemstatus ansehen", "Öffnen Sie WooCommerce > Status und notieren Sie rote Hinweise."), step("Logs prüfen", "Kontrollieren Sie WooCommerce > Status > Protokolle für den Testzeitpunkt."), step("Cache-Ausschlüsse prüfen", "Stellen Sie sicher, dass Warenkorb, Checkout und Konto nicht gecacht werden.", "yellow")],
        detailedSteps: ["Backup prüfen und aktive Verkaufszeiten berücksichtigen.", "Mit Testprodukt, Testkunde und privatem Fenster den Fehler reproduzieren.", "Adresse, Versandzone, Steuerberechnung und verfügbare Zahlungsarten notieren.", "WooCommerce-, Zahlungs- und Browser-Logs zum selben Zeitpunkt vergleichen.", "Auf Staging zuletzt geänderte Checkout-/Payment-Erweiterung isoliert testen."],
        avoid: ["Keine Live-Bestellungen oder Kundendaten löschen.", "Checkout-Plugins nicht gesammelt während aktiver Verkäufe deaktivieren.", "Keine echten Zahlungen ohne abgestimmten Test- und Erstattungsprozess ausführen."], whenToGetHelp: ["Es gehen nachweislich Bestellungen oder Zahlungen verloren.", "Bestellstatus und tatsächliche Zahlung weichen voneinander ab.", "Der Checkout ist für alle Kunden blockiert."], reportHints: ["Testprodukt und Testadresse", "Exakter Fehlersatz", "WooCommerce-Systemstatus und Log-Zeitpunkt"]
      },
      {
        id: "wc-payment", title: "WooCommerce Zahlungsanbieter-Problem", shortDescription: "Die Angaben passen zu einer fehlerhaften Verbindung, Konfiguration oder Rückmeldung des Zahlungsanbieters.",
        match: { symptoms: ["payment-missing", "payment-fails", "checkout-broken"], areas: ["payment", "checkout"], changes: ["payment-change", "plugin-update", "ssl-change"], projects: ["woocommerce-payment"] },
        riskLevel: "red", urgency: "high",
        likelyCauses: [cause("Test-/Live-Modus oder Zugangsdaten", "API-Schlüssel und Betriebsmodus passen möglicherweise nicht zusammen.", "Modus und Schlüssel im Anbieter-Dashboard vergleichen, Schlüssel niemals in den Bericht kopieren."), cause("Webhook-Problem", "Der Anbieter kann den finalen Zahlungsstatus nicht an WooCommerce melden.", "Webhook-Status und letzte Zustellversuche im Anbieter-Dashboard prüfen."), cause("Land, Währung oder Betrag", "Die Zahlungsart ist für den Warenkorb oder Kundenstandort nicht verfügbar.", "Verfügbarkeit mit Testwarenkörben und Anbieterregeln vergleichen."), cause("SSL- oder Checkout-Konflikt", "Sichere Rückleitung, Cookies oder Checkout-Skript werden blockiert.", "SSL, Browser-Konsole und Plugin-Logs prüfen.")],
        safeFirstSteps: [step("Zahlungs-Logs prüfen", "Öffnen Sie das passende WooCommerce-Protokoll und notieren Sie Fehlercode und Uhrzeit."), step("Modus kontrollieren", "Prüfen Sie, ob Shop und Anbieter beide im vorgesehenen Live- oder Testmodus laufen."), step("Verfügbarkeit testen", "Testen Sie Land, Währung, Betrag und Produkttyp mit einem definierten Testprodukt."), step("Verbindung ändern", "API-Schlüssel oder Webhooks nur mit sicherem Zugang und dokumentiertem Rückweg anpassen.", "red", "20–45 Min.")],
        detailedSteps: ["Betroffene Zahlart, Betrag, Land und Zeitpunkt dokumentieren.", "WooCommerce- und Anbieter-Log über denselben Test vergleichen.", "Live-/Testmodus und Plugin-Version kontrollieren.", "Webhook-Status prüfen, ohne geheime Schlüssel zu teilen.", "Mit kleinem Testprodukt außerhalb aktiver Verkaufszeiten erneut testen."],
        avoid: ["API-Schlüssel niemals in Screenshots oder Fehlerberichte kopieren.", "Keine echten Kundenbestellungen als Test verändern.", "Webhooks nicht blind mehrfach anlegen."], whenToGetHelp: ["Geld wurde belastet, aber keine korrekte Bestellung angelegt.", "Mehrere Zahlungsarten fallen aus.", "Unklar ist, ob Kundenzahlungsdaten betroffen sind."], reportHints: ["Anbieter und Plugin-Version", "Fehlercode ohne Zugangsdaten", "Betrag, Währung und Land"]
      },
      {
        id: "wc-shipping", title: "WooCommerce Versandproblem", shortDescription: "Wahrscheinlich greift für die verwendete Lieferadresse keine vollständige Versandzone, -methode oder Produktregel.",
        match: { symptoms: ["shipping-missing", "checkout-broken"], areas: ["shipping", "checkout"], changes: ["shipping-change", "wc-settings-change"], projects: ["woocommerce", "woocommerce-payment"] },
        riskLevel: "yellow", urgency: "high",
        likelyCauses: [cause("Versandzone greift nicht", "Land, Region oder Postleitzahl passen zu keiner aktiven Zone.", "Testadresse von spezifischster Zone bis Rest-der-Welt prüfen."), cause("Produktdaten unvollständig", "Gewicht, Maße, Versandklasse oder Produkttyp beeinflussen die Methode.", "Betroffene Produkte mit einem funktionierenden Produkt vergleichen."), cause("Bedingte Versandregel", "Mindestwert, Klasse oder Plugin-Bedingung schließt den Warenkorb aus.", "Regeln mit einem einfachen Testwarenkorb einzeln prüfen."), cause("Cache oder Session", "Eine alte Kundenadresse bzw. Session liefert veraltete Methoden.", "Inkognito mit neu eingegebener Adresse testen.")],
        safeFirstSteps: [step("Testadresse verwenden", "Testen Sie eine vollständige Adresse inklusive PLZ, Ort und Land im privaten Fenster."), step("Versandzonen lesen", "Prüfen Sie Reihenfolge, Länder, PLZ-Bereiche und aktive Methoden."), step("Produktdaten vergleichen", "Vergleichen Sie Gewicht, Maße, Versandklasse und Produkttyp."), step("Regeln verändern", "Ändern Sie aktive Versandregeln nur dokumentiert und möglichst auf Staging.", "yellow")],
        detailedSteps: ["Fehlerhafte Lieferadresse und Warenkorb anonymisiert notieren.", "Versandzone und Zonenreihenfolge kontrollieren.", "Produktgewicht, Maße, Klasse und virtuellen Status prüfen.", "Mindestwerte und bedingte Regeln vergleichen.", "Mit Testadresse und einfachem Produkt erneut testen."],
        avoid: ["Versandzonen nicht löschen, bevor die Konfiguration dokumentiert ist.", "Keine Pauschalen im Live-Shop ohne Test verändern.", "Kundendaten im Bericht anonymisieren."], whenToGetHelp: ["Viele Länder oder komplexe Tabellenraten sind betroffen.", "Der Checkout ist vollständig blockiert.", "Eine externe Versand-Schnittstelle liefert Fehler."], reportHints: ["Anonymisierte PLZ/Land", "Produktart und Versandklasse", "Erwartete und tatsächlich angezeigte Methode"]
      },
      {
        id: "wc-email", title: "WooCommerce E-Mail-Problem", shortDescription: "Die Bestellung kann korrekt angelegt sein, während Versandweg, Absenderauthentifizierung oder WooCommerce-Mailkonfiguration die Zustellung verhindert.",
        match: { symptoms: ["mail-missing"], areas: ["wc-email"], changes: ["woocommerce-update", "plugin-update", "hosting-change"], projects: ["woocommerce", "woocommerce-payment"] },
        riskLevel: "yellow", urgency: "medium",
        likelyCauses: [cause("Kein zuverlässiger SMTP-Versand", "PHP-Mail wird von Hostern oder Empfängern häufig eingeschränkt.", "SMTP-Test und Mail-Protokoll durchführen."), cause("WooCommerce-Mail deaktiviert", "Empfänger oder Ereignis kann in den Mail-Einstellungen fehlen.", "WooCommerce > Einstellungen > E-Mails prüfen."), cause("SPF, DKIM oder DMARC", "Die Absenderdomain ist nicht ausreichend authentifiziert.", "DNS-Einträge beim Mailanbieter prüfen lassen."), cause("Template-/Statuslogik", "Die Mail wird nur bei einem bestimmten Bestellstatus ausgelöst.", "Bestellnotizen und Statuswechsel vergleichen.")],
        safeFirstSteps: [step("Bestellung prüfen", "Kontrollieren Sie Bestellstatus und Bestellnotizen, ohne Kundendaten zu verändern."), step("Mail-Einstellungen prüfen", "Prüfen Sie Aktivierung, Empfänger und Absenderdomain."), step("Spam und Protokoll prüfen", "Kontrollieren Sie Spam-Ordner und gegebenenfalls ein vorhandenes Mail-Log."), step("SMTP einrichten", "Nutzen Sie einen legitimen Mailanbieter; Zugangsdaten geschützt behandeln.", "yellow", "20–45 Min.")],
        detailedSteps: ["Bestellnummer, Status, Empfänger-Domain und Zeitpunkt notieren.", "Prüfen, ob die jeweilige WooCommerce-Mail aktiviert ist.", "Testmail über vorhandenes SMTP-/Mail-Tool versenden.", "Spam und Mail-Log auf Annahme oder Ablehnung prüfen.", "SPF, DKIM und DMARC mit Mailanbieter bzw. DNS-Verantwortlichen prüfen."],
        avoid: ["Keine echten Kundendaten in öffentliche Berichte kopieren.", "Absender nicht auf fremde Domains setzen.", "DNS-Einträge nicht ohne Kenntnis bestehender Maildienste ersetzen."], whenToGetHelp: ["Alle WordPress-Mails fallen aus.", "Bestellmails enthalten falsche oder fremde Daten.", "DNS-/Mailserver-Konfiguration ist unklar."], reportHints: ["Mailtyp und Zeitpunkt", "Bestellstatus", "SMTP-Testresultat ohne Zugangsdaten"]
      },
      {
        id: "contact-form", title: "Kontaktformular sendet nicht", shortDescription: "Formular-Konfiguration, Spam-Schutz, JavaScript oder der Mailversand sind die häufigsten Ansatzpunkte.",
        match: { symptoms: ["form-not-sending", "js-broken"], areas: ["contact-form"], changes: ["plugin-update", "cache-change", "cdn-change"], projects: [] },
        riskLevel: "yellow", urgency: "medium",
        likelyCauses: [cause("Mail-Empfänger oder Absender falsch", "Formular und Domain stimmen möglicherweise nicht mit der Mailkonfiguration überein.", "Formular-Mailtab kontrollieren, ohne Zugangsdaten offenzulegen."), cause("SMTP fehlt oder schlägt fehl", "Die Nachricht wird erzeugt, aber nicht zuverlässig übermittelt.", "SMTP-Test und Mail-Log prüfen."), cause("Captcha-/Spam-Schutz", "Token, Domain oder Zeitprüfung kann das Absenden blockieren.", "Browser-Konsole und Captcha-Konfiguration prüfen."), cause("JavaScript-/Cache-Konflikt", "Das Formular-Skript wird verzögert, zusammengeführt oder blockiert.", "Inkognito testen und Optimierung für Formularseite pausieren.")],
        safeFirstSteps: [step("Testdaten dokumentieren", "Notieren Sie Uhrzeit, Browser und angezeigte Meldung; keine sensiblen Inhalte verwenden."), step("Empfänger prüfen", "Kontrollieren Sie die Zieladresse in der Formularkonfiguration."), step("SMTP-Test senden", "Nutzen Sie die Testfunktion eines vorhandenen SMTP-Plugins."), step("Captcha/Optimierung testen", "Änderungen nur einzeln und nach Backup durchführen.", "yellow")],
        detailedSteps: ["Formular mit neutralen Testdaten im privaten Fenster senden.", "Erfolgsmeldung, Netzwerkanfrage und Browser-Konsole notieren.", "Formular-Empfänger und Absenderdomain kontrollieren.", "SMTP-Test und Mail-Log prüfen.", "Captcha und Cache-/JS-Optimierung einzeln auf Staging testen."],
        avoid: ["Keine echten personenbezogenen Daten für Tests nutzen.", "Spam-Schutz nicht dauerhaft deaktiviert lassen.", "Nicht mehrere Formular- und SMTP-Plugins parallel installieren."], whenToGetHelp: ["Anfragen gehen nachweislich verloren.", "Formular speichert oder versendet falsche Empfängerdaten.", "Datenschutzrelevante Inhalte sind betroffen."], reportHints: ["Formular-Plugin und Version", "Exakte Meldung", "SMTP-/Mail-Log zum Testzeitpunkt"]
      },
      {
        id: "login-backend", title: "Login- oder Backend-Problem", shortDescription: "Cookies, Weiterleitungen, Sicherheitsregeln oder Benutzerrechte können den Zugang zum Dashboard blockieren.",
        match: { symptoms: ["login-failed", "backend-slow", "redirect-loop"], areas: ["login", "backend"], changes: ["plugin-update", "ssl-change", "migration", "cache-change"], projects: [] },
        riskLevel: "yellow", urgency: "high",
        likelyCauses: [cause("Cookie-/Cache-Problem", "Alte Login-Cookies oder gecachte Loginseiten führen häufig zurück zur Anmeldung.", "Privates Fenster und andere Browser testen."), cause("Sicherheitsplugin oder Firewall", "Schutzregeln können IP, Benutzer oder URL blockieren.", "Security-Log bzw. Hosting-Firewall prüfen."), cause("URL-/SSL-Abweichung", "WordPress- und Website-Adresse verwenden unterschiedliche Domains oder Protokolle.", "Weiterleitungsziel und gespeicherte URLs prüfen."), cause("Benutzerrecht oder Passwort", "Rolle, Konto oder Reset-Mail können gestört sein.", "Sicheren Passwort-Reset und Benutzerstatus prüfen.")],
        safeFirstSteps: [step("Privates Fenster testen", "Öffnen Sie /wp-login.php direkt in einem privaten Browserfenster."), step("Cookies löschen", "Löschen Sie nur Cookies der betroffenen Domain und testen Sie erneut."), step("Reset-Mail prüfen", "Fordern Sie einmalig einen Passwort-Reset an und prüfen Sie auch Spam."), step("Security-Regeln prüfen", "Änderungen an Firewall oder Plugins nur kontrolliert durchführen.", "yellow")],
        detailedSteps: ["Exakte Login-URL und Weiterleitungsziel dokumentieren.", "Privates Fenster, anderes Netzwerk und direkten Loginpfad testen.", "Passwort-Reset einmalig auslösen und Mailzustellung prüfen.", "Hosting-/Security-Logs auf Sperre oder 403 prüfen.", "WordPress-/Website-Adresse sowie SSL-Weiterleitungen fachlich kontrollieren."],
        avoid: ["Keine Benutzer direkt in der Datenbank ändern, wenn eine sichere Reset-Methode möglich ist.", ".htaccess nicht blind ersetzen.", "Security-Plugin nicht dauerhaft deaktiviert lassen."], whenToGetHelp: ["Kein Backend-, Hosting- oder FTP-Zugriff vorhanden ist.", "Unbekannte Benutzer oder Loginversuche auffallen.", "Die URL-Konfiguration nach einem Umzug fehlerhaft ist."], reportHints: ["Login-URL und Ziel-URL", "HTTP-Status oder Meldung", "Verfügbare Zugänge"]
      },
      {
        id: "ssl-redirect", title: "Weiterleitungsschleife / SSL-Problem", shortDescription: "Mehrere Weiterleitungsregeln oder abweichende HTTP-/HTTPS-Adressen können Browser und WordPress in eine Schleife schicken.",
        match: { symptoms: ["redirect-loop", "assets-missing"], areas: ["ssl", "login", "whole-site"], changes: ["ssl-change", "migration", "hosting-change", "cdn-change"], projects: [] },
        riskLevel: "yellow", urgency: "high",
        likelyCauses: [cause("Doppelte HTTPS-Weiterleitung", "Hosting, Plugin, CDN und .htaccess leiten möglicherweise gleichzeitig um.", "Weiterleitungskette und aktive Ebenen dokumentieren."), cause("Abweichende WordPress-Adressen", "Site URL und Home URL unterscheiden sich bei Domain oder Protokoll.", "Einstellungen fachlich prüfen."), cause("CDN-/Proxy-Konfiguration", "Das Ursprungssystem erkennt HTTPS hinter dem Proxy nicht korrekt.", "SSL-Modus und Proxy-Header beim CDN/Hoster prüfen."), cause("Mixed Content", "Alte HTTP-Ressourcen werden blockiert oder falsch umgeleitet.", "Browser-Konsole nach mixed content durchsuchen.")],
        safeFirstSteps: [step("Zertifikat prüfen", "Kontrollieren Sie Domain, Gültigkeit und Browser-Hinweis."), step("Weiterleitung dokumentieren", "Notieren Sie Start-URL und sichtbares Endziel."), step("Caches leeren", "Leeren Sie Browser-, Hosting- und CDN-Cache nach abgestimmten Änderungen."), step("Redirect-Regeln ändern", "Hosting, Plugin und .htaccess nur mit Backup und Rückweg anpassen.", "red", "20–45 Min.")],
        detailedSteps: ["Betroffene URL inklusive http/https und www/non-www notieren.", "Zertifikat und Hosting-SSL-Status prüfen.", "WordPress- und Website-Adresse vergleichen.", "Weiterleitungen in Hosting, CDN, Plugin und .htaccess inventarisieren.", "Nur eine Regel auf einmal auf Staging oder mit Rückweg korrigieren und Cache leeren."],
        avoid: ["Nicht gleichzeitig Hosting-, Plugin- und .htaccess-Regeln ändern.", "Keine Datenbank-Suchen/Ersetzen ohne Backup.", "SSL-Plugin nicht blind installieren, wenn Hosting bereits umleitet."], whenToGetHelp: ["Backend und Website sind durch die Schleife unerreichbar.", "CDN/Proxy und Hosting greifen gleichzeitig ein.", "Eine Domainmigration oder Datenbankanpassung nötig ist."], reportHints: ["Start- und Ziel-URL", "Zertifikatsstatus", "Aktive Redirect-/CDN-Dienste"]
      },
      {
        id: "performance", title: "Performance- und Ladezeitproblem", shortDescription: "Langsame Antworten können durch Hosting, Datenbank, Plugins, Medien oder externe Dienste entstehen; zuerst sollte der Engpass eingegrenzt werden.",
        match: { symptoms: ["site-slow", "backend-slow"], areas: ["performance", "backend", "woocommerce"], changes: ["plugin-update", "cache-change", "cdn-change"], projects: [] },
        riskLevel: "yellow", urgency: "medium",
        likelyCauses: [cause("Server-/PHP-Engpass", "CPU, Arbeitsspeicher, PHP-Worker oder Datenbank können ausgelastet sein.", "Hosting-Metriken und langsame Requests prüfen."), cause("Plugin oder externe API", "Ein Plugin wartet auf Cron, Payment, Versand oder fremde Skripte.", "Zeitpunkt, Seitentyp und Systemlogs vergleichen."), cause("Große Bilder / fehlender Cache", "Unkomprimierte Medien und fehlende Seitencaches verlängern die Übertragung.", "Seitengröße und größte Dateien im Browser prüfen."), cause("Datenbank und Cron", "Überladene Optionen, Transients oder hängende Aufgaben bremsen Backend und Shop.", "WooCommerce-Systemstatus und geplante Aktionen ansehen.")],
        safeFirstSteps: [step("Langsame Bereiche vergleichen", "Messen Sie Startseite, Produkt, Checkout und Backend getrennt."), step("Systemstatus prüfen", "Notieren Sie PHP, Speicherlimit und geplante Aktionen."), step("Große Medien identifizieren", "Prüfen Sie besonders große Bilddateien auf den betroffenen Seiten."), step("Datenbank optimieren", "Bereinigung nur nach vollständigem Datenbank-Backup durchführen.", "red", "30–60 Min.")],
        detailedSteps: ["Drei betroffene URLs und typische Ladezeiten notieren.", "Frontend, Backend, eingeloggte und private Ansicht vergleichen.", "Hosting-Auslastung, PHP-Log und WooCommerce-Status prüfen.", "Große Medien und externe Skripte identifizieren.", "Auf Staging Plugins bzw. Optimierungen einzeln vergleichen."],
        avoid: ["Datenbank nicht ohne Backup bereinigen.", "Nicht mehrere Cache-Plugins parallel aktivieren.", "Checkout und Warenkorb nicht statisch cachen."], whenToGetHelp: ["Timeouts oder Serverfehler auftreten.", "Checkout oder Backend geschäftskritisch langsam ist.", "Hosting-Metriken dauerhaft am Limit liegen."], reportHints: ["Betroffene URLs und Ladezeiten", "PHP-/Hosting-Werte", "Zeitpunkt und Nutzerstatus"]
      },
      {
        id: "permalink-404", title: "404-Fehler / Permalink-Problem", shortDescription: "Unterseiten, Produkte oder Endpunkte sind wahrscheinlich nicht mehr unter der erwarteten URL erreichbar.",
        match: { symptoms: ["404"], areas: ["single-content", "products", "whole-site"], changes: ["migration", "hosting-change", "theme-change", "wc-settings-change"], projects: [] },
        riskLevel: "yellow", urgency: "medium",
        likelyCauses: [cause("Rewrite-Regeln veraltet", "WordPress-Regeln wurden nach Umzug oder Strukturänderung nicht aktualisiert.", "Permalink-Einstellungen unverändert speichern und testen."), cause("Slug oder URL geändert", "Inhalt ist erreichbar, aber externe oder interne Links zeigen auf die alte Adresse.", "Alte und neue URL sowie Weiterleitung prüfen."), cause("WooCommerce-Endpunkt fehlt", "Shop-Seiten oder Konto-Endpunkte sind nicht korrekt zugeordnet.", "WooCommerce-Seiten und Erweitert-Einstellungen prüfen."), cause("Serverkonfiguration", "Rewrite-Modul oder .htaccess/nginx-Regeln greifen nicht.", "Hosting-Konfiguration und Fehlerlog prüfen.")],
        safeFirstSteps: [step("Permalinks neu speichern", "Öffnen Sie Einstellungen > Permalinks und speichern Sie die unveränderte Auswahl einmal."), step("URL und Inhalt prüfen", "Suchen Sie den Inhalt im Backend und vergleichen Sie den aktuellen Slug."), step("Shop-Seiten prüfen", "Kontrollieren Sie die WooCommerce-Seitenzuordnung."), step("Weiterleitungen einrichten", "SEO-relevante Redirects geplant und dokumentiert anlegen.", "yellow")],
        detailedSteps: ["Alle betroffenen URLs und ihren Seitentyp dokumentieren.", "Inhalt/Produkt im Backend suchen und Slug vergleichen.", "Permalinks unverändert neu speichern.", "WooCommerce-Seiten und Endpunkte kontrollieren.", "Bei geänderten URLs passende 301-Weiterleitungen planen und Sitemap aktualisieren."],
        avoid: ["URL-Struktur nicht mehrfach wechseln.", ".htaccess nicht blind durch fremde Vorlagen ersetzen.", "404-Fehler nach Relaunch nicht wegen möglicher SEO-Verluste ignorieren."], whenToGetHelp: ["Sehr viele URLs nach Relaunch betroffen sind.", "Permalinks speichern keine Änderung.", "Serverregeln oder Redirect-Konzept unklar sind."], reportHints: ["Liste betroffener URLs", "Zeitpunkt von Umzug/Relaunch", "Gewünschte Ziel-URLs"]
      },
      {
        id: "database-connection", title: "Datenbankverbindungsfehler", shortDescription: "WordPress kann die konfigurierte Datenbank nicht erreichen oder keine gültige Verbindung herstellen.",
        match: { symptoms: ["database-error", "http-500"], areas: ["database-hosting", "whole-site", "backend"], changes: ["hosting-change", "migration", "database-change"], projects: [] },
        riskLevel: "red", urgency: "critical",
        likelyCauses: [cause("Datenbankserver nicht erreichbar", "Der Datenbankdienst oder das Hosting kann vorübergehend gestört sein.", "Hosting-Status und Kundenbereich prüfen."), cause("Zugangsdaten stimmen nicht", "Name, Benutzer, Passwort oder Host in wp-config.php passen nicht zur Datenbank.", "Mit Hosting-Angaben vergleichen, ohne Werte zu verändern oder zu teilen."), cause("Datenbank beschädigt oder voll", "Tabellenfehler oder Speicherlimit können Verbindungen verhindern.", "Hosting-/Datenbank-Logs und Speicherquote prüfen."), cause("Migration unvollständig", "Dateien und Datenbank stammen möglicherweise aus unterschiedlichen Ständen.", "Migrationsprotokoll und Backup-Zeitpunkt kontrollieren.")],
        safeFirstSteps: [step("Hosting-Status prüfen", "Kontrollieren Sie Störungsmeldungen, Datenbankstatus und Speicherquote."), step("Backup bestätigen", "Prüfen Sie ein vollständiges Backup von Dateien und Datenbank."), step("Hosting-Support kontaktieren", "Melden Sie Fehlerzeitpunkt und Domain, aber keine Passwörter."), step("wp-config.php ändern", "Nur mit sicherem Dateibackup und bestätigten Hosting-Werten bearbeiten.", "red", "20–45 Min.")],
        detailedSteps: ["Exakte Fehlermeldung und Zeitpunkt dokumentieren.", "Hosting-Status, Speicherplatz und Datenbankdienst prüfen.", "Vollständiges Backup von Dateien und Datenbank bestätigen.", "Konfigurationswerte nur lesend mit Hosting-Angaben vergleichen.", "Bei Server- oder Tabellenfehlern Hosting-Support bzw. Fachhilfe einschalten."],
        avoid: ["wp-config.php nicht blind bearbeiten.", "Keine Reparaturbefehle ohne Datenbank-Backup ausführen.", "Zugangsdaten niemals in Fehlerbericht oder E-Mail kopieren."], whenToGetHelp: ["Website und Backend vollständig offline sind.", "Datenbank beschädigt wirkt oder Tabellen fehlen.", "Kein aktuelles Backup vorhanden ist."], reportHints: ["Exakte Fehlermeldung", "Hosting-Status", "Zeitpunkt letzter Migration/Änderung"]
      },
      {
        id: "maintenance-stuck", title: "Wartungsmodus hängt fest", shortDescription: "Ein Update wurde vermutlich unterbrochen und WordPress hat den temporären Wartungsstatus nicht automatisch entfernt.",
        match: { symptoms: ["maintenance"], areas: ["whole-site", "backend"], changes: ["wordpress-update", "plugin-update", "multiple-plugin-update", "theme-update"], projects: [] },
        riskLevel: "yellow", urgency: "high",
        likelyCauses: [cause("Update wurde unterbrochen", "Timeout, Browserabbruch oder paralleles Update kann den Prozess stoppen.", "Update- und PHP-Log zum Zeitpunkt prüfen."), cause(".maintenance-Datei blieb bestehen", "Die temporäre Datei im WordPress-Hauptverzeichnis wurde nicht entfernt.", "Per FTP/Dateimanager nach der Datei suchen."), cause("Dateirechte oder Speicherlimit", "WordPress konnte Update und Aufräumen nicht abschließen.", "Hosting-Logs, Speicherplatz und Dateirechte prüfen.")],
        safeFirstSteps: [step("Kurz warten und neu laden", "Warten Sie wenige Minuten und testen Sie anschließend im privaten Fenster."), step("Backup prüfen", "Bestätigen Sie vor Dateiarbeiten ein aktuelles Backup."), step("Update-Status kontrollieren", "Prüfen Sie Hosting-/WordPress-Logs auf den letzten Updatevorgang."), step(".maintenance entfernen", "Nur die Datei .maintenance im WordPress-Hauptverzeichnis nach Backup entfernen.", "yellow", "10–20 Min.")],
        detailedSteps: ["Zeitpunkt und zuletzt gestartetes Update notieren.", "Einige Minuten warten und privaten Browser testen.", "Backup sowie FTP-/Dateimanager-Zugang bestätigen.", "Im WordPress-Hauptverzeichnis ausschließlich die Datei .maintenance identifizieren und entfernen.", "Website prüfen und fehlgeschlagene Updates kontrolliert erneut ausführen."],
        avoid: ["Keine ähnlich benannten Core-Dateien löschen.", "Updates nicht mehrfach parallel neu starten.", "Fehlgeschlagene Erweiterung nicht ungeprüft weiterverwenden."], whenToGetHelp: ["Nach Entfernen der Datei ein 500- oder kritischer Fehler erscheint.", "Kein sicherer Dateizugriff vorhanden ist.", "Mehrere Updates unvollständig sind."], reportHints: ["Letztes Update", "Zeitpunkt", "Meldung nach Entfernen der Wartungsdatei"]
      },
      {
        id: "security-incident", title: "Sicherheitsverdacht / möglicher Hack", shortDescription: "Ihre Angaben enthalten ernstzunehmende Hinweise auf einen möglichen Sicherheitsvorfall. Begrenzen Sie zuerst das Risiko und bewahren Sie Beweise.",
        match: { symptoms: ["redirect-loop", "users-only", "other"], areas: ["whole-site", "login", "backend"], changes: [], projects: [], securitySignals: true },
        riskLevel: "red", urgency: "security",
        likelyCauses: [cause("Kompromittierte Erweiterung oder Zugang", "Veraltete Software, schwache Passwörter oder gestohlene Sitzungen können Zugriff ermöglicht haben.", "Benutzer, Logs, Versionen und Dateiveränderungen fachlich prüfen."), cause("Malware oder eingeschleuster Code", "Weiterleitungen, Spam-Seiten oder fremde Dateien sprechen für manipulierten Code.", "Sauberen Malware-Scan und Integritätsprüfung durchführen lassen."), cause("Unsichere Wiederherstellung", "Ein altes Backup kann bereits infiziert sein oder neue Daten überschreiben.", "Backup-Zeitpunkte und Vorfallsbeginn abgleichen."), cause("Hosting-/Kontenkompromittierung", "Auch FTP, Hosting oder E-Mail können betroffen sein.", "Zugriffslogs und alle privilegierten Konten prüfen.")],
        safeFirstSteps: [step("Vorfall dokumentieren", "Sichern Sie Screenshots, URLs, Uhrzeiten und Hosting-Warnungen ohne Malware-Dateien zu öffnen."), step("Hosting informieren", "Melden Sie den Sicherheitsverdacht und bitten Sie um Logs bzw. kontrollierte Isolierung."), step("Passwörter von sauberem Gerät ändern", "Ändern Sie WordPress-, Hosting-, FTP- und Datenbankzugänge; MFA aktivieren.", "yellow", "20–45 Min."), step("Saubere Wiederherstellung", "Malware-Entfernung oder Restore nur mit forensischem Plan und Fachwissen.", "red", "Mehrere Std.")],
        detailedSteps: ["Keine wahllosen Reparaturversuche oder Updates durchführen; Beweise dokumentieren.", "Hosting-Anbieter informieren und Website bei Bedarf kontrolliert isolieren.", "Von einem sauberen Gerät privilegierte Passwörter ändern und MFA aktivieren.", "Admin-Benutzer, Zugriffslogs, Dateien und Installation professionell prüfen.", "Saubere Wiederherstellung, Schließen der Eintrittsstelle und anschließendes Monitoring planen."],
        avoid: ["Verdächtige Dateien nicht einfach löschen – Ursache und Rückkehrmechanismus könnten bleiben.", "Infiziertes Backup nicht blind zurückspielen.", "Unbekannte Admins, Weiterleitungen oder Suchmaschinenwarnungen nicht ignorieren."], whenToGetHelp: ["Bereits ein einziger konkreter Hack-Hinweis besteht.", "Kunden-, Bestell- oder Zahlungsdaten betroffen sein könnten.", "Google oder Hosting die Website warnt bzw. sperrt."], reportHints: ["Erste Beobachtung mit Uhrzeit", "Warnungen/URLs/Screenshots", "Unbekannte Benutzer oder Dateiänderungen"]
      }
    ],

    faq: [
      ["Was macht der WordPress Fehler-Assistent?", "Er strukturiert Ihre Angaben zu Symptom, betroffenem Bereich und letzten Änderungen. Daraus erstellt er eine nachvollziehbare Einschätzung mit möglichen Ursachen, sicheren ersten Schritten und einem kopierbaren Bericht."],
      ["Kann das Tool meine Website automatisch prüfen?", "Nein. Das Tool greift nicht auf Ihre Website zu und führt keine technische Prüfung durch. Es wertet ausschließlich Ihre lokalen Antworten als Orientierung aus."],
      ["Bleiben meine Eingaben privat?", "Ja. Die Auswertung läuft lokal in Ihrem Browser. Der aktuelle Stand wird nur im localStorage dieses Browsers gespeichert, nie an einen Server übertragen und kann jederzeit gelöscht werden."],
      ["Was sollte ich vor einer Fehlerbehebung tun?", "Prüfen Sie zuerst ein aktuelles, vollständiges und möglichst wiederherstellbares Backup. Notieren Sie den Fehlerzeitpunkt und ändern Sie immer nur eine Sache gleichzeitig."],
      ["Was bedeutet „kritischer Fehler“ in WordPress?", "WordPress hat einen schwerwiegenden PHP-Fehler erkannt und die Ausführung abgebrochen. Häufig nennt die WordPress-Fehler-E-Mail die betroffene Erweiterung und bietet einen Wiederherstellungsmodus."],
      ["Warum ist meine WordPress-Seite nach einem Update kaputt?", "Oft passen Plugin, Theme, WordPress- oder PHP-Version nicht vollständig zusammen. Möglich sind auch ein unvollständiges Update, ein Speicherlimit oder veraltete Cache-Dateien."],
      ["Wie finde ich einen Plugin-Konflikt?", "Dokumentieren Sie die letzten Änderungen, prüfen Sie ein Backup und testen Sie die zuletzt geänderten Plugins möglichst auf einer Staging-Kopie einzeln. Nach jedem Schritt sollte exakt dieselbe Funktion erneut getestet werden."],
      ["Was tun, wenn ich nicht mehr ins WordPress-Backend komme?", "Testen Sie ein privates Browserfenster, die direkte /wp-login.php-Adresse und den Passwort-Reset. Prüfen Sie danach Hosting- und Security-Logs. Datenbank- oder Dateieingriffe sollten nur mit Backup erfolgen."],
      ["Warum funktioniert mein WooCommerce-Checkout nicht?", "Häufige Gründe sind Cache auf dynamischen Seiten, JavaScript-Konflikte, fehlende Versandmethoden, fehlerhafte Pflichtseiten oder Probleme mit Zahlungsplugins. Eine klar dokumentierte Testbestellung hilft bei der Eingrenzung."],
      ["Warum werden Zahlungsarten in WooCommerce nicht angezeigt?", "Zahlungsarten können von Land, Währung, Betrag, Produkttyp, Versandart oder Kundenstatus abhängen. Auch Testmodus, API-Verbindung und Plugin-Konflikte sollten geprüft werden."],
      ["Warum kommen WooCommerce-Bestellmails nicht an?", "Prüfen Sie zuerst Bestellstatus und aktivierte WooCommerce-Mails. Danach sind SMTP, Absenderdomain, Spam-Ordner sowie SPF, DKIM und DMARC typische Ansatzpunkte."],
      ["Was tun bei einer weißen WordPress-Seite?", "Prüfen Sie Fehler-E-Mail und PHP-Log. Leeren Sie Caches und identifizieren Sie die letzte Änderung. Plugins oder Theme sollten nur kontrolliert und mit Backup getestet werden."],
      ["Was tun bei HTTP 500 Fehlern?", "Ein 500-Fehler ist unspezifisch. Das Server- oder PHP-Fehlerlog liefert meist den wichtigsten Hinweis. Verändern Sie wp-config.php, .htaccess oder die PHP-Version nicht ohne Backup und Rückweg."],
      ["Was tun bei Weiterleitungsschleifen oder SSL-Problemen?", "Prüfen Sie Zertifikat, WordPress-/Website-Adresse und alle Redirect-Ebenen bei Hosting, CDN, Plugin und Server. Ändern Sie immer nur eine Ebene gleichzeitig."],
      ["Wann sollte ich professionelle Hilfe anfragen?", "Bei Offline-Zustand, blockiertem Shop, Zahlungsabweichungen, Sicherheitsverdacht, fehlendem Backup oder unklaren Datenbank-/Serverfehlern ist zeitnahe Fachhilfe sinnvoll."],
      ["Kann Mediencenter Essen bei der Fehlerbehebung helfen?", `Ja. Mediencenter Essen unterstützt bei der Analyse und Behebung von WordPress- und WooCommerce-Fehlern. Nutzen Sie die <a href="${serviceUrl}" target="_blank" rel="noopener">Hilfe-Landingpage</a> und senden Sie den erzeugten Fehlerbericht mit.`]
    ]
  };

  /* Einheitliche öffentliche Profilfelder für Erweiterungen und eigene Auswertungen. */
  window.APP_DATA.profiles.forEach(profile => {
    profile.symptoms = [...(profile.match.symptoms || [])];
    profile.relatedAreas = [...(profile.match.areas || [])];
    profile.triggerEvents = [...(profile.match.changes || [])];
    profile.serviceCtaText = profile.id === "security-incident"
      ? "Sicherheitsvorfall professionell prüfen lassen"
      : profile.id.startsWith("wc-")
        ? "WooCommerce-Shop professionell prüfen lassen"
        : "WordPress-Fehler professionell prüfen lassen";
  });
})();
