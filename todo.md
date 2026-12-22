# TODO

## Phase 4 – Website finalisieren
- [x] Hero-Sektion
- [x] Featured Musicals
- [x] Alle Musicals mit Filtern
- [x] Tourneestädte
- [x] Hotels-Sektion
- [x] Anbieter-Sektion
- [x] CTA-Sektion
- [x] Musical-Detailseite
- [x] Stadt-Detailseite
- [x] Header & Footer
- [x] Anbieter-Filter entfernt
- [x] Filterreihenfolge geändert: Städte → Kategorie → Sortierung
- [x] Build-Konfiguration: outDir von dist/public zu dist geändert (für Cloudflare Pages)
- [x] Logo-Spacing: Abstand zwischen WE, Herz und MUSICALS verringert (gap-2 zu gap-1)
- [x] Impressum-Seite erstellt mit Headerfoto und Footer-Link
- [x] Letzte visuelle Optimierungen prüfen
- [x] Die zwei Hero-CTA-Buttons durch eine weiße, abgerundete und horizontal schiebbare Anker-Navigation ersetzen
- [x] Navigationseinträge für „Alle Musicals“, „Musical-Städte“ und alle Musicaltitel alphabetisch aus den zentralen Musicaldaten erzeugen
- [x] Ankerpositionen, Tastaturbedienung sowie Desktop- und Mobil-Darstellung der Schiebe-Navigation verifizieren
- [x] Für jedes aktive Musical einen eigenen alphabetisch einsortierten Navigationsbutton und eindeutigen Zielanker nachweisen
- [x] Schiebenavigation auf transparente Tabs mit weißer Kontur und weißer Schrift im Stage-inspirierten Stil umstellen
- [x] Linke und rechte Pfeil-Steuerungen entfernen und horizontales Wischen beibehalten
- [x] Vertikale Abstände oberhalb und unterhalb der Navigation im Hero-Bereich angleichen und auf Desktop sowie Mobil prüfen
- [x] Finale Hero-Abstände nach der letzten mt-10-Korrektur im mobilen Ziel-Viewport prüfen und dokumentieren
- [x] Unteren Abstand zwischen Hero-Schiebenavigation und Scrollhinweis deutlich reduzieren und auf Desktop sowie Mobil prüfen
- [x] Ticket- und Standort-Icon aus den ersten beiden Hero-Navigationstabs entfernen
- [x] Schriftgröße und Innenabstände sämtlicher Hero-Navigationstabs auf Desktop und Mobil sichtbar vergrößern
- [x] Iconfreiheit, Lesbarkeit, Wischbarkeit und Hero-Layout nach der Typografieanpassung verifizieren
- [x] Hero-Navigationstab „Musical-Städte“ in „Städte“ umbenennen
- [x] Unteren Abstand zwischen Navigation und Scrollhinweis ausschließlich im mobilen Hero weiter reduzieren und prüfen
- [x] Hero-Button „DISNEYS MUSICAL TARZAN“ auf „DISNEYS TARZAN“ kürzen
- [x] Hero-Button „ZURÜCK IN DIE ZUKUNFT – Das Musical“ auf „ZURÜCK IN DIE ZUKUNFT“ kürzen
- [x] Gekürzte Beschriftungen, alphabetische Reihenfolge und Zielanker auf Desktop sowie Mobil verifizieren
- [x] Scrollpfeil unter der Hero-Schiebenavigation entfernen und Hero-Abschluss auf Desktop sowie Mobil prüfen
- [x] Oberen und unteren Abstand rund um die Hero-Schiebenavigation auf jeweils 15 px setzen und auf Desktop sowie Mobil prüfen
- [x] Finale Hero-Abstände nach den letzten Layout-Änderungen erneut auf der Live-Domain messen und in der Referenzdoku aktualisieren
- [x] Sichtbaren unteren Hero-Leerraum unter der Schiebenavigation deutlich reduzieren und die 15 px oberhalb der Leiste beibehalten
- [x] Oberen Abstand der Top-Musical-Sektion auf einen kompakten Wert reduzieren, damit der sichtbare Abstand unter der Hero-Navigation dem Ziel entspricht
- [x] Finale mobile DOM-Messwerte des Hero-Abschlusses (375 × 812; sichtbarer Abstand oben/unten und relevante Bounding-Rects) in der Referenzdokumentation ergänzen

## Phase 5 – Webflow-Import-Paket
- [x] Entfällt auf Nutzerwunsch: kein statisches Webflow-HTML/CSS-Paket erforderlich
- [x] Entfällt auf Nutzerwunsch: keine Webflow-CMS-Dokumentation erforderlich
- [x] Entfällt auf Nutzerwunsch: kein Webflow-Token-/Klassen-Mapping erforderlich
- [x] Entfällt auf Nutzerwunsch: keine Webflow-Asset-Liste erforderlich
- [x] Entfällt auf Nutzerwunsch: keine Webflow-Bauanleitung erforderlich
- [x] Entfällt auf Nutzerwunsch: kein Webflow-ZIP-Paket erforderlich

## Phase 6 – Auslieferung
- [x] Checkpoint für den aktuellen Projektstand erstellt
- [x] Ergebnisse dem Nutzer präsentieren

## Bugfixes – Weiße/schwarze Seite beim Laden
- [x] Fix: sonner.tsx importiert useTheme von next-themes statt eigenem ThemeContext
- [x] Fix: Inline-CSS auf body für sofortigen dunklen Hintergrund vor CSS-Laden
- [x] Fix: Cache-Control HTTP-Header auf Server-Ebene für HTML-Responses
- [x] Dracula Detailseite: Headline und Beschreibungstext aktualisieren
- [x] Header auf Detailseite vergrößern und Bildausschnitt anpassen (Personen nicht abschneiden)

## Drei Haselnüsse für Aschenbrödel
- [x] Keyvisual hochladen und Musical-Eintrag in data.ts anlegen
- [x] Dropdown-Komponente für Tourtermine integrieren
- [x] Musical aktivieren (ACTIVE_MUSICAL_IDS) und Impressum ergänzen

## Sister Act – Neues Musical
- [x] Sister Act Bilder hochladen (6 Show-Impressionen + 1 Keyvisual)
- [x] Sister Act als neues Musical in data.ts anlegen (Kategorien: Tournee + Erwachsene)
- [x] Sister Act Tourtermine eintragen (10 Städte)
- [x] Sister Act Pressestimmen eintragen (WAZ, BUNTE.de, Münchner Merkur)
- [x] Sister Act FAQ/Wissenswertes eintragen (Show-Dauer, Sprache, Auf Tour, Veranstalter)
- [x] Sister Act in ACTIVE_MUSICAL_IDS aufnehmen
- [x] Dracula: Sprache auf „Alle Dialoge und Songs in deutscher Sprache" aktualisieren
- [x] Dracula/FJG/Aschenbrödel: „Auf Tour"-Zeiträume in FAQ aktualisieren

## Drei Haselnüsse – Tourtermine-Update (April 2026)
- [x] 80 aktualisierte Tourtermine in data.ts eingepflegt (vorher 64)
- [x] 5 neue Städte hinzugefügt: Donaueschingen, Dornbirn, Puch bei Salzburg, Ried im Innkreis, Vöcklabruck
- [x] 13 Städte mit zusätzlichen zweiten Datumsblöcken (Bochum, Braunschweig, Dresden, Flensburg, Frankfurt am Main, Fulda, Kiel, Leipzig, Magdeburg, Rostock, Schwerin, Wolfsburg)
- [x] Jahres-Korrekturen: Hameln→2027, Heidenheim→2027, Weiden→2027, Würzburg→2027, Zweibrücken→2027
- [x] Venue-Korrekturen: Fulda (Esperanto Kongress- und Kulturzentrum), Gera (Kultur- und Kongresszentrum Gera), Weiden (Max-Reger-Halle), Würzburg (Congress Centrum Würzburg), Rostock (Stadthalle), Weimar (Stadthalle)
- [x] Frankfurt → Frankfurt am Main umbenannt
- [x] Alle 80 Einträge mit stadtspezifischen Awin-Links und clickrefs
- [x] cities-Array aktualisiert (69 Städte)
- [x] showFacts Auf-Tour-Zeitraum aktualisiert: Okt. 2026 bis Dez. 2027
- [x] TypeScript-Check bestanden (0 Fehler)

## Drei Haselnüsse – Header-Städte begrenzen
- [x] headerCities-Feld: 11 größte Städte im Header + "und 58 weitere Tourneestädte" in Gold
- [x] Mobile UX verbessern: weniger Text im Header-Bereich

## Drei Haselnüsse – Fehlende Eventim-Städtelinks
- [x] cityname-Werte korrigiert: Frankfurt am Main, Halle (Saale), Lindau, Puch bei Salzburg, Bad Neustadt, Ried im Innkreis, Weiden i.d.Oberpfalz, Frankfurt (Oder), Bad Ischl

## Alle Musicals – cityname-Korrektur global
- [x] Doppelt encodierte Umlaute in 5 Musicals korrigiert (Köln, Nürnberg, München, Saarbrücken, Gütersloh, Lüneburg, Osnabrück, Würzburg, Zweibrücken, Vöcklabruck)
- [x] Dracula: Halle → Halle / Saale, Frankfurt → frankfurt
- [x] 3HN Frankfurt (Oder): Schrägstrich + Plus-Zeichen statt Klammern

## Detailseiten – Floating Back-Button
- [x] Zurück-Link im Hero durch Floating Back-Button (oben links, rund, halbtransparent) ersetzen – auch auf CityDetail-Seiten

## SEO – "und" vs. "&"
- [x] Home.tsx: "Alle Musicals und Shows" + "Deutschland, Österreich und der Schweiz" (& → und)
- [x] TourDates.tsx: bereits korrekt mit "und"
- [x] index.html Title/Meta: kein & vorhanden, bereits korrekt
- [x] data.ts: & nur in Eigennamen (Filmtitel, Charakternamen) – korrekt beibehalten

## SEO – Dynamische Meta-Tags & Schema.org
- [x] useSEO-Hook erstellt (client/src/hooks/useSEO.ts)
- [x] Dynamische Meta-Tags auf MusicalDetail-Seite eingebaut
- [x] Dynamische Meta-Tags auf CityDetail-Seite eingebaut
- [x] Schema.org MusicEvent + BreadcrumbList JSON-LD auf MusicalDetail-Seite (SchemaOrg.tsx)

## SEO – Sitemap & Rich-Results-Test
- [x] Dynamische Sitemap.xml als Server-Endpoint (/sitemap.xml) implementiert (alle Musical- und Stadtseiten)
- [x] robots.txt mit Sitemap-Verweis erstellt
- [x] Schema.org Rich-Results-Test: 0 Fehler, 0 Warnungen (BreadcrumbList + ItemList/MusicEvent)

## SEO – Domain welovemusicals.com
- [x] Sitemap-Endpoint Fallback-Domain auf welovemusicals.com aktualisiert
- [x] robots.txt Sitemap-URL auf welovemusicals.com aktualisiert

## SEO – Statische Sitemap für Cloudflare Pages
- [x] sitemap.xml als statische Datei in client/public/sitemap.xml erstellt (47 URLs: Startseite + 21 aktive Musicals + 23 Städte + 2 statische Seiten)

## SEO – Schema.org auf CityDetail-Seiten
- [x] CityDetail-Seiten mit TouristDestination + MusicEvent-Liste + BreadcrumbList JSON-LD ausgestattet (SchemaOrgCity.tsx)

## Hotels – HRS statt Booking.com
- [x] Alle 21 Booking.com-hotelSearchUrl in data.ts durch HRS-Awin-Deeplinks ersetzt (Awin ID 15152)
- [x] Home.tsx: Städtekarten-Links + CTA-Button auf HRS umgestellt
- [x] CityDetail.tsx: JSX-Fragment-Fehler behoben
- [x] MusicalDetail.tsx: Hotel-Karten nutzen city.hotelSearchUrl (automatisch HRS)

## Hotels – HRS Stadtseiten-Deeplinks
- [x] HRS location-Codes für alle 21 Städte ermittelt (statt web3/search.do → de/list?location=CODE)
- [x] data.ts: hotelSearchUrl auf HRS-Stadtseiten-Deeplinks umgestellt

## Moulin Rouge! Das Musical – Neues Musical (ATG Entertainment)
- [x] Alle 10 Fotos + Keyvisual (quer) auf CDN hochgeladen
- [x] Musical-Eintrag in data.ts angelegt (fester Standort, Hamburg, Theater am Großmarkt, ab Herbst 2026)
- [x] SEO-Text mit Headline und Sublines erstellt
- [x] Musical in ACTIVE_MUSICAL_IDS aufgenommen (Position 2, nach Dracula)
- [x] Hamburg musicalCount auf 7 aktualisiert
- [x] Sitemap.xml enthält moulin-rouge bereits
- [x] Bildnachweise im Impressum ergänzt (© Johan Persson / Nilz Boehme, ATG Entertainment)

## SEO-Optimierungen Phase 2 (Mai 2026)
- [x] Schema.org JSON-LD auf Musical-Detailseiten geprüft, einschließlich absoluter Bild-URLs, Events, Offers und Breadcrumbs
- [x] Canonical-Tags auf Home-, Musical-, Stadt- und Rechteseiten geprüft und vervollständigt
- [x] Spezifisches OG-Image pro Musical-Detailseite aus dem jeweiligen Musical-Bild gesetzt und absolute URLs normalisiert
- [x] Radius-Chips auf 25/50/100/150/200 km reduziert (300/500 entfernt)
- [x] Scroll zum ersten Suchergebnis nach erfolgreicher PLZ-Suche geprüft
- [x] robots.txt Sitemap-URL auf die primäre Live-Domain welovemusicals.com geprüft und gesetzt

## König der Löwen – Neues Musical (Stage Entertainment)
- [x] KDL Assets hochladen: Keyvisual (quadratisch), Teaserfoto (Rafiki), Headerfoto (Savanne), Galerie-Fotos
- [x] SEO-Texte aus Pressemappe redaktionell aufbereiten
- [x] Musical-Eintrag in data.ts erstellen (Preis ab 79,49 €, Laufzeit bis 04.04.2027)
- [x] Eventim Affiliate-Link setzen: https://www.eventim.de/artist/disneys-der-koenig-der-loewen/?affiliate=SX4
- [x] KDL in Top-Musicals aufnehmen, Glöckner in allgemeine Übersicht verschieben
- [x] Fotocredits im Impressum ergänzen
- [x] Video + Keyvisual Positionierung analog Eiskönigin (kein YouTube-Trailer vorhanden, Keyvisual korrekt positioniert)

## MJ – Das Michael Jackson Musical (Stage Entertainment)
- [x] MJ Musical: Vollständiger Eintrag in data.ts mit SEO-Texten aus Pressetext
- [x] MJ Musical: 10 Pressefotos als statische Assets in client/public/images/mj/
- [x] MJ Musical: Alle CTAs mit eigenen Awin-Links (Publisher 2865727, clickref=mj-*)
- [x] MJ Musical: Tickets ab 51,49 €, Laufzeit bis 29.08.2027
- [x] MJ Musical: Nur in normaler Auflistung (featured: false), nicht in Top-Musicals
- [x] MJ Musical: Fotocredits im Impressum ergänzt (Matthew Murphy / Stage Entertainment)
- [x] MJ Musical: Keyvisual-Positionierung analog Eiskönigin (nach Absatz 2)
- [x] MJ Musical: YouTube Video weggelassen (kein youtubeTrailerId)

## Tanz der Vampire – Neues Musical (Stage Entertainment)
- [x] TDV Bilder konvertieren (WebP) und in client/public/images/tanz-der-vampire/ ablegen
- [x] TDV Musical-Eintrag in data.ts erstellen (Preis ab 45,49 €, Spielzeit 11.03.2027–30.09.2027, Stuttgart)
- [x] TDV in ACTIVE_MUSICAL_IDS aufnehmen
- [x] TDV Fotocredits im Impressum ergänzen
- [x] TDV MusicalDetail-Bedingungen (mobile Trailer + Keyvisual) ergänzen
- [x] TDV TypeScript-Check bestanden

## WE WILL ROCK YOU – Neues Musical (Stage Entertainment)
- [x] WWRY Bilder konvertieren (WebP) und in client/public/images/we-will-rock-you/ ablegen
- [x] WWRY Musical-Eintrag in data.ts erstellen (Preis ab 48,49 €, Spielzeit 02.07.2026–30.08.2026, Stuttgart)
- [x] WWRY in ACTIVE_MUSICAL_IDS aufnehmen
- [x] WWRY Fotocredits im Impressum ergänzen
- [x] WWRY MusicalDetail-Bedingungen (mobile Trailer + Keyvisual) ergänzen
- [x] WWRY TypeScript-Check bestanden

## SALON ROSIE – Neues Musical (Plate & Sommer)
- [x] SR Bild konvertieren (WebP) und in client/public/images/salon-rosie/ ablegen
- [x] SR Musical-Eintrag in data.ts erstellen (Preis ab 68,49 €, Spielzeit 30.10.2026–26.02.2027, Berlin)
- [x] SR in ACTIVE_MUSICAL_IDS aufnehmen
- [x] SR Fotocredits im Impressum ergänzen
- [x] SR MusicalDetail-Bedingungen (mobile Trailer + Keyvisual) ergänzen
- [x] SR TypeScript-Check bestanden

## Sale-Störer auf Musical-Teasern
- [x] Optionales sale-Feld im Musical-Datenmodell für Aktionsname, Rabattwert, Hinweissatz und optionales Ablaufdatum ergänzen
- [x] Wiederverwendbaren, zugänglichen Sale-Störer in MusicalCard für Desktop und Mobil gestalten
- [x] KÖNIG DER LÖWEN mit Aktion „Familientage“, „Bis 15 % sparen“ und Familienrabatt-Hinweis konfigurieren
- [x] Darstellung im Desktop- und Mobil-Viewport prüfen
- [x] Vitest-Test für die Anzeige und Nichtanzeige des Sale-Störers ergänzen
- [x] Sale-Störer auf der Startseite im Browser auf Desktop und Mobil sichtbar prüfen und visuellen Befund dokumentieren
- [x] Rendering-Test für MusicalCard ergänzen: Sale-Störer wird bei aktivem sale angezeigt und ohne oder abgelaufenem sale nicht angezeigt
- [x] Familientage-Sale-Störer schmaler gestalten und erklärende Subline ausblenden
- [x] Größeres, auffälligeres Preisschild-Icon mit Prozentzeichen als Aktionsicon einsetzen
- [x] Sicherheitsabstand zum Top-Musical-Badge auf Desktop und Mobil prüfen
- [x] Aktionsname „Aktion Familientage“ auf Desktop und Mobil vollständig lesbar darstellen und per echten Browser-Layouttest absichern
- [x] Schwarze Störerfläche durch einen transparenten Bordeaux-Hintergrund ersetzen
- [x] Ecken des Sale-Störers passend zum Top-Musical-Badge abrunden, Abstand erneut prüfen und per echten Browser-Layouttest absichern
- [x] Rendering-Test für ausgeschriebenen Aktionsnamen, Bordeaux-Stil, fehlende sichtbare Subline und reservierten Badge-Abstand ergänzen
- [x] Responsive Abstandskonstanten für Desktop- und Mobilkarten als getestete Layout-Hilfsfunktion definieren
- [x] Browser-Layouttest mit realen Bounding-Rects für Sale-Störer und Top-Musical-Badge auf Desktop und Mobil ergänzen
- [x] Hintergrund des Familientage-Sale-Störers auf das exakte Logo-Rot #EF4444 umstellen
- [x] Kontrast, Textlesbarkeit und Badge-Abstand der Logo-Rot-Variante auf Desktop und Mobil prüfen
- [x] Zusätzliche Umrandung des bisherigen Preisschild-Icons entfernen
- [x] Randloses Prozentzeichen in doppelter Größe darstellen
- [x] Kompaktheit, Lesbarkeit und Abstand zum Top-Musical-Badge nach der Vergrößerung des Prozentzeichens prüfen
- [x] Großes Preisschild-Icon mit Prozentzeichen im Sale-Störer wiederherstellen
- [x] Weißen Rand am Preisschild entfernen und eine dunklere Rotfläche zur Absetzung vom Logo-Rot verwenden
- [x] Finale dunklerote Preisschild-Variante mit konkretem Desktop- und Mobilnachweis für Lesbarkeit und Badge-Abstand validieren
- [x] Schriftfarbe der Aktionszeile auf ein dunkleres Rot umstellen
- [x] Aktionszeile leicht vergrößern und auf Desktop sowie Mobil auf Lesbarkeit prüfen
- [x] Sale-Aktionsname auf „FAMILIENTAGE“ reduzieren (durch finale Kurzfassung ersetzt)
- [x] Rabattzeile auf „BIS ZU 15 % SPAREN“ umstellen (durch finale Kurzfassung ersetzt)
- [x] Sale-Aktionsname auf „FAMILIEN:“ und Rabattzeile auf „BIS 15 %“ reduzieren
- [x] Wort „sparen“ vollständig aus dem sichtbaren Sale-Störer entfernen und Darstellung prüfen
- [x] Familienzeile „FAMILIEN:“ wieder in Weiß darstellen
- [x] Familienzeile leicht vergrößern und auf Desktop sowie Mobil auf Lesbarkeit und Badge-Abstand prüfen
- [x] Sale-Störer nach rechts auf eine kompaktere feste Breite reduzieren
- [x] Zusätzlichen Freiraum zum Top-Musical-Badge nach der Breitenreduktion auf Desktop und Mobil prüfen
- [x] Finale weiße und schmalere Sale-Störer-Variante im Desktop-Viewport mit Messwerten für Textlesbarkeit und Badge-Abstand validieren
- [x] Familienzeile „FAMILIEN:“ auf dieselbe Schriftgröße wie „BIS 15 %“ setzen
- [x] Gleich große Sale-Zeilen auf Desktop und Mobil auf Lesbarkeit und Badge-Abstand prüfen
- [x] Berechnete Schriftgrößen der Familien- und Rabattzeile auf Desktop und Mobil gleichheitsgenau messen

## Startseiten-Teaser – Anbieterzeile
- [x] Anbieterzeile „via Eventim“, „via Stage Entertainment“ und „via ATG Tickets“ aus MusicalCard entfernen
- [x] Ticket-CTA, Ziel-URL und Affiliate-Tracking der Teaser nach dem Entfernen unverändert verifizieren
- [x] Teaser-Höhe und visuelle Ausgewogenheit auf Desktop und Mobil prüfen

## Ticketsektion – Stage-Entertainment-Logo
- [x] Bereitgestelltes weißes Stage-Entertainment-SVG als statisches Web-Asset bereitstellen
- [x] Fehlendes Stage-Entertainment-Logo in der mobilen Ticketsektion an der Anbieterlogo-Position integrieren
- [x] Größe, Kontrast und Ausrichtung zu Eventim- und ATG-Logos auf Desktop und Mobil prüfen
- [x] Browserfehler beim Rendern des bereitgestellten Stage-Entertainment-SVG beheben und eine zuverlässige PNG- oder WebP-Variante einbinden
- [x] Schwarze Wortmarke des bereitgestellten Logos für dunkle Ticketflächen kontraststark in Weiß überführen

## Anbieterlogos in Startseiten-Teasern
- [x] Kleines Stage-, Eventim- oder ATG-Tickets-Logo in der Teaser-CTA-Zeile anstelle der entfernten Anbietertexte darstellen
- [x] Logo-Auswahl für Stage-, ATG- und Eventim-Ticketziele zentral und testbar definieren
- [x] Teaser-CTA, Ticketziel und Tracking mit Anbieterlogo auf Desktop und Mobil prüfen
- [x] Anbieterlogos in der mobilen Teaser-CTA-Zeile deutlich vergrößern
- [x] Anbieterlogos auf Desktop maßvoll vergrößern und CTA-Ausrichtung per DOM-Messung bewahren
- [x] Vergrößerte Anbieterlogos auf Desktop und Mobil mit gemessener Kartenhöhe und sichtbarer Logo-Lesbarkeit prüfen
- [x] Logo- und Ticket-CTA-Position sowie Kartenhöhe im Desktop- und Mobil-Viewport reproduzierbar messen
- [x] Eventim-Logoasset mit transparentem Hintergrund für die dunklen Startseiten-Teaser bereitstellen
- [x] Stage-, Eventim- und ATG-Logos in den Teasern auf Desktop und Mobil weiter vergrößern
- [x] Mobile DOM-Messung für Teaserlogos, CTA-Ausrichtung und Kartenhöhe durchführen und die konkreten Werte dokumentieren
- [x] Desktop-DOM-Messung nach der finalen Logo-Vergrößerung um konkrete Kartenhöhe ergänzen und dokumentieren
- [x] Mobile DOM-Messung im expliziten Ziel-Viewport 375 × 812 durchführen und dokumentieren
- [x] Kontrast der transparenten Eventim-Wortmarke auf den dunklen Teaserflächen nachvollziehbar validieren und dokumentieren
- [x] Transparenz, Kontrast, CTA-Ausrichtung und Kartenhöhe im Desktop- und Mobil-Viewport verifizieren
- [x] Eventim-Logo in den Teasern separat auf eine ausgewogenere Breite begrenzen
- [x] Reduzierte Eventim-Breite sowie unveränderte Stage-/ATG-Größen und CTA-Ausrichtung auf Desktop und Mobil verifizieren

## Trade Doubler – Link Converter und Stage-Entertainment-Links
- [x] Trade-Doubler Link Converter mit Advertiser-ID 3492604 global im HTML-Head einbinden
- [x] Laden des Link Converters und Kompatibilität mit bestehendem Awin Publisher Master Tag prüfen
- [x] Trade-Doubler-Partnerlinks für Stage-Entertainment-Produktionen je Musical zuordnen und übernehmen
- [x] Alle betroffenen Ticket-CTAs, Keyvisuals und Tourtermine verifizieren
- [x] TypeScript-Check ausführen und Checkpoint speichern

## Trade Doubler – Link Converter Diagnose
- [x] Trade-Doubler-Skriptantwort, Initialisierungsreihenfolge und Laufzeitfehler prüfen
- [x] Zuverlässige Initialisierung des Link Converters implementieren
- [x] König der Löwen und Die Eiskönigin in der lokalen Vorschau validieren
- [x] König der Löwen und Die Eiskönigin nach dem Cloudflare-Build auf welovemusicals.com validieren
- [x] TypeScript-Check, Test und Checkpoint durchführen

## König der Löwen – Trade-Doubler Produktseite
- [x] Alle KDL Ticket- und CTA-Links auf die direkte Stage-Entertainment-Produktseite umstellen
- [x] Trade-Doubler Link Converter für die KDL-Produktseite im Browser validieren

## Stage Entertainment – Trade-Doubler Produktseiten
- [x] MJ, Die Eiskönigin, Tarzan, Zurück in die Zukunft, Der Teufel trägt Prada und WIR SIND AM LEBEN auf direkte Stage-Produktseiten umstellen
- [x] Tanz der Vampire, WE WILL ROCK YOU, & JULIA und SALON ROSIE auf direkte Stage-Produktseiten umstellen
- [x] DIE AMME aus ACTIVE_MUSICAL_IDS entfernen
- [x] Stage-Entertainment-Produktionen auf Teasern und Detailseiten als „via Stage Entertainment“ kennzeichnen
- [x] Alle Stage-Produktseitenlinks und die Deaktivierung per Test validieren
- [x] TypeScript-Check ausführen und Checkpoint speichern
- [x] Anbietererkennung auf Teasern und Detailseiten auf echte Stage-Entertainment-Produktionen begrenzen
- [x] Nicht-Stage-Shows in Übersicht und Detailseite erneut auf korrekte Anbieterkennzeichnung prüfen
- [x] Nicht-Stage-Detailseite im Browser auf Eventim-Kennzeichnung prüfen

## Fehlerbehebung – React Invalid Hook Call
- [x] React-, React-DOM- und tRPC-Abhängigkeitsauflösung sowie Vite-Deduplizierung analysieren
- [x] React-Laufzeitstabilität durch Provider-Integrationstest sowie Cold-Start- und HMR-Prüfung absichern
- [x] Startseite im Browser sowie Vitest, TypeScript und Produktionsbuild nach der reproduzierbaren Laufzeitprüfung verifizieren
- [x] React-Hook-Fehler in einem frischen Vite-Optimierungscache und nach einer HMR-Aktualisierung gezielt auf Nichtauftreten prüfen
- [x] tRPC- und React-Query-Provider als gemeinsame App-Hülle extrahieren und gegen Invalid-Hook-Calls testen
- [x] Sichtbare Abstände oberhalb und unterhalb der Hero-Schiebenavigation auf etwa 30 px setzen und auf Desktop sowie Mobil prüfen

## Offene Restarbeiten – technischer Audit
- [x] SEO-Folgearbeiten gegen den aktuellen Codebestand prüfen und umsetzen
- [x] Webflow-Importpaket auf Nutzerwunsch nicht erstellt; Umfang entsprechend angepasst
- [x] Restarbeiten mit Tests und Build verifizieren sowie Checkpoint und Auslieferungsunterlagen aktualisieren
- [x] Hero-Navigationstab „Alle Musicals“ in „Musicals“ umbenennen
- [x] Einzelne Musical-Buttons direkt auf die jeweilige Musical-Landingpage verlinken statt auf Startseitenanker
- [x] Direkte Musical-URLs, Städte-Anker und Navigation auf Desktop sowie Mobil verifizieren

## Stage-Logo – rein weiße Variante
- [x] Vom Nutzer bereitgestelltes rein weißes Stage-Logo als aktive Quelle für Teaser und Ticketbereich integrieren
- [x] Transparenz, Kontrast, Größe und Ausrichtung der weißen Stage-Variante in Teasern und Ticketbereich auf Desktop sowie Mobil verifizieren
- [x] Kleine weiße Links-/Rechtspfeile ausschließlich in der Desktop-Hero-Schiebenavigation integrieren
- [x] Desktop-Pfeilsteuerung, mobile Wischbedienung und linke/rechte Randzustände verifizieren
- [x] Desktop-Pfeile außerhalb der äußersten Tabs platzieren, damit sie keine Tabbeschriftungen überlagern
- [x] Webflow-Importpaket auf Nutzerwunsch aus dem aktuellen Arbeitsumfang herausnehmen und als nicht erforderlich dokumentieren
- [x] Umfassende finale Sichtprüfung der aktuellen Start-, Musical-, Stadt-, Impressum- und Datenschutzseiten dokumentieren (Desktop und Mobil)
- [x] Schema.org für Musical-Detailseiten mit korrektem addressCountry je Tourstadt (DE/AT/CH) absichern und testen
- [x] Abschließende Ergebniszusammenfassung an den Nutzer senden: umgesetzte SEO-Änderungen, Sitemap-/Schema-/Canonical-Anpassungen, Test-/TypeScript-/Build-Status und finale visuelle Prüfung dokumentiert darstellen
- [x] Ersetzt durch die präzisierte obere Landingpage-Anforderung; keine Änderung an den späteren Städte-/Ticketsektionen vorgenommen
- [x] Auf Nutzerkorrektur hin verworfen; die Hero-Schiebenavigation der Startseite bleibt unverändert
- [x] Durch die präzisierte obere Landingpage-Anforderung ersetzt
- [x] Obere Musical-Landingpage mobil verdichtet: Stadt/Venue bzw. Mehrstadtzeile → erster CTA und CTA → folgende Headline reduziert; Desktop unverändert
- [x] Mehrstadt- und Tourneestadt-Header am Beispiel Drei Haselnüsse für Aschenbrödel mobil geprüft
- [x] Rapunzel: Berlin vom 14.05. bis 06.06.2027 im BlueMax Theater an allen relevanten Stellen ergänzt und verifiziert (Datenquelle, aktive Stadtseite, Tourdaten, SEO, FAQ, Awin-Eventim-Link, Tests, Build und mobile Sichtprüfung)
- [x] Durch die finale responsive Hero-Lösung ersetzt: Mobil und Desktop 56 px oben, 48 px unten
- [x] Hero-Schiebenavigation auf Mobil und Desktop mit etwas mehr Abstand oben als unten umgesetzt und responsive verifiziert (56 px oben, 48 px unten)
- [x] Hero-Schiebenavigation: alle vom Nutzer vorgegebenen gekürzten Musicaltitel statt Versalien/Langversionen eingepflegt; Reihenfolge und Direktlinks unverändert geprüft
- [x] Hero-Schiebenavigation: frühere Unter-U-Sortierung verworfen; „& Julia“ bleibt sichtbar an dritter Stelle mit unverändertem Direktlink
- [x] Hero-Schiebenavigation: „& Julia“ sichtbar an dritter Stelle direkt nach „Musicals“ und „Städte“ belassen; Direktlink unverändert geprüft
- [x] Hero-Schiebenavigation: nach dem festen dritten Button „& Julia“ alle weiteren Kurzlabels alphabetisch nach sichtbarer Bezeichnung sortiert

- [x] Berlin-Städteheader um den Satz „Berlin lockt mit dem Theater des Westens und dem BlueMax Theater“ ergänzt und geprüft
- [x] Graz-Link aus der Startseiten-Städte-Sektion korrigiert: Die Graz-Landingpage startet zuverlässig am Seitenanfang

- [x] Reproduzierten Graz-Scrollfehler beim Klick aus der tief gescrollten Startseiten-Städte-Sektion analysiert und mit synchronem Karten-Klick-Reset sowie globaler Routen-Scrollhilfe behoben

- [x] Alle Städte-Links aus der Startseiten-Städte-Sektion zentral gegen den Scrollfehler abgesichert: Stadtseiten starten am Hero, mit synchronem Zielseiten-Reset, Frame-/Layout-Nachkorrektur und deaktiviertem Scroll-Anchoring

- [x] Hotelbereiche der Startseite zu einer kompakten, kuratierten und partnerneutralen Tickets-und-Hotel-Sektion verdichtet
- [x] Auf Stadtdetailseiten eine kontextbezogene Section „Tickets & Hotel“ konzipiert und umgesetzt
- [x] Travelcircus als potenziellen Hotel- und Erlebnispartner mit Status „pending“ in der zentralen Linkkonfiguration vorbereitet
- [x] Startseite: lange Hotelkartenliste durch eine kuratierte Tickets-und-Hotel-Sektion für Berlin, Hamburg und Stuttgart ersetzt
- [x] Stadtdetailseiten: kombinierten Tickets-und-Hotel-Bereich mit Programm-Anker und aktivem städtischen Hotel-Link ergänzt
- [x] Partnerlogik für einen späteren Travelcircus-Paketlink vorbereitet, ohne vorliegende HRS-Links zu verändern

- [x] Tickets-und-Hotel-Sektion auf der Startseite vorerst vollständig ausgeblendet und den Hotel-Navigationseintrag entfernt
- [x] Stadtdetailseiten: kombinierten Tickets-und-Hotel-Bereich auf einen schlanken HRS-Hotelbereich ohne gelben „Musicals & Tickets“-Button reduziert

- [x] Hero-Schiebenavigation auf Desktop vollständig ausgeblendet und auf Mobil unverändert als Wisch-Navigation erhalten

- [x] Tanz der Vampire: doppelte Veranstalter-Sektion entfernt und die verbleibende Anbieterkennzeichnung geprüft
- [x] Tanz der Vampire: bereitgestelltes Aovo-Reisen-Banner nach „Hotels in der Nähe“ responsiv mit TradeDoubler-Ziellink eingebunden

- [x] Aovo-Reisen-TradeDoubler-Banner für Moulin Rouge!, Salon Rosie, Der Teufel trägt Prada, Die Eiskönigin, König der Löwen und MJ mit den bereitgestellten Kampagnenparametern integriert
- [x] Die sechs Banner jeweils nach „Hotels in der Nähe“ sichtbar und responsiv eingebunden sowie Impression- und Klicktracking kampagnenspezifisch geprüft
- [x] Alle betroffenen Aovo-Kampagnenmotive als direkt auslieferbare Website-Assets bereitgestellt und sichtbare Banner von externen Bildblockern entkoppelt

- [x] Aovo-Reisen-Banner für Zurück in die Zukunft, Tarzan, Starlight Express und Wir sind am Leben mit den bereitgestellten Trackingparametern integriert
- [x] &-Julia-Stage-Banner direkt vor „Warum & Julia ein Erlebnis der Extraklasse ist“ eingebunden
- [x] Moulin Rouge!: Köln aus den Hotelvorschlägen entfernt und nur Hamburg im Hotelbereich angezeigt
- [x] Alle neuen Bannerpositionen, Kampagnenlinks und den Moulin-Rouge-Hotelbereich auf Mobil und Desktop geprüft
- [x] Sichtbare Aovo-Banner von Affiliate-Anchor-Filterung entkoppelt, damit externe Filter die Motive nicht ausblenden und die Click-Weiterleitung erhalten bleibt

- [x] &-Julia-Landingpage nach der Rücksetzung lokal und live geprüft: vollständige Darstellung ohne blaue Fehleransicht oder Laufzeitfehler bestätigt; keine Codeänderung erforderlich

- [x] Mobilen Fehler beim Wechsel zu & Julia über die Hero-Schiebenavigation reproduziert und behoben: Musicalbuttons nutzen nun relative Wouter-In-App-Routen; direkte Route und übrige Navigationseinträge geprüft

- [x] &-Julia-Banner auf Desktop auf die native kampagnengerechte Breite begrenzt und mobil geprüft
- [x] Tarzan-Aovo-Banner auf native 300-×-250-Darstellung begrenzt und auf Mobil sowie Desktop auf ausreichende Schärfe geprüft
- [x] Wir sind am Leben: Ticketsektion mit Berlin, Stage Theater des Westens, Spielzeit 01.07.2026–28.02.2027 und Stage-Logo rechts ergänzt
- [x] &-Julia-Banner innerhalb des Story-Fließtexts direkt vor „Erlebe eine unbeschwerte, romantische Feel-Good-Show …“ eingefügt und bisherige Position entfernt

- [x] &-Julia: Abstand oberhalb der Passage „Erlebe eine unbeschwerte, romantische Feel-Good-Show …“ passend zur Bannerintegration vergrößert und angeglichen
- [x] Alle Aovo-Kampagnenbanner auf native Bildgröße, Schärfe und responsive Auslieferung geprüft; Eiskönigin- und Tarzan-Motiv ohne rahmenbedingte Skalierung auf nativen 300 × 250 px abgesichert
- [x] Technischen Awin-Audit für Eventim- und ATG-Links inklusive Publisher-ID, Zielweiterleitung und nachvollziehbarer Trackingparameter durchgeführt
- [x] Cookie- und Drittanbieter-Audit für YouTube, Awin, TradeDoubler, Analytics und externe Assets durchgeführt sowie Consent-Architektur festgelegt
- [x] Externe Inhalte nach Freigabe erst nach Interaktion bzw. Zustimmung geladen und kompakten Cookie-Consent mit Ablehnungsoption implementiert
- [x] Kompakten Consent-Banner mit „Alle akzeptieren“, „Nur notwendige“ und „Einstellungen“ im Theatrical-Noir-Stil implementiert
- [x] Optionale Dienste (Umami, Awin MasterTag, TradeDoubler-Converter, Aovo-Impressions und YouTube) bis zur aktiven Zustimmung blockiert
- [x] Datenschutz-Einstellungen über Footer erreichbar gemacht und die Datenschutzerklärung auf die Consent-Kategorien aktualisiert

- [x] Affiliate-Zuordnung für Eventim/Awin, ATG/Awin und Stage/TradeDoubler technisch vollständig auditiert und für zustimmende Besucher maximal sauber optimiert
- [x] Consent-Banner vor Veröffentlichung gegen die optimierten Partner- und Conversionpfade geprüft und die Attributionseffekte dokumentiert

- [x] Doppelte manuelle UTM-/sv-Parameter aus allen ATG-Ticketlinks bereinigt und die dynamische Awin-Bounceless-Attribution danach geprüft

- [x] Anbieterlogos aus allen Karten unter „Spielorte & Termine“ entfernt und Ticketinformationen unverändert geprüft
- [x] Fack ju Göhte im Startseiten-Teaser mit einem Sale-Störer analog König der Löwen und der sichtbaren Beschriftung „30 % Back to School Sale“ versehen
- [x] Fack-ju-Göhte-Landingpage: bereitgestelltes Eventim-Awin-Banner nach der Einleitung sichtbar, responsiv und als gesponserte Ticketoption eingebunden
- [x] Fack-ju-Göhte-Sale-Störer: „Back to School Sale“ innerhalb des roten Badges ohne Icon-, Text- oder Top-Musical-Überlappung dargestellt und auf Desktop sowie Mobil geprüft
- [x] Fack-ju-Göhte-Sale-Störer: Back-to-School-Text deutlich kompakter gesetzt, damit die Badge-Höhe der Familien-Variante entspricht
- [x] HRS-Hotelbereiche auf allen Musical-Landingpages vorerst einheitlich ausgeblendet, ohne bestehende Ticketabschnitte oder Kampagnenbanner zu verändern
- [x] Fack-ju-Göhte-Eventim-Awin-Banner durch Kampagne 4568827 ersetzen: Nach mehreren fehlgeschlagenen Vorschauvarianten auf ausdrücklichen Wunsch nicht weiterverfolgt und durch die zuvor bewährte Kampagne ersetzt
- [x] Fack-ju-Göhte-Eventim-Awin-Banner auf die zuvor verwendete Kampagne 4568823 mit dem bewährten sichtbaren Motiv und zugehörigem Klick- sowie Impression-Tracking zurückgestellt und auf Desktop sowie Mobil geprüft
- [x] Fack-ju-Göhte-Sale-Störer: mobilen Überlauf am Kartenrand verhindert und Abstand zu weiteren Teaser-Badges auf 375 px Breite geprüft
- [x] Video-Vorschau auf Musical-Landingpages auf die zuvor bevorzugte, zurückhaltende Darstellung zurückgestellt, ohne die YouTube-Consent-Sperre zu umgehen
- [x] Video-Vorschau auf Musical-Landingpages: je Trailer das passende echte Thumbnail statt der abstrakten Platzhalterfläche angezeigt; YouTube selbst weiter erst nach Zustimmung und Klick laden
- [x] Für alle hinterlegten Trailer-IDs echte, lokal auslieferbare YouTube-Thumbnails erfasst und als emotionale Vorschaubilder ohne Vorabkontakt zu YouTube eingebunden
- [x] Bestätigte Umsetzung: Die aktuellen Video-Platzhalter auf allen Musical-Landingpages durch die zugehörigen lokalen Trailer-Thumbnails ersetzt, ohne die YouTube-Consent-Sperre zu verändern
- [x] Mobile Video-Vorschau: lokale echte Trailer-Thumbnails sichtbar ausgeliefert; funktionierende Desktop-Darstellung unverändert gelassen
- [x] Desktop-Regression der Trailer-Vorschau nach mobiler Vorladeanpassung zurückgenommen und die fehlerfreie Desktop-Anzeige wiederhergestellt
- [x] Trailer-Thumbnails: fehlerhaft dargestellte lokale Grafikquelle auf Desktop und Mobil durch stabil dekodierbare Vorschaubilder ersetzt
- [x] Trailer-Thumbnails mit doppeltem Artwork oder Key Visual bei Fack ju Göhte, Glöckner von Notre-Dame, Tarzan, Tanz der Vampire und Sister Act durch lebendigere passende Szenenbilder ersetzt; Das Phantom der Oper bleibt auf Wunsch beim bisherigen Vorschaubild. Die YouTube-Consent-Sperre bleibt unverändert
- [x] Standard für künftige Trailer festgehalten: immer ein lebendiges, klar erkennbares Bühnen- oder Szenenbild verwenden und Artwork nur einsetzen, wenn kein passendes Szenenmotiv verfügbar ist
- [x] Das bisherige Trailer-Thumbnail von Das Phantom der Oper wiederhergestellt und das neue, checkpoint-blockierende Phantom-Szenenbild aus den lokalen Webassets entfernt
- [x] Fack-ju-Göhte-Sale-Störer in Breite und Höhe an König der Löwen angeglichen und für künftige Rabattbuttons ein einheitliches, auf Mobilgeräten randfestes Format mit ausreichendem Textinnenabstand definiert
- [x] Hero-Schiebenavi: Browser-Zurück-Navigation nach „Musicals“ und „Städte“ zur Startseite am Hero zurückgeführt statt fälschlich zum Impressum
- [x] Fack-ju-Göhte-Sale-Störer: „Back to School Sale“ kontrolliert umgebrochen, damit der Text auf Desktop und Mobil vollständig innerhalb des einheitlichen Buttons bleibt
- [x] Fack-ju-Göhte-Sale-Störer: Rabattzeile „SALE · 30 %“ deutlich größer gestaltet, ohne die einheitliche Badge-Geometrie oder mobile Randabstände zu beeinträchtigen
- [x] Startseiten-Highlights auf neun Top-Musicals gesetzt: König der Löwen, Eiskönigin, Tarzan; Moulin Rouge, Glöckner von Notre-Dame, MJ; Zurück in die Zukunft, Tanz der Vampire, Starlight Express. & Julia, Dracula und Drei Haselnüsse für Aschenbrödel nur unter „Alle Musicals“ geführt
- [x] Fack-ju-Göhte-Sale-Störer: „BACK TO SCHOOL“ und „SALE · 30 %“ ausschließlich auf Mobilgeräten vergrößert; Desktopgröße und rechter Textinnenabstand bleiben unverändert
- [x] Eventim- und ATG-Awin-Links auf fehlende Webkassierer-/Werbemittelparameter geprüft, mit Merchant-Vorgaben abgeglichen und nur eindeutig verifizierte Trackinganpassungen umgesetzt
- [x] ATG-Awin-Banner `s=4882591`, `v=111888`, `q=614186` und `r=2865727` technisch eingeordnet und mit den derzeitigen ATG-Links verglichen
- [x] Awin-Textlink-Werbemittel für Moulin Rouge (`gid=597568`, `linkid=4845203`), Starlight Express (`gid=508544`, `linkid=3861476`) und Fack ju Göhte (`gid=492097`, `linkid=4568988`) mit eindeutigen Clickrefs in die Ticketpfade integriert
- [x] Vollständigen Audit aller ShowSlot/Eventim- und ATG-Ticketpfade erstellt: Werbemittel-IDs, Convert-a-Link-Abdeckung nach Einwilligung sowie fehlende Merchant-Textlinks je Show dokumentiert
- [x] Konkrete Awin-Textlink-Anforderungsliste je Eventim- und ATG-Show erstellt, damit fehlende Werbemittel gezielt aus Awin kopiert werden können
- [x] Die zwei vorhandenen ATG-Textlinks für Moulin Rouge und Starlight Express integriert; bei Phantom der Oper und Glöckner von Notre-Dame die direkten ATG-Ziele mit Convert-a-Link-Fallback nach Einwilligung beibehalten
- [x] Awin-Textlinks nur an verifizierten Haupt-CTAs eingesetzt; stadtbezogene Tourtermin-Deep-Links mit eigenen Clickrefs beibehalten und getrennt geprüft
- [x] Eventim-Textlinks für Die Schöne und das Biest (`gid=492097`, `linkid=3737237`) und Dracula (`gid=492097`, `linkid=3889201`) an den jeweiligen Haupt-CTAs integriert; Sister Act deaktiviert, Drei Haselnüsse und Rapunzel beim Deep-Link-Fallback belassen
- [x] Ursachenanalyse für Stage/TradeDoubler-Transaktionen gegenüber bislang ausbleibenden Eventim-/ATG-Awin-Transaktionen erstellt: Klickvolumen, Linkformat, Consent, Checkout- und Attributionspfade getrennt bewertet
- [x] Sister Act wegen des Endes der Berliner Spielzeit aus allen öffentlichen Musical-Listen, Navigationen und Routen deaktiviert, ohne den historischen Datensatz zu löschen
- [x] Hero-Schiebenavigation aus Nutzer- und Conversion-Sicht bewertet: Orientierungstabs getrennt, neun kuratierte Top-Musicals priorisiert und vollständige A–Z-Auswahl als separaten Einstieg empfohlen
- [x] Hero-Schiebenavigation nach Variante A umgesetzt: separate Orientierungstabs „Alle Musicals“ und „Städte & Termine“, neun Top-Musicals in Highlight-Reihenfolge sowie ein Tab „Weitere Musicals A–Z“ zur vollständigen Übersicht
- [x] Hero-Navigation verfeinert: Orientierungstabs in Gold und in derselben Größe wie Musicalbuttons gestaltet, Musicalbuttons weiß belassen und das vorhandene König-der-Löwen-Sonnenmotiv als kontraststarken Hero-Hintergrund eingesetzt
- [x] Hero-Navigation: den Tab „Weitere Musicals A–Z“ ebenfalls als goldenen Orientierungstab gestaltet, während individuelle Musicalbuttons weiß bleiben
- [x] Zurück in die Zukunft um die kleinere Versalien-Subline „DAS MUSICAL“ im Stil der übrigen Musicaltitel ergänzt
- [x] Mobile Hero-Schiebenavigation auf eine kontextabhängige Sticky- und Active-State-Variante bewertet: beim Zurückscrollen sichtbar, beim Herunterscrollen zurückhaltend und mit goldener Hervorhebung des sichtbaren Musicals empfohlen
- [x] Mobile Hero-Navigation: Abstand oberhalb der Orientierungstabs und unterhalb der abschließenden Musicalbutton-Gruppe gezielt reduziert, Gruppenabstände beibehalten
- [x] Mobile Hero-Navigation: moderne, unaufdringliche Wischbarkeits-Signalisierung ohne Pfeile oder Autoscroll bewertet und eine empfohlene Variante festgelegt
- [x] Breadcrumb-Navigation einheitlich auf „Alle Musicals“ und „Städte & Termine“ umgestellt
- [x] Mobile Hero-Navigation: angeschnittene nächste Tabkante und dynamischen Goldverlauf am rechten Überlauf ergänzt; Verlauf am Listenende ausblenden
- [x] König-der-Löwen-Hero gegen Bühnenbild, ruhigen Video-Loop und reduzierten bzw. textfreien Hero bewertet; statisches Rafiki-Motiv mit verkürzter Textebene als bevorzugte Variante definiert
- [x] Goldenen Schatten am Tab „Weitere Musicals A–Z“ entfernt und die mobilen Burger-Menüeinträge auf „Alle Musicals“ sowie „Städte & Termine“ vereinheitlicht
- [x] Goldenen Verlauf an der rechten Kante der mobilen Hero-Schiebenavigation entfernt; die natürliche angeschnittene nächste Tabkante bleibt als dezenter Wisch-Hinweis erhalten
- [x] Sichtbare nächste Tabkante der mobilen Hero-Schiebenavigation durch behutsam reduzierte Tab-Innenabstände vergrößert und Hero-Teasertext um „und Shows“ ergänzt
- [x] Desktop-Hero bei breiten Fenstern in Höhe und Bildposition so optimiert, dass Sonne und Rafiki rechts deutlich sichtbar bleiben
- [x] Durch Folgeanforderung ersetzt: Desktop-Navigation nicht isoliert umbenennen
- [x] Hauptnavigation auf Desktop und im mobilen Burger-Menü einheitlich auf „Alle Musicals & Shows“ umbenannt
- [x] Desktop-Abstand zwischen dem vergrößerten Hero und der Highlights-Sektion spürbar reduziert, ohne die mobile Ansicht zu verändern
- [x] Desktop-Abstand zwischen Hero und Highlights-Sektion nochmals leicht reduziert, ohne die mobile Ansicht zu verändern
- [x] Startseite als doppelfreie redaktionelle Übersicht strukturiert: neun Highlights zuerst, darunter „Weitere Musicals & Shows“ ohne wiederholte Highlights; Filter klar auf diese zweite Liste bezogen und Hauptnavigation sowie Hero-Orientierung an den redaktionellen Einstieg verlinkt
- [x] Hauptnavigation und mobile Hero-Orientierung zentral von „Städte & Termine“ auf „Musical-Städte“ umbenannt
- [x] „Städte & Termine“ in sämtlichen Desktop-, Burger- und mobilen Hero-Navigationen konsistent durch „Musical-Städte“ ersetzt
- [x] Hauptnavigation und Hero-Tab „Alle Musicals & Shows“ auf den Highlights-Einstieg verlinkt sowie den Tab „Weitere Musicals & Shows“ auf die untere gleichnamige Liste ausgerichtet
- [x] Bestätigte Ankerlogik umgesetzt: Desktop-Hauptnavigation „Alle Musicals & Shows“ führt zu den Highlights; mobiler Hero-Tab „Weitere Musicals & Shows“ führt zur unteren gleichnamigen Section
- [x] Desktop-Abstand zwischen Hero und Highlights-Sektion auf ein nahezu direktes, aber noch klar gegliedertes Maß reduziert; mobile Ansicht unverändert gelassen
- [x] Desktop-Abstand zwischen Hero und Highlights auf den kleinsten klar gegliederten Wert reduziert; mobile Ansicht unverändert gelassen
- [x] Hauptnavigation und mobile Hero-Navigation auf „Musicals & Shows“ sowie „Städte“ vereinheitlicht und die zugehörigen Breadcrumb-Bezeichnungen angepasst
- [x] Beschreibungstext unter „Weitere Musicals & Shows“ auf die vorherige Fassung zurückgestellt; ausschließlich die Headline wurde geändert
- [x] Filterbeschriftung auf „Alle Musicals & Shows filtern“ gesetzt und aktive Filter auch auf die neun Highlights angewendet
- [x] Filteroberfläche und mobile Filtersteuerung mit der abgerundeten Formensprache der Hero-Schiebe-Buttons vereinheitlicht
- [x] Im mobilen Startseiten-Hero einen Zeilenumbruch direkt vor „Licht aus, Magie an!“ gesetzt; Desktop unverändert gelassen
- [x] Footer um dynamische Links zu den aktuellen Top-Musicals und zu wichtigen Musical-Städten im DACH-Raum erweitert
- [x] Startseiten-Sale-Störer neben dem Preisschild-Icon auf die einheitliche Bezeichnung „SALE“ vereinfacht und Rabattwerte beibehalten
- [x] Startseiten-Teaser-CTA von „Tickets sichern“ auf „Infos & Tickets“ umbenannt, weil sie auf die jeweilige Detailseite führt
- [x] Startseiten-Sale-Störer mittig als Einzeile mit Trennpunkt dargestellt: „SALE · BIS 15 %“ bei variablen und „SALE · 30 %“ bei festen Rabatten
- [x] Newsletter-Abo-Funktion als Folgeanforderung vorgemerkt; Umsetzung beginnt nach Wahl eines Newsletter-Partners und eines gewünschten Erinnerungszeitpunkts
- [x] Überschrift der Geo-Suche auf „Musicals & Shows in deiner Nähe“ aktualisiert und auf Desktop sowie Mobil geprüft
- [x] Sale-Störer „SALE · BIS 15 %“ so angepasst, dass das Prozentzeichen auf Desktop und Mobil vollständig sichtbar bleibt
- [x] Alle Sale-Störer auf dieselbe ausreichend breite Geometrie vereinheitlicht und den Sicherheitsabstand zum Top-Musical-Badge beibehalten
- [x] Sale-Störer auf Desktop und Mobil typografisch kompakter gestaltet und für „SALE · BIS 15 %“ einen verlässlichen rechten Innenabstand sichergestellt
- [x] Startseiten-Sale-Störer auf inhaltsbasierte Breiten umgestellt und mobile Innenabstände sichtbar verdichtet
- [x] Flexible Sale-Vorteiltexte „2 FÜR 1“ und „2. TICKET 35 €“ für die Zuordnung zu konkreten Musicals vorbereitet
- [x] Technischen Format-Hinweis „5-stellig DE · 4-stellig AT/CH“ aus der Geo-Suche entfernt
- [x] Stadt- und Terminteaser auf Desktop mit einem dezenten goldenen Hover- und Fokusrahmen versehen; Mobil unverändert gelassen
- [x] Footer-Linkgruppen in „TOP MUSICALS & SHOWS“ und „TOP MUSICAL STÄDTE“ umbenannt
- [x] Footer-Link „Kontakt“ aus dem Bereich „Information“ entfernt; Impressum als Kontaktangabe beibehalten
- [x] Bestehende Eventim-/Awin-Deep-Links und neue ShowSlot-Textlinks geprüft; nutzerfreundliche Einbindung für Haupt-CTAs, Tourtermine und Stadtteaser festgelegt
- [x] Bestehenden Awin-Deep-Link für Fack Ju Göhte in Berlin technisch geprüft und seinen Aufbau dokumentiert, ohne Website-Links zu ändern
- [x] Geografischen Zusatz „in Deutschland, Österreich und der Schweiz“ aus dem Startseiten-Hero-Teaser entfernt
- [x] Hero-Navigation: „Weitere Musicals A–Z“ in Breite und Höhe exakt an die weißen individuellen Musicalbuttons angeglichen, Goldkontur und Goldschrift beibehalten
- [x] Hero-Navigation: Alle Musicals, Städte & Termine und Weitere Musicals A–Z kleiner sowie transparent mit goldener Kontur und goldener Schrift gestaltet; individuelle Musicalbuttons weiß belassen
- [x] Hero-Hintergrund auf das vorhandene König-der-Löwen-Sonnenmotiv mit der Person rechts umgestellt und die Textlesbarkeit auf Desktop sowie Mobil geprüft
- [x] Allgemeinen „Script error.“ auf der Impressumsseite auf externe Affiliate-Skripte eingegrenzt und durch deren Ausschluss auf Rechtsseiten sicher behoben
- [x] Footer-Stadtliste um Bremen, Bochum, Duisburg, Köln und Frankfurt erweitert und alle Stadtlinks geprüft
- [x] Footer-Stadtlinks alphabetisch sortiert und die sichtbare Reihenfolge auf Desktop sowie Mobil geprüft
- [x] Im Impressum einen transparenten Affiliate-Hinweis für Stage-Entertainment-Links über TradeDoubler mit Publisher-ID 2475512 ergänzt
- [x] Bereitgestellte ATG-Awin-Textlinks für Phantom, Moulin Rouge, Starlight Express und alle Glöckner-von-Notre-Dame-Termine (München, Düsseldorf, Frankfurt, Leipzig, Bremen, Duisburg, Berlin) mit eindeutigen Clickrefs integriert; Romeo-&-Julia-Link-IDs für spätere Termine vorgemerkt
- [x] Hamburger Moulin-Rouge-Termin-Teaser auf den bereitgestellten Awin-Textlink mit eigenem Clickref umgestellt
- [x] MJ-TradeDoubler-Banner Creative 26180466 consent-konform auf der Detailseite integriert
- [x] MJ-Startseiten-Sale-Störer auf „SALE · AB 35 €“ aktualisiert
- [x] Mobile Sichtbarkeit des MJ-Sale-Störers und des MJ-Stage-300×250-Banners geprüft und korrigiert
- [x] Sichtbarkeit des MJ-Stage-300×250-Banners auf Desktop und Mobil reproduziert und ohne Umgehung der Affiliate-Einwilligung korrigiert
- [x] Bereitgestellte MJ-Stage-Originalgrafik als 300×250-Projekt-Asset ausgeliefert und sichtbar geprüft
- [x] MJ-Originalgrafiken statt über die fehleranfällige Projekt-Proxyroute über direkte dauerhafte Projekt-Asset-Adressen ausgeliefert und auf Desktop sowie Mobil sichtbar geprüft
- [x] MJ-Stage-Banner 728×90 im oberen Fließtext vor den Spielorten integriert und das 300×250-Banner nach „Tickets sichern“ belassen
- [x] Einheitliche Detailseiten-Hierarchie für die integrierten Kampagnen umgesetzt: schmale Banner im oberen Fließtext, große Banner nach dem Ticketbereich und Hotel-/Reisebanner am Seitenende
- [x] MJ-Stage-Banner 728×90 in die Mitte des oberen Fließtexts verschoben, ohne Spielorte oder Ticketkasten zu unterbrechen
- [x] MJ-Stage-Banner 728×90 nach dem Fließtext unter der zweiten Zwischenüberschrift „Die Geschichte hinter dem Genie“ angezeigt
- [x] Mobil das MJ-Stage-Banner 728×90 nach dem Keyvisual der zweiten Zwischenüberschrift angezeigt
- [x] MJ-Originalgrafiken über direkte dauerhafte Projekt-Asset-Adressen aus dem externen Assetbereich ausgeliefert, damit sie auf der Custom-Domain sichtbar laden
- [x] Bereitgestellte König-der-Löwen-Stage-Banner 728×90 und 300×250 nach der Bannerhierarchie integriert
- [x] Bereitgestelltes MJ-Aovo-Reisebanner 750×200 getrennt nach den FAQ eingebunden
- [x] KDL- und MJ-Aovo-Originalgrafiken als lesbare öffentliche Produktionsassets ausgeliefert und auf Desktop sowie Mobil geprüft
- [x] Zwischengespeicherte fehlerhafte 728×90-MJ-Bildantwort durch direkte Projekt-Asset-Adresse zuverlässig umgangen und anschließend auf Desktop sowie Mobil abgenommen
- [x] HTML-App-Shell ohne Langzeit-Cache ausgeliefert, damit neue Detailseiten- und Bannerstände unmittelbar nach Veröffentlichung laden
- [x] Große Kampagnenbanner auf allen Detailseiten direkt nach der Bildergalerie und vor „Alles, was du wissen musst“ platziert sowie auf Desktop und Mobil geprüft
- [x] Allgemeinen „Script error.“ auf der Startseite reproduziert, auf externen Awin-Mastertag in der Webdev-Vorschau eingegrenzt und sicher behoben
- [x] Oberen Abstand des MJ-Aovo-Reisebanners am Seitenende deutlich reduziert, auf Mobil um rund 45 %, und auf Desktop sowie Mobil geprüft
- [x] Alle MJ-Ticket-CTAs außerhalb von Banneranzeigen sicher auf die neue Stage-/TradeDoubler-Textlink-Kampagne 26149402 umgestellt und Bannerziele unverändert gelassen
- [x] Zweites MJ-Aovo-Angebot 26068476 im Format 300×250 am Seitenende nach dem bestehenden breiten Aovo-Banner eingebunden und auf Desktop sowie Mobil geprüft
- [x] Quadratisches MJ-Aovo-Banner 26068476 vom Seitenende entfernt und das bereitgestellte KDL-Aovo-Banner 26068528 im Format 750×200 nach den FAQ integriert sowie auf Desktop und Mobil geprüft
- [x] Oberen Abstand der Aovo-Endseitenbanner nochmals deutlich auf Mobil und Desktop reduziert sowie die engere Einbindung geprüft
- [x] Trennlinien bei allen Kampagnenbannern entfernt und die Kennzeichnung ausschließlich über „Anzeige“ auf Desktop sowie Mobil geprüft
- [x] Eiskönigin-Teaser mit dem Sale-Störer „SALE · BIS 15 %“ analog zu König der Löwen ergänzt und auf Desktop sowie Mobil geprüft
- [x] Auf ausdrücklichen Nutzerwunsch zurückgestellt: Stadtseiten für Hamburg, Stuttgart, Berlin, Köln, München, Bochum und Düsseldorf als eigenständige Musical-Money-Pages bewerten und ein umsetzbares SEO-, Content- und Conversion-Konzept ausarbeiten
- [x] Auf allen Stadtseiten die Programmüberschrift auf „AKTUELL IN [STADTNAME]“ und die Subline auf „Musicals & Shows 2026/2027“ umgestellt sowie diese Formulierung als künftigen Stadtseitenstandard dokumentiert
- [x] Einstiegspreise für Die Eiskönigin, König der Löwen, Tarzan, MJ, Zurück in die Zukunft, Tanz der Vampire, Starlight Express, & Julia, Der Teufel trägt Prada und Salon Rosie gemäß Vorgabe zentral aktualisiert
- [x] Tarzan mit „SALE · BIS 15 %“ und Salon Rosie mit „SALE · 2 FÜR 1“ als kompakte Startseiten-Sale-Störer ergänzt und geprüft
- [x] Salon-Rosie-Detailseite nach Klick von der Startseite zuverlässig oben am Seitenbeginn geöffnet und Scroll-/Ankerverhalten auf Desktop sowie Mobil geprüft
- [x] Geschützte Preis- und Sale-Verwaltung mit dauerhafter Datenbankspeicherung und Browser-Redaktionsansicht für den Projektinhaber eingerichtet
- [x] Entfällt auf ausdrücklichen Nutzerwunsch: keine weitere OAuth-/Manus-Preisverwaltungsarbeit unter /verwaltung/preise
- [x] Entfällt auf ausdrücklichen Nutzerwunsch: kein OAuth-Rücksprung für die verworfene Preisverwaltung erforderlich
- [x] Entfällt auf ausdrücklichen Nutzerwunsch: keine Custom-Domain-Weiterleitung für die verworfene Preisverwaltung erforderlich
- [x] Entfällt auf ausdrücklichen Nutzerwunsch: kein OAuth-Callback für die verworfene Preisverwaltung erforderlich
- [x] Entfällt auf ausdrücklichen Nutzerwunsch: kein Anmeldebutton für die verworfene Preisverwaltung erforderlich
- [x] Extern gepflegte Google-Sheets-Preis- und Sale-Quelle mit automatischer, ausfallsicherer Übernahme in die öffentliche Website einrichten
- [x] Entfällt: begrenzter veröffentlichter Website-Export wurde als datensparsame Alternative zur privaten Service-Account-Synchronisation gewählt
- [x] Freigegebenen Google-Sheets-Website-Export als CSV-Quelle auslesen, validieren und ausfallsicher in die öffentliche Preis- und Sale-Anzeige übernehmen
- [x] Eiskönigin-Stage-Banner 26185658 (729×90 oben) und 26185656 (300×250 nach der Bildergalerie) mit bereitgestellten Motiven sicher integriert und die nativen Größen geprüft
- [x] Eiskönigin-Sale auf „SALE · BIS 40 %“ mit Laufzeit 14.–21.09.2026 aktualisiert und alle Ticket-CTAs außerhalb der Banner auf die TradeDoubler-Textlink-Kampagne 26149418 umgestellt
- [x] Eiskönigin-Sale ausschließlich vom 14. bis einschließlich 21.09.2026 aktiv anzeigen lassen

## Runde Icon-Steuerung
- [x] Rechteckige Header-Werkzeuge durch kompakte runde Icon-Buttons im Stil der Referenz ersetzen und auf Desktop sowie Mobil prüfen

## Teaser-CTA-Icon
- [x] Das viereckige External-Link-Piktogramm neben „Infos & Tickets“ in allen Startseiten-Teasern durch ein rundes Pfeil-Icon ersetzen und prüfen

## Header-Icon-Zustand
- [x] Aktiven Zustand der Standortsuche an die Suche angleichen, damit beide runden Icons beim Öffnen identisch reagieren

## Erlebnisfilter und Teaser-Kategorien
- [x] Alle aktiven Musicals einer eindeutigen redaktionellen Erlebniswelt zuordnen und diese statt beliebiger Tags in den Teasern zeigen
- [x] Starre Kategorie-, Länder- und Sortier-Dropdowns durch responsive Erlebnis- und Länderbuttons ersetzen; Sortierung entfernen
- [x] Stadtfilter als moderne Ortssuche mit Schnellauswahl, vollständiger Suche und Umkreissuche umsetzen und auf Desktop sowie Mobil prüfen

## Phantom-Kategorie
- [x] Das Phantom der Oper von „Blockbuster & Spektakel“ in „Kult & Klassiker“ einordnen und die Filterzuordnung prüfen

## Mobile Teaser-Badges
- [x] Top-Musical- und Erlebnis-Kategorie-Badges mobil vergrößern sowie Kategorie-Badges deckend gestalten und prüfen

## Teaser-Badges ohne Goldglanz
- [x] Kategorie-Badge dem transparenten Top-Musical-Stil angleichen und beide Teaser-Badges auf Desktop vergrößern

## Erlebnis-Kategorie auf Detailseiten
- [x] Erlebnis-Kategorie auf Musical-Detailseiten sichtbar ergänzen und die Filterreihenfolge nach Conversion-Priorität ausrichten

## Detailseiten ohne Zusatz-Tags
- [x] Bisherige Detailseiten-Tags wie Familie, Disney und Romantik entfernen; nur die Erlebnis-Kategorie beibehalten und prüfen

## Kategorie-Einstiege und Empfehlungen
- [x] Erlebnis-Kategorien als Hero-Einstieg ergänzen, verwandte Shows danach priorisieren und die Pflichtkategorie für neue Musicals dokumentieren

## Kategorie-Optimierung für Desktop und Analytics
- [x] Erlebnis-Kategorie-Einstiege auf Desktop ergänzen, Empfehlungstexte emotionalisieren und consent-konformes Kategorie-Tracking einführen

## Einheitliche Familien-Kategorie
- [x] „Familie, Märchen & Magie“ in allen Kategorie-Einstiegen, Filtern, Teasern und Detailseiten vereinheitlichen

## Konsistente Musicalübersicht
- [x] Ohne Auswahl nur weitere Shows zeigen; bei „Alle Shows“ oder einer aktiven Auswahl vollständige Ergebnisse mit passenden Top-Musicals zuerst ausgeben

## Drittanbieter-Skripte stabilisieren
- [x] TradeDoubler-Link-Converter nur einmal initialisieren, spätere DOM-Änderungen über den sicheren Fallback verarbeiten und Startseite prüfen

## Footer-Kontrast
- [x] Copyright, Informationslinks und „Gemacht mit …“-Text im Footer in weißer Schrift ausgeben und prüfen

## Theaterlicht für aktive Erlebniswelten
- [x] Aktive Erlebniswelt mit einem einmaligen, dezenten Lichtreflex hervorheben und die Bewegungsreduktion berücksichtigen

## Mobile Überlaufkorrektur für Theaterlicht
- [x] Theaterlicht lokal am Erlebniswelt-Button verankern und horizontalen Mobile-Überlauf nach Auswahl prüfen

## Sichtbares Theaterlicht nach Hero-Auswahl
- [x] Lichtreflex am sichtbaren aktiven Filterbutton auslösen, sobald der Auswahlkasten nach Hero-Auswahl im Bildschirm ankommt

## Umlaufender Theaterlicht-Rand
- [x] Flächenreflex durch einen einmal umlaufenden Lichtpunkt am Rand des aktiven Erlebniswelt-Buttons ersetzen und auf Mobil prüfen

## Deutlicher umlaufender Lichtpunkt
- [x] Theaterlicht als klar sichtbaren weißen Lichtpunkt mit Goldglühen um den aktiven Erlebniswelt-Button ausführen und mobil prüfen

## Flache Länder- und Ortsfilter
- [x] Länder- und Ortsfilter ohne transparente Farbflächen gestalten; Auswahl nur über Kontur und Schrift hervorheben

## Ruhige aktive Erlebniswelt
- [x] Theaterlicht-Animation entfernen und die aktive Erlebniswelt ohne Effekt klar markieren

## Aktive Erlebniswelt als Goldkontur
- [x] Aktive Erlebniswelt testweise ohne Goldfläche, nur mit verstärkter Goldkontur und Goldschrift darstellen

## Ruhigere Goldhierarchie in Startseiten-Teasern
- [x] Top-Musical-Badge und Ticket-CTA in den Teasern reduzieren; Kategorie- und SALE-Badges unverändert beibehalten

## Konsistente Startseiten-Farbpalette
- [x] Startseitenelemente auf die Rollenpalette Anthrazit, Creme, Gold und SALE-Rot abstimmen; keine zusätzliche Akzentfarbe einführen

## Seitenübergreifend konsistente Farbpalette
- [x] Header, Footer, Detail- und Stadtseiten, Consent, Filter und Karten auf die Rollenpalette Anthrazit, Creme, Gold sowie Conversion-Rot für SALE und Tickets angleichen

## Kürzerer Cookie-Hinweis
- [x] Cookie-Banner und Einstellungsdialog kürzer, verständlicher und vertrauensbildend formulieren; Optionen unverändert beibehalten

## Rote obere Mobile-Ticket-CTA
- [x] Obere Detailseiten-Ticket-CTA mit Preisangabe als rote Conversion-CTA an die übrigen Ticketaktionen angleichen

## Dynamische Ticket-CTA-Texte
- [x] Aktive Show-Angebote und Preise zentral in den Ticket-CTA-Texten von Detailseite, Ticketbox, Sticky-CTA und Terminen ausgeben

## Hervorgehobener Ergebnis-Hinweis
- [x] Dynamischen Hinweis zu passenden Show-Tipps als ruhige goldene Ergebniszeile unter dem Einleitungstext hervorheben

## Cremeweiße Ergebniszeile
- [x] Dynamischen Ergebnis-Hinweis in Cremeweiß wie den Fließtext ausgeben; Orientierungspfeil dezent gold belassen

## Redaktionell geschärfte Erlebniswelten
- [x] Texte der fünf Erlebniswelten für Auswahl, Einführung und Empfehlungen emotionaler sowie konkreter formulieren

## Lesbare Empfehlungs-Subline
- [x] Empfehlungseinleitung auf Detailseiten von Grau auf kontrastreiches Cremeweiß umstellen und prüfen

## Einheitliche Stadt-Ticket-CTAs
- [x] Termin- und Stadt-CTAs auf Detailseiten wieder mit „Tickets sichern“ beschriften; Sale nur an zentralen Angebots-CTAs zeigen

## Mobile Ticketlogo-Anordnung
- [x] Partnerlogo auf Detailseiten mobil unter der roten Ticket-CTA ausgeben; Desktop-Anordnung daneben beibehalten

## Zentrierte mobile Ticketlogos
- [x] Partnerlogos unter mobilen Ticket-CTAs in einer eigenen zentrierten Zeile ausrichten

## Ticketlogos wieder neben der CTA
- [x] Partnerlogos auf Mobilgeräten wieder rechts neben den roten Ticket-CTAs anordnen

## Direkter Ergebnisanker ohne Rücksprung
- [x] Runden Übersichts-Rücksprung entfernen und den dynamischen Hinweis als klickbaren Anker zu den passenden Shows gestalten

## Nutzerwege für Such- und Ortsfilter
- [x] Erlebniswelt, Alle Shows, Länderwahl, Ortssuche und Rücksetzen im Browser als Besucherfluss prüfen

## Kontextgerechter Ergebnis-Hinweis
- [x] Ergebnis-Hinweis ohne aktive Auswahl neutral als weitere Shows formulieren; bei „Alle Shows“ und aktiven Filtern eindeutig unterscheiden

## Redaktionelle Prüfung nach Show-Updates
- [x] Verbindliche Prüfschritte für Erlebniswelten und kontextgerechte Ergebnis-Texte nach Änderungen am Musicalkatalog dokumentieren

## Redaktionelle Freigabe-Checkliste
- [x] Kompakte Pflicht-Checkliste für neue oder aktualisierte Musicaleinträge ergänzen und dokumentarisch prüfen

## Monatlicher Katalog- und Preischeck
- [x] Wiederkehrenden Qualitätscheck für aktive Musicals mit Preisen, Aktionen, Ticketpfaden und redaktioneller Konsistenz definieren und einrichten

## Dynamische Erlebniswelt-Headlines
- [x] Ergebnis-Headline je aktiver Erlebniswelt individuell formulieren und die allgemeine Headline ohne Auswahl beibehalten

## Kompakte und größere mobile Erlebniswelt-Buttons
- [x] Längere Hero-Erlebniswelt-Texte auf maximal zwei Begriffe kürzen, „Familie & Märchen“ sowie „Drama & Komödie“ verwenden und die mobilen Buttons lesbarer vergrößern

## Abgrenzender Drama-und-Emotion-Button
- [x] Kurzen Hero-Button „Geschichten“ durch „Drama & Emotion“ ersetzen; ausführliche Kategorie „Besondere Geschichten“ beibehalten

## Präziser Drama-und-Komödie-Button
- [x] Kurzen Hero-Button „Drama & Emotion“ durch „Drama & Komödie“ ersetzen; ausführliche Kategorie unverändert beibehalten

## Passende Drama-Komödie-Headline
- [x] Ergebnis-Headline der Erlebniswelt „Besondere Geschichten“ passend zu Drama und Komödie formulieren

## Ergebniszahl im Markenherz
- [x] Dynamische Ergebniszahl als kleine rote Herz-Kontur mit goldener Zahl in den klickbaren Ergebnisanker integrieren
## Einheitliche Erlebniswelt-Buttonlabels
- [x] Erlebniswelt-Buttons im unteren Filterkasten mit den kompakten Hero-Begriffen synchronisieren; ausführliche Kategorien in Inhaltskontexten beibehalten
## Familie vor Pop, Rock & Film
- [x] Erlebniswelt „Familie & Märchen“ vor „Pop, Rock & Film“ in Hero- und Filter-Navigation auf Desktop und Mobil sortieren

## Ergebniszahl im ungefüllten Logoherz
- [x] Ergebniszahl in einem vergrößerten, ungefüllten roten Logoherz mit weißer Zahl darstellen

## Goldene Ergebniszahl im Fließtext
- [x] Herzsymbol aus dem Ergebnisanker entfernen und die dynamische Zahl responsiv inline in Gold hervorheben

## Natürlicher Umbruch des Ergebnisankers
- [x] Ergebnisanker als zusammenhängenden Textfluss mit festem Pfeil links gestalten, damit Mobilumbrüche natürlich erfolgen

## Beschriftungsfreie Erlebnis-Buttons
- [x] Zusatzüberschriften zu den Erlebnis-Buttons im Hero und Filterkasten entfernen; Buttonauswahl kompakt beibehalten

## Preis- und Kampagnenupdate September
- [x] Website-Export des Google Sheets prüfen und den MJ-Preis über die zentrale Preisquelle bestätigen
- [x] Neue native MJ-, Fack-Ju-Göhte- und Wir-sind-am-Leben-Creatives dimensionsgerecht und consent-konform einbinden
- [x] Wir sind am Leben bis einschließlich 30.09.2026 mit „2 FÜR 1“ kennzeichnen – öffentlicher Website-Export mit `Sale aktiv=Ja`, `Sale-Text=2 FÜR 1` und `Gültig bis=30.09.2026` abgeglichen und in Vorschau sichtbar bestätigt
- [x] We Will Rock You aus dem aktiven Katalog entfernen und öffentliche Seiten als NotFound prüfen

## Robuster deutscher Preis-CSV-Import
- [x] Unquoted deutsche Dezimalpreise aus dem Google-Website-Export serverseitig sicher rekonstruieren und MJ- sowie Sale-Zeilen validieren

## Live-Sheet-Synchronisierung
- [x] Google-Sheets-Preis- und Sale-Adapter als Cloudflare-Pages-Funktion für die öffentliche Domain bereitstellen – browser- und edge-cache-sicher mit maximal 60 Sekunden Website-Cache
- [x] Fack Ju Göhte, Wir sind am Leben und weitere aktuelle Preise/Sales auf der öffentlichen Domain abgleichen – FJG ohne 30-%-Sale, WSAL mit 2 FÜR 1 bis 30.09., MJ 56,99 € bestätigt

## Erweiterte Sheet-Pflege
- [x] Ticketlink-Spalte aus Google Sheets bewusst vollständig ignorieren; CTA-, Stadt-, Banner- und Trackinglinks ausschließlich kontrolliert im Portal pflegen
- [x] Preis- und Sale-Änderungen binnen einer Minute auf Website-Ebene automatisch abrufen
- [x] Regelmäßigen Katalogcheck um bevorstehende und abgelaufene Sale-Zeiträume ergänzen
- [x] Vollständigen Sheet- und Live-Abgleich dokumentieren – 22 von 22 Website-Export-Zeilen stimmen mit der Produktion überein

## Einheitliche Kategorie-Bezeichnungen
- [x] Kurzlabels aus Hero und Filter auch in Teaser- und Detailseiten-Badges verwenden – insbesondere „Drama & Komödie“ statt „Besondere Geschichten“

## Startseiten-SEO
- [x] Google-Snippet der Startseite auf „Musicals 2026/2027: Shows, Termine & Tickets“ sowie einen nutzenorientierten Beschreibungstext mit Terminen, Spielorten und Tickets umstellen

## Google-Bild- und Crawling-Signale
- [x] Startseitenbild für Google und Social Media auf das repräsentative König-der-Löwen-Motiv mit Rafiki ausrichten; Bild-Metadaten, primäres Seitenbild und große Bildvorschau ergänzen
- [x] We Will Rock You nach Saisonende aus der öffentlichen Sitemap entfernen und gegen Rückkehr absichern

## Organisches Wachstum und Affiliate-Qualität
- [x] Stadtseiten mit eindeutigen Titeln, Beschreibungen, CollectionPage-Daten und aktuellen Sitemap-Signalen ausstatten
- [x] Stadt- und Musicalseiten beim ersten HTTP-Abruf mit statischen Canonicals, Metadaten, Social-Informationen und JSON-LD ausliefern
- [~] Extern abhängig: Google-Search-Console-Daten nach Suchpotenzial, CTR, Indexierungsfehlern und Chancen für zwei Pilot-Städte auswerten; erst fortsetzen, wenn ein autorisierter lesender Search-Console-Zugriff bereitsteht.
- [x] Hamburg und Berlin als redaktionell eigenständige Musical-Hubs ausbauen – mit Quellen- und Qualitätsfreigabe, Planungsleitfaden, offiziellen Besucherhinweisen und interner Showverlinkung
- [x] Consent-konforme, datensparsame Messung qualifizierter Ticketklicks nach Musical, Partner und CTA-Platzierung einführen
- [~] Extern abhängig: Partnerreporting für validierte Provisionen und Stornos mit periodischen Awin- und TradeDoubler-Exporten aufsetzen; erfordert freigegebene Exportzugänge oder bereitgestellte CSV-Dateien.

## Fack Ju Göhte Back-to-School-Sale
- [x] Google-Sheets-Sale mit `Ja` und `30%` für Fack Ju Göhte live abgleichen
- [x] Schmale AWIN-Campaign `4568827` im zweiten Fließtextabschnitt und quadratische AWIN-Campaign `4568823` nach der Galerie einbinden
- [x] Den gelieferten AWIN-Textlink `4568988` für allgemeine Detailseiten-CTAs bestätigen; stadtbezogene Ticketbuttons unverändert belassen

## SEO-Routenauslieferung
- [x] Kanonische Stadt- und Musicalrouten als echte HTML-Dokumente mit `text/html` ausliefern; Cloudflare-Rewrites auf die statischen `index.html`-Dateien und lokale Serverprüfung ergänzen

## Direkte Performance-Optimierung
- [x] Nicht für die Startseite benötigte Stadt-, Musical-, Recht- und Verwaltungsseiten per Lazy Loading aus dem initialen JavaScript auslagern; Start-Bundle von rund 1,50 MB auf rund 1,15 MB reduzieren

## Saisonbereinigung Stuttgart
- [x] Veraltete We-Will-Rock-You-Nennung aus Stadtbeschreibung und öffentlicher Preisantwort entfernt; aktiven 7-Show-Katalog geprüft

## Startseiten-Snippet
- [x] Google-, Open-Graph-, Twitter- und Schema.org-Beschreibung der Startseite auf „Die besten Musicals & Shows: Termine, Städte, Spielpläne und Tickets für König der Löwen, Moulin Rouge, Starlight Express, Phantom der Oper, Eiskönigin, Mamma Mia! und mehr.“ vereinheitlichen

## TINA – Das Tina Turner Musical
- [x] TINA als aktive Hamburg-Produktion ab April 2027 mit bestätigtem Einstiegspreis, Stage-Textlink, Trailer, Quellenbasis und Bildcredit anlegen
- [x] Native TINA-Creatives consent-konform einbinden: 728×90 (Campaign 26204070) im oberen Fließtext und 300×250 (Campaign 26204068) nach der Galerie
- [x] TINA-URL in statischer und dynamischer Sitemap aufnehmen sowie die wiederverwendbare Material-Checkliste für neue Shows ergänzen

## DRACULA – Das Musical
- [x] Native Eventim/Awin-Creatives eingebunden: 728×90 (Campaign 3889113) im oberen Fließtext und 300×250 (Campaign 3889111) nach der Galerie; Click-URLs direkt, Impressionen nur nach Affiliate-Consent

## Detailseiten-Medienreihenfolge
- [x] Quadratische Keyvisuals auf Desktop wieder links neben dem Beschreibungstext anzeigen
- [x] Trailer auf Desktop wieder nach dem oberen Beschreibungsteil und vor Spielorten platzieren
- [x] Mobile Trailer wieder nach dem definierten ersten Fließtextabsatz anzeigen; Keyvisuals bleiben danach im etablierten Absatzfluss
- [x] TINA-Keyvisual auf das gelieferte quadratische Originalmotiv umstellen
- [x] Fragile Keyvisual-Einblendanimation entfernt, damit alle Detailseiten bei einem harten Reload wieder zuverlässig ihre Medienreihenfolge behalten
- [x] TINA-Keyvisual auf die aktuell gelieferte Originaldatei aktualisiert und die mobile Position nach der Einleitungsüberschrift per Regression abgesichert
- [x] TINA-Keyvisual als browserkompatibles WebP (1024 × 1024) ausliefern, um mobile AVIF-Ausfälle auszuschließen

## KDL – 25-Jahre-Angebot
- [x] Stage-Creatives der Kampagnen 26180470 (728 × 90) und 26180460 (300 × 250) auf das aktuelle Angebot „Jedes zweite Ticket ab 25 €“ aktualisieren
- [x] Editorial-Fallback auf „2. TICKET AB 25 €“ aktualisieren; Google Sheet bleibt für den Live-Sale maßgeblich
- [x] Privaten Website-Export geprüft: KDL-Sale steht bereits korrekt auf „2. TICKET AB 25 €“
- [~] Extern abhängig: TINA-Preis im privaten Google Sheet anlegen; die Preisquelle bleibt ausschließlich vom Projektinhaber bearbeitbar.

## Stage-Angebotsupdate
- [x] Tarzan-Creatives der Kampagnen 26185546 (728 × 90) und 26185544 (300 × 250) nativ einbinden; Querformat im oberen Fließtext, Quadrat nach der Galerie
- [x] ZURÜCK IN DIE ZUKUNFT-Creatives der Kampagnen 26185502 (728 × 90) und 26185500 (300 × 250) nativ einbinden; Querformat im oberen Fließtext, Quadrat nach der Galerie
- [x] Eiskönigin-Creatives der Kampagnen 26185658 (729 × 90) und 26185656 (300 × 250) aktualisieren
- [x] Editorial-Fallbacks auf Tarzan „BIS 40 %“ und Eiskönigin „BIS 15 %“ aktualisieren
- [~] Extern abhängig: Tarzan-Sale im privaten Google Sheet von „BIS 15 % / Familien-Tickets“ auf „BIS 40 %“ ändern; die Preisquelle bleibt ausschließlich vom Projektinhaber bearbeitbar.

## Bannerrunde September 2026 – Abschluss
- [x] Keyvisual-Ausfall nach Desktop-Refresh behoben: Einblendanimation entfernt, etablierte Desktop-/Mobilreihenfolge gesichert
- [x] Salon Rosie: Stage 728 × 90 (26185722) im oberen Fließtext und 300 × 250 (26185720) nach Galerie
- [x] Tanz der Vampire: Stage 728 × 90 (26185674) im oberen Fließtext und 300 × 250 (26185672) nach Galerie; alte untere Sonderanzeige ersetzt
- [x] & Julia: Stage 728 × 90 (26185666) aktualisiert und 300 × 250 (26185664) nach Galerie ergänzt
- [x] Der Teufel trägt Prada: Stage 728 × 90 (26185640) und 300 × 250 (26185638) aktualisiert
- [x] Die Eiskönigin: Stage 729 × 90 (26185658) und 300 × 250 (26185656) aktualisiert
- [x] Drei Haselnüsse für Aschenbrödel: Eventim/AWIN 728 × 90 (3980776) und 300 × 250 (3980773) integriert
- [x] Disney Der Glöckner von Notre-Dame: ATG/AWIN 728 × 90 (4882557) und 300 × 250 (4882583) integriert
- [x] Das Phantom der Oper: ATG/AWIN 728 × 90 (4804894) und Original-Hochformat (4804889, 320 × 480) integriert

## Redaktionelle Bannerplatzierung
- [x] Querbanner künftig je Detailseite im natürlichen oberen Lesefluss nach einem thematisch abgeschlossenen, conversion-starken Abschnitt platzieren – nie reflexartig direkt unter Headline oder Keyvisual
- [x] Eiskönigin-Querbanner 26185658 hinter dem vollständigen Abschnitt „Spektakel für alle Sinne“ platziert; das 300 × 250-Format bleibt nach der Galerie
- [x] Große Formate grundsätzlich nach der Galerie und vor „Alles, was du wissen musst“ belassen, sofern keine begründete kampagnenspezifische Ausnahme vorliegt
- [x] Mobile Placement-Prüfung für alle aktuellen Querbanner durchgeführt: Salon Rosie, TINA, Drei Haselnüsse, Glöckner, Phantom und Dracula bereits sinnvoll im Lesefluss belassen
- [x] Querbanner im mobilen Lesefluss hinter vollständige Textabschnitte verschoben: Der Teufel trägt Prada, König der Löwen, MJ, Zurück in die Zukunft, Tarzan (nach „Oscar-prämierte Musik von Phil Collins“), Tanz der Vampire, Wir sind am Leben, & Julia und Fack Ju Göhte

## Neue Awin-/ATG-Banner September 2026
- [x] Moulin Rouge: ATG/AWIN 728 × 90 (4782564) nach dem Theater-Abschnitt und Original-600 × 600 (4782560) nach der Galerie eingebunden; alte unplatzierte TradeDoubler-Anzeige entfernt
- [x] Starlight Express: ATG/AWIN 728 × 90 (4785482) nach dem Rollschuh-Action-Abschnitt und Original-Hochformat 320 × 480 (4785481) nach der Galerie eingebunden; alte unplatzierte TradeDoubler-Anzeige entfernt
- [x] Die Schöne und das Biest: Eventim/AWIN 728 × 90 (3736769) nach dem Familienabschnitt und 300 × 250 (3736775) nach der Galerie eingebunden
- [x] Rapunzel: Eventim/AWIN 728 × 90 (4573325) nach dem Märchen- und Musikabschnitt und 300 × 250 (4573313) nach der Galerie eingebunden
- [x] Alle acht gelieferten Creatives im CDN gehostet, in Originalmaßen geprüft und so angebunden, dass Impressionen ausschließlich nach Affiliate-Einwilligung geladen werden
- [x] Awin-/ATG-Creatives ohne Lazy Loading und mit synchronem Bilddecodieren rendern, damit sie auch auf langen mobilen Detailseiten zuverlässig sichtbar bleiben
- [x] Kompletter Sicht- und Asset-Abgleich auf Mobil und Desktop für TINA, Moulin Rouge, Starlight Express, Rapunzel sowie Die Schöne und das Biest; alle neun aktualisierten Bilddateien liefern HTTP 200
- [x] Tatsächlichen mobilen Bildfehler behoben: Projektinterne `/manus-storage`-Pfade lieferten im Seiten-DOM natürliche Bildmaße 0 × 0; TINA-Keyvisual und alle neuen Awin-/ATG-Creatives sind deshalb auf direkt ladbare CDN-URLs umgestellt und anschließend in mobilen sowie Desktop-Screenshots verifiziert

## Rapunzel-Artworks September 2026
- [x] Neues Querformat als unbeschnittenes Headerbild der Detailseite eingebunden
- [x] Neues quadratisches Originalmotiv für Karten, Desktop-Keyvisual links und das mobile Keyvisual im Fließtext eingebunden

## Mobile Navigation und Lesefluss September 2026
- [x] Erlebniswelt-Buttons auf Mobil an die Orientierung „Musicals & Shows“ und „Städte“ angeglichen: gleiche 40-Pixel-Höhe, horizontale Polsterung, weiße Kontur und Schrift, Schriftgewicht, Laufweite und Interaktionsstil; aktive Auswahl bleibt Gold
- [x] Mobile Querbanner im Fließtext direkt an den vorangehenden, inhaltlich abgeschlossenen Absatz angebunden; auf Desktop bleibt der großzügigere Lesefluss bestehen und große Formate nach der Galerie behalten ihren Abstand

## Stage-Textlinks September 2026
- [x] Gelieferte Stage-Textlinks als direkte, sichere `click`-URLs ohne Ausführung der bereitgestellten `document.write`-Skripte für König der Löwen, MJ, Zurück in die Zukunft, TINA, & Julia, Tarzan, Der Teufel trägt Prada, Eiskönigin, Tanz der Vampire, Wir sind am Leben und Salon Rosie hinterlegt
- [x] Je Show alle Ticketpfade vereinheitlicht: Haupt-CTA, Hero-CTA, Sticky-CTA, Angebotskasten, Keyvisual und zugehöriger Terminbutton verwenden jeweils dieselbe gelieferte Tracking-Kampagne
- [x] Jedes aktive Detailseiten-Keyvisual als klickbaren, neuen Tab öffnenden Ticket-Deeplink abgesichert; Regression verlangt für alle 20 aktiven Shows ein Keyvisual mit HTTPS-Partnerlink
- [x] Neue Stage-Shop-Deeplinks für alle 11 gelieferten Shows übernommen: Die bisherigen allgemeinen Stage-Ziele wurden durch die aktuellen TradeDoubler-`click`-Kampagnen ersetzt; jede neue Ziel-URL liefert HTTP 200
- [x] Stage-Linkstrategie getrennt: Keyvisuals der 11 Stage-Shows führen über die zuvor gelieferten TradeDoubler-Links auf die jeweilige offizielle Show-Landingpage; Ticket-, Angebots- und Sticky-CTAs sowie Terminbuttons behalten die neuen direkten Shop-Deeplinks. Beide Linksets liefern HTTP 200.

## Manus-Vorschau und Partnertracking September 2026
- [x] Wiederkehrende, nicht zuordenbare Manus-Meldung „Script error.“ auf globale Partner-Fremdskripte eingegrenzt; der Awin-MasterTag und fremde document.write-Werbemittelsnippets bleiben entfernt
- [x] Direkte Affiliate-Click-URLs und native, einwilligungsbasierte Impressionpixel bleiben erhalten; der TradeDoubler Link Converter wurde nach seiner zwischenzeitlichen Entfernung wiederhergestellt und ergänzt ausschließlich rohe Stage-Ziele

## Erlebniswelten-Kontrast September 2026
- [x] Erlebniswelt-Buttons sowie die mobilen Hero-Orientierungen „Musicals & Shows“ und „Städte“ auf reinen weißen Rahmen und weiße Schrift ohne Hintergrundfüllung umgestellt; die aktive Erlebniswelt bleibt zur klaren Zustandsanzeige Gold
- [x] Inaktive Länderbuttons „Deutschland“, „Österreich“ und „Schweiz“ an dieselbe weiße Kontrastvariante angepasst; die aktive Länderauswahl bleibt Gold

## Mobiler Hero-Viewport September 2026
- [x] Headerfließtext auf Mobil mit engerer Zeilenhöhe und reduzierten Abständen verdichtet; Überschrift, Statistikzeile und Erlebniswelt-Navigation sind enger gruppiert, damit alle fünf Erlebniswelt-Buttons nach der Cookie-Auswahl bei kleiner iPhone-Browserhöhe ohne Scrollen sichtbar bleiben

## Erlebniswelt-Navigation September 2026
- [x] Den Städte-Button aus der Erlebniswelt entfernt: Der Hero führt nun klar zur Musical-Auswahl, während die Städtenavigation weiterhin über Header und Stadtbereich erreichbar bleibt
- [x] Den Hero-Einstieg in „Alle Musicals & Shows“ präzisiert: Das macht den Gesamtüberblick gegenüber den thematischen Erlebniswelten eindeutig, ohne die bewährte Begriffslogik von Header, SEO und Katalog zu verändern
- [x] Den Filter-Gesamtbutton auf „Alle Musicals & Shows“ vereinheitlicht: Hero und Filter verwenden nun für die vollständige Übersicht dieselbe klare Bezeichnung

## Bildnachweise September 2026
- [x] Impressum gegen alle 20 aktiven Musical-Produktionen geprüft und um den fehlenden TINA-Bildnachweis ergänzt
- [x] Neue Rapunzel-Header- und Keyvisual-Artworks ausdrücklich den Bildnachweisen von ShowSlot Touring GmbH zugeordnet
- [x] Regression ergänzt: Jeder künftige aktive Musicaleintrag benötigt einen zugeordneten Bildnachweis im Impressum

## Affiliate-Attribution und Produktionsaudit September 2026
- [x] Produktionsdomain, aktuelle GitHub-Revision und Cloudflare-Pages-Deployment abgeglichen: `welovemusicals.com` läuft auf GitHub-Commit `49ad43c8`; Cloudflare meldet erfolgreichen Produktionsdeploy.
- [x] Produktionszugriffe der letzten Woche per Cloudflare geprüft: kein Traffic-Einbruch (täglich 158–243 eindeutige Besucher vom 19.–25.09.; Werte enthalten Edge-/Bot-Traffic und sind keine Buchungskennzahl).
- [x] Cookie-Einwilligung technisch abgegrenzt: Ticket-CTAs und Keyvisuals nutzen ihre direkten Affiliate-Click-URLs unabhängig von `affiliateTracking`; ausschließlich Banner-Impressions bleiben einwilligungsbasiert.
- [x] Referrer-Unterdrückung an Affiliate-CTAs, Keyvisuals, Tourterminen und Kampagnenbannern entfernt. `noopener` bleibt als Sicherheitsmaßnahme erhalten; Standardlinks tragen zusätzlich `sponsored`, damit Stage/TradeDoubler, Awin und ATG die Herkunftsseite erhalten.
- [x] Stage-Impressionendpoint separat geprüft: Server liefert einen 302 auf das Creative; der Audit-Browser blockt den Bildpixel. Das betrifft Impressions, nicht die direkten Buchungslinks; externe Tracking-Blocker können die Pixelzählung verhindern.
- [x] Starken Impressionrückgang auf die produktive Umstellung vom 24.09. zurückgeführt: Pixel warteten zuvor auf Scroll-Sichtbarkeit. Sie laden nun nach Affiliate-Einwilligung für das tatsächlich gerenderte Responsive-Banner sofort, ohne verdeckte Desktop-/Mobil-Duplikate mitzuzählen.
- [~] Extern abhängig: TradeDoubler-Klick- und Salesreport im Publisher-Backend abgleichen; ohne autorisierten TradeDoubler-Zugang nicht automatisiert prüfbar. Bei Bedarf einen Export bereitstellen.
- [x] Umami-Aufgabe durch Microsoft Clarity ersetzt: Clarity ist nach Statistik-Einwilligung integriert und erlaubt eine eigenständige, datenschutzkonforme Klickanalyse; ein Umami-Skript wird nicht mehr benötigt.

## TradeDoubler Link Converter – Wiederherstellung September 2026
- [x] Den am 24.09. eigeninitiativ entfernten TradeDoubler Link Converter wiederhergestellt. Er startet ausschließlich nach Affiliate-Einwilligung und nur außerhalb von Impressum/Datenschutz.
- [x] Converter-Initialisierung an das in der TradeDoubler-Oberfläche für „We Love Musicals – 3492604“ bereitgestellte Muster angeglichen: offizielles `tdlc-jssdk`-Skript plus `tdlcAsyncInit` → `TDLinkConverter.init({})`.
- [x] Direkte bereitgestellte `visit.stage-entertainment.de/click`-Ziele bleiben unverändert; nur noch rohe `stage-entertainment.de`-Links werden vom Converter bzw. lokalen Fallback ergänzt und nie doppelt umgewandelt.
- [x] Awin MasterTag bleibt entfernt; fremde `document.write`-Werbemittelsnippets werden weiterhin nicht ausgeführt.
- [x] Datenschutzhinweis und Regressionen an die zustimmungsbasierte Converter-Nutzung angepasst.
- [x] Umsatzauswirkende Trackingänderungen benötigen künftig vor Umsetzung eine ausdrückliche Freigabe des Projektinhabers; die verbindliche Projektanweisung liegt in `AGENTS.md`.

## Kanonische SEO-Routen September 2026
- [x] Öffentliche XML-Sitemap wird nun bei jedem Build aus dem aktiven Katalog erzeugt und enthält ausschließlich 20 kanonische Musical-URLs
- [x] Stale Sitemap-Einträge und Soft-404-Quellen bereinigt: frühere Eiskönigin-, MJ-, Tarzan-, Prada- und ZIZ-Aliasse erhalten 301 auf die jeweilige kanonische Seite; Sister Act und We Will Rock You erhalten 410
- [x] Entwicklungs- und Produktions-Sitemap teilen denselben Katalog; Regressionen sichern aktive kanonische URLs, Redirects und entfernte Shows

## Tarzan-Textlinks Oktober 2026
- [x] Auf ausdrückliche Freigabe führen alle Tarzan-Text- und Ticketpfade einschließlich Hamburg-Termin über die getrackte Stage-Produktseite `g=26149406`; das Keyvisual verwendete diese Produktseite bereits. Der Shop-Deeplink `g=26149408` ist für Tarzan nicht mehr im aktiven Katalog verknüpft.

## König der Löwen – Creatives und Produktseitenlinks Oktober 2026
- [x] Neue native KDL-Creatives für Campaign `26180470` (728 × 90) und `26180460` (300 × 250) als unveränderte Originalformate ins CDN übernommen; Positionen bleiben im oberen Fließtext beziehungsweise nach der Galerie.
- [x] Auf ausdrückliche Freigabe führen KDL-Text- und Ticketpfade einschließlich Hamburg-Termin über die getrackte Stage-Produktseite `g=26149398`; der Shop-Deeplink `g=26149400` ist für KDL nicht mehr im aktiven Katalog verknüpft.

## MJ – Produktseitenlink Oktober 2026
- [x] Gelieferten Code geprüft: Die doppelte Angabe beschreibt unverändert das quadratische 300 × 250-Creative `26180466`; das bereits aktive 728 × 90-Creative `26180462` bleibt unverändert. Native Creatives, Kampagnenklicks und consent-gesteuerte Impressionen bleiben unverändert.
- [x] Auf ausdrückliche Freigabe führen MJ-Keyvisual, sämtliche Text-/Ticket-CTAs und der Hamburg-Termin über die getrackte Stage-Produktseite `g=26149402`; der frühere MJ-Shop-Deeplink `g=26149404` ist im aktiven Katalog nicht mehr verknüpft.

## ZIZ – Produktseitenlink Oktober 2026
- [x] Gelieferte Banner-Kennungen geprüft: 728 × 90 nutzt unverändert `26185502`, 300 × 250 unverändert `26185500`; beide nativen Creatives und ihre consent-gesteuerten Impressionpfade bleiben unverändert.
- [x] Auf ausdrückliche Freigabe führen ZIZ-Keyvisual, alle Text-/Ticket-CTAs und der Hamburg-Termin über die getrackte Stage-Produktseite `g=26149410`; der frühere ZIZ-Shop-Deeplink `g=26149412` ist im aktiven Katalog nicht mehr verknüpft.

## Tanz der Vampire – Produktseitenlink Oktober 2026
- [x] Gelieferte Banner-Kennungen geprüft: 728 × 90 nutzt unverändert `26185674`, 300 × 250 unverändert `26185672`; beide nativen Creatives und ihre consent-gesteuerten Impressionpfade bleiben unverändert.
- [x] Auf ausdrückliche Freigabe führen Tanz-der-Vampire-Keyvisual, alle Text-/Ticket-CTAs und der Stuttgart-Termin über die getrackte Stage-Produktseite `g=26149426`; der frühere TDV-Shop-Deeplink `g=26149428` ist im aktiven Katalog nicht mehr verknüpft.

## & JULIA, Salon Rosie und Eiskönigin – Produktseitenlinks Oktober 2026
- [x] Gelieferte Banner-Kennungen geprüft und unverändert belassen: & JULIA `26185666` / `26185664`, Salon Rosie `26185722` / `26185720`, Eiskönigin `26185658` / `26185656`. Native Creatives, Kampagnenklicks und consent-gesteuerte Impressionen bleiben unverändert.
- [x] Auf ausdrückliche Freigabe führen Keyvisual, alle Text-/Ticket-CTAs sowie die Stuttgart-/Berlin-/Hamburg-Termine über die Stage-Produktseiten: & JULIA `g=26149394`, Salon Rosie `g=26149438`, Eiskönigin `g=26149418`. Die bisherigen Shop-Deeplinks `g=26149396`, `g=26149440` und `g=26149420` sind im aktiven Katalog nicht mehr verknüpft.
- [x] Salon Rosies Preis ist in der veröffentlichten Google-Sheets-Preisquelle mit `65,99 €` hinterlegt; Ticketlink-Spalten bleiben für die Website ignoriert.

## Wir sind am Leben – Creatives, Produktseite und Preis Oktober 2026
- [x] Neue Original-Creatives gesichert und als öffentliche CDN-Dateien eingebunden: 728 × 90 für Campaign `26185700` sowie 300 × 250 für Campaign `26185698`. Platzierungen bleiben bewusst nach abgeschlossenem Textabschnitt beziehungsweise nach der Galerie. Keine externen Werbe- oder `document.write`-Skripte werden ausgeführt.
- [x] Auf ausdrückliche Freigabe führen WSAL-Keyvisual, alle Text-/Ticket-CTAs und der Berlin-Termin über die getrackte Stage-Produktseite `g=26149434`; der frühere Shop-Deeplink `g=26149436` ist im aktiven Katalog nicht mehr verknüpft. Banner-Klickziele, Impressionen und Affiliate-Consent bleiben unverändert.
- [x] Google Sheets liefert für WSAL `29,99 €`, `Sale aktiv: Nein` und keine Sale-Texte. Die lokale Preis-API bestätigt die Deaktivierung der Rabattaktion.

## Microsoft Clarity – Oktober 2026
- [x] Projektkennung `yrei35xhu5` vom Projektinhaber erhalten und ausschließlich in die Produktionseinbindung aufgenommen.
- [x] Clarity wird nur nach Statistik-Einwilligung auf `welovemusicals.com` geladen; `consentv2` meldet `analytics_storage: granted` und dauerhaft `ad_storage: denied`. Vorschau, lokale Entwicklung und „Nur notwendige“ bleiben vollständig Clarity-frei.
- [x] Widerruf löscht Clarity-Cookies vor dem vorhandenen Consent-Reload. Partner-/Affiliate-Tracking, Deeplinks, Impressionen und deren Zustimmung bleiben unverändert.

## Search Console – Soft-404-Bereinigung Oktober 2026
- [x] Gleichwertige frühere Musical-Slugs werden per 301 mit Pfad- und Query-Erhalt auf die aktuelle kanonische Detailseite geleitet: `mj-michael-jackson`, `and-julia`, `drei-haselnuesse`, `zurueck-in-die-zukunft` und `der-teufel-traegt-prada`.
- [x] Für endgültig entfallene Shows liefert die Cloudflare-Funktion jetzt explizit HTTP 410 statt des bisherigen Startseiten-HTML mit HTTP 200: Aladin, Bibi & Tina, Da Vinci Code, Die Amme, Dschungelbuch, Elisabeth, Fitzek Einladung, Greatest Show, Hans Zimmer, Harry Potter, Kinky Boots, Mrs. Doubtfire, Pretty Woman, Romeo & Julia, Schneekönigin und Weihnachtsbäckerei.
- [x] Bereits korrekte Regeln bleiben bewusst bestehen: `tarzan`, `eiskoenigin`, `teufel-traegt-prada`, `ziz` und `mj-musical` führen auf ihre aktuellen Seiten; das beendete `we-will-rock-you` bleibt 410. Die aktive Detailseite `wir-sind-am-leben` bleibt unverändert erreichbar.

## Search Console – Gecrawlt, zurzeit nicht indexiert Oktober 2026
- [x] `phantom-der-oper-trinity` wird als historischer Platzhalter per 301 auf die aktuelle, kanonische Detailseite `phantom-der-oper` geleitet.
- [x] Die endgültig entfernten früheren Shows `cher-show` und `grease` liefern jetzt HTTP 410 statt einer indexierbaren Startseitenantwort.
- [x] Der frühere technische Pfad `/umami` liefert jetzt HTTP 404 mit `X-Robots-Tag: noindex`. Er fällt nicht mehr auf die SPA-Startseite zurück und wird nicht mehr als weich-fehlerhafte Inhaltsseite gecrawlt. Die heutige Statistikmessung nutzt Microsoft Clarity nach Einwilligung; ein selbstgehostetes Umami-Script ist nicht konfiguriert.

## Interne Linkintegrität – Oktober 2026
- [x] Die gesamte öffentliche Navigation geprüft: Startseitenkarten, Suche, Header, Hero, Footer, Detailseiten-Empfehlungen, Stadtseiten, strukturierte Daten, Sitemap und alle statisch gerenderten HTML-Seiten erzeugen Musicalziele ausschließlich aus dem aktiven Katalog.
- [x] Kein interner Link verweist auf einen der 301- oder 410-Slugs. Der Build-Audit hat 194 interne Musicallinks über 20 kanonische Ziele geprüft; Ergebnis: 0 Ziele über Weiterleitung oder Gone-Status.
- [x] Dauerhafte Regression ergänzt: Katalog-/Stadt-/Empfehlungslisten und Hero-Navigation dürfen keine inaktive, umgeleitete oder entfernte Musicalseite ausgeben. Die statische SEO-Buildprüfung prüft alle erzeugten HTML-Dateien ebenfalls gegen die zentrale 301-/410-Liste.

## Lighthouse- und technischer SEO-Audit Oktober 2026
- [x] Öffentliche Produktionsseiten mit Lighthouse geprüft: Startseite Desktop 91/91/100/100, KDL mobil 72/87/100/100, Hamburg mobil 68/90/100/100 (Performance/Accessibility/Best Practices/SEO). CLS liegt in allen bewertbaren Läufen bei 0; Third-Party-Code blockierte den Main Thread nicht.
- [x] 44 Sitemap-URLs im Live-Crawl geprüft: alle HTTP 200 und mit Meta-Description. Befund bei Impressum/Datenschutz behoben: eigene statische SEO-Dokumente mit korrektem Canonical, H1 und Schema werden über Cloudflare-Pages-Funktionen ausgeliefert.
- [x] Mobile Zoom-Sperre (`maximum-scale=1`) entfernt und gegen Wiedereinführung getestet.
- [x] Größter verbleibender Hebel dokumentiert: responsive, komprimierte Bildvarianten für Karten und Stadtseiten; erst danach Bundle-/DOM-Optimierungen priorisieren. Affiliate-Tracking, Deeplinks, Consent und Impressionen wurden nicht geändert.

## Affiliate-Integritätsgate – Oktober 2026
- [x] Neuer Befehl `pnpm run test:affiliate-integrity`: prüft alle aktiven Ticket-/Keyvisual-/Terminziele gegen die direkten Stage-Click-Parameter (`p=394206`, `a=3492604`, `g=`) und Awin-Publisherkennung (`2865727`), verhindert doppelt konvertierte Stage-URLs und unterdrückte Referrer.
- [x] Prüft die sichtbaren Desktop-/Mobile-CTA-, Keyvisual- und Terminpfade gegen eine Koppelung an `affiliateTracking`; sie bleiben damit ohne Einwilligung erreichbar.
- [x] Prüft, dass Converter und sämtliche Banner-Impressionen nur bei `affiliateTracking` aktiviert werden und keine fremden `document.write`-Werbemittel ausgeführt werden.
- [x] Der Gate ist der erste Schritt von `pnpm build`; ein Cloudflare-Deployment wird bei einer Abweichung vor dem Produktionsbundle abgebrochen. Aktueller Lauf: 77 direkte Stage-Links, 220 direkte Awin-Links und 14 weitere Partnerziele erfolgreich geprüft.

## Sicherer Affiliate-Link-Fallback – Oktober 2026
- [x] Lokaler Link-Wächter ergänzt: prüft vor dem Rendern oder Öffnen HTTPS, Partnerdomain und die erforderlichen Stage-, TradeDoubler- und Awin-Parameter. Er ruft keine Partnerendpunkte automatisch auf und erzeugt damit keine künstlichen Klicks, Pixel oder Drittanbieterprotokolle.
- [x] Bei einer ungültigen oder manipulierten URL wird ausschließlich für diesen Klick temporär eine sichere, offizielle HTTPS-Anbieterseite verwendet – bevorzugt ein bereits valider, show-spezifischer Primärlink; sonst die passende Stage-, ATG-, Eventim-, oeticket-, Ticketcorner- oder Deutsches-Theater-Startseite.
- [x] Abgesichert für Ticket-CTAs (Desktop/Mobil/Sticky), Keyvisuals, Tourtermine und alle nativen Stage-, TradeDoubler-, Awin- und Eventim-Kampagnenbuttons. Korrekte Direktlinks bleiben bytegleich erhalten.

## First-Party-Logging für Affiliate-Link-Fallbacks – Oktober 2026
- [x] Bei einem tatsächlich aktivierten sicheren Fallback meldet das Frontend einmalig pro Browserseite einen technischen Minimaldatensatz an eine eigene Cloudflare-Pages-Route. In Vorschau, lokaler Entwicklung und bei korrekten Links erfolgt kein Request.
- [x] Der Datensatz enthält ausschließlich Fehlergrund, Musicalkennung, CTA-Platzierung und Partnerkategorie. Ursprungs- und Fallback-URL, Query-Parameter, Cookies, Consent-Status, Besucher-/Gerätekennungen, Buchungsdaten und Affiliate-Pixel sind ausgeschlossen; Requests senden keine Browser-Credentials.
- [x] Die Route akzeptiert nur Same-Origin-POSTs, exakt die vier erlaubten Felder und höchstens 512 Byte. Sie schreibt den strukturierten technischen Warnhinweis `affiliate_link_fallback` in die Cloudflare-Observability; dies dient ausschließlich späterer Fehleranalyse und verändert weder Links noch Tracking-Consent.
- [x] Datenschutztext und Deployment-Gate erweitert. Alle CTA-, Keyvisual-, Termin- sowie nativen Kampagnenpfade sind mit dem Fallback-Logger verbunden; erfolgreiche Gesamtprüfung: 87 Testdateien / 310 Tests, TypeScript, Produktionsbuild und Diff-Prüfung.

## Geschützte Affiliate-Link-Auswertung – Oktober 2026
- [x] EU-D1-Datenbank `welovemusicals-affiliate-events` angelegt, ohne Replikation und ausschließlich für die vier freigegebenen technischen Fallback-Felder plus Plattformzeitstempel.
- [x] Fallback-Route speichert nur nach erfolgreicher Validierung und Same-Origin-Prüfung; Speicherfehler beeinflussen weder Ticketlink noch Nutzerfluss.
- [x] Geschützte Verwaltungsansicht unter `/verwaltung/affiliate-links` ergänzt: Zeitraum 7/30/90 Tage, Kennzahlen, Partneraufschlüsselung und aggregierte Fehlergruppen – ohne URLs oder personenbezogene Daten.
- [x] Cloudflare Access schützt die Verwaltungsseite und ihre API getrennt, ausschließlich für `guidoi@web.de`; öffentliche Musicalseiten bleiben HTTP 200. Verwaltungsroute ist zusätzlich von Sitemap und Crawlern ausgeschlossen.
- [x] 91 Testdateien / 318 Tests, TypeScript, Build und Affiliate-Integritätsgate erfolgreich; Desktop- und Mobilansicht geprüft.

## CSV-Export der Affiliate-Link-Fallbacks – Oktober 2026
- [x] CSV-Export in der geschützten Auswertung ergänzt; er übernimmt stets den ausgewählten Zeitraum von 7, 30 oder 90 Tagen.
- [x] Die Datei enthält nur Musicalkennung, Partnerkategorie, Platzierung, Fehlergrund, Anzahl und letzten technischen Zeitstempel. URLs, Query-Parameter, Besucher-, Cookie-, Consent- und Buchungsdaten bleiben ausgeschlossen.
- [x] UTF-8 mit BOM und Semikolontrennung für Excel ergänzt; Formelzeichen werden defensiv neutralisiert. Die Antwort ist nicht cachebar und trägt einen eindeutigen Dateinamen.
- [x] Backend, Adminoberfläche und Desktop-/Mobilansicht geprüft; Gesamtsuite, TypeScript, Produktionsbuild, Affiliate-Integritätsgate und Diff-Prüfung erfolgreich.

## Bestätigung nach CSV-Export – Oktober 2026
- [x] Der CSV-Download wird nun aktiv über die geschützte API angefordert; die Erfolgsmeldung erscheint nur nach dem Empfang einer gültigen, nicht leeren CSV-Datei.
- [x] Sonner-Pop-up bestätigt den Download mit Dateinamen. Bei einer fehlenden Berechtigung, einer fehlerhaften Antwort oder einer leeren Datei erscheint stattdessen ein Fehlerhinweis; der Download-Button zeigt währenddessen „CSV wird erstellt …“.
- [x] Erfolgs- und Fehlerpfad unit-getestet; die echte Browserprüfung mit einer kontrollierten CSV-Antwort bestätigt den sichtbaren Erfolgshinweis. Gesamtsuite, TypeScript, Build, Diff-Prüfung und Affiliate-Integritätsgate erfolgreich.

## Suche und Filter in der Affiliate-Link-Auswertung – Oktober 2026
- [x] Lokale Suche für die bereits geladenen, aggregierten Fehlergruppen ergänzt; sie durchsucht Musicalkennung, Netzwerk, Platzierung und Fehlergrund ohne Groß-/Kleinschreibungsabhängigkeit und erkennt deutsche Umlaute (z. B. „König“ für `koenig-der-loewen`).
- [x] Netzwerk-Dropdown sowie Datumsgrenzen „zuletzt erfasst ab/bis“ (UTC) ergänzt. Die Ansicht zeigt transparent, wie viele der geladenen Gruppen den aktuellen Kriterien entsprechen, und bietet „Filter zurücksetzen“.
- [x] Kein zusätzlicher Browser-, Tracking- oder Datenbankabruf: Die Filter laufen ausschließlich im geschützten Browserbereich auf den bereits datensparsam aggregierten D1-Daten. CSV-Export und Affiliatepfade bleiben unverändert.
- [x] Unit- und Browserprüfung für Textsuche, Netzwerk- und Datumsfilter erfolgreich; Gesamtsuite, TypeScript, Produktionsbuild, Diff-Prüfung und Affiliate-Integritätsgate erfolgreich.

## Paginierung der Affiliate-Link-Auswertung – Oktober 2026
- [x] Die Tabelle zeigt bei mehr als zehn gefilterten Fehlergruppen nun zehn Gruppen pro Seite mit Zurück-/Weiter-Navigation, nummerierten Seiten und sichtbarem Bereichszähler.
- [x] Filter- oder Zeitraumwechsel startet zuverlässig wieder auf Seite 1; eine verkleinerte Ergebnismenge begrenzt die aktuelle Seite automatisch. Die Navigation hat eindeutige Labels und `aria-current` für die aktive Seite.
- [x] Paginierung arbeitet ausschließlich auf bereits geladenen, geschützten Aggregaten. Browserprüfung mit 23 Gruppen bestätigt Seite 1 (1–10), Seite 2 (11–20) und die letzte Seite (21–23); Gesamtsuite, TypeScript, Build, Diff-Prüfung und Affiliate-Integritätsgate erfolgreich.

## Schnelleditierung von Affiliate-Zielen – Oktober 2026
- [x] In der geschützten Fehlerübersicht können Ziel-URLs jetzt pro aggregierter Fehlergruppe (Musical, Netzwerk, Platzierung) direkt bearbeitet werden. Der aktuelle Override wird als aktiv markiert; „Katalogziel“ entfernt nur diesen Override und reaktiviert sofort den geprüften Wert aus dem Katalog.
- [x] Die Servervalidierung akzeptiert ausschließlich direkte HTTPS-Partnerlinks mit den vorhandenen Kennungen: Stage `p=394206/a=3492604/g`, TradeDoubler `p=377032/a=3492604/g`, Awin/Eventim/ATG mit Publisher `2865727` sowie passender Merchantkennung. Ungetrackte, fremde, doppelt konvertierte oder Script-URLs werden abgelehnt.
- [x] D1-Tabelle `affiliate_link_target_overrides` in EU angelegt, initial leer. Sie enthält nur Musicalkennung, Netzwerk, Platzierung, Ziel-URL und Änderungszeitpunkt – ohne Besucher-, Consent-, Cookie-, Buchungs- oder Ereignisdaten.
- [x] Öffentliche Seiten laden ausschließlich valide Overrides aus einer getrennten, nicht protokollierenden Konfigurationsroute und prüfen sie vor Verwendung erneut durch das bestehende Sicherheitsnetz. Wenn kein Override verfügbar oder valide ist, bleibt die Katalog-URL aktiv.
- [x] Der schreibende Endpunkt ist mit einer neuen Cloudflare-Access-Anwendung ausschließlich für `guidoi@web.de` geschützt; der anonyme Check liefert 302 zu Cloudflare Access. 100 Testdateien / 340 Tests, TypeScript, Produktionsbuild, Linkintegritätsgate und Diff-Prüfung erfolgreich; UI-Simulation bestätigt Speichern und Wiederherstellen.

## Sicherer Katalogvorschlag für Affiliate-Ziele – Oktober 2026
- [x] Der neue Button „Katalogvorschlag“ befüllt das Ziel-URL-Feld ausschließlich aus einer bereits aktiven, show-spezifischen und lokal validen Katalog-URL derselben Partnerkategorie.
- [x] Für Stage wird beispielsweise der vorhandene getrackte Show-/Ticketpfad mit `p=394206`, `a=3492604` und vorhandener `g`-Kennung übernommen; Awin/Eventim/ATG behalten die vorhandene Publisherkennung `2865727`.
- [x] Es werden keine Partnerseiten abgerufen, keine Klicks oder Impressionen ausgelöst und keine Kampagnen-, Banner- oder Städtekodierungen erfunden. Für Termin- und Kampagnenbannergruppen ohne eindeutiges Katalogziel wird bewusst kein Vorschlag erstellt.
- [x] Nach dem Einfügen ist die URL weiterhin manuell prüf- und editierbar; beim Speichern schützt die bestehende Servervalidierung unverändert. Browserprüfung bestätigt das Einfügen der Tarzan-Stage-URL; 101 Testdateien / 343 Tests, TypeScript, Build, Diff-Prüfung und Affiliate-Integritätsgate erfolgreich.

## Redaktionelle Bildoptimierung und WebP-Standard – Oktober 2026
- [x] 69 aktive redaktionelle JPG-/PNG-Quellen – Karten, Detailhero, Keyvisuals, Galerien und Stadtbilder – ohne Beschnitt als WebP aufbereitet und über das öffentliche CDN eingebunden. Originale bleiben unverändert außerhalb des Projekts unter `/home/ubuntu/webdev-static-assets/editorial-webp-2026-10/` gesichert.
- [x] Gemessene Gesamtgröße von 19,8 MB auf 8,4 MB reduziert (57,5 % Ersparnis). Alle 69 CDN-Dateien liefern HTTP 200 mit `image/webp`; Stichproben von Karte, Keyvisual und Galerie wurden visuell geprüft.
- [x] Bestehende Unsplash-Stadtbilder fordern nun mit `auto=format` ein modernes Browserformat an. Native Affiliate-Banner bleiben bewusst unangetastet, damit die exakt gelieferten Creatives, Formate, Abmessungen und Kampagnenplatzierungen unverändert bleiben.
- [x] Karten, Keyvisuals, Galerie und Hero verwenden asynchrones Bilddecoding; Karten und Keyvisuals erhalten passende `sizes`-Hinweise. 15 repräsentative Seiten mit aktualisierten Assets wurden jeweils als Desktop- und Mobilansicht geprüft.
- [x] Dauerhafter Standard ergänzt: `scripts/prepare-web-image.py` erzeugt neue WebP-Assets rollenbezogen, `pnpm run test:image-standard` sperrt alte Bildformate im aktiven Katalog und läuft automatisch im Produktionsbuild. Vollständige Test-/Typ-/Build-/Diff-Prüfung erfolgreich.

## Drei Haselnüsse für Aschenbrödel – Tour und SEO Oktober 2026
- [x] Detailtexte, SEO-Titel, Meta-Beschreibung, Fakten und FAQs auf Basis der gelieferten Presseinformationen zur Nikolaus- und Rosalie-Tour überarbeitet. Die Seite kommuniziert jetzt nachvollziehbar beide Ensembles, mehr als 70 Städte sowie den bestätigten Zeitraum 15. Oktober 2026 bis 24. Februar 2027.
- [x] Die Tour- und Städteübersicht enthält 85 bestätigte Spieltage in 71 Städten. Ergänzt bzw. korrigiert sind unter anderem Hamburg (27.–28. Januar 2027), Mannheim (25.–26. November 2026), Würzburg, Zweibrücken, Weiden, Halle, Leipzig, Stuttgart, Wien, Zwickau und Hameln (korrekt 14. November 2026).
- [x] Alle Haupt- und Stadt-CTAs bleiben direkte Awin/Eventim-Links mit Publisher-Kennung `2865727`, individuellen `clickref`-Werten und Eventim-Zieladresse. Keine Trackinglogik, Partnerkennung oder Consent-Gating wurde geändert.
- [x] Google Sheets und die lokale Preis-API bestätigen für `dreihaselnuesse` `40,49 €`, ohne Sale. Statische SEO-Ausgabe enthält 85 MusicEvent-Objekte, 71 Spielorte, korrekten ShowSlot-Organisator und den Preis `40.49`.

## Drei Haselnüsse für Aschenbrödel – Tourerweiterung bis 2028
- [x] Die vom Projektinhaber gelieferten Termine vollständig eingepflegt bzw. korrigiert: neue Stopps u. a. in Berlin (BlueMax Theater), Bielefeld, Chemnitz, Deggendorf, Hannover, Karlsruhe, Kempten, Münster, Passau und Trier; Mannheim entfernt. Korrigierte Zeiträume/Spielstätten u. a. für Aschaffenburg, Bremerhaven, Donaueschingen, Fulda (Esperantohalle), Gütersloh, Halle (Saale), Husum, Koblenz, Landau, Neuss, Nürnberg, Offenburg, Paderborn, Ravensburg, Wetzlar, Wien und Würzburg.
- [x] Der Datensatz umfasst nun 80 Tourstädte von 15.10.2026 bis 13.01.2028. Detailtext, SEO-Titel/-Beschreibung, Fakten und FAQ sind auf diesen Zeitraum abgestimmt.
- [x] Jede neue oder geänderte Stadtzeile nutzt einen direkten, show- und stadtbezogenen Awin/Eventim-CTA mit `awinmid=11388`, `awinaffid=2865727` und eigenem `clickref`. Es wurden keine Banner, Pixel, Converter oder Consent-Regeln verändert.
- [x] Berlin, Hamburg und Hannover nehmen Aschenbrödel aufgrund der zukünftigen Tourtermine automatisch in Stadtseite, Stadtfilter, Kartenanzahl, Sitemap und statische SEO-Ausgabe auf. Desktop- und Mobilansichten für Detailseite sowie Berlin/Hamburg geprüft.
- [x] Gesamtsuite: 102 Testdateien / 348 Tests; TypeScript, Produktionsbuild, Sitemap/SEO-Output, Affiliate-Integritätsgate und Diff-Prüfung erfolgreich.

## Fack Ju Göhte – Preis und beendete 30%-Aktion – Oktober 2026
- [x] Die veröffentlichte Preisquelle bestätigt `fackjugoehte`: **40,49 €**, `Sale aktiv = Nein`, leere Sale-Felder. Die Produktions-API liefert nach dem Cacheablauf ebenfalls `priceFrom: 40,49` und `saleEnabled: false`.
- [x] Redaktioneller Preis-/SEO-/FAQ-Fallback auf 40,49 € angeglichen und der abgelaufene Back-to-School-Sale-Fallback entfernt.
- [x] Beide beendeten nativen 30%-FJG-Creatives einschließlich ihrer Komponenten, Consent-Pixelpfade und Regressionen vollständig aus dem Auslieferungsweg entfernt. Desktop- und Mobilprüfung zeigen keine Sale-Creatives; Ticket- und Städte-CTAs mit den bestehenden direkten Awin-Links bleiben erhalten.

## Drei Haselnüsse für Aschenbrödel – Veranstalter-FAQ – Oktober 2026
- [x] Neue FAQ ergänzt: **ShowSlot** veranstaltet die Nikolaus-Tour, **Bavaria Live Promotion** die Rosalie-Tour. Die Zuordnung ist regression-getestet und wird in FAQ-Schema sowie statischer SEO-Ausgabe geführt.

## TINA und Der Teufel trägt Prada – Affiliate-Codeprüfung Oktober 2026
- [x] Die gelieferten TINA-Kampagnen sind bereits exakt aktiv: 728 × 90 `g=26204070`, 300 × 250 `g=26204068`, Produktseitenlink `g=26204074`. Native CDN-Creatives, bewusst gewählte Platzierungen und consent-gesteuerte Impressionen bleiben unverändert.
- [x] Die gelieferten Prada-Kampagnen sind ebenfalls bereits exakt aktiv: 728 × 90 `g=26185640`, 300 × 250 `g=26185638`. Die Text-/Ticketpfade einschließlich Hamburg-Termin führen nun ebenfalls über die ausdrücklich gelieferte Stage-Produktseite `g=26149414`; der bisherige Shop-Pfad `g=26149416` ist nicht mehr im aktiven Katalog verknüpft.
- [x] Regressionen decken Bannergruppen, Formate, Produktseiten-Keyvisuals und sämtliche Text-/Ticket-/Terminpfade ab. 101 Testdateien / 348 Tests, TypeScript, Produktionsbuild, statische SEO-Ausgabe, Affiliate-Integritätsgate und Diff-Prüfung erfolgreich; beide Seiten auf Desktop und Mobil ohne Cropping oder Platzierungsfehler geprüft.

## Drei Haselnüsse für Aschenbrödel – Korrektur der Tourdaten Oktober 2026
- [x] Präzisierung umgesetzt: Die zuletzt gelieferten HNA-Termine werden grundsätzlich als **Ergänzungen** geführt. Vorhandene, nicht ausdrücklich entfernte Termine bleiben aktiv; nur Mannheim sowie Würzburg am 11.12.2026 bleiben wie explizit angewiesen entfernt.
- [x] Wiederhergestellt: Aschaffenburg (14.12.2026), Bremerhaven (29.10.2026), Donaueschingen (15.12.2026), Halle (Saale) (03.–04.12.2026), Husum (30.10.2026), Koblenz (30.11.2026), Neuss (22.10.2026), Offenburg (26.10.2026), Paderborn (20.10.2026), Ravensburg (16.12.2026) und Wetzlar (29.11.2026).
- [x] Die aktualisierten, nicht überschneidenden Zukunftstermine bleiben zusätzlich erhalten; die längere neue Wien-Spieldauer (06.–17.01.2027) ersetzt weiterhin den darin vollständig enthaltenen früheren Zeitraum. Bestand: **106 Termine in 80 Städten**, alle mit bestehenden stadtbezogenen Awin-CTAs.
- [x] Regression schützt die vollständige Ergänzung sowie die beiden ausdrücklich entfernten Stopps. 101 Testdateien / 349 Tests, TypeScript, Produktionsbuild, Sitemap-/SEO-Ausgabe, Affiliate-Integritätsgate und Diff-Prüfung erfolgreich; Detailseite auf Desktop und Mobil geprüft.

## Der Glöckner von Notre-Dame – Preisfallback Oktober 2026
- [x] Redaktions- und SEO-Fallback auf **49,99 €** aktualisiert: Katalogpreis, Ticket-Fakt, FAQ-Antwort sowie statisches Event-/FAQ-Schema stimmen überein.
- [x] Die öffentliche Preis-API liefert bereits 49,99 € ohne Sale. Der direkte veröffentlichte CSV-Abruf gab parallel noch 54,99 € zurück; der öffentlich sichtbare Produktionspreis und der neue robuste Katalogfallback bleiben daher bei der vom Projektinhaber bestätigten Angabe 49,99 €.
- [x] Keine Ticket-URLs, Awin-/ATG-Kennungen, Banner, Pixel oder Consent-Regeln geändert. 101 Testdateien / 349 Tests, TypeScript, Produktionsbuild, statische Preisprüfung, Affiliate-Integritätsgate und Diff-Prüfung erfolgreich.

## Fack Ju Göhte – neue Pressefotos in WebP Oktober 2026
- [x] Alle **21** gelieferten Pressefotos (`FACKJUGÖHTE-2026-01` bis `-20` einschließlich des zweiten Motivs zu `-13`) unverändert als Originale außerhalb des Projekts gesichert und als WebP ins öffentliche CDN hochgeladen.
- [x] Neue WebP-Kartenvariante und breites Headermotiv aus der gelieferten Bildreihe erstellt und eingebunden; das bereits freigegebene FJG-Keyvisual bleibt bewusst unverändert.
- [x] Die vollständige neue Fotoserie ersetzt die bisherige FJG-Galerie. Die Galerie begrenzt Bildreihen nicht länger auf sechs Fotos; bei mehr als zehn Fotos bleiben die Pfeilsteuerung und Lazy-Loading aktiv, die optisch überladene Punktnavigation wird ausgeblendet.
- [x] Alle 23 neuen CDN-Bilder liefern HTTP 200 mit `image/webp`. Browserprüfung bestätigt 21 Galerieelemente, das erste und letzte neue Motiv sowie das Nachladen bis zum letzten Bild. Bildnachweis im Impressum (`© Nico Moser`) war bereits korrekt hinterlegt.
- [x] 103 Testdateien / 353 Tests, TypeScript, Produktionsbuild, Bildstandard, Affiliate-Integritätsgate und Diff-Prüfung erfolgreich; FJG-Detailseite auf Desktop und Mobil geprüft.

## Der Kleine Lord – neues Musical in Berlin Oktober 2026
- [x] **DER KLEINE LORD – DAS MUSICAL** als aktiven Berliner Eintrag angelegt: Weltpremiere im BlueMax Theater am Potsdamer Platz vom **13.11. bis 30.12.2026**, Tickets ab **59,99 €**, Familien-/Weihnachts-Erlebniswelt, vollständige SEO-, FAQ-, Event- und Breadcrumb-Daten.
- [x] Alle Haupt-CTAs, Keyvisual und Berlin-Termin verwenden einen direkten Awin/Eventim-Link zur offiziellen Showseite; mangels eines separaten Textlink-Werbemittels wird der vorhandene, direkte Awin-Wrapper verwendet. Keine Awin-, Banner-, Pixel- oder Consent-Logik außerhalb des neuen Showeintrags geändert.
- [x] Geliefertes quadratisches Keyvisual sowie das breite Headermotiv verlustfrei als WebP ins öffentliche CDN integriert. Das Uwe-Kröger-Pressefoto ist als „Live-Moment“ an geeigneter Stelle in der Detailgalerie eingebunden. Bildmaterial wird im Impressum als über ShowSlot Touring GmbH bereitgestelltes Pressematerial ausgewiesen.
- [x] Native Eventim-Creatives eingebunden: `s=3663000` (728 × 90) nach dem abgeschlossenen ersten Erzählabschnitt und `s=3662990` (300 × 250) nach der Galerie vor den Wissensdaten. Impressions bleiben ausschließlich nach Affiliate-Einwilligung aktiv.
- [x] Berlin-Stadtseite, Stadtfilter, Teaserzählung, Sitemap und statische Ausgabe enthalten die neue Show automatisch. Desktop- und Mobilprüfung zeigt alle Medien, Banner und die Berliner Kachel korrekt.
- [~] Extern abhängig: In der privaten Google-Preisquelle die Zeile mit dem Kürzel **`der-kleine-lord`** sowie Preis **59,99** (Sale: Nein) ergänzen. Der Katalogfallback zeigt bis dahin bereits 59,99 €.

## Der Kleine Lord – Awin-Textlink Oktober 2026
- [x] Das gelieferte Awin-Textlink-Werbemittel `gid=492097`, `mid=11388`, `awinaffid=2865727`, `linkid=3666159` ist an allen allgemeinen DKL-Pfaden aktiv: Keyvisual, Ticket-CTA, Hero-, Sticky- und Box-CTA sowie allgemeiner Eventim-Link.
- [x] Jeder allgemeine Pfad erhält einen separaten `clickref` (`dkl-keyvisual`, `dkl-cta`, `dkl-hero`, `dkl-sticky`, `dkl-box`, `dkl-ticket`). Der vorhandene Berliner Termin-Deep-Link bleibt bewusst unverändert als direkter Awin-Zielpfad ohne allgemeines Textlink-Werbemittel.
- [x] 104 Testdateien / 360 Tests, TypeScript, Produktionsbuild, statische SEO-Ausgabe, Affiliate-Integritätsgate und Diff-Prüfung erfolgreich. Es wurden keine Pixel-, Banner- oder Consent-Regeln verändert.


## Der Kleine Lord – logo-freies Karten- und Headermotiv Oktober 2026
- [x] Das gelieferte logo-freie Quadratmotiv außerhalb des Repos im DKL-Assetarchiv gesichert, verlustarm als 1280 × 1280 WebP aufbereitet und per öffentlicher CDN-URL eingebunden.
- [x] DKL-Karte (`image`) und Detailseiten-Header (`heroImage`) verwenden nun dieselbe neue CDN-Quelle; das bisherige markenführende quadratische Keyvisual bleibt unverändert im Seitenfluss und verlinkt weiterhin über den bestehenden Awin-Textlink.
- [x] CDN-Prüfung bestätigt HTTP 200 und `image/webp`; Desktop- und Mobilprüfung bestätigt das neue Motiv in Karte und Header. Keine Affiliate-, Pixel-, Consent- oder sonstigen Ticketpfade verändert.


## Fack Ju Göhte – native Awin-Creatives Oktober 2026
- [x] Die gelieferten FJG-Awin-Creatives `4568825` (320 × 50) und `4568821` (180 × 150) unverändert außerhalb des Repos gesichert und als native Werbemittel über öffentliche CDN-Quellen eingebunden.
- [x] Das schmale Creative erscheint nach dem Abschnitt „Chaos, Lachen und jede Menge Musik“, das 180 × 150-Creative nach der Galerie. Klickziele und Impressionpfade verwenden `v=11388`, `q=492097`, `r=2865727` sowie jeweils die gelieferte Creative-ID.
- [x] Browserprüfung bestätigt beide Motive auf Desktop und Mobil; ohne Affiliate-Einwilligung bleiben ihre Awin-Impression-Pixel ohne `src`. Bestehende FJG-Textlinks, Stadt-Deep-Links, Sale-Logik und Consent-Regeln bleiben unverändert.


## Der Kleine Lord – Uwe-Kröger-Pressefoto Oktober 2026
- [x] Das bereits eingebundene Uwe-Kröger-Pressefoto ist nach dem Abschnitt „Uwe Kröger als Graf von Dorincourt“ direkt in den oberen DKL-Fließtext verschoben.
- [x] Die DKL-Galerie ist vorerst deaktiviert; die Detailseite zeigt dadurch keinen Bereich „Live-Momente“ mehr. Das separate markenführende Keyvisual, Header, Ticketpfade und Awin-Creatives bleiben unverändert.
- [x] Desktop- und Mobilprüfung bestätigt das Foto im gewünschten Textkontext sowie das Ausblenden der Galerie.


## Die Schöne und das Biest – Berlin Januar 2027
- [x] Der bestätigte Berlin-Stopp für **Die Schöne und das Biest – Das neue Musical** ist vom 06. bis 23. Januar 2027 im BlueMax Theater ergänzt. Der bestehende Awin/Eventim-Textlink bleibt dabei unverändert.
- [x] Berlin ist als Tour- und Headerstadt hinterlegt; die aktive Berliner Stadtseite, der Familien-&-Märchen-Filter sowie die Katalogzählung listen die Produktion jetzt mit insgesamt sieben aktiven Shows.
- [x] Desktop- und Mobilprüfung bestätigen den Termin auf der Detailseite und die sichtbare Karte auf der Berlin-Stadtseite.


## Fack Ju Göhte und Starlight Express – Oktober 2026
- [x] **Fack Ju Göhte** läuft in Berlin im BlueMax Theater bis 31.10.2026. Dadurch ist die Show wieder in der Berliner Stadtseite und in Ortsfiltern aktiv; der bestehende Berliner Awin/Eventim-Deep-Link bleibt unverändert.
- [x] Das native FJG-Querbanner bleibt als Partner-Creative und consent-gesteuerte Impression erhalten, erscheint aber erst nach dem vollständigen oberen Fließtext und damit unterhalb des Keyvisual-Kontexts.
- [x] **STARLIGHT EXPRESS** ist in „Preise & Aktionen“ sowie im veröffentlichten „Website-Export“ auf 59,99 € aktualisiert. Katalogfallback, SEO, Fakten, FAQ und Ticket-CTAs verwenden ebenfalls 59,99 €; die Preis-API liefert den Wert nach Neuladen.
- [x] Desktop- und Mobilprüfung bestätigen FJG-Position und Berlin-Karte; STEX-Ticket-CTA und Faktbox zeigen 59,99 €.


## Google Analytics 4 – Oktober 2026
- [x] GA4 mit der Mess-ID `G-V5YZXQEB04` ist consent-gesteuert integriert. Das Google-Tag lädt ausschließlich nach Auswahl „Reichweitenmessung“ und nur auf `welovemusicals.com` bzw. `www.welovemusicals.com`.
- [x] Die Single-Page-App sendet nach Einwilligung einen initialen sowie bei internen Routenwechseln weitere Seitenaufrufe. Werbe-, Personalisierungs- und Anzeigen-Datenspeicher bleiben explizit deaktiviert; bei Widerruf wird die Messung gestoppt und die Seite neu geladen.
- [x] Manus- und lokale Vorschauen bleiben von GA4 und Clarity ausgeschlossen. Datenschutzhinweis und Regressionen sind ergänzt.


## Mobile Ticket-CTA – 08.10.2026

Die roten Ticket-CTAs auf allen Musical-Detailseiten verwenden bei regulären Preisen nun die kompakte Beschriftung `ab XX,XX €`; die Abschnittsüberschrift „Tickets sichern“ erklärt die Aktion bereits. Aktive Sale-Labels bleiben unverändert. Die mobilen CTAs verhindern Zeilenumbrüche, nutzen kleinere seitliche Abstände und lassen das Partnerlogo bei knappem Platz sauber in eine neue Zeile fließen. Ticketziele, Affiliate-Kennungen, Clickrefs, Consent und Tracking bleiben unverändert. DKL wurde auf Mobil geprüft; die Preis-CTA `ab 59,99 €` ist einzeilig. Alle 20 aktiven CTA-Beschriftungen wurden auf Länge geprüft (maximal 24 Zeichen).


## Google Analytics 4 – Startreihenfolge, 08.10.2026

Die GA4-Initialisierung wurde nach einer Echtzeit-Rückmeldung gehärtet: Der erste manuelle `page_view` wird jetzt erst nach dem erfolgreichen `load`-Ereignis des Google-Tags gesendet. Bei weiteren Routenwechseln folgt jeweils genau ein weiterer Seitenaufruf. Der Tag bleibt strikt auf die Produktionsdomains begrenzt und startet weiterhin ausschließlich nach Statistik-Einwilligung; Werbespeicher, Werbungspersonalisierung und Affiliate-Tracking bleiben davon getrennt und unverändert. Regressionen, TypeScript, Produktionsbuild, Affiliate-Integritäts- und Bildstandardtest sind erfolgreich.


## Die Eiskönigin – neue Stage-Creatives, 09.10.2026

Die vom Projektinhaber gelieferten nativen Stage-Creatives sind unverändert aktualisiert: `26185658` (728 × 90) erscheint im oberen Fließtext nach dem Abschnitt „Spektakel für alle Sinne“, `26185656` (300 × 250) nach der Galerie vor „Alles, was du wissen musst“. Beide Originale sind außerhalb des Repos gesichert; die öffentlichen CDN-Dateien liefern 200 `image/jpeg` und die korrekten Dimensionen. Direkte Stage-Klickziele bleiben exakt `p=394206`, `a=3492604` und die jeweilige Gruppen-ID; Impressionen bleiben ausschließlich nach Affiliate-Einwilligung aktiv. Desktop, Mobil, direkte Klick-/Impressionspfade und die Sperre ohne Einwilligung sind geprüft.


## &JULIA – neue Stage-Creatives, 09.10.2026

Die vom Projektinhaber gelieferten nativen Stage-Creatives sind aktualisiert: `26185666` (728 × 90) erscheint passend im oberen Fließtext nach „Aus dem tragischen Ende wird ein euphorischer Neuanfang“, `26185664` (300 × 250) nach der Galerie vor „Alles, was du wissen musst“. Die Originaldateien sind außerhalb des Repos gesichert; die neuen öffentlichen CDN-Dateien liefern HTTP 200 `image/jpeg` in den korrekten Dimensionen. Direkte Stage-Klickziele verwenden unverändert `p=394206`, `a=3492604` und die jeweilige Gruppen-ID; Impressionen bleiben ausschließlich mit Affiliate-Einwilligung aktiv. Desktop, Mobil, direkte Klick-/Impressionspfade sowie die Sperre ohne Einwilligung sind geprüft.


## ZURÜCK IN DIE ZUKUNFT und Tarzan – Stage-Aktualisierung, 09.10.2026

Die gelieferten ZIZ-„Bye Bye Tickets“-Creatives sind aktualisiert: `26185502` (728 × 90) erscheint im oberen Fließtext nach „Bühneneffekte der Extraklasse“, `26185500` (300 × 250) nach der Galerie vor „Alles, was du wissen musst“. Beide Originale sind außerhalb des Repos gesichert; die neuen öffentlichen CDN-Dateien liefern HTTP 200 `image/jpeg` in der korrekten Größe. Die ZIZ-Preisquelle liefert 44,99 € und `Sale aktiv: Nein`; deshalb bleibt die globale Sale-Kennzeichnung korrekt deaktiviert, obwohl die neuen Motive „bis zu 40 %“ bewerben. Die gelieferte Tarzan-Produktseite `26149408` ersetzt `26149406` einheitlich an Keyvisual, allgemeinen Ticket-CTAs, Terminen, Zielvorschlag und Testdaten. Eiskönigin (`26149418`), &JULIA (`26149394`) und ZIZ (`26149410`) waren bereits korrekt. Klickziele, Consent-Gating, Pixel und übrige Trackingpfade bleiben unverändert; Desktop, Mobil, Preisquelle, direkte Pfade und die Sperre ohne Einwilligung sind geprüft.


## Salon Rosie, Wir sind am Leben, König der Löwen und ZIZ – Stage-Aktualisierung, 09.10.2026

Die sechs neu gelieferten nativen Stage-Creatives sind aktualisiert: Salon Rosie `26185722` (728 × 90) und `26185720` (300 × 250), Wir sind am Leben `26185700` (728 × 90) und `26185698` (300 × 250) sowie König der Löwen `26180470` (728 × 90) und `26180460` (300 × 250). Die Querformate erscheinen im mittleren oberen Fließtext, die großen Formate nach der Galerie vor „Alles, was du wissen musst“. Originale liegen außerhalb des Repos; alle sechs CDN-Dateien liefern HTTP 200 `image/jpeg` in den vorgesehenen Dimensionen. Direkte Stage-Klickziele, Affiliate-Einwilligung und Impressiongating bleiben unverändert. Der veröffentlichte ZIZ-Export wird mit 44,99 €, `Sale aktiv: Ja` und `BIS 40%` korrekt gelesen und in der Vorschau als Sale-CTA gezeigt. Der gelieferte Salon-Rosie-Deeplink `26149434` wurde bewusst **nicht** gesetzt, da er bereits der WSAL-Produktseitenpfad ist; Salon Rosie bleibt bis zur Bestätigung auf seinem vorhandenen getrennten Pfad `26149438`.


### Deeplink-Bestätigung

Der Projektinhaber bestätigte die getrennten produktseitigen Stage-Ziele: Wir sind am Leben `26149434`, Salon Rosie `26149438`. Beide waren bereits aktiv und werden nun zusätzlich mit einer expliziten Regression gegen eine Verwechslung abgesichert.


## TINA, Der Teufel trägt Prada, MJ und Tanz der Vampire – neue Stage-Creatives, 09.10.2026

Die acht vom Projektinhaber gelieferten nativen Stage-Creatives sind aktualisiert: TINA `26204070` (728 × 90) / `26204068` (300 × 250), Der Teufel trägt Prada `26185640` / `26185638`, MJ `26180462` / `26180466` und Tanz der Vampire `26185674` / `26185672`. Die Querformate sind im mittleren oberen Fließtext platziert, die 300 × 250-Creatives nach der Galerie vor „Alles, was du wissen musst“. Alle Originale liegen außerhalb des Repos; die acht neuen CDN-Dateien liefern HTTP 200 `image/jpeg` mit den vorgegebenen Dimensionen. Die bestehenden Produktseiten bleiben exakt unverändert: TINA `26204074`, Prada `26149414`, MJ `26149402`, TDV `26149426`. Desktop- und Mobilansichten, direkte Stage-Ziele, Bilddimensionen sowie die Sperre von Stage-Impressions ohne Affiliate-Einwilligung wurden geprüft.


## Tanz der Vampire – Artwork für Karte und Detailheader, 09.10.2026

Das gelieferte 2048 × 1274-Querformat wurde ohne Beschnitt als zwei WebP-Varianten vorbereitet und über das CDN eingebunden: 1920 × 1194 für den Detailheader sowie 1200 × 746 für die Startseiten-/Kartenansichten. Das bisherige Theaterfoto ist damit an beiden gewünschten Stellen ersetzt. Das separate quadratische Keyvisual und die Galerie bleiben bewusst unverändert. Original und aufbereitete Varianten liegen außerhalb des Repos; beide CDN-Dateien liefern HTTP 200 `image/webp`. Desktop- und Mobilprüfung bestätigen das zentral ausgerichtete Motiv ohne ungewollte Leerfläche oder störenden Anschnitt.


## Startseite und befristete Aktionen – 09.10.2026

**STARLIGHT EXPRESS** steht in den neun Top-Empfehlungen jetzt an vierter Stelle direkt vor **Moulin Rouge** (Desktop: zweite Reihe, erste Karte; Mobil: direkt nach Tarzan). Die Reihung ist durch die Highlight-Regression geschützt. Für befristete Aktionen sind die vorhandenen Spalten **„Gültig ab“** und **„Gültig bis“** in beiden Google-Sheets-Blättern mit eindeutigen Kopfzeilen-Hinweisen dokumentiert: akzeptiert werden `TT.MM.JJJJ` oder `JJJJ-MM-TT`; ein leerer Start bedeutet sofort, ein Enddatum läuft am gleichen Tag um 23:59 Uhr aus. Die Website respektiert den Zeitraum bereits automatisch; ungültige oder umgekehrte Daten deaktivieren den Sale sicher. Bestehende Salezeilen und Preise bleiben unverändert.


## Tanz der Vampire – Galerie und Stimmen vorerst ausgeblendet, 09.10.2026

Da aktuell keine freigegebenen Live- oder Pressefotos vorliegen, ist der Abschnitt **„Live-Momente“** auf der TDV-Detailseite vorerst ausgeblendet. Ebenso sind die bisherigen allgemeinen Stimmen zur Show ausgeblendet, bis belastbare Rezensionen zur Neuproduktion vorliegen. Header-Artwork, separates Keyvisual, Trailer, Fakten, FAQ, Tourtermin, Ticket-CTA sowie sämtliche Affiliate- und Consentpfade bleiben unverändert. Desktop und Mobil bestätigen, dass beide Abschnitte nicht mehr erscheinen; je eine Regression schützt die Ausblendung.


## Stimmen zur Show – Bereinigung nicht verifizierter Zitate, 09.10.2026

Die Bereiche **„Stimmen zur Show“** sind bei **TANZ DER VAMPIRE**, **DER KLEINE LORD**, **DISNEYS DIE EISKÖNIGIN**, **MJ – DAS MICHAEL JACKSON MUSICAL**, **SALON ROSIE** und **WIR SIND AM LEBEN** ausgeblendet. DER KLEINE LORD und TANZ DER VAMPIRE hatten bereits keine aktive Zitatliste; bei den übrigen Seiten wurden Produktions-, Partner- und allgemeine Publikumsaussagen entfernt, bis belastbare Quellen vorliegen. Bei **DISNEYS MUSICAL TARZAN** wurde ausschließlich die Stage-Entertainment-Stimme entfernt; die redaktionellen Zitate von *Freundin* und *ZDF* bleiben sichtbar. Eine zentrale Regression prüft die sechs ausgeblendeten Bereiche sowie die zwei verbliebenen Tarzan-Stimmen. Bildmaterial, Texte, Ticketziele, Affiliate-IDs, Banner und Consent-Logik bleiben unverändert.


## Stimmen zur Show – vollständiger Katalogaudit, 09.10.2026

Der vollständige Katalogaudit fand nach der ersten Bereinigung noch **zwölf** aktive Zitatbereiche: Dracula, Moulin Rouge, Sister Act, Fack Ju Göhte, Starlight Express, Der König der Löwen, Tarzan, ZURÜCK IN DIE ZUKUNFT, Der Teufel trägt Prada, Die Amme, WE WILL ROCK YOU und & JULIA. Da im Katalog keine nachprüfbaren Fundstellen hinterlegt waren, sind diese Bereiche auf ausdrücklichen Wunsch ebenfalls ausgeblendet. Damit erscheint aktuell auf **keiner** Detailseite ein Bereich „Stimmen zur Show“. Die zentrale Regression prüft katalogweit, dass keine aktive Zitatliste verbleibt. Sobald belastbare Quellen vorliegen, können Zitate gezielt mit konkreter Fundstelle wieder ergänzt werden.


### Korrektur: bekannte Medienzitate wiederhergestellt

Nach Präzisierung durch den Projektinhaber sind die Zitate bekannter Print-, Nachrichten- und etablierter Kulturmedien wieder aktiv. Sichtbar bleiben ausschließlich Quellen wie **Süddeutsche Zeitung**, **Kölner Stadtanzeiger**, **ntv**, **WAZ**, **Münchner Merkur**, **dpa**, **Stern**, **ZDF**, **Vogue** sowie etablierte Musicalmedien. Ausgeblendet bleiben weiterhin sämtliche Produktions-, Partner-, Pressemappe-, Marken-, Personen- und allgemeinen Publikumsaussagen (z. B. Stage Entertainment, Disney, Guinness, Anna Wintour oder Donatella Versace). Die zentrale Regression prüft die exakte, katalogweite Quellenliste, sodass keine ausgeblendete Quelle zurückkehrt.


## SEO-Qualitätskorrekturen – 10.10.2026
- [x] Stadtseiten nutzen jetzt programmspezifische, kurze Titles und Descriptions mit den tatsächlich aktuellen Shows, Spielstätten und Saisondaten statt gleichförmiger Ortsvorlagen.
- [x] Bremen, Duisburg, Graz und Innsbruck haben eigenständige lokale Planungsabschnitte; die sichtbare und statische Ausgabe nennt zusätzlich bis zu sechs aktuelle Termine mit Spielstätte.
- [x] Wiederkehrende Cookie-Dialog- und Footertexte sind per `data-nosnippet` von Google-Snippets ausgeschlossen. Google kann Snippets weiterhin suchanfrageabhängig bestimmen; die aussagekräftigen Seiteninhalte und Meta-Descriptions werden aber priorisiert.
- [x] DRACULA ist auf die belegten Laufzeiten 2026–2028 aktualisiert: Titel, Description, Detailheadline, Tour-Fakt und statische Stadtlinks nennen nur aktuelle Tourdaten. Vergangene Berlin-, Graz- und München-Termine erscheinen nicht mehr im statischen Detailseitenprogramm.
- [x] Desktop- und Mobilansichten für die überarbeiteten Stadtseiten sowie die statische SEO-Ausgabe sind geprüft.


## Rotes Herz in SEO-Titeln – 11.10.2026
- [x] Die Startseite, alle aktiven Musical-Detailseiten und alle Stadtseiten verwenden jetzt **❤️** als einheitlichen, gut sichtbaren Titeltrenner. Beispiel: `Musicals in Hamburg ❤️ Termine & Tickets 2026/2027`.
- [x] Auch die statisch erzeugten Detail-, Stadt-, Impressums- und Datenschutzseiten sowie Open-Graph- und Twitter-Titel sind synchronisiert.
- [x] Eine zentrale Titelhilfe verhindert doppelte Herzsymbole; Regressionen prüfen alle 21 aktiven Musical- und 23 Stadtseitentitel.
- [x] Keine Beschreibungen, Inhalte, Ticketpfade, Affiliate-Kennungen, Tracking- oder Consent-Logik wurden verändert.


## Sichtbare Portalübersicht auf der Startseite – 11.10.2026

Die neue SEO- und KI-orientierte Sektion **„Was dich bei We Love Musicals erwartet“** steht bewusst direkt nach den neun Top-Musical-Empfehlungen und vor der großen, filterbaren Gesamtübersicht. So erhalten erst die wichtigsten Ticket-Highlights Vorrang; anschließend erläutert eine kompakte Einführung mit vier Karten die tatsächlich angebotenen Leistungen: Termine und Spielorte, Musical-Städte, Preise und Aktionen sowie passende Ticketangebote. Die Startseiten-Meta-Description, Social-Media-Beschreibungen und die sichtbare Einführung verwenden dieselbe sachliche Positionierung ohne unbelegte Marktführungs- oder Redaktionserklärungen.


### Sprachliche Feinjustierung der Portalübersicht

Die unnötig komplizierte Beschreibung in der Karte **„Passende Tickets“** („Direkt zum passenden Ticketangebot für deine gewünschte Show.“) ist entfernt. Die Karte, der Einleitungstext und die drei übrigen Nutzenkarten bleiben bewusst erhalten; die beschreibungsfreie Ticketkarte ist nun optisch zentriert, sodass die kompakte Vier-Karten-Struktur weiterhin ausgewogen bleibt.


### Mobile Verdichtung der Portalübersicht

Die Startseiten-Sektion ist auf die vorgegebenen vier Stichpunkte reduziert: aktuelle Musical- und Showtermine, Spielorte/Städte/Tourneeübersichten, Preise mit zeitlich begrenzten Ticketaktionen sowie Empfehlungen nach Erlebniswelten. Auf Mobil erscheinen sie als platzsparende Liste ohne hohe Einzelkarten; ab Tabletgröße stehen sie übersichtlich in zwei Spalten. Die Platzierung nach den Top-Empfehlungen bleibt unverändert.


### Weiße Stichpunktschrift

Die vier Stichpunkte der kompakten Portalübersicht verwenden nun reines Weiß statt Grau; die Aufzählungspunkte bleiben goldfarben. Die Browserprüfung bestätigt die berechnete Farbe `rgb(255, 255, 255)` für Liste und Listeneinträge.


## Startseite für Crawler ohne JavaScript und KI-Übersicht – 12.10.2026

Die externe Prüfung hatte einen **richtigen Kern**: Während Stadt-, Musical- und Rechtseiten bereits als statische SEO-Dokumente ausgeliefert wurden, enthielt das Roh-HTML der Startseite nur die React-App-Hülle. Die Startseite wird nun beim Produktionsbuild ebenfalls mit einer statischen, inhaltsgleichen Fallback-Seite erzeugt. Ohne JavaScript sind eine H1, die Einordnung des Portals, Top-Musical-Empfehlungen, alle aktiven Musicals sowie Musical-Städte samt internen Links verfügbar. Bei aktiviertem JavaScript bleibt die sichtbare React-Seite unverändert; der Fallback liegt wie bei den Detailseiten in `noscript` und verursacht keinen Ladeblitz.

Der Startseitentitel ist von 65 auf **43 Zeichen** verkürzt: `Musicals 2026/2027 ❤️ Termine & Tickets`. Google hat keine starre Zeichenobergrenze, schneidet lange Titel aber an die Gerätebreite an; der neue Titel bleibt prägnant und behält den vereinbarten Herztrenner. Zusätzlich liefert `/llms.txt` jetzt als echte UTF-8-Textdatei eine knappe Übersicht zu Inhalt, Städten, Sitemap, Aktualität und Datenquellen. Für Google AI Overviews oder AI Mode ist diese Datei nicht erforderlich; Google verlangt dafür weiterhin ausschließlich indexierbare, crawlbare und hilfreiche Inhalte. Produktionsbuild, 108 Testdateien / 389 Tests, TypeScript, Affiliate- und Bildstandardgates sowie die Roh-HTML-Prüfung sind erfolgreich.


### Startseitentitel mit „Shows“

Der Startseitentitel lautet nun einheitlich in HTML, Social-Meta-Tags, JSON-LD und der statischen SEO-Ausgabe: **`Musicals & Shows 2026/2027 ❤️ Termine & Tickets`**. Mit 47 Zeichen bleibt er deutlich kompakter als die frühere 65-Zeichen-Version und nennt zugleich neben Musicals ausdrücklich Shows. Die Titel-, TypeScript-, Build-, statische SEO-, Affiliate- und Bildstandardprüfungen sind erfolgreich.


## Startseiten-Artwork-Test – 19.10.2026

Für die drei Top-Karten **DISNEYS DER KÖNIG DER LÖWEN**, **DISNEYS DIE EISKÖNIGIN** und **DISNEYS MUSICAL TARZAN** sind die vom Projektinhaber gelieferten offiziellen Artwork-Motive als WebP aufbereitet, außerhalb des Repos gesichert und per CDN eingebunden. Die Artworks erscheinen ausschließlich auf den Startseitenkarten vollständig und ohne Textüberlagerung. Der Musicaltitel steht als erste Zeile direkt unter dem Motiv; Sale-/Top-Musical-Hinweise, Erlebniswelt und Ticket-CTA folgen im Karteninhalt. Spielort und wiederholte Kurzbeschreibung sind in den neun Top-Karten bewusst ausgeblendet, bleiben aber auf Detailseiten und in der gefilterten Gesamtübersicht verfügbar. Das schafft eine klare Artwork-Vorlage für die Startseite; bestehende Szenenfotos bleiben unverändert auf Detailseiten und in Galerien. Die drei WebPs liefern HTTP 200 `image/webp`; gezielte Tests und Desktop-/Mobil-Sichtprüfung bestätigen Darstellung, Bildstandard und unveränderte Affiliate-Ziele.

Die zusätzliche Titel-Schiebeleiste im mobilen Hero ist entfernt. Dort bleiben ausschließlich die fünf Erlebniswelten als direkte Orientierung; die neun Top-Musicals folgen unmittelbar danach als anklickbare Karten. Sämtliche Musicalkarten – Top-Empfehlungen und filterbare Gesamtübersicht – verwenden nun einheitlich die großzügigere Rundung `rounded-xl`.

### Mobile Header- und Artwork-Korrektur

Auf der Startseite scrollt der Header auf Mobil nun mit dem Dokument, statt Überschriften dauerhaft zu überdecken; auf Desktop sowie auf allen Detailseiten bleibt er fixiert. Bei den drei Artwork-Karten sind SALE- und Top-Musical-Badges wieder oben im Bild. Alle Kartenbilder füllen ihre Fläche nun konsequent ohne Schatten- oder Randfüllung (`object-cover`). Die redundante Kachel-Subline „Das Musical“ ist ausgeblendet; aussagekräftigere Zusätze wie „Das neue Musical“ bleiben sichtbar.

### Logofreies König-der-Löwen-Artwork und sichere Schriftbereiche

Im König-der-Löwen-Startseitenmotiv wurde ausschließlich das kleine Stage-Entertainment-Logo oben rechts entfernt. Disney-, Musical-, Jubiläums- und Copyrightangaben bleiben unverändert erhalten. Das geprüfte neue WebP wird per CDN eingesetzt. Für die drei Startseiten-Artworks sind sichere Bildpositionen hinterlegt: König der Löwen priorisiert den rechten Schriftbereich, Eiskönigin die untere Wortmarke und Tarzan den mittleren bis unteren Logo-/Schriftbereich. So bleiben die Motive vollflächig, ohne dass relevante Schrift abgeschnitten wird.


### Kartenhinweise ohne Motivüberlagerung

Die Zwischenlösung mit SALE- und Top-Musical-Badges oben auf dem Artwork ist ersetzt: Das **Top-Musical**-Badge entfällt vollständig, weil der Abschnitt bereits als „Top Musical-Empfehlungen“ gekennzeichnet ist. Eine aktive Aktion erscheint stattdessen als kompakte rote **SALE-Pill** unter dem Titel neben der goldenen Erlebniswelt. Beide Hinweise liegen in einer flexiblen Zeile und dürfen auf Mobil sauber umbrechen. Dadurch bleiben alle Kartenmotive, insbesondere die drei offiziellen Artworks, frei von Textüberlagerungen. Affiliate-Ziele, Preise, Sale-Zeiträume und Consentlogik bleiben unverändert.


## Einheitliche Katalogkarten und sieben Stage-Artworks – 20.10.2026

Alle Musicalkarten verwenden nun dieselbe Überschriftenhierarchie wie die bisherigen König-der-Löwen-, Eiskönigin- und Tarzan-Karten: Das Motiv ist vollständig frei von Textüberlagerungen; der Musicaltitel steht einheitlich als erste Zeile direkt darunter. Sublines, die zuvor teilweise im Bild lagen, sind in Karten ausgeblendet. Stadt, Spielort und Beschreibung bleiben in der gefilterten Katalogübersicht; die neun kompakten Top-Empfehlungen bleiben wie vorher bewusst reduziert.

Sieben gelieferte Stage-Artworks sind als WebP per CDN ausschließlich für Karten eingebunden: **MJ**, **& JULIA**, **DER TEUFEL TRÄGT PRADA**, **TANZ DER VAMPIRE**, **TINA**, **WIR SIND AM LEBEN** und **ZURÜCK IN DIE ZUKUNFT**. Jedes Motiv hat eine eigene, sichere `object-position`, damit Wortmarken und relevante Bildbereiche im vollflächigen 16:10-Kartenformat erhalten bleiben. Originale und aufbereitete Dateien liegen außerhalb des Repos; alle sieben CDN-Dateien liefern HTTP 200 `image/webp`. Die sichtbare Browserprüfung bestätigt die geladenen Quellen und die Karten für MJ, ZIZ, & JULIA, TINA, Prada und WSAL. Detailheader, Galerien, Ticketziele, Partnerkennungen, Impressionen und Consent bleiben unverändert.


## Finale Querformat-Artworks und einheitliche Katalogkarten – 20.10.2026

Neun offizielle Querformate sind als Kartenmotive aufbereitet und über das CDN eingebunden: **DER KÖNIG DER LÖWEN** (logo-freie, bereinigte Variante), **DIE EISKÖNIGIN**, **MJ**, **& JULIA**, **DER TEUFEL TRÄGT PRADA**, **TANZ DER VAMPIRE**, **TINA**, **SALON ROSIE** und **WIR SIND AM LEBEN**. Alle Motive bleiben auf den 16:10-Karten ohne Textüberlagerung; die Wortmarken liegen innerhalb des sichtbaren Ausschnitts. Die ursprünglichen Medien bleiben ausschließlich außerhalb des Repositories gespeichert. Alle neun CDN-Dateien liefern HTTP 200 `image/webp` und wurden technisch validiert.

Die Katalogkarten folgen jetzt ausnahmslos derselben Logik wie die Top-Karten: Bild, Titel direkt darunter, Erlebniswelt, bei Aktion eine SALE-Pill und CTA. Die Spielortzeile ist bewusst sowohl bei Top-Empfehlungen als auch im gesamten gefilterten Katalog ausgeblendet; volle Termin- und Spielortangaben bleiben auf Detail- und Stadtseiten verfügbar. Die Browserprüfung bestätigt die sichtbaren Querformate für MJ, & JULIA und TINA sowie fehlende Venue-Zeilen in der Pop-Rock-Ansicht. Affiliate-Ziele, Preise, Partnerlogos, Impressionen und Consentlogik bleiben unverändert.


## Größere Erlebniswelt-Buttons auf Mobil – 20.10.2026

Die fünf Erlebniswelt-Buttons im mobilen Hero sind von 40 auf **44 px** Höhe vergrößert und verwenden nun 13 px statt 12 px Schrift. Die seitlichen Innenabstände und der Buchstabenabstand wurden gleichzeitig leicht verdichtet, damit die Kategorien weiterhin in zwei klaren Reihen stehen und keine dritte Reihe entsteht. Desktopmaße bleiben unverändert. Die gezielte Regression, TypeScript-Prüfung und Mobilansicht bestätigen Touchfläche, Lesbarkeit und vollständige Beschriftungen.


## Kompakter Katalog und Eiskönigin-Header auf Mobil – 20.10.2026

Die wiederholten redaktionellen Teasertexte sind aus **allen Musicalkarten** entfernt. Der Katalog ist damit deutlich kompakter und konzentriert sich auf Kartenmotiv, Titel, Erlebniswelt, optionale SALE-Pill und Ticket-CTA. Die vollständigen Beschreibungen bleiben unverändert auf den jeweiligen Detailseiten und in den SEO-Inhalten erhalten.

Der mobile Detailheader von **DISNEYS DIE EISKÖNIGIN** berücksichtigt jetzt den fixierten Seitenheader: Das Elsa-und-Anna-Foto beginnt gezielt unterhalb der mobilen Navigation, sodass beide Gesichter vollständig sichtbar bleiben. Auf Desktop bleibt die bestehende Headerposition unverändert. Eine katalogbasierte `mobileHeroBelowHeader`-Kennzeichnung beschränkt die Korrektur ausschließlich auf dieses Motiv; Tests und eine mobile 375-px-Sichtprüfung bestätigen die Freihaltung.


## Mobile Kopfzeile nach Refresh dauerhaft sichtbar – 20.10.2026

Die Startseite verwendet wieder denselben **fixierten** mobilen Header wie Detail- und Stadtseiten. Logo, Standortsuche, Suche und Burger-Menü bleiben damit auch nach einem Browser-Refresh sowie beim Scrollen am oberen Bildschirmrand sichtbar. Der frühere Sondermodus, bei dem der Header auf der Startseite mit dem Hero scrollte, ist vollständig entfernt. Damit der Hero trotzdem nicht unter die Kopfzeile rutscht, beginnt sein Inhalt mobil mit exakt 80 px Abstand (`pt-20`); die Überschrift bleibt vollständig sichtbar. Browserprüfung nach Scrollen: `position: fixed`, Oberkante `0`, Unterkante `81`, sichtbar `true`. Desktop bleibt unverändert.


## Mobile Umkreissuche und Eiskönigin-Header – 20.10.2026

Die mobile Umkreissuche ist deutlich größer und komfortabler: Überschrift und Hilfetext sind lesbarer, das PLZ-Feld hat eine 16-px-Schrift und eine höhere Eingabezeile, die goldene Aktion heißt eindeutig **„Finden“**, und **„Meinen Standort verwenden“** liegt als eigene breite Schaltfläche darunter. Die Umkreiswerte besitzen nun mindestens 40 px Bedienhöhe; der Schließen-Button ist ebenfalls vergrößert. Auf Desktop bleibt die kompakte Zeile mit Standort-Icon bestehen.

Für **DISNEYS DIE EISKÖNIGIN** wurde der mobile Bildabstand auf 80 px erhöht. Das Headerbild startet damit erst vollständig unter der fixierten Navigation; die 375-px-Sichtprüfung zeigt Elsa und Anna ohne Überdeckung. Die gezielten Header-, Umkreissuche- und Eiskönigin-Regressionen einschließlich TypeScript und Diff-Prüfung sind erfolgreich.


### Korrektur: H1 nach mobilem Browser-Refresh vollständig sichtbar

Der ursprüngliche 80-px-Abstand reichte nicht aus, weil der Hero-Inhalt mobil weiterhin vertikal zentriert war. Die Startseite beginnt den Hero-Inhalt nun fest am oberen Rand **unterhalb** der fixierten Kopfzeile (`items-start`, `pt-28` = 112 px); erst ab Desktop wird wieder vertikal zentriert. Ein frischer Chromium-Reload im 390 × 844-Viewport bestätigt: Header von 0–64 px, dekorative Linie ab etwa 112 px und vollständige H1 ohne Überdeckung. Damit kann die Überschrift beim Safari-Refresh nicht mehr hinter die Kopfzeile geraten.


## Neue Erlebniswelt Weihnachten – 20.10.2026

Die Erlebniswelt **„Familie & Märchen“** heißt jetzt **„Familie & Kids“**; ihre bestehende URL bleibt aus Kompatibilitätsgründen unverändert. Direkt rechts daneben folgt in der Navigation die neue Erlebniswelt **„Weihnachten“** mit einer eigenen teilbaren Filter-URL `?erlebnis=weihnachten`. Sie enthält zunächst genau **DER KLEINE LORD** und **DREI HASELNÜSSE FÜR ASCHENBRÖDEL**. Beide werden damit nicht mehr zusätzlich in Familie & Kids geführt. Die sechs Kategorien sind zentral definiert, in Hero, Filter, Direktlinks und der Zuordnungsroutine abgesichert. Ticketziele, Termine, Preise, Bilder, Banner sowie Affiliate- und Consentlogik bleiben unverändert.


### Zusätzliche Safari-Reload-Absicherung für die Startseite

Der mobile Header und die Hero-Anordnung waren bereits korrigiert; Safari konnte bei einem Reload jedoch seine **alte Scrollposition schon vor dem React-Start wiederherstellen**. Dadurch wirkte die Überschrift trotz korrekter Layoutklassen kurzzeitig abgeschnitten. Im HTML-Startdokument wird der Scroll-Restore für eine ankernlose Startseite nun vor dem ersten Rendern auf manuell gesetzt und der Scrollstand sofort, beim `pageshow`, im nächsten Frame sowie nach dem ersten Layout-Intervall auf den Hero-Start zurückgesetzt. Anker-URLs bleiben ausdrücklich unverändert. Eine Regression prüft den frühen Bootstrap. Die frische iPhone-16-Ansicht zeigt Header, dekorative Linie und H1 vollständig sichtbar untereinander; 109 Testdateien / 403 Tests, TypeScript, Build, Bildstandard, Affiliate-Integritätsgate und Diff-Prüfung sind grün.


## Sichtbare Familien- und Weihnachts-Tags sowie Safari-Reload – 20.10.2026

- **Der Kleine Lord** und **Drei Haselnüsse für Aschenbrödel** tragen nun sichtbar zwei Erlebniswelt-Tags: **Weihnachten** und **Familie & Kids**. Die Weihnachts-Erlebniswelt bleibt jeweils die primäre Zuordnung; beide Shows sind zusätzlich über Familie & Kids auffindbar. Dies ändert weder die drei redaktionellen Katalogtags noch Ticket-/Affiliate-/Consent-Pfade.
- Karten und Detailhero rendern sämtliche redaktionell zugeordneten Erlebniswelten einheitlich. Die mobile DKL-Detailansicht wurde mit beiden Tags geprüft.
- Für Safari-Reloads sperrt ein kurzer, ausschließlich für die ankernlose Startseite aktiver Startschutz verspätete Scrollwiederherstellungen. Ein iPhone-Viewport-Reloadtest bestätigte nach 1,6 Sekunden `scrollY: 0`; Header-Unterkante 65 px, Dekoration 112 px und H1 140 px – somit vollständig sichtbar unter der fixierten Kopfzeile.


### Chrome: zusätzlicher Stern-Sicherheitsabstand – 21.10.2026

Der mobile Hero-Inhalt beginnt jetzt bei 144 px statt 112 px unter dem Viewportbeginn. Damit liegt die Stern-Dekoration auch in Chrome nach einem Browser-Reload deutlich unter der fixierten Kopfzeile (gemessen: Header-Unterkante 65 px, Stern 144–160 px, H1 ab 172 px). Der Desktop-Abstand bleibt unverändert.


## Black Sale und neue ZIZ-Spielzeit – 22.11.2026

- [x] Die acht gewünschten Aktionen werden aus der bestehenden Preis-/Aktionsquelle verwendet: Prada bis 15 %, & JULIA/KDL/MJ/Salon Rosie bis 30 %, Eiskönigin/WSAL/ZIZ Hamburg bis 40 %. Das Sheet wurde ausschließlich gelesen; Einstiegspreise und Linkfelder wurden nicht geändert.
- [x] 15 freigegebene Black-Friday-Originalcreatives sind an die aktive Sheet-Aktion und spätestens 30.11.2026 gebunden. Danach erfolgt die Rückkehr zu den vorherigen Motiven. KDL 300 × 250 bleibt mangels neuer Datei/Click-URL unverändert. MJ 728 × 90 wurde nach Benutzerkorrektur mit `g=26180462` eingebunden; ZIZ 300 × 250 behält getrennt `g=26185500`.
- [x] Exakte neue Stage-Click-URLs auf `clk.tradedoubler.com` mit unveränderten Kennungen `p=394206/a=3492604/g` integriert. Frontend und Overridevalidierung akzeptieren nur diesen eng begrenzten Stage-Domainalias zusätzlich zur bestehenden Stage-Domain. Impressionen bleiben bei Stage und ausschließlich nach Affiliate-Einwilligung aktiv; Converter und Awin-Pfade unverändert. Das lokale Integritätsgate prüft auch tatsächlich aufgelöste Kampagnen-Click-URLs.
- [x] Kompakte BLACK-SALE-Leiste direkt vor Top-Empfehlungen: dynamischer höchster Prozentrabatt, Sheet-Enddatum, interner Filter auf die acht aktiven Aktionsshows und sichtbarer Reset. Der Störer bleibt auf November 2026 begrenzt. Homepage-Artworks sind unverändert; Sale-Hinweise bleiben im Karteninhalt.
- [x] ZIZ Stuttgart als separate Ankündigung unter Spielorte & Termine: Stage Palladium Theater, ab Oktober 2027, Previews ab 05.10.2027, Premiere am 12.10.2027, Vorverkauf gestartet, kein erfundenes Enddatum. Neue native Anzeige 300 × 250 mit `g=26229530`; die vom Nutzer geschriebenen 30 × 250 wurden nach Originalmaßen als 300 × 250 behandelt. Keine Hamburg-Rabatte oder Hamburg-Textlinks auf Stuttgart übertragen; ein eigener Textlink wird nicht erfunden.
- [x] Alle 14 neu hochgeladenen CDN-JPGs liefern HTTP 200, `image/jpeg` und die korrekten nativen Maße. Die zwei Prada-Originale waren bereits identisch hochgeladen. Originale bleiben außerhalb des Repos gesichert.
- [x] Historische Test-Erwartungen für inzwischen abgelaufene Tourstopps auf einen belegten Oktober-Snapshot festgelegt, ohne Tourdaten zu löschen; zusätzlicher FJG-Test bestätigt die heutige Ausblendung bei erhaltenem Termin-/Linkdatensatz. Der statische SEO-Test verlangt nur tatsächlich aktive FJG-Stadtlinks.
- [x] Gesamtsuite: 112 Testdateien / 441 Tests, TypeScript, Produktionsbuild mit Affiliate-/Bildstandard-/SEO-Gates und Diff-Prüfung erfolgreich. Browserprüfung auf 390 und 1440 px bestätigt die acht Sale-Ergebnisse mit Reset, korrekt geladene native Bilder, Stuttgart-/Hamburg-Stadtfilter, keine Überläufe und keine Affiliate-Impressionaufrufe ohne Einwilligung. Es wurden keine externen Affiliate-Click-URLs geöffnet.
- [~] Tarzan: Ausblendungsumfang angefragt (nur abgelaufene Aktion/Banner oder komplette Show). Bis zur Antwort keine vollständige Show-/Katalogdeaktivierung vorgenommen.
- [~] Weihnachten mit Bibi & Tina sowie Die Weihnachtsbäckerei: offizielle Texte, Termine, Spielstätten und FAQ recherchiert; eigene Affiliate-Ziele sowie freigegebenes Bibi-&-Tina-Artwork angefragt. Noch nicht als vollständige aktive neue Shows integriert; keine Partner-IDs, Preise oder Bildfreigaben erfunden.
- [x] Der bereits vor dieser Runde vorhandene, getestete Chrome-Hero-Sicherheitsabstand `pt-36 md:pt-20` bleibt unverändert im Arbeitsstand und wird mitgesichert. Keine Produktion-/Cloudflare-Veröffentlichung erfolgt; dies ist der Manus-Entwicklungs-/Vorschaustand.

## Top-Empfehlungen und WBT-Material – 22.11.2026
- [x] Auf ausdrücklichen Wunsch Tarzan in der dritten Top-Empfehlung durch & JULIA ersetzt; neun Highlights und restliche Reihenfolge bleiben erhalten. Featured-Flags entsprechend angeglichen, & JULIA erscheint ohne doppelte Karte im weiteren Katalog.
- [x] Tarzan nur aus den Top-Empfehlungen entfernt: aktive ID, Detailseite, Original-Artworks, Galerie, Terminarchiv und alle Stage-/Banner-/Impression-/Consent-/Converterpfade unverändert. Keine vollständige Deaktivierung über den zuletzt konkretisierten Top-Auftrag hinaus.
- [x] Vier vom Nutzer gelieferte WBT-Szenenfotos und das Homepage-Artwork als bestehende WebPs validiert, bytegleich außerhalb des Repos gesichert und auf öffentliches Cloudflare-kompatibles CDN hochgeladen; alle fünf HEAD/GET HTTP 200 image/webp. Keine erneute Bildansicht, kein Beschnitt, kein Upscale, keine unnötige Neukodierung. Szenenfotos © Jörn Hartmann; Artwork wird nicht ungeprüft diesem Fotografen zugeordnet. Artwork tatsächlich 750 × 421 trotz anderslautendem Dateinamen.
- [x] Redaktionsfertigen, NICHT öffentlich aktivierten WBT-Entwurf in `client/src/lib/bibi-tina-weihnachten-draft.ts` gesichert: Querformat-Keyvisual, Homepage-Artwork, Headerfoto, vier Galeriefotos, eigene Texte, zwei bestätigte Spielzeiten, Fakten, Veranstalter, sieben FAQ, Familie & Kids + Weihnachten und SEO-Basis. Berlin 14.11.2026–03.01.2027 / Stage Theater des Westens; Hamburg 21.11.2026–03.01.2027 / Stage Operettenhaus. Keine erfundene Preisangabe, Pressestimme oder Textlinkkennung.
- [x] Vier exakte WBT-Bannerziele mit Stadt und Format im Entwurf dokumentiert: Hamburg 728×90 g26185746 / 300×250 g26185744, Berlin 728×90 g26185738 / 300×250 g26185736; alle clk.tradedoubler.com/click mit p394206/a3492604. Native Bild-URLs bleiben ausdrücklich leer. Künftige Anzeige benötigt eine sichtbare, eindeutige Stadtauswahl an beiden Platzierungen; Impressionen weiterhin ausschließlich nach Affiliate-Einwilligung.
- [~] WBT-Veröffentlichung abhängig von fehlenden nativen vier Werbemittelbildern bzw. direkten Bild-URLs sowie freigegebenen Stage-Textlinks für Keyvisual und stadtbezogene Ticket-CTAs. Deferred Nachfrage gestellt. Preisquelle-Kürzel WBT und kanonische ID `weihnachten-mit-bibi-tina` als Aktivierungsanforderung dokumentiert, noch keine Sheet-/API-/Preisänderung. Die Weihnachtsbäckerei bleibt ebenfalls offen.
- [x] Top-Auswahlregression erweitert; vier WBT-Entwurfsregressionen sichern korrekte Zuordnung, Credits, Formate und Sperre vor versehentlicher Aktivierung. TypeScript, Build und Bild-/Affiliate-/SEO-Gates erfolgreich; abschließende Gesamtsuite und Mobil/Desktop-Sichtprüfung dokumentiert im Checkpoint.
- [x] Nur Manus-Arbeits-/Vorschaustand. Kein Cloudflare-Produktionsdeployment; Rücksetzpunkt vor dieser Runde: 33c025e8.
- [x] Nachlieferung 00:49: Vier originale WBT-BF-JPGs (BER/HAM jeweils 728×90 und 300×250) ohne Veränderung gesichert und öffentlich hochgeladen, alle HEAD/GET HTTP 200 image/jpeg mit exakten Maßen. Die entsprechenden vier CDN-Quellen sind nun im Entwurf den bereits gelieferten g-IDs eindeutig zugeordnet. Die vorherige Bildmaterial-Abhängigkeit ist damit erledigt; Status ist nur noch `waiting-for-text-links`.
- [~] WBT braucht weiterhin freigegebene allgemeine/Keyvisual- und stadtbezogene Stage-Textlinks. Kein öffentlich aktivierter, ungetrackter Ersatzlink; keine Banner-g-ID als eigenständiger Textlink behauptet. BLACK-FRIDAY-Motive nach bestätigtem Aktionsende ausblenden, solange keine neutralen nativen Creatives geliefert sind.
- [x] Abschließende Gesamtsuite: 113 Testdateien / 446 Tests erfolgreich. Browserprüfung 390×844 und 1440×1000 bestätigt neun geladene Top-Karten, & JULIA auf Platz 3, Tarzan dort entfernt, keine doppelten Julia-Karten, keinen horizontalen Overflow und keine Affiliate-Impression-/Clickaufrufe ohne Einwilligung. Lazy-Loading der unteren Karten bei tatsächlichem Scrollen geprüft. Preisblatt, bestehende Partnerziele und Tracking unverändert.

## 22.11.2026 – WBT freischalten, Startseiten-Tarzan ausblenden und Top-Reihenfolge
- [x] Auf explizite Textlink-Freigabe WBT Berlin g26149442 und Hamburg g26175768 aktivieren; clk.tradedoubler.com p394206/a3492604, kein Stuttgart-/WEI-Link. Rücksetzpunkt vor Aktivierung: 3c21c548.
- [x] Vollständige WBT-Detailseite: zwei Spielzeiten, Querkeyvisual, vier WebP-Szenenfotos © Jörn Hartmann, Story, Fakten, sieben FAQs und getrennte Bildnachweise. Keine erfundenen Einstiegspreise oder Pressestimmen.
- [x] WBT in Weihnachten und Familie & Kids, Berlin/Hamburg-Stadtlisten, Such-/Filterquellen, Sitemap und kanonisches Event-/FAQ-/Breadcrumb-Schema integrieren. Veranstalter: Stage Entertainment Produktionsgesellschaft mbH.
- [x] Kanonische Preis-ID weihnachten-mit-bibi-tina und neuer Alias WBT hinzufügen; vorhandene Mappings und Google Sheet unverändert, Preise prüft der Projektinhaber.
- [x] Sichtbare, synchronisierte Berlin-/Hamburg-Auswahl für Keyvisual und alle allgemeinen Ticket-CTAs sowie stadtbezogene native 728×90-/300×250-Anzeigen. Stadtauswahl in Spielorte & Termine synchronisiert; beide Städte bleiben auswählbar.
- [x] Vier native Original-JPG-Banner exakt: Berlin g26185738/g26185736, Hamburg g26185746/g26185744. Je Stadt nur ein Banner je Format; großes Banner nach Galerie, vor Wissensbereich. BF bis 30 %, Ende spätestens 30.11.2026, danach ausblenden statt altes Rabattmotiv stehenlassen; frühere deaktivierte Sheet-Aktion hat Vorrang.
- [x] WBT in die Black-Sale-Auswahl aufnehmen; bestehende acht Aktionsshows unverändert. Stage-Logo und Analytics-Partner erkennen freigegebene clk-Stage-Deeplinks; keine neuen Eventim-/Awin-Umlenkungen.
- [x] Stage-Impressionpfad visit.stage-entertainment.de/imp, Publisher a3492604, Converter und alle bestehenden Affiliate-Ziele unverändert. Ohne Einwilligung keine Pixel/Converter; direkte freigegebene Links weiterhin verfügbar. Tests fangen Tracking und window.open lokal ab, keine echten Affiliate-Klicks.
- [x] Tarzan auf ausdrücklichen Wunsch jetzt in BEIDEN Startseiten-Katalogpfaden und statischem Startseiten-Fallback ausblenden. Globale aktive Detailseite, Bilder, Termine und Partnerlinks behalten; keine 410-Löschung.
- [x] Finale elf Top-Empfehlungen nach Nutzerwunsch: König der Löwen, MJ, Der Teufel trägt Prada, Starlight Express, Moulin Rouge!, Der Glöckner von Notre Dame, Eiskönigin, Zurück in die Zukunft, Tanz der Vampire, Weihnachten mit Bibi & Tina, & JULIA. Kein Duplikat in der weiteren ungefilterten Übersicht.
- [x] Black-Sale-Störer auf Desktop ab 1024px zentrieren und auf 40 % der bisherigen Containerbreite begrenzen; mobil unverändert 100 %. Rotes BLACK-SALE-Banner deutlich vergrößern: mobil 24px Schrift/56px Höhe, Desktop 30px Schrift/60px Höhe. Ersparnis und Enddatum gemeinsam in der nächsten Zeile.
- [x] Finale Mobil390/Desktop1440-Top- und WBT-Tests erfolgreich: elf richtige Top-Karten, Tarzan nicht auf Startseite, beide Stadtdeeeplinks und je zwei native Banner korrekt, vier Galeriebilder geladen, Querkeyvisual unverzerrt, keine überbreiten Elemente oder JavaScript-Fehler. Störer zusätzlich bei1024px geprüft: Desktop exakt40%, zentriert; Filter zeigt9Aktionsshows inklusiveWBT.
- [x] Ohne Consent keine Impressionen/Converter; mit Affiliate-Consent nur2BER- und nach Wechsel2HAM-Pixel mit Original-IDs. Alle Trackingaufrufe und Bannerklicks lokal abgefangen. Datumsende und offen gebliebene WBT-Seite über Mitternacht geprüft: Banner und SALE-CTA verschwinden ohne Reload, Produktseiten bleiben erreichbar.
- [x] 116 Testdateien/463 Tests, TypeScript, Produktionsbuild, Affiliate-/Bild-/statische SEO-Gates und Diff-Check erfolgreich. WBT-Detail/Schema/Sitemap erzeugt; statischer Homepage-Fallback enthält WBT und keinen Tarzan. Checkpoint für den vollständig geprüften Stand speichern. Nur Manus-Arbeits-/Vorschaustand, kein Cloudflare-Produktionsdeployment.

## 22.11.2026 – Bibi ohne Stadtfilter, BLACK-SALE-Theaterschild und mobile Footer-Preise
- [x] Bibi-Header: Berlin (Stage Theater des Westens) & Hamburg (Stage Operettenhaus), auch mobil mit normal großem Standortsymbol.
- [x] Alle zusätzlichen Produktseite-/Ticket-Stadtwahlfelder und auf Nutzerwunsch auch die Stadtfilter unter Spielorte & Termine bei WBT entfernt. Beide Städte dauerhaft mit Theater, Spielzeit und jeweils originalem freigegebenem Ticketlink sichtbar. Neue hideCityFilter-Option ist für andere Shows standardmäßig aus.
- [x] Bibi-Ab-Preis12,50€ vom Nutzer freigegeben, im Katalog, Freigabevermerk, Tickets-ab-Faktenfeld und bestehender Preis-Schema-Ausgabe berücksichtigt. Google Sheet nicht geändert, dessen bisherige Preispriorität bleibt erhalten.
- [x] Mobile Sticky-Footer auf allen Detailseiten zeigen den freigegebenen Ab-Preis auch bei SALE; ohne Preis neutral Tickets sichern. Haupt-CTAs/SALE-Darstellung bleiben erhalten. Alle Ticketziele, Partner-IDs, Klickhandler, Converter, Impressionpfade und Consent unverändert; Bibi-Terminkarten behalten BER/HAM-Originalziele.
- [x] BLACK-SALE-Label exakt im Herzlogo-Rot rgb(239,68,68). Gesamter Inhalt mobil zentriert, volle mobile Buttonbreite bis767px. Container100%mobil/40%zentriertDesktop und Touchziele erhalten.
- [x] Goldener Theaterschild-Rahmen mit24dekorativen Lichtpunkten, sanftem einmaligen CSS-Lichtimpuls unter3Sekunden, danach statischer Schimmer. Reduced motion sofort statisch; aria-hidden/pointer-events-none, ausschließlich opacity/transform, keine Endlosschleife, Drehung, Lauftext, neuen Assets oder externen Skripte.
- [x] Browser390/1440: beide Städte samt Theatern, keine WBT-Stadtfilter, Originallinks erhalten; Logo-Rot, mobile Zentrierung, endliche Animation und Reduced-Motion geprüft, kein Overflow/JS-Fehler/Tracking ohne Consent. Mobile Preis-CTAs bestätigt: WBT12,50€, MJ56,99€, DKL59,99€; keine Rabatttexte im Footer.
- [x] Finale116Testdateien/479Tests, TypeScript, Produktionsbuild, AffiliateGate85Stage/254Awin/14weitere, Bildstandard22Shows/23Städte,47statischeSEO-Routes und DiffCheck erfolgreich. Nur Manus-Arbeits-/Vorschaustand; kein Cloudflare-Produktionsdeployment. Rücksetzpunkt dieser Runde1f46ec31.

## 22.11.2026 – gezielte Stage-Textlink-/Banner-Clickmigration und BLACK SALE ohne Lichteffekt

Freigabe: Nutzer liefert exakt neue clk.tradedoubler.com-Clicklinks und präzisiert nur die tatsächlichen CTA-/Deeplink-/Textlink-Einsatzstellen sowie betroffene Banner. Rollback vor diesem Auftrag: 2cea7fc2. p394206/a3492604 bleiben identisch; keine globalen Trackingänderungen.

- [x] Neun zentrale Produktseitenkonstanten auf die exakt gelieferten Clicklinks umgestellt: KDL26149398, MJ26149402, ZIZ Hamburg26149410, &JULIA26149394, Prada26149414, Eiskönigin26149418, TDV26149426, WSAL26149434, Salon Rosie26149438. Aliase erreichen Keyvisuals, Hero-/Box-/Sticky-/Haupt-CTAs und ursprüngliche Stadttermine.
- [x] Vier explizite Banner-clickUrl ergänzt: TDV728g26185674/300g26185672 und TINA728g26204070/300g26204068. Originalbilder, Maße, Gruppen, Platzierungen, Impressionhelper und alle nicht genannten Legacy-Banner unverändert.
- [x] TINA-/Tarzan-Textlinks nicht ungefragt verändert; WBT-BER/HAM-Originalziele erhalten.
- [ ] Zusätzlich gelieferter ZIZ-Produktseitenlink g26229486: Zuordnung zu Stuttgart noch nicht bestätigt. Separate Nutzerklärung gesendet; weder allgemeinen Hamburg-Pfad noch Stuttgart-Vorverkauf ohne bestätigte Zuordnung umgelenkt.
- [x] Link-Safety lässt alle neun neuen URLs ohne Fallback unverändert durch; kein Awin-Wrapping, Stage-Branding und technische Partnergruppe weiterhin Stage. Zehn neue Produktseitenregressionen plus vier neue Bannerfälle.
- [x] Öffentliches Live-Override-API am 22.11.2026 um01:46CET nur lesend geprüft: https://welovemusicals.com/api/affiliate-link-overrides liefert {"overrides":[]}. Keine Datenbankeinträge geändert/gelöscht.
- [x] Nutzerwünsche01:44:18 und01:47:38: BLACK SALE auf Desktop UND Mobil ohne Lichteffekt. Alle24Lichtpunkte sowie ausschließlich BLACK-SALE-Animation/Glühregeln entfernt; einfacher goldener Rahmen, zentrierte mobile Inhalte/CTA-Vollbreite, Desktop40%-Breite und Herzlogo-Rot erhalten. Kein generisches CSS/Filter/Enddatum/Preis geändert.
- [x] VollQA:117Testdateien/491Tests, tsc, Produktionsbuild, AffiliateGate85Stage/254Awin/14weitere, BildGate22Shows/23Städte,47statischeSEO-Routes, gitdiffcheck erfolgreich.
- [x] Kompilierte Produktions-JS-Ausgabe enthält neun exakte neue Produktseitenziele und vier neue Bannerziele; alte Gegenstücke und BLACK-SALE-Lichteffektcode fehlen. SEO-Offer-URLs verweisen wie zuvor bewusst auf die eigenen kanonischen Detailseiten, nicht auf Affiliate-Clickziele; SEO-Logik unangetastet.
- [x] Bytegleichheit der kritischen bestehenden Dateien per gitdiff bestätigt: OptionalConsentServices/Converter, AffiliateImpressionPixel, ConsentContext/consent, affiliate-link-safety, use-affiliate-link-target, AffiliateLinkOverridesContext.
- [x] Finale Browserprüfung390/1440 erfolgreich: alle neun Shows je sechs exakte Textlinks inklusive Keyvisual/Hero/Box/Sticky/Termine und Stage-Branding; vier Bannerhandler mit exakten Clickzielen und noopener lokal abgefangen. Einfacher goldener Rahmen, zentrierter BLACK-SALE-Inhalt, Logo-Rot und keine laufenden Lichteffekte auf beiden Breiten. Ohne Consent keine Trackingrequests; mit Affiliate-Consent unveränderte Stage-Impressionen und Converteranforderung, alle Partnerrequests lokal geblockt. Keine JS-Fehler/Overflow/echten Affiliateklicks. Testselector berücksichtigt responsive Banner-Duplikate.

Kein Cloudflare-Produktionsdeployment durchgeführt. Tatsächliche Partnerverbuchung/Provisionen sind durch lokale Codeprüfung allein nicht bestätigt; keine echten Affiliate-Klicks oder Impressionen zu Testzwecken ausgelöst.

## 22.11.2026 – WBT ohne Berlin-Zusatz in allgemeinen Ticket-/SALE-CTAs

- [x] Nutzerwunsch09:50:26: einzelne Stadt Berlin aus rotem WBT-Aktionsbutton entfernen, da die Show Berlin und Hamburg umfasst. Nur Beschriftung angepasst; keine neue Aussage zur tatsächlichen Flex-Sale-Gültigkeit erfunden.
- [x] WBT-spezifische Anzeigeausnahme showTicketCityInLabel entfernt den automatisch gewählten Berlin-Zusatz aus Hero-SALE-CTA, Angebotsbegleittext/Aria-Beschriftung und preisorientiertem mobilen Footer. Auch Standard-Ticketbegleittext neutral; andere Shows behalten ihre Stadthinweise.
- [x] Rabattwert/Zeiträume/Preis12,50/Katalogdaten/Original-BERg26149442-HAMg26175768-Ziele, beide Termine/Theater, Banner, Tracking, Consent und Converter unverändert; kein City-Selector hinzugefügt. Kein Cloudflare-Produktionsdeployment.
- [x] Neue WBT-Regression für neutrale Beschriftung und unveränderte Original-Stadtziele.117Dateien492Tests,tsc,Produktionsbuild,AffiliateGate85Stage254Awin14weitere,Bildstandard22Shows23Städte,statischesSEO unddiffcheck erfolgreich.
- [x] Browser390/1440 bestätigt WBT-SALE-CTAs ohne Berlin/Hamburg-Zusatz, neutralen Footer, beide ursprünglichen Stadtlinks/Theater, ausreichenden mobilen Innenabstand, keinen Overflow/JS-Fehler/Trackingrequest ohneConsent. Sämtliche Partneraufrufe abgefangen, keine Testklicks.

Ausgangspunkt/Rollback54a1ebba. Offene ZIZ-Zuordnungsfrage aus dem vorherigen Auftrag bleibt ausdrücklich unverändert offen.

## 22.11.2026 – WBT mobile Stadttickets und Der Kleine Lord Tournee 2027/2028
- [x] Nutzerfreigaben: WBT-Ticketbuttons mobil klar untereinander; DKL alle neuen ShowSlot-Städte unter bestehendem Berlin, Berlin nur einmal; ausdrückliches „Bitte veröffentlichen“ um10:08:15. Rollback-Ausgangspunkt267fb1bc.
- [x] Nur WBT-Terminbuttons mobil volle Innenbreite, Mindesthöhe48px, Datum darüber mit12px Abstand; eindeutige Labels Tickets für Berlin/Hamburg. Desktop ab768px bisherige kompakte Reihenanordnung. BERg26149442/HAMg26175768 mitp394206/a3492604, Klickhandler, Logging und Consent unverändert.
- [x] ShowSlot-Ticketübersicht vom22.11.2026, beide Tabellenseiten inklusive?seite=2:20 neue Tourstopps/20Städte, Gesamt21. Berliner Originalzeitraum13.11.–30.12.2026/BlueMax/Premiere und alle ursprünglichen Haupt-/Keyvisual-/Hero-/Box-/Sticky-/Berlin-Terminticketlinks unverändert; keine doppelte Berlinbox oder Übernahme der abweichenden Restkalender-Berlindaten.
- [x] Neue Städte: Bochum, Braunschweig, Bremen, Bremerhaven, Cottbus, Dresden, Halle(Saale), Husum, Kiel, Koblenz, Landau, Leipzig, Linz, Magdeburg, Nürnberg, Ravensburg, Rostock, Schwerin, Siegen, Wolfsburg. Koblenz28.–29.11.2027Rhein-Mosel-Halle. Linz26.12.2027TipsArena beiEventimEvent22233603 direkt verifiziert; kein erfundener Veranstaltungsort.
- [x] Neue19deutscheTerminticketziele: bereinigte Eventim-Artist-Stadtziele, bestehendes createAwinLink mitEigenprogramm11388/Publisher2865727. Linz über verifizierten gleichen Eventim-Termin im selben korrekten Programm, nichtOeticketunterEventimMerchant. Keine fremden SS_/MXA/J81/TUG oder utm-Kennungen als eigene übernehmen. Keine alten Umsatzpfade ersetzen.
- [x] DKL-Stadtliste und venuePerCity vollständig, Tournee zusätzlich kategorisiert, Familie/Kids/Weihnachten erhalten. Kurzer Tourzusatz in Detailtext, FAQ, Fakten und SEO; BerlinerUwe-Bezug bleibt2026 und keineTourbesetzung behauptet. Preis59,99/Artworks/Uwe-Inlinefoto/index4/ausgeblendeteGalerie/Sheet unverändert.
- [x] DKL-Terminliste dauerhaft alle Städte ohne21Auswahlbuttons, Berlin gezielt vor alphabetischer Tourliste, bestehende Stadtgruppierung nurjeeineBox. AndereShowfilter/-sortierungen unverändert; kompakter DKL-Header Berlin(BlueMax) und20weitereTourneestädte statt21Venuezeilen.
- [x] Quellen: https://showslot.com/de/musicals-shows/der-kleine-lord/tickets/ und https://showslot.com/de/musicals-shows/der-kleine-lord/tickets/?seite=2 sowie https://www.eventim.de/en/event/der-kleine-lord-das-musical-tipsarena-linz-22233603/ . Recherche außerhalbRepo gesichert, datierteTestfixture imRepo.
- [x] WBT-Browser320/390/430/1440:48pxmobileHöhe, volleInnenbreite,12pxDatumsgap,16pxStadtboxgap, Desktop141,7x36px, keineFilter/Overflow/JS-Fehler/Trackinganfragen. DKL-Browser390/1440:21BoxesBerlinfirsteinmal,20exakteTourlinks/Zeiträume/Spielstätten, korrekteBerlin/Bremen/Linz-Stadtseiten, keineFilter/Overflow/JS-Fehler/Partnerrequests. AllePartnerrequests/window.open lokal blockiert; keine echtenAffiliate-Testklicks.
- [x] TypeScript, Produktionsbuild einschließlichAffiliate-/Bild-/47statischerSEO-Routes-Gates und gitdiffcheck erfolgreich. KritischeConsent-/Converter-/Pixel-/LinkSafety-/OverrideDateien bytegleich zurVorversion.
- [x] Nutzerhinweis10:11/10:12zuFolgeseiten vorVeröffentlichung erneut geprüft: offizielleDKL-Navigation aktuellSeite1/2,12+9=21Städte; direkteSeite3liefertkeineweiterenStadttermine. Alle20TourstoppsausbeidenSeitenvorhanden, keinesfallsnurSeite1übernommen.
- [x] VollständigeReleaseQA:118Testdateien/539Tests,TypeScript,Produktionsbuild,AffiliateGate85Stage274Awin14weitere,Bildstandard,47statischeSEO-Routes undgitdiffcheck bestanden. ZusätzlicheRenderingregression21DKL-Boxen/Berlinfirsteinmal/mehrereTerminegruppiert/andereShowsweiteralphabetisch. BestehendeWBT-QuelltextregressionnurumfreigegebeneDKL-hideCityFilter-Ausnahmeangepasst.

## 22.11.2026 – Aschenbrödel und Die Schöne und das Biest: vollständige Tourabgleiche
- [x] Nutzerfreigaben: HNA alle Ergebnisseiten, neue Städte/Termine und Entfernung abgespielter Termine10:13/10:14; zusätzlicher Biest-Link10:21 als gleicher Tourabgleich übernommen. Bestehender GitHub-main-/Cloudflare-Export, Rollback a356ff78. WBT/DKL bereits auf Hauptdomain bestätigt.
- [x] HNA: alle sieben tatsächlichen öffentlichen JSON-Ergebnisseiten geprüft, result.page exakt gegen angefragte Seite,12×6+1=73 eindeutige Quellstädte. Rohes HTML liefert initial immer Seite1 und wurde NICHT als vollständige Pagination verwendet. Quelle https://showslot.com/en/musicals-shows/three-wishes-for-cinderella/tickets/ . Rohseiten/Quellen außerhalbRepo, datierte Fixture imRepo.
- [x] HNA25abgelaufene Blöcke mit Enddatum vor22.11.2026 entfernt. Alle81zukünftigen/aktuellen freigegebenen Bestandsblöcke erhalten, drei erweitert; heutiger Kempten22.11.2026 bleibt. Crailsheim/Gera/München/Weiden trotz fehlender aktueller ShowSlot-Listung weiterhin als freigegebene Future-Städte erhalten. Jetzt77aktiveStädte/95Blöcke bis16.01.2028; Zähl-/Zeitraumtexte minimal angepasst.
- [x] HNA14neueBlöcke: Aachen04.–05.12.2027; Augsburg29.–30.12.2027; Deggendorf28.12.2026 zusätzlich zum freigegebenen18.12.; Flensburg21.–22.12.2027; IngelheimamRhein14.–15.12.2027; Landshut05.01.2028; Mannheim04.11.2027; Neu-Ulm15.–16.01.2028; Siegen12.–13.12.2027; Duisburg26.–28.11.2027; Heilbronn03.12.2027; Limburg16.–17.12.2027; Lüneburg26.–27.10.2027; Passau28.11.2027. Frühere explizit gelöschte Mannheim25.11.2026/Würzburg11.12.2026 bleiben gelöscht, Mannheim2027 ist ein neuer separater Stopp.
- [x] HNA-ErweiterungenCottbus04.–05.01.2027/Hamburg26.–28.01.2027/Karlsruhe25.–26.12.2027 mit Original-Links. Sämtliche getrennten Gastspiele erhalten, auch bei kurzen Sammelfenstern in Dresden/Frankfurt/Ravensburg/Zwickau. Fünf fehlende 2027-Blöcke unabhängig anhand konkreter Vorstellungen belegt: Duisburg(tam.theater/Eventim), Heilbronn/Lüneburg(Eventim-Einzelevents), Limburg(Stadthalle/Eventim), Passau(COFO/Eventim); Quellen in resolvedAggregates-Fixture. Keine durchgängigen Jahres-/Mehrmonatsspielzeiten erfunden.
- [x] Biest: alle sechs echten JSON-Seiten12×5+7=67Städte. Quelle https://showslot.com/de/musicals-shows/die-schoene-und-das-biest/tickets/ . Sechs neue StädteBadVilbel20.04.2027/VILCO,Friedrichshafen15.04.2027/Graf-Zeppelin-Haus,Hannover18.02.2027/TheateramAegi,Heppenheim12.–22.08.2027/Freilichtbühne,Ilsenburg02.04.2027/Harzlandhalle,Mannheim09.02.2027/Rosengarten; fehlender Zwickau30.03.2027/SparkassenArena ergänzt. Jetzt67Städte/67Blöcke bisAugust2027.
- [x] Biest erweitertBochum11.–12.03.,Duisburg27.–28.01.,Hanau15.–16.02.,Köln06.–08.04.,Magdeburg25.–26.01.,Weimar08.–09.05.2027. Suhl laut Quelle04.03.2027 statt03.04.; Idar-Oberstein Messe stattStadttheater. Berlin06.–23.01.2027/BlueMax einmalig, Original-AWClick3737237/dsudb-ticket erhalten.
- [x] Alle Haupt-/Keyvisual-/Hero-/Box-/Sticky-Pfade beider Shows und sämtliche bestehenden Stadtticketlinks bytegleich. Nur sechs neue HNA- und sieben neue Biest-Terminziele mit eigenen Awin11388/Publisher2865727 und3hn-/dsudb-…-dates-Clickrefs aus bereinigten Eventim-source-Zielen; keine fremden3HN/NG6/SS_/J81/utm/promo-Parameter, keine Oeticket-Ziele unter falschem Merchant. Bestehender Frankfurt-Oder-ZEE-Pfad nicht ungefragt verändert. Consent/Converter/Pixel/Safety/Overrides/Banner unverändert; offene ZIZ-Zuordnung weiterhin offen.
- [x] PreisHNA40,49/Biest54,00, Artworks, HNA-Cast/Veranstaltertexte, KategorienFamilieKids/Weihnachten und alle anderen Musicals vollständig unverändert. Keine Sheetänderungen.
- [x] Browser390/1440: HNA77Boxen95exakteLinks/Biest67Boxen67exakteLinks; jeStadt eine Box, alphabetisch/chronologisch, Dropdown/Reset erfolgreich; Neu-Ulm/Duisburg/Heppenheim und neue Termine visuell geprüft. StadtseitenBerlin/Hamburg/Hannover zeigen passende Shows einschließlich neuem Biest-Hannover-Stopp. Kein Overflow/JSFehler/Partner- oder Analyticsrequest ohneConsent; allePartnerrequests/window.open blockiert, keine echten Affiliate-Testaufrufe.
- [x] FinaleQA120Testdateien/768Tests, TypeScript, gitdiffcheck und Produktionsbuild erfolgreich; AffiliateGate85Stage270Awin14weitere, Bildstandard22Shows23Städte,47statischeSEO-Routes/Sitemap. Neue vollständige Quellen-/Pagination-/FutureRetention-/Originallinktests sowie Rendering77Boxen95Ticketzeilen. CI benötigt keine off-repo Dateien.

## 22.11.2026 – Black-Sale-Hinweis gezielt verkürzen
- [x] Nutzerfreigabe um11:25:12: „Bedingungen beim Anbieter im Black Sale Fenster entfernen“. Ausschließlich `; Bedingungen beim Anbieter` aus BlackSaleNotice entfernt; „Ausgewählte Shows und Vorstellungen“ bleibt erhalten. Rollback: d6233876.
- [x] Rabatt, Aktionsende, CTA/Filter, goldener Rahmen, Mobilzentrierung und sämtliche Ticketlinks, Kampagnen-, Tour-, Affiliate-, Consent- und Converterlogik unverändert. Keine weiteren Elemente entfernt; offene ZIZ-Stuttgart-Zuordnung weiterhin unbestätigt und unverändert.
- [x] Bestehende Inhalts- und Layoutregressionen gezielt angepasst, jeweils mit Negativassertion für den entfernten Zusatz. VollQA:120Testdateien/768Tests, TypeScript, Produktionsbuild einschließlich Integritätsgates und gitdiffcheck erfolgreich.
- [x] Browser390/1440: Zusatz fehlt; Auswahlhinweis, Rabatt, Ende30.11.2026 und CTA erhalten, Aktionsfilter funktioniert. Kein Overflow/JSFehler/Partner- oder Analyticsrequest; window.open und externe Partneraufrufe abgefangen.
- [x] Geprüfter Stand für bestehenden GitHub-main-/Cloudflare-Export vorbereitet; frische Hauptdomainprüfung erfolgt nach Checkpoint-Export.

## 22.11.2026 – Freigegebenes warmgraues Farbkonzept und individuelle Musical-Verläufe
- [x] Nutzerfreigabe um11:47:12: vorgeschlagenes Konzept umsetzen, zusätzlich leichter Verlauf von Dunkel in die jeweilige Showfarbe. Rollback-Ausgangspunkt71eb3121. Kein Auftrag für Änderungen an Inhalten, Reihenfolge, Bildern, Ticket-/Affiliate-/Consent-/Converterpfaden.
- [x] Warme Anthrazit-/Taupe-Grundfläche #373431, abgestufte Karten #423E3A und neutrale Nebenflächen #3D3936; konsistent in CSS, CriticalCSS, ThemeBootstrap, Inlinebody, theme-color und Scrollbar. Home ausschließlich Herooverlay an warme Grundfläche angepasst; bestehender Refresh-/Headerabstandsschutz erhalten.
- [x] Alle22aktiven Detailseiten mit eigener statischer Artworkpalette; Eiskönigin Blau #164568, MJ Rot #7B252C, FackjuGöhte Petrol #145550. Übrige Farben deterministisch aus vorhandenen Original-Artworks quantisiert/abgeleitet, keine neuen Bilder oder Hintergrundgrafiken und keine Laufzeit-Assetanalyse. Sichere warmneutrale Fallbacks für unbekannte IDs.
- [x] Hero mit sanftem Dunkel-zu-Showfarbe-Übergang; Story, Highlights und bereits aktive Galerie farbig. Einleitung, Tickets, Termine, Fakten/FAQ, Pressestimmen und Empfehlungen warmneutral. Keine Abschnitte umsortiert/entfernt, vorhandene deaktivierte Galerien bleiben deaktiviert; Maße, Breakpoints, Scroll-/Galeriehandler und Layout erhalten.
- [x] Farbige Flächen mit voll deckender heller Textfarbe; bestehendes gold-light nur für Goldschrift auf farbigen Flächen/Hero für bessere Lesbarkeit. 22Paletten mit Kontrastregressionen >4,5 für normale Creme-/Goldschrift; statische color-mix-Verläufe, keine zusätzlichen Animationen.
- [x] data.ts, black-sale.ts, ConsentContext.tsx, BlackSaleNotice.tsx und affiliate-link-safety.ts bytegleich zurVorversion. href/src/onClick/onScroll/alt/rel/sizes/loading/decoding in Home/Detail/Gallery gegenüber71eb3121 unverändert. Preise/Sheet/Banner/PartnerIDs/Impressionpfade/Converter und alle Tourdaten unberührt; offene ZIZg26229486-Stuttgart-Zuordnung bleibt ausdrücklich offen.
- [x] VollQA122Testdateien/878Tests, TypeScript, Produktionsbuild, AffiliateGate85Stage270Awin14weitere, Bildstandard22Shows23Städte,47statischeSEO-Routes/Sitemap und gitdiffcheck bestanden. Neue Palette-/Abdeckungs-/Kontrast-/Fallback-/Bootstrap-/Scope-/Originalstrukturregressionen.
- [x] Browser390×844/1440×1000: alle46Läufe erfolgreich. Warmgrau, individuelle statische Verläufe, neutrale Serviceflächen, Originaltexte/Termindatumslabels/Links/Bildquellen und geladene Bilder, FAQ, Galerieanzahl, HomeRefresh und kein horizontaler Overflow/JSFehler bestätigt. Testannahmen ausschließlich außerhalbRepo korrigiert: Unicode-sichere Stadtselektoren, bestehende erste Venue pro Stadt und vorhandene Unsplash-Stadtbildhosts. Keine Portal-/Touränderung wegen Testfehlern. Externe Partner-/Analyticsrequests und window.open blockiert, keine Affiliate-Testklicks.
- [x] Eiskönigin/MJ/FJG mobil und Desktop sowie Eiskönigin-Galerie und warmgrauer Homekatalog visuell geprüft. Stand für bestehenden GitHub-main-/Cloudflare-Export gesichert; frische Hauptdomainprüfung unmittelbar nach Checkpoint-Export.

## 22.11.2026 – Hintergrund exakt wie Stage Entertainment abdunkeln
- [x] Nutzer12:27:27: bisheriges Grau zu hell; Präzisierung12:28:02/12:28:10 ausdrücklich gleicher Grauton wie Stage. Original https://www.stage-entertainment.de/ frisch im Browser geöffnet: main#main-content und section#musicals sowie neutrale Abschnitte computed background rgb(23,23,23), exakt #171717. Keine nur ähnliche warmgraue Schätzung verwendet. Ausgangspunkt/Rollbackacd3982c.
- [x] Grundfläche CSS/CriticalCSS/Bootstrap/Inlinebody/beide theme-color-Metas/Sidebar konsistent #171717. Ergänzende eigene Neutralflächen passend dunkler: Card#242424, Muted/Popover#202020, Border#4A4A4A, Input#2C2C2C. Text-/Gold-/Rotfarben unverändert; Stage-Grauton ausdrücklich für Grundfläche, nicht für die individuelle Kartenabstufung behauptet.
- [x] Alle22Showpaletten bytegleich zuacd3982c; Hero-/Story-/Highlights-/Galerieverläufe unverändert. Sämtliche Seitenkomponenten, Artworks, Inhalte, Tourdaten, Preise/Sheet, Reihenfolge, Maße, Header-/Refreshschutz und Ticket-/Affiliate-/Consent-/Converter-/Trackingpfade unverändert. Keine weiteren Inhalte oder Funktionen entfernt; alte offene ZIZg26229486-Zuordnung nicht Teil dieses Auftrags.
- [x] Zusätzliche Regression für exakten Stage-Grundton und dunklere Basis/Karten gegenüber Vorgänger; bestehende Abdeckungs-/Kontrast-/Bootstrap-/Layoutregressionen bestanden. VollQA122Testdateien879Tests, TypeScript, Produktionsbuild samt Affiliate-/Bild-/47statischenSEO-/Sitemap-Gates und gitdiffcheck erfolgreich.
- [x] Alle46Browserläufe(22Detailseiten+Home,390×844/1440×1000) erfolgreich: exakt rgb23,23,23 auf globalen/neutralen Grundflächen, ursprüngliche Showfarben/Verläufe/Termine/Ticketlinks/Bildquellen/FAQ/Galerien, HomeRefresh und kein Overflow/JSFehler. ExternePartner-/Analyticsrequests/window.open blockiert; keine Affiliate-Testklicks. Homekatalog mobil/Desktop visuell geprüft.
- [x] Geprüfter Stand für bestehenden GitHub-main-/Cloudflare-Export gesichert; frische Hauptdomainprüfung nach Checkpoint-Export.

## 22.11.2026 – Kopfzeile deckend im exakten Stage-Grau
- [x] Letzte Nutzerpräzisierung13:12:32: „Bitte gleiches Headergrau sie stage“ – nur Headergrau, KEIN neues Headerbild. Original Stage-Hauptnavigation .header__main-menu--stage-background frisch ausgelesen13:13:29: rgb(23,23,23), #171717, opacity1, background-image:none. Rollback90bb095f.
- [x] Ausschließlich feste Header-Rootklasse bg-background/80 backdrop-blur-xl durch bg-background ersetzt. Vorherige20%Transparenz konnte Hero-Bildfarben beimischen; jetzt unabhängig von Bild/Scrollposition deckend. Bestehender Grautoken #171717, Höhe/Position/Border/Logo/Buttons/Menüs/Overlays/Handler/Refreshschutz unverändert. Home-Hero-Foto, alle22Showfarben und Seitenkomponenten unverändert; keine neuen Assets.
- [x] Header-Fixierungsassertion aktualisiert und neue Deckkraft-/Stage-Ton-/Kein-Blur-Regression ergänzt. VollQA122Dateien880Tests, TypeScript, Build inklAffiliate85Stage270Awin14weitere/Bild22Shows23Städte/statischemSEO/Sitemap sowie diffcheck bestanden. Keine unerwarteten Codeänderungen; Ticket-/Affiliate-/Consent-/Converter-/Trackingpfade und offene ZIZg26229486-Zuordnung unverändert.

- [x] Zwischenstand#171717: Home/Eiskönigin/MJ jeweils390/1440 in6BrowserläufenPASS, exakteDeckkraftvor/nachScroll/Reload, Suche/Umkreis/Burgermenü/Refreshabstand/OriginalHeroimages. FalscheTest-ID-URLs nur im externen Testscript durch vorhandene kanonische Slugs korrigiert, keine Portaländerung. Zwischenstand NICHT separat veröffentlicht.

## 22.11.2026 – Finale Nutzerpräferenz: Header nahezu schwarz
- [x] Nutzer13:21:07: „Bitte den Header-Hintergrund nahezu schwarz, nicht ganz schwarz, aber fast.“ Diese Präferenz ersetzt das exakte Stage-Headergrau. Ausschließlich Headerroot deckend bg-[#111111] statt#171717; nicht#000000. Übriger Seitenhintergrund#171717, alle22Showpaletten, OriginalHero-/Katalogbilder, Abstände, Headerposition/-höhe, Navigation/Buttons/Overlays/Handler/Refreshschutz und sämtliche Ticket-/Affiliate-/Consent-/Converter-/Trackingpfade unverändert. Rollback90bb095f; offeneZIZ-Zuordnung unverändert.
- [x] Headerregression auf#111111 aktualisiert und unveränderten globalen#171717-Token sowie Deckkraft/keinBlur/keinbg-black abgesichert. FinaleQA122Testdateien880Tests, TypeScript, ProductionBuild einschließlichAffiliate-/Bild-/statischemSEO-/Sitemap-Gates und diffcheck erfolgreich.
- [x] Finale6BrowserläufeHome/Eiskönigin/MJ390×844und1440×1000PASS: Headerexaktrgb17,17,17/opacity1/keinBlur vorScroll,nachScrollundReload; unveränderteFixierung/Höhe/keinOverflow/JSFehler,Suche/Umkreis/Burger,HomeReloadabstand,Originallink-/Heroimage-/Consentstabilität. ExternePartner-/Analyticsrequests/window.open/Anchorclicks blockiert, keineAffiliateTestklicks. HomebeideBreitenvisuell geprüft. BestehenderGitHub-main-/CloudflareExport; frischeHauptdomainprüfung folgt nachCheckpoint.

## 22.11.2026 – Kräftige Showfarben statt gedeckter Ocker-/Pastelltöne
- [x] Nutzer13:24:55: KDLgelbgrünocker gefällt nicht; überallknalligereFarben, explizitKDLgelbalshintergrund. KDL jetztleuchtendesGelb#FFDD00 mitnurleichtdunklerem#E6C700, keinOliv. Alle22vorhandenenArtworkFarbfamilien deterministischmit95%Sättigung/hoherHelligkeitkräftiger; MJRot#E60B1D,EiskoBlau#0B88E6,FJGTürkis#0BE6D5. Keine22neuenRecherche-/Assetaufträge, gleicherbounded Farbtransform mitKDLNutzerOverride. Rollback8eb94966.
- [x] FarbigeStory/Highlights/Galerien erhaltenlokal passendeweißeoderdunkle#111111-Schrift mitmindestens4,5:1gegenbeideVerlaufsendpunkte; gelbe/helleFlächen mitdunklemText/Akzenten. DerOriginalfotoHero behältseparatdunklelesbareFadeFarben; helleShowflächenhabenneutraldunklenFotofade, somitkeinneuerOliv-/Ockerton. NeuefünflokaleCSSVarsstattglobalerShowfarben. GalleryPfeilebleibenweißaufschwarz, Handlerunverändert. KeinezusätzlichenGrafiken/Animationen/Abschnittsänderungen.
- [x] Header#111111/global#171717/Neutralpaletteunverändert. Home.tsx,MusicalDetail.tsx,MusicalGallery.tsx,Header.tsx,data.ts,ConsentContext.tsx,affiliate-link-safety.ts,black-sale.tsundclient/index.htmlbytegleich8eb94966; sämtlicheTexte/Ticket-/Pixel-/Consent-/Converter-/Tracking-/Originalbildpfadeunberührt. OffeneZIZg26229486ZuordnungnichtTeilauftrag.
- [x] NeueKDLGelb-/Sättigungs-/passendeSchrift-/HeroLesbarkeit-/5VarsRegressionen. FinaleQA122Testdateien903Tests, TypeScript, BuildinklAffiliate/Bild/statischemSEO/Sitemapunddiffcheckbestanden. KanonischeHauptdomainhttps://welovemusicals.com/ direkt verwenden; www leitetper301dorthin, bisherigeHeader-LiveprüfungwarwegenengemTestNavigationguardblockiert, keinWebsitefehler/keineWeiterleitungsänderung.
- [x] Alle46Browserläufe(22Shows+Homeje390/1440)PASS: exaktekräftigeShowfarben/fünfCSSVars/statischeVerläufe, passendegerenderteSchriftaufStory/Highlights/Galerie, Header#111111,unveränderteNeutralflächen/Inhalte/Tourdaten/Ticketlinks/Originalbildergeladen/FAQ/Galerien/HomeRefresh/keinOverflow/JSFehler. Partner-/Analyticsrequests,window.open undAnchorclicksblockiert. KDLGelbmobil/Desktop,EiskoBlau,MJRot,FJGTürkisvisuellgeprüft; keineLayout-/Assetänderung. GeprüfterStandfürbestehendenGitHub-main-/CloudflareExportsichern; frischekanonischeHauptdomainprüfunganschließend.

## 22.11.2026 – TARZAN ausdrücklich überall deaktivieren
- [x] Nutzer13:39:23 meldet Tarzan in „Mehr große Momente“; Umfang nach Rückfrage13:40:09 ausdrücklich13:41:43 freigegeben: „Ja, Tarzan überall deaktivieren“. Einschließlich Empfehlungen, Suche, Filter, Stadtseiten und öffentlicher Detailseite; kompletter Datensatz, Bilder und Affiliate-Codes für spätere Wiederaktivierung erhalten. Rollback06f64d126b1d61416c90eb8a6bd580d535353670.
- [x] Nur Tarzan aus ACTIVE_MUSICAL_IDS entfernt; zusätzlicher HOME_HIDDEN-Schutz bleibt bestehen, Kommentar korrigiert. Alle21anderen aktiven Shows und11Top-Empfehlungen unverändert. Hamburg-Teaserzählung9→8 passend zum aktiven Katalog. Dynamische öffentliche Quellen verwenden bereits globale Freischaltung; keine Tourdaten-/Bild-/Partnercode-Löschung.
- [x] Tarzan-Bildnachweis im Impressum im Quelltext archiviert, öffentliche Anzeige an Aktivierung gebunden. Vorhandener Sitemapgenerator entfernt ausschließlich Tarzan-Eintrag; Prerendering erzeugt21Musicalseiten/46kanonischeSEO-Routen und keineTarzanHTML-Datei. llms.txt war bereits ohneTarzan, unverändert.
- [x] Cloudflare-SEO-Funktion fängt temporär inaktive erhaltene Katalogeinträge vor Aliasredirect/SPA-Fallback ab: kanonischeTarzanURL und alterAlias GET/HEAD direkt404, noindex/no-store, kein301/410 und keinaktiverShow-/Event-/Offerinhalt. Reaktivierung und ursprünglicherAlias bleiben möglich; bestehende410Regeln unverändert. Lokale Express-Vorschau zeigt vorhandenen „Musical nicht gefunden“-Fallback, generischer200SPA-Entwicklungsserver unverändert.
- [x] Vollständiger gespeicherter Musicalkatalog einschließlichTarzantexte/Tourdaten/Originallinks/Artworks/Galerien bytegleichzu06f64d12; ConsentContext/affiliate-link-safety/black-sale/VisualThemes/Header/MusicalDetail/CSS/clientindex unverändert. Alle22gespeicherten kräftigenPaletten behalten,21aktivePalette-Subset und Tarzanarchivdelta abgesichert. PartnerIDs/Banner/Impressionpfade/Consent/Converter/Tracking/Preise/GoogleSheet und offeneZIZg26229486-Stuttgartzuordnung unverändert.
- [x] AllgemeineRegressionen auf aktivenKatalog versusarchiviertenDatensatz umgestellt, Originallink-/Artwork-/Kategorie-/Preisassertionen erhalten. NeueglobaleTarzan-/404GETHEAD-/Reaktivierungs-/Impressum-Renderingtests. Finale125Testdateien917Tests, TypeScript, ProductionBuild einschließlichAffiliate/Bild/SEO/Sitemap-Gates unddiffcheckPASS. UnveränderteBuildwarnungen zu großenChunks und vorübergehendemSheet-Fallback nicht als neueFehler kaschiert, keinePreisänderung.
- [x] Alle44vollständigenBrowserläufe(21aktiveDetails+Homeje390×844/1440×1000)PASS: EmpfehlungenohneTarzan, Originaltexte/Tourdaten/Ticketlinks/geladeneArtworks/Fotos/FAQ/Galerien, kräftigeFarben/Header#111111 undGrundgrau#171717 unverändert, keinOverflow/JSFehler. Zusätzlich52Sichtbarkeitsläufe(23Städte+Home+Impressum+inaktiveTarzanURLje390/1440)PASS. SucheTarzankei­neErgebnisse, Löwenweiterauffindbar; alleErlebnisweltfilter/Stuttgart-/Hamburgfilter/aktivePLZ70173ohneTarzan. UmkreisTest korrigiert auf bestehendes Suchereignis statt nichtvorhandener Ergebniskopfzeilen-PLZ; keinerleiWebsiteänderung deswegen. AllePartner-/Analyticsrequests, window.open undAnchorclicks blockiert, keineAffiliateTestklicks.
- [x] GeprüfterStand für bestehendenGitHub-main-/Cloudflare-Export; frischekanonischeLiveprüfung auf https://welovemusicals.com nachCheckpoint, keinneuerDeploypfad/keineRedirectänderung.

## 22.11.2026 – Nur die untere Headerbildkante weich ins Inhaltsgrau überblenden
- [x] Nutzer13:53:03 wünscht weichen Übergang beim ersten CTA; entscheidende Präzisierung13:53:40: unterer Bildbereich des großen Headerbilds, wenn der Content beginnt, NICHT feste Navigationsleiste. Buttonpositionen und Abstände ausdrücklich nicht verändert. Rollbackeef94ad62ddc8f14b4612a5ee5f649d15d3af0c0.
- [x] Ausschließlich .musical-hero-overlay-Endpunkt: Show-Fotofadefarbe jetzt85%, neutrales var(--background)/#171717 bei100%. Bildabschluss läuft in den identischen Hintergrund des folgenden Inhalts-/CTA-Bereichs aus; keine harte Showfarbkante. ObereTransparenz15%, Zwischenstops45%/75%, Bildausschnitte/Herohöhe/Header#111111 und kräftigeStory-/Highlights-/Galeriefarben unverändert. StatischesCSS, keinAsset/keineAnimation.
- [x] Neuer gezielter Regressionstest(4Fälle) sichert terminalenNeutralton/85%-Stop, erhalteneobereStops, statischeAusführungundunveränderteGeometrie. FullQA126Testdateien921Tests, TypeScript, ProductionBuildinklAffiliate78Stage270Awin14weitere/Bild21Shows23Städte/46SEO/SitemapGatesunddiffcheckPASS.
- [x] VollständigerBytevergleichgegeneef94ad6:545von546Baseline-Dateien unverändert; einzigindex.css entspricht exakt autorisiertem 2Zeilen-Endpunktwechsel. VollständigeMusicaldaten/alle22gespeichertenPaletten/Artworks/Fotos/Ticketlinks/Handler/Consent/Converter/Tracking/Header/MusicalDetail/Preis-/Sheetdaten/Tarzan-Aktivierungs-/404-/Impressumsstand unverändert. AlteoffeneZIZg26229486-Stuttgartzuordnung bleibt unbestätigt, nichtTeilauftrag.
- [x] Alle44Browserläufe21aktiveDetailseiten+Home390×844/1440×1000PASS: terminalerHero-Verlaufexaktrgb23,23,23an100%, Originaltexte/Termine/Ticketlinks/geladeneBilder/FAQ/Galerien/kräftigeShowfarben/Neutralflächen/Header/HomeRefresh und TarzanfreieEmpfehlungen erhalten; keineJSFehler/Overflow. ÜbergangHero→CTA→Content beiKDL/Eiskönigin/MJbeideBreiten visuell geprüft. SämtlichePartner-/Analyticsrequests/window.open/Anchorclicks blockiert, keineAffiliateTestklicks.
- [x] VorherigeTarzan-Auslieferung auf Hauptdomainbereitsfrisch bestätigt: kanonischeURLundAliasGETHEAD404/noindex/keinRedirect, Sitemap/llms/Impressum/StuttgartHamburg/KDL ohneTarzan. BisherigerbreiterLive-Sweep nach23Läufen durchNutzerstoppunterbrochen, KEINEvollständige52Live-Behauptung. BeideHomeLive-Such-/Filter-/PLZprüfungen anschließendPASS: externePLZ-Datenladung ausdrücklichabgewartet stattfix700ms, keineWebsiteänderungwegenTesttimeout. NeueVerlaufsversionnachCheckpointüberbestehendenGitHub-main-/CloudflareExport, danachgezieltefrischeLiveprüfung.

## 22.11.2026 – Oberen Headerbildrand freistellen und KDL-Verlauf leuchtend gelb gestalten
- [x] Nutzer 14:02:55/14:03:01/14:03:39: Auf allen Musical-Detailseiten soll oben mehr vom Headerbild sichtbar sein. Zusätzlich 14:05:48: KDL-Verlauf kräftiger gelb, ähnlich den bereits gewünschten MJ-/Starlight-Verläufen; weicher unterer Übergang bleibt. Rollback: 67922f4805baf435f06d8a55aca99e9a25c6f79a.
- [x] Ursache frisch auf der öffentlichen MJ-Seite gemessen: Hero/Bild bisher Dokumentoberkante 0, feste Navigation überdeckte die ersten 65 px mobil beziehungsweise 81 px ab md. Hero startet jetzt auf allen aktiven Detailseiten exakt unter Navigation einschließlich 1-px-Border: mt-[calc(4rem+1px)] / md:mt-[calc(5rem+1px)]. Bildquelle, object-cover/object-top, Herominhöhe und alle Handler unverändert; alte mobileHeroBelowHeader-Datenflags bleiben gespeichert, ungenutzte lokale Konstante entfernt.
- [x] Nur KDL erhält einen eigenen statischen Headerbildverlauf mit vorhandener Palette #FFDD00: oben 15% transparent, 40%-Gelbmischung bei 45%, deckendes leuchtendes Gelb ab 68%, abschließend neutral #171717. Passender bestehender dunkler Foreground #111111 für Titel/Tags/Ort/Icons und currentColor-Tagrand. Unter letzter Textzeile bleiben 48 px mobil / 64 px ab md ausschließlich für den unteren Fade reserviert; Padding bewusst im Utility-Layer, damit pb-6/md:pb-10 es nicht überschreiben. Andere Showverläufe und alle Story-/Highlights-/Galeriepaletten unverändert, generischer 85%→100%-Graufade erhalten.
- [x] Bestehende drei Hero-/Theme-/Kategorie-Regressionen und alte Eiskönigin-Geometrieassertion auf universellen headerfreien Bildstart aktualisiert; Daten-/Saleassertionen erhalten. Generischen Overlayregex auf eigenen Zeilenanfang begrenzt. Neue neun KDL-Regressionen einschließlich Kontrast, Scope, neutralem Endpunkt und korrekter CSS-Ebene. Finale Vollprüfung: 127 Testdateien / 933 Tests PASS; TypeScript, Produktionsbuild, Affiliategate 78 Stage / 270 Awin / 14 weitere, Bildgate 21 Shows / 23 Städte, 46 statische SEO-Routen / Sitemap und diffcheck PASS.
- [x] 42 gezielte Browserläufe (21 aktive Headerbilder jeweils 390×844 / 1440×1000) PASS: obere Bildkante exakt unter Navigation, Originalbild geladen, ursprüngliche Skalierung/Topausrichtung, Verlauf/Schrift, kein Overflow/Runtimefehler, Ticketziel unverändert und auch nach Neuladen oben sichtbar. KDL tatsächlich 48/64 px Fadeabstand und alle Textzeilen außerhalb des neutralen Endfades. Zusätzlich vollständige 44 Browserläufe (21 Details + Home jeweils mobil/Desktop) PASS: Originaltexte, Termine, Ticketlinks, Keyvisuals/Galeriebilder, FAQ, Showpaletten, neutrale Abschnitte, Home-Refresh und Tarzan-freie Empfehlungen. KDL/Eiskönigin/MJ/Starlight jeweils mobil/Desktop visuell abgenommen.
- [x] Sämtliche Partner-/Analyticsrequests, window.open und externe Anchorclicks im Browsercheck blockiert; keine echten Affiliate-Testklicks oder Impressionen. data.ts, Header.tsx, Home.tsx, MusicalGallery.tsx, ConsentContext.tsx, affiliate-link-safety.ts, black-sale.ts, alle 22 gespeicherten Paletten, client/index.html, Tarzan-404-Funktion und Impressum bytegleich zum Rollback. Kein neuer Bildasset, keine Änderungen an Preisen/Sheet/Tourdaten/Partner-IDs/Bannern/Converter/Tracking; TARZAN bleibt global deaktiviert und vollständig archiviert. Alte offene ZIZ-g26229486-Stuttgart-Zuordnung bleibt ausdrücklich unbestätigt und unverändert.
- [x] Geprüften Stand über bestehenden GitHub-main-/Cloudflare-Export sichern. Frische öffentliche Auslieferungsprüfung anschließend auf kanonischen URLs ohne Cachebust-Query; unterbrochene ältere Läufe nicht als Erfolg gezählt. Vorheriger 679-Live-Locator-Timeout war kein belegter Website-Runtimefehler; keine Trackingänderung zur Behebung eines Testproblems.

## 22.11.2026 – Mehr sichtbares Moulin-Rouge-Motiv; KDL-Weiß nur vergleichen
- [x] Nutzer14:31:08: bei Moulin Rouge oben mehr Headerbild zeigen. Präzisierung14:33:00: „Strappe“ war ein Fehler, keine zusätzliche Show/Startseitenänderung gemeint. Bereits universeller oberer Bildstart65/81px aus0c5c4e9c bleibt unverändert. Rollback:0c5c4e9c0abcbafadb85d656b97597593c37ea36.
- [x] Ausschließlich eigener CSS-Overlay für data-musical-id=moulinrouge ergänzt: transparenter oberer Bildbereich30% statt generisch15%; nur25% Fotofadetönung bei55%;90% erst bei80%, vorhandene rote Heroabschlussfarbe85% und neutrales Inhaltsgrau#171717100% erhalten. Dadurch Neonmotiv und Darsteller länger unverdeckt sichtbar; keine neue Bildquelle, kein anderer Crop, keine Höhen-/Abstands-/Text-/CTA-/Handleränderung. Generischer Verlauf und KDL-Gelb/Textstil bytegleich erhalten.
- [x] Nutzer14:32:21/14:32:30: KDL weiße Schrift kurz testen. Ausschließlich im isolierten Testbrowser --musical-foreground=#FFFFFF gesetzt, weder Repo- noch Live-KDL geändert. Beide Varianten390×844/1440×1000 aufgenommen. Weiß auf#FFDD00 Kontrast1,3778:1 gegenüber dunklem#111111 mit12,8560:1; daher deutlich schlechtere Lesbarkeit auf leuchtendem Gelb. Dunkle aktuelle KDL-Schrift bleibt live, vier Vergleichsbilder für Nutzerprüfung außerhalbRepo unter /home/ubuntu/research/kdl-white-font. Keine Veröffentlichung der weißen Testvariante.
- [x] Neue sechs Moulin-Regressionen zu Scope, Transparenz/Dichte/Stops, neutralem Ende und unveränderten Bild-/Layout-/Handlerquellen. KDL-Test ausschließlich erwartete Overlay-Selektorliste um neuen Moulin-spezifischen Eintrag erweitert. VollQA128Testdateien/939Tests,TypeScript,Produktionsbuild einschließlich Affiliate-/Bild-/Sitemap-/46statischenSEO-Gates und diffcheckPASS.
- [x] Sechs vollständige BrowserläufeMoulin/KDL/Home jeweils390/1440PASS: Originalbilder einschließlich Moulin-Galerie geladen, Bildstart/Herohöhe/Topausrichtung exakt erhalten, neuerMoulinVerlauf, KDL weiterhinGelb/dunkleSchrift/48–64pxEndfade, Originaltexte/Termine/Ticketlinks/FAQ/HomeRefresh/keinOverflowJSFehler. Beide Moulin-Screenshots visuell abgenommen. Alle Partner-/Analyticsrequests und window.open/Anchorclicks blockiert, keine echten Affiliate-Testklicks.
- [x] Byteproof: Nach Herausnehmen genau des neuen Moulin-Blocks gesamtesCSS bytegleich zumRollback; MusicalDetail.tsx/data.ts/Paletten/Header/Consent/AffiliateSafety/BlackSale unverändert. Preise/Sheet/Banner/PartnerIDs/Converter/Tracking/alle anderenShows/Tarzan-Deaktivierung unberührt; keine unbestätigte ZIZ-Zuordnung. Geprüfter Moulin-Stand über bestehenden GitHub-main-/Cloudflare-Export, danach kurze Auslieferungs- und Browserprüfung; KDL-Vergleich bleibt ausdrücklich Vorschau.

## 22.11.2026 – Top-Fotos für 3HN und Der kleine Lord
- [x] Nutzer16:48:09: Top1 als Detail-Headerfoto, Top2–10 numerisch als neun Live-Momente-Fotos pro Show. Quellen: https://drive.google.com/drive/folders/1heUK1Jq-EU909mdViNfvdsxZmqYyDoZX (Pressefotos Nikolaus-Tour, © Nico Moser) und https://drive.google.com/drive/folders/1WRJvTg-D0yeZA0Mg7lRRCR1oDkHuOj5K (Showbilder BlueMax, © Jens Ochmann). Gemeinsames Drive vollständig gelesen; von25/26 vorhandenen Dateien ausschließlich die jeweils10 freigegebenen ausgewählt, Top11+ nicht eingebunden.
- [x] 20 unveränderte JPG-Originale und20 WebP-Dateien über scripts/prepare-web-image.py ohne Crop/Generierung gesichert: /home/ubuntu/webdev-static-assets/show-photos-2026-11-22/. Manifest enthält IDs, Originalnamen, SHA256, Quellenordner, Fotograf, Dimensionen und öffentliche files.manuscdn.com-URLs. Zunächst erzeugte private Manus-Storage-Pfade ausdrücklich NICHT im Cloudflare-Portal verwendet; keine großen Medien im Repo.
- [x] Zwei neue Headerfotos mit Szenen-Alttext/©-Credit und optionale heroImageFit=contain; beide Galerien galleryPreserveAspectRatio=true, vollständige Originalformate ohne Hoverzoom. Alle anderen Shows behalten bisherigen Cover-/Galerie-Standard. Bisherige Karten-Artworks/Keyvisuals und Uwe-Inlinefoto/Position4 erhalten, keine Pressestimmen reaktiviert. Verifizierte neue Fotocredits im Impressum, alte Nachweise erhalten.
- [x] Datenvergleich aller Shows: ausschließlich heroImage/heroImageAlt/heroImageFit/gallery/galleryPreserveAspectRatio beider Shows geändert; Ticketpfade, Preise, Termine, Städte, Kategorien, Nativebanner und übrige Showdaten exakt gleich. Home/Header/CSS/clientindex/Consent/AffiliateSafety/BlackSale/HomeHero/Layout bytegleich171b84e4. Tarzan weiterhin global deaktiviert, offene ZIZ-Zuordnung unberührt.
- [x] Vier sichere Browserläufe390×844/1440×1000PASS: Top1 und alle18 Galeriefotos real geladen, Originalseitenverhältnisse, neun Punkte/Pfeile funktionsfähig, Keyvisuals/sämtliche21/95 Terminblocklinks erhalten, kein Seitenoverflow/JS-Fehler/Partnerrequest. Lokale Entwicklerlogs blockiert, keine Trackingänderung. Acht Screenshots visuell geprüft. Final129Testdateien951Tests/TypeScript/ProductionBuild inklusive Affiliate/Bild/Sitemap/46SEO-Gates/diffcheckPASS; neue Daten-/SSR-/Galerie-/Fotografenregressionen und eng aktualisierte Heroquelltests.
- [x] Fotoauftrag getrennt über bestehenden GitHub-main-/Cloudflare-Export sichern; Rollback171b84e402dd4b13abdec8b1a21db0685451271a. Nutzer16:56:38 präzisiert unabhängiges Startseitenproblem: Pull-to-Refresh, NICHT normales Scrollen. Browser-onlySticky-Prototyp verworfen; KEINE Startseiten-/Abstandsänderung im Foto-Checkpoint, Neuladeproblem wird getrennt diagnostiziert.

## 22.11.2026 – Pull-to-Refresh: Neulade-Schutz ohne neue Abstände
- [x] Nutzer16:56:38 meint Herunterziehen zum Aktualisieren, nicht normales Scrollen. Read-only-Diagnose belegt behavior=auto mit globalem CSS-Smoothscrolling sowie Scrolllock-Ende1000ms ab HTML-Parsen statt ab spätem load/pageshow. Kein vh-/Sticky-/Padding-Ursachennachweis, keinerlei optische Änderung. Nur client/index.html/home-scroll-bootstrap korrigiert: behavior=instant, gleiches endliches1000ms-Fenster neu ab load/pageshow, bisherige120/500ms/rAF erhalten; Timer ersetzen alte. Aktuelle ankernloseHome-URL bei jedem Reset prüfen. Touchstart/Wheel/Pointerdown/Keydown beenden Schutz/Timer/Lifecyclelistener sofort; kein preventDefault/keine Dauerscroll- oder Viewportkorrektur, kein Zurückzwingen nach Anker/Routennavigation. ÜbrigesHTML/Historienscrollmodus unverändert.
- [x] Elf ausführbare VM/Faketimerregressionen: Nichtanimation, spätesload/pageshow+Restore, endlicheBeendigung, vierUserinputs, schnellerHash/Routenwechsel, anfänglicheAnker/DetailURLs, synthetischerNegativoverscroll. VierLayouttests erhalten, nurQuellhandlerassertion aktualisiert. Final130Testdateien962Tests/TypeScript/ProductionBuildinklAffiliate78Stage270Awin14weitere/Bild21Shows23Städte/Sitemap46SEO/diffcheckPASS.
- [x] DreiBrowser-Vorher/Nachherfälle390×844/390×700/1440×1000: Erstladen/Reload originalstabil, künstlich2sverlangsamtesLaden+Restore750msnachload zeigtvorherY48/nachFixY0. UrsprünglicheReferenzgeometrie exaktgleich: mobilStern144/H1172,DesktopStern186/H1226, identischeHeaderHeroRects/Foto/Crop/Padding/Transform. BewusstesnormalesScrollennachSchutz möglich; zweiScreenshotsvisuellgeprüft. AchtzusätzlicheBrowserfälle390/1440PASS: initialerAnker,schnellerAnker,früheTouch/WheelinteraktionenbleibenamZiel.
- [x] Home.tsx/Header.tsx/home-hero.ts/home-hero-layout.ts/index.css/data.ts/ConsentContext/affiliate-link-safety/black-sale bytegleichFotoCheckpoint1480f5d3. OriginalHomeRafiki/weißgoldeneSchrift/Burger/Farben/alleAbstände/Eingangsanimationunverändert; keineSticky-/33pxÄnderung,AffiliateConverter/Consent/PreiseTourenPartnerlinksunberührt,Tarzanweiterdeaktiviert,alteunbestätigteZIZZuordnungunverändert.
- [x] FotoCheckpoint1480f5d3 frischaufGitHub-mainundHauptdomainbelegt,BundlemitbeidenTop1URLs. VierLiveBrowserläufeDKL/3HN390/1440PASS: Top1+alle18Galeriefotos/Originalratio/PfeilePunkte/Keyvisual/29bzw112DOMTerminlinks/keinOverflowJSerror. ErsterLiveQA-Fail ausschließlichvom erwartetenweiterblockiertenCloudflareBeacon; nurQA-Filterangepasst,keinePortal-/Trackingänderung.
- [x] Gerätegrenze ausdrücklich: Chromium-Reload/synthetischerRestore sind KEINE Reproduktion der nativen iPhone-Pull-to-Refresh-/Browserleistenbewegung. Identisches stabilisiertesLayoutimBrowser geprüft; konkreteGesteaufGuidosGerät mussdurchihnbestätigtwerden,keineunbelegteGarantie. GeprüfterSchutzüberbestehendenGitHub-main-/CloudflareExport sichern,Rollback1480f5d3a07047d769892873fafd89a241648cf6; frischeHauptdomainprüfung folgt.

## 22.11.2026 – Screenshotbasierte Reload-Position statt pauschalem Sprung auf null
- [x] Nutzer19:30:41 verlangt identischen Zustand beim Herunterziehen/Aktualisieren; Nutzerbilder19:45:36/46 liefern konkrete Evidenz. Numerischer Templatevergleich ohne erneutes Anzeigen der Nutzerbilder: Kopfzeile exakt identisch, Foto/Stern/Überschrift/Kategorien gemeinsam +180 Originalpixel, jeweils gleiche Größen. Auf bisheriger Live-Version cce64b3 in sechs Browserfällen Chromium/WebKit393×852/390×700/1440×1000 reproduziert: Y60→Y0, alle Dokumentelemente +60 CSSpx, Header unverändert. Kein Bildhöhen-/Paddingfehler belegt; früherer Nullreset war für diesen Vorherzustand falsch. Rollbackcce64b3c86955248e3e1e55d4e63f71e341b71e7.
- [x] Nur Produktionsdatei client/index.html/home-scroll-bootstrap: bei echtem Reload derselben ankernlosen Startseiten-URL und gleicher Breite zuvor gespeicherte Position statt immer0; neuer Besuch weiter0. Tablokales sessionStorage enthält nur URL/Breite/Scrollposition, keine ID/Netzübertragung/Tracking. Passive Positionsspeicherung auch nach internem Wechsel von Detail/Anker zur Startseite. Kurzer vorübergehender Downpull am oberen Rand behält die Position vor der Geste statt Overscroll0; Aufwärts-/Wheel-/Pointer-/Keyboardabbruch und2000ms-Ablauf verhindern dauerhaft alte Ziele. Finiter1000ms-Schutz/instant/rAF/120/500ms und Input-/Anker-/Routenschutz erhalten, kein preventDefault oder dauerhafter Scrolllock.
- [x] 55 ausführbare Bootstraptests plus vier bestehende Layouttests; gesamte130Testdateien1006Tests, TypeScript, Produktionsbuild inklusive Affiliate78Stage/270Awin/14weitere, Bildstandard21Shows/23Städte,46SEO/Sitemap und diffcheckPASS. Sechs finale Browserfälle mit jeweils sieben SzenarienPASS: Reload60 exakt alle Rects/Foto/Crop/Padding/Transform/Header identisch; Wiederholungen, synthetischer Downpull60→0→Reload60, langsamesLaden/absichtlichfalscherSpätreset, normalesScrollen/Reload0, neuerBesuch0, Detail-Einstieg→SPA-Home→Reload60. Acht zusätzliche Anker/früheTouchWheel-FällePASS. WebKit-Konstruktor- und Load-/Scroll-Synchronisation ausschließlich in Testfixtures korrigiert, keine Portaländerung dafür.
- [x] Byteproof: alle332 übrigen client/src-/functions-/scripts-/server-Dateien unverändert; gesamtesHTML außerhalb Bootstrap unverändert. Home/Header/CSS/Bildgrößen/Abstände/Farben/Artworks/Fotos/Preise/Tourdaten/Sheet/Ticketlinks/PartnerIDs/Consent/Converter/Tracking unverändert; TARZAN deaktiviert und alte unbestätigte ZIZ-Zuordnung offen. Eigene mobile/Desktop-Reloadaufnahmen visuell geprüft; Nutzerbilder nicht erneut angezeigt. Alle Partner-/Analyticsrequests/window.open/Anchorclicks in QA blockiert, keine Affiliate-Testklicks.
- [x] Geprüfter Stand wird über bestehenden Checkpoint→GitHub-main→Cloudflare-Export veröffentlicht, danach frische Hauptdomain-Auslieferung und Reload-/Interaktionsprüfung. Keine neue Deploymentarchitektur oder Weiterleitungsänderung. Native iPhone-Pull-to-Refresh-/Browserleistenbewegung weiterhin nicht direkt ausführbar; Benutzerbestätigung für konkrete Geste bleibt erforderlich.

## 22.11.2026 – Nutzer-Video: Home-Pull-to-Refresh erneut priorisiert

- [x] Aufnahme: Fixheader unverändert, alle Dokumentelemente nach Refresh gemeinsam −180 Originalpixel. Bisherige gespeicherte Positionskorrektur greift damit weiterhin falsch ein; keine Layout-/Bildgrößenänderung belegt.
- [x] Home-Reload-Bootstrap vollständig von Koordinatenspeicherung, Touch-Auswertung, Timern, Load-/Pageshow-Korrekturen und Scroll-Lock befreit. Ankernlose Startseite verwendet native history.scrollRestoration=auto; alte Session-Koordinaten werden ignoriert.
- [x] Globales React-manual entfernt; nur tatsächliche interne Routenwechsel bleiben gezielte Top-Resets. Detail-/Stadt-/Ankerinitialisierung bleibt manual. Home/Header/Fotohöhen/Original144px-Abstand/CSS/Tracking/Affiliate unverändert.
- [x] Native Reload-Regressionen, Routing/Anker, Fulltests/TypeScript/Build und frische Produktionsauslieferung e8fa138b geprüft.
- [ ] Echte iPhone-Pull-Geste erst mit Gerätebestätigung als erledigt bewerten; keine Gerätegarantie aus Headless-WebKit ableiten.
- [x] Separaten Dracula-Abgleich über alle offiziellen ShowSlot-Ergebnisseiten abgeschlossen, ausschließlich fehlende Termine/Städte ergänzt; sämtliche bisherigen Termine und Originallinks erhalten.

- [x] Native-Reload-Änderung: 130 Dateien/997 Tests, TypeScript und Produktionsbuild inklusive Affiliate78Stage/270Awin/14weitere, Bild21Shows/23Städte,46SEO/Sitemap,diffcheck bestanden. 328 übrige Quell-/Funktions-/Server-/Skriptdateien und HTML außerhalbBootstrap bytegleich zu3aee6d92.
- [x] Browser: Chromium393/390/1440 stellt0und60natividentischwiederher; WebKit393/390/1440 erhältTop0nachReloadundsynthetischemDownpullohneeigeneScrollaufrufe. Wichtig: HeadlessWebKitrestoretNonzero60nativauf0trotzauto; NICHTalsidentischeNonzero-Wiederherstellungbehauptet. Alle6KonfigurationenRoutenreset/SPAHomeAuto/InitialAnkerbestanden;8weiterefrüheAnkerTouchWheelbestanden. ZweiQA-Scriptfehler(TitelannahmeMomenteundHashwechselnichtNeudokument) außerhalbRepo korrigiert,keinePortaländerung. EchteNativeiPhonegesteweiterunbestätigt.

## 22.11.2026 20:24:17 – Originalfarben des Startseitenfotos

- [x] Flächigen Verlauf über dem Rafiki/KDL-Foto entfernt: vorher80%oben/40%mitte. Originalbild/Originalpixel/Farbton/Sättigung/Crop/Layout erhalten; nur untere28%alsweicherSeitenauslauf. LokalerTextschattenstattFotoabdunklung,keineÄnderungamFixheader111111oderRefreshmodusauto.
- [x] Motivgeladen/Originalfarben/Lesbarkeit/identischeGeometrie nachReload mobilundDesktop geprüft; freigegebeneVersionbereitfürbestehendenCheckpoint-main-Veröffentlichungsweg.

## 22.11.2026 – Dracula alle ShowSlot-Ergebnisseiten

- [x] Beide echten JSON-Pages12+6=18Städte vollständiggelesen. FünfneueStädteBraunschweigFreiburgHamburgKielLeipzig und siebenneueGastspieleBerlinGrazInnsbruckMünchenNürnbergDuisburgWien ergänzt:25gespeicherteBlöcke18Städte,13Originallinks/-blöckefieldidentischinklAltdaten2026erhalten. BestehendeautomatischeFrontend-AusblendungabgespielterTermineunverändert:21aktiveTerminlinks.
- [x] Duisburg14.–16.01.2028/Wien27.–30.01.2028separatverifiziertundergänzt,keinebreitenZwei-Monats-Sammelblöcke. KölnQuelle29.–31.10liegtinBestand28.–31.10:Bestandinkl28.10unverändert. Neue5Awin-ZielesaubereEventim-Citylinksmit11388/2865727;7Bestandsstadtlinksunverändertwiederverwendet,ÖsterreichP96nieunterfalschemMerchant. Preis40,40/Bilder/SEO/Texte/Trailer/Kategorien/Quotes/alleanderenMusicals/ConsentConverterTrackingunverändert.46neueSourceCoverageRetentionFilterRegressionsfällePASS.
- [x] BrowserabnahmebeideBreiten/alle18Städte21Links/FilterStadtseitenundFullQAabgeschlossen; freigegebeneVersionbereitfürbestehendenCheckpoint-main-Veröffentlichungsweg.

- [x] Dracula-Stadtkonsistenz: Berlin-Zähler9→10/Hamburg8→9 entsprechend zusätzlich aktivenDracula-Gastspielen;StadttexteBilderHotel-URLsundalleanderenMusicals unverändert. BestehenderSchema-Test prüftjetztneueBerlin2027/Graz2028 stattveralteterNichtvorhanden-Annahme;Rapunzeltestzählung10,sämtlicheRapunzelfelderunberührt.
- [x] ErstevisuelleMobilDesktopprüfungzeigteerbtext-shadowfärbtbackground-clip:Textgoldscheinbarschwarz. AusschließlichlokalenschriftseitigenDrop-Shadowstatttext-shadowverwendet,GoldverlaufundOriginalfoto unverfälscht;keineBildfilter,neueFullwidth-AbdunklungoderLayoutänderung. FinaleAbnahmeerneut.

- [x] Finale132Testdateien1046Tests/TypeScript/ProductionBuildAffiliate78Stage278Awin18weitere/Bild21Shows23Städte/46SEOSitemap/diffPASS. 330übrigeSourceFunctionsScriptsServer+RefreshBootstrapAppCSSHeaderTrackingbytegleichzu e8fa138b. 393/1440 beideHomefotoOriginalfilterNoneOpacity1/ober72%keinTint/GolddropShadow/originalRectsauchReloadidentisch,Dracula18Boxen21FutureLinksDatumstextURLexakt/alle5neuenStadtfilter+BerlinDuisburgWien/3CitypagesPASS. BeideHomeundbeideDraculaAufnahmenvisuellgeprüft. NativeiPhonegestebleibtoffen, alteZIZZuordnungnichtTeilauftragunverändert.

## 23.11.2026 08:31 – ursprüngliche Header-Transparenz wiederherstellen
- [x] Auf Nutzerwunsch ausschließlich Home.tsx exakt auf e8fa138b zurückgesetzt: ursprünglicher flächiger bg-gradient-to-b from-background/80 via-background/40 to-background, kein neuer28%-BottomFade/ContentDropShadow. Originalfoto, Bildcrop, Header, Abstände, Schriftfarben, Texte und Animation erhalten.
- [x] Drei fokussierte Regressionen auf ursprünglichen Lesbarkeitszustand angepasst. 216 übrige Produktionsquellen einschließlich aller Dracula-Ergänzungen/data.ts,Header,CSS,App,index/Scroll und Affiliate/Consent/Converter/Tracking bytegleich d95aa386; unabhängigeRead-onlyDiffprüfung bestätigt Umfang.
- [x] 132Dateien1046Tests/TypeScript/BuildAffiliateBild46SEOSitemap/diffPASS. Browser393×852/1440×1000: Originalfoto geladenfilterNoneOpacity1/vollflächigerOriginal80/40%-Verlauf/OriginalweißGoldohneSchatten/alleOriginalRectsinklTop0Reloadidentisch/Header111111/HomeRestoreauto/keinOverflowJSerror. BeideScreenshotsvisuellgeprüft. PartnerAnalyticsRequests/Affiliateclicksblockiert.
- [x] Geprüfte Rücknahme bereit für bestehenden Checkpoint-main-Cloudflare-Veröffentlichungsweg; frischeLiveprüfungfolgt.
MittelfristigerNutzerwunsch08:31:58: neuesHeaderkonzept mit klarerTrennungBildmotivundlesbaremText, als getrennteDesignaufgabe behandeln; kein neuerEntwurf im Sofortfix. EchteiPhoneGeste und unbestätigte alteZIZZuordnung weiteroffen/unverändert.

## 23.11.2026 08:39 – dezente Navigation-Hoverinteraktion
- [x] Ausschließlich Hauptnavigationslinks Musicals & Shows/Städte in Desktop- und Mobil-Menü mit header-navigation-link-Klasse versehen. Feiner1px-Unterstrich absolut/layoutneutral,180msOpacityScale und200msFarbwechsel,keinLinkverschieben/Fontwechsel. DesktopfeinerZeigerHover;TouchkeinklebrigeranimierterUnterstrich. Tastaturfokussofortgoldmit2pxOutline;prefersReducedMotionohneTransition. MobileUnterstrich3remdezentstattvollbreiterLinie.
- [x] EigeneHeader.navigation.css ausschließlichüberHeaderimportiert,4Regressionstestsneu. HeaderaußerImportund2Klassenbytegleich5df3e011;HomeOriginalTransparenz/Fotos/Abstände/Scroll/DraculaDaten/Preise/Ticketlinks/CTA/UtilityButtons/TrackingConsentConverterunverändert. Full133Dateien1050Tests/TypeScript/ProductionBuildAffiliateBild46SEOSitemap/diffPASS.
- [x] Browser1440×1000Desktop/393×852Touch:beideLinksDefaultHoverKeyboardfocusUnchangedRectsOriginalURLs,ReducedMotion,TouchMediaHoverNone,GoldfocusOutline1pxUnderline/keinOverflowJSFehlerPASS. BeideFokusScreenshotsvisuellgeprüft;PartnerAnalyticsrequestsundAffiliateclicksblockiert.
- [x] Geprüfter Stand bereit für bestehenden Checkpoint-main-Cloudflare-Veröffentlichungsweg;frischeLiveprüfungfolgt. OffeneiPhoneGeste/ZIZnichtTeilHoverauftragundunverändert.

## 23.11.2026 08:46 – Navigation nur Farbwechsel, kein Unterstrich
- [x] Auf Nutzerwunsch alle dekorativenPseudoUnterstriche/Scale-/Opacityanimationen und unnötigePositions-/Mobilbreitenregeln aus Header.navigation.css entfernt. Nur ursprünglicherGold-Hover-Farbwechsel200ms bleibt;KeyboardfocusOutlineundReducedMotionSchutzbeibehalten. Header.tsx/Linkhandler/Ziele/HomeOriginalTransparenz/Geometrie/DatenTrackingunverändert.
- [x] VierHoverRegressionsfälle zielgerichtetangepasst:keinePseudoElemente/Transforms/Unterstriche,OriginalGoldfarbe/Focus/ReducedMotion/Geometrieerhalten. 133Dateien1050Tests/TypeScriptBuildAffiliateBild46SEOSitemap/diffPASS;Browser1440Desktop/393TouchbeideLinksGoldFarbwechselohnePseudoContent/HoverRectsOriginalURLs/Focussofort/ReducedMotion0s/TouchRestfarbe/keinOverflowJSerrorPASS,beideScreenshotsvisuellgeprüft.
- [x] GeprüfterStandbereitfürbestehendenCheckpointmainCloudflareWeg;frischeLiveprüfungfolgt. AlleübrigenAufträgeundoffeneunbestätigteGerätegeste/ZIZunverändert.

## 23.11.2026 08:48 – Erlebniswelt-Hover nur goldene Kontur
- [x] Sechs Erlebniswelt-Buttons im großen Startseitenheader: ausschließlich goldene Hover-Kontur, unveränderte transparente Grundfläche und weiße Schrift; bisheriges Hochspringen entfernt. Nur Farbtransition150ms, bei Reduced Motion transition-property:none. Originalhöhen, Padding, Breiten, Schatten und aktive Auswahl unverändert. Gemeinsame Erlebniswelt-Zeile angepasst; andere Orientierungs-/Musical-/Scroller-Buttons unberührt. Home nutzt ausschließlich variant=categories.
- [x] Sieben Erlebniswelt-Filter einschließlich Alle Musicals & Shows: zusätzliche Hover-Füllung entfernt, nur Konturwechsel. Bestehende Grundfläche und goldene aktive Auswahl unverändert. Kein Skalieren dieser Kategoriebuttons mehr; Länder-, Ort-/PLZ-Filter, Reset und alle Handler unverändert.
- [x] Fünf gezielte Regressionen ergänzt. SSR-Testfixture erhält lokalen React-Globalstub mit Cleanup für bestehendes Classic-JSX-Testsetup; keine Produkt- oder Vitestkonfigurationsänderung. Reduced-Motion-Browserassertion prüft Tailwinds tatsächliches transition-property:none statt fälschlich duration:0s. Finale134Testdateien1055Tests, TypeScript, Produktionsbuild inklusive Affiliate-/Bild-/46SEO-/Sitemap-Gates und diffcheck bestanden.
- [x] Browser393×852/1440×1000: alle6Header- und7Filterbuttons Kontur-only, keine Hover-Füllung/Bewegung/Geometrieänderung, aktive Auswahl/Synchronisation/Reset und Reduced Motion bestanden. Vier neue eigene Screenshots visuell abgenommen; Partner-/Analyticsrequests und Affiliate-Ankerklicks im QA blockiert.
- [x] Unabhängiger Diffaudit bestätigt nur HeroAnchorNavigation/MusicalFilters als geänderte Produktionsquellen. Navigationslinks bleiben ausschließlich ursprünglicher Gold-Farbwechsel ohne Unterstrich. Originale Startseitenfoto-Abdunklung80/40%, Header-/Bildabstände, Native-Reloadmodus, Daten einschließlich Dracula, Preise, Ticket-/Affiliate-/Consent-/Converter-/Trackingpfade unverändert; TARZAN weiter deaktiviert, unbestätigte iPhone-Geste und alte ZIZ-Zuordnung bleiben offen.
- [x] Stand bereit für bestehenden Checkpoint→GitHub-main→Cloudflare-Veröffentlichungsweg; frische Hauptdomain- und Navigation-/Erlebniswelt-Liveprüfung folgen. Rollback4549fdd2.

## 25.11.2026 – Moulin Rouge: aktueller Spielort in Fakten und FAQ
- [x] Nutzer20:05:03: nur Hamburg, kein Köln und kein ab-Oktober-Hinweis. Spielort-Karte Köln entfernt; Hamburg-Karte jetzt Theater am Großmarkt Hamburg ohne Startdatum. FAQ-Antwort auf Wo wird das Musical gespielt? lautet Moulin Rouge! Das Musical wird im Theater am Großmarkt Hamburg gespielt. Veraltete Frage zur bevorstehenden Hamburger Premiere entfernt.
- [x] Ausschließlich showFacts/faqItems von Moulin Rouge geändert. Archivierte Köln-/Hamburg-Spieltermine, sämtliche Ticket-/Affiliate-URLs, Preise, Fotos, SEO-/Beschreibungstexte, andere Shows und alle Komponenten unverändert; unabhängig read-only geprüft. Keine Tracking-/Consent-/Converter-/Layoutänderung; TARZAN deaktiviert, alte offene ZIZ-Zuordnung und Gerätegeste unverändert.
- [x] Drei gezielte Regressionen ergänzt. Historische Dracula-Quellfixture unverändert erhalten; vollständige Musical-Hash-Sicherung um genau die ausdrücklich freigegebene neue Moulin-Rouge-Inhaltsversion ergänzt, alle übrigen Originalhashes bleiben geschützt. Finale135Dateien1058Tests, TypeScript, Produktionsbuild inklusive Affiliate-/Bild-/46SEO-/Sitemap-Gates und diffcheck bestanden.
- [x] Browser393×852/1440×1000: nur Hamburger Spielort-Karte ohne Startdatum, aktuelle FAQ-Antwort sichtbar, zehn FAQ-Fragen, Akkordeon bedienbar, keine veraltete Köln-/Oktober-/Premierenangabe im Fakten-/FAQ-Bereich und kein Overflow/JavaScriptfehler. Externe Partner-/Analyticsrequests, Browser-POSTs und Affiliate-Ankerklicks in QA blockiert.
- [x] Geprüfter Stand bereit für bestehenden Checkpoint→GitHub-main→Cloudflare-Veröffentlichungsweg; frische initiale HTML- und mobile/Desktop-Liveprüfung folgen. Rollbacka4494fb1.

## 27.11.2026 – König der Löwen: Travelcircus-Beispielreisebox
- [x] Nutzerfreigabe: ausschließlich KDL-Aovo-Reisebanner entfernen und an identischer Stelle eine eigene Reisebox mit Nutzer-Artwork und Nutzer-Awin-Link integrieren; keine Ausrollung auf andere Shows.
- [x] Vorab konkret benannt: bisher https://clk.tradedoubler.com/click?p=377032&a=3492604&g=26068528, Aovo/Tradedoubler, 750×200, nach FAQs, kompakter Abstand. Neu exakt https://www.awin1.com/cread.php?awinmid=9151&awinaffid=2865727&ued=https%3A%2F%2Fwww.travelcircus.de%2Fkoenig-der-loewen-hamburg, Travelcircus9151/Publisher2865727. Alte ausschließlich KDL zugehörige Impression26068528 entfällt mit Banner; neue Box ohne Pixel/Skript, direkter Link ohne optionalen Consent nutzbar. Bestehende Stagebanner26180470/26180460, reine Ticketpfade, Consent/Converter/Analytics bleiben unverändert. Rückkehr durch gezielte Wiederherstellung dieser Änderungen aus f5507fe8.
- [x] Fremder Stage-Link nicht übernommen: individuelle tduid und fremde affId3501103 sind keine verwendbare Vorlage für das eigene Reiseangebot.
- [x] Quadratisches vom Nutzer geliefertes 1080×1080-Artwork ohne Beschnitt/Zoom/Streckung als WebP92 konvertiert. Original, WebP und Manifest außerhalb Repo unter /home/ubuntu/webdev-static-assets/kdl-travelcircus-2026-11-27 gesichert; öffentliches CDN für Cloudflare. Motiv/Wortmarke/Disney-Copyright bleiben im Bild erhalten. Keine Travelcircus-Stockbilder übernommen.
- [x] Eigene responsive HTML/React-Box: Bild und dunkler Inhalt mit Goldakzenten, Anzeige/Affiliate-Kennzeichnung, Ticket/Premiumhotel/Frühstück gemäß bereits verifiziertem offiziellen Angebot. Kein statischer Abpreis/Rabatt. Exakter eigener Awin-Link als sponsored/noopener-Anchor ohne neue Klicktrackingfunktion; bisherige reine Ticketresolver unverändert. Zusätzliche Travelcircus-Prüfung im bestehenden Buildgate, keine Gate-Abschaltung.
- [x] Nutzer21:39:19 erweitert Auftrag: Preis ab119,00€ proPerson, Vergleich ab145,00€ durchgestrichen, NurfürkurzeZeit und alle fünf offiziellen Inklusivleistungen mit Icons.119 und fünfLeistungen am27.11 aus offiziellerTravelcircusQuelle bestätigt;145 stammt ausdrücklich vomNutzer und ist durchTextextraktionnichtunabhängigbestätigt, Nutzer einmal vorÜbernahme informiert. AktuellerPreis/VerfügbarkeitAnbieterhinweis; keine fremdeReferral6393c65656cfa296/FreizeitparkDealsUTMsübernommen. FrüherepreisfreieVersiondadurchbewusstersetzt.
- [x] NutzerfreigabeHamburg: identischeBox ersetztkomplettePlanungssequenzanbisherigerStelle. AufallenanderenStadtseitenkomplettecityGuideSequenzausReactundinitialemNoJSHTMLentfernt; archivierteGuideDatenbleibenfürRollbackerhalten. Städteprogramme/Termine/HeroSEO/HotelFlags/Ticketpfadeunverändert. KDLundHamburgstatischesHTMLrendertidentischeReactBoxohneScript/Pixel.
- [x] Vor Erweiterung137Testdateien1076Tests/TypeScript/BuildAffiliateBild46SEO/diffPASS; VorschauundgebauterStand393/1440inklOriginalStagebannerundMJKontrollePASS. ZweiQA-AnnahmennurTestskriptkorrigiert: echteBildselektorenohneunsichtbarePixel, kanonischerMJSlug. BestehenderzeitabhängigerSitemapgeneratorentferntbeimheutigenBuildnurSolingenohnezukünftigerShow,keineDaten-/Routenregeländerung. FinalePrüfungdernutzerseitigenErweiterungfolgt.
- [x] Finale138Testdateien1079Tests/TypeScript/ProduktionsbuildAffiliateBild46SEO/Sitemap/diffPASS.18neueBox/Bestandsschutztests+3CityRenderertests. AltesSEO-GateerwarteteentferntePlanungsüberschriften: ausschließlichdieseErwartungenersetzt, neuerzusätzlicher23CityHTMLGuardaufEntfernungundHamburg-onlyBox; alleübrigenCanonicalsSchemaInterneLinksHomeLLMSGuardsunverändertaktiv.
- [x] VorschauundgebauterStand393×852/1440×1000:KDLBoxexaktereigenerLinkvor/nachNurNotwendige,119/145semantischesdelmitline-through,5LeistungenIcons,WebP1080vollständiges1:1ratioobjectcontain,ursprünglicherFAQSlot;beideStagebannerOriginalziele/creativesgeladen,MJAovo26068482weiterohneTravelcircus. Zusätzlichje46Browserläufe23StädtebeideBreiten:keinPlanungsabschnitt,BoxnurHamburgamursprünglichenSlot,Programme/WeitereStädteerhalten,keinOverflowJSFehlerPartnerrequest. VierBoxaufnahmenvisuellgeprüft;fixedOverlaysnurQA-ScreenshotseitigausgeblendetkeinProduktfix.
- [x] Initiale23CityHTMLundKDLHTML:Guidevollständigentfernt,identischeBoxnurHamburg/KDLinklPreis/Leistungen/exaktemAwinLink. AlleanderenMusicaldaten/PreiseSheet/Fotos/Tourdaten/HeaderHomeAbständeRefresh/ConsentContextConverterAffiliateSafety/categoryAnalyticsbytegleichf5507fe8, unabhängigHashgeschützt. TARZANweiterdeaktiviert;offeneGerätegeste/ZIZnichtTeilAuftragunverändert. CheckpointundbestehenderGitHub-main/CloudflareWeg,frischeLiveprüfunganschließend.

## 27.11.2026 21:52 – Reisebox mit Hafenfoto statt Keyvisual
- [x] Nutzer liefert zwei Hafenfotos. Zweites Foto mit goldenen Lichtstrahlen, Theater und Elbspiegelungen gewählt: 1920×1080, vollständig im Querformat oben in beiden identischen KDL-/Hamburg-Boxen. Kein Crop/Zoom/Stretch, keine generierten Pixel. Als WebP92 über Projektpipeline, Original/WebP/Manifest mit SHA256 außerhalb Repo gesichert; öffentliches CDN RrpSTmvrCaqJrNbs.webp. Original eingebetteter Fotocredit bleibt erhalten, zusätzlich lesbarer Hinweis Foto: Morris Mac Matzen.
- [x] Exakter eigener Awin-Link, Preise119/145, alle fünf Leistungen, FAQ-/Hamburg-Slot und übrige Partner-/Tracking-/Consent-/Converterpfade unverändert. Read-only-Diffaudit bestätigt ausschließlich neue Bildkonfiguration, lokale Box und Bildtests; alle anderen Produktdateien bytegleich9e05b3c7. Foto-Vorschau393/1440 KDL/Hamburg und Berlin/MJ-Kontrollen bestanden; beide eigenen Boxaufnahmen visuell geprüft. Nutzeroriginale nicht erneut angezeigt.
- [x] Nutzer21:54:42: kleine Häkchen für Bestpreisgarantie und Kostenlos stornierbar. Offizielle Seite frisch gelesen: Bestpreisgarantie bestätigt; pauschale kostenlose Stornierung widerspricht konkreter FAQ mit100%Ticket-Stornokosten abBuchung. Nutzer informiert, Wahl zwischen transparenter Stornierungsinfo und ausschließlich Bestpreisgarantie angefragt; noch keine pauschale kostenlose Ticketstornierung versprochen. Bestätigte Bestpreisgarantie als kleine Info mit Häkchen oberhalb CTA ergänzt.
- [x] Nutzer21:56:39 autorisiert natives Travelcircus-Logo mit Click https://www.awin1.com/cread.php?s=4803309&v=9151&q=319940&r=2865727 und Impression https://www.awin1.com/cshow.php?s=4803309&v=9151&q=319940&r=2865727. Neue s4803309/v9151/q319940/r2865727 exklusiv am Anbieterlogo; Haupt-Angebots-CTA behält exakten bisherigen KDL-Deeplink. Original rotes Logo-JPEG1818×519 ohne Manipulation im CDN NFyuZHcQZdnHEeat.jpg bytegleich gesichert, weißer Untergrund,150pxDarstellungsbreite,keinCrop. Separates natives Logo im unteren Anbieterbereich beider Boxen; keine Umstellung anderer Partnerlogos.
- [x] SichtbaresLogo immer verfügbar; nativecshow-Impression ausschließlich nach consent.affiliateTracking===true über unveränderte bestehende AffiliateImpressionPixel-Komponente. NoJS-Prerender ohneLogo-Impression. Keine neuen Skripte/Converter/ConsentContextänderung/Ticketfallback/Klicktracker. Buildgate zusätzlichumexakteLogo-Kennungen,1818×519OriginalformatundConsent-Pflicht ergänzt; bestehendeGuardsnichtabgeschaltet. DreiLogo-Regressionenneu; notwendigeAnchoranzahl1→2undQA-SelektorFoto/Logo/Impression gezielt angepasst.
- [x] Nutzer22:01:45 entscheidet ausdrücklich weglassen: keinerlei Stornierungshinweis integriert; nur bestätigte Bestpreisgarantie mit kleinem Häkchen.
- [x] Finale139Testdateien1083Tests,TypeScript,ProductionBuildmitallenbestehendenundzusätzlichenAffiliate-/Bild-/46SEO-/Sitemap-Gates,diffcheckPASS. VorschauundProduktion jeKDL/Hamburg393/1440vollständiges16:9Foto,OriginalLogo1818×519geladenohneCrop,exaktezweiLinks119145del5LeistungenBestpreisgarantieSlotsStagebanner,MJ/BerlinBestandskontrollenPASS. Je8LogoConsentfälle3931440KDLHamburgfalse/true:0/1ausschließlichlokalabgefangeneImpression,keineAffiliateTestklicks. BeidefinalenBoxaufnahmenvisuellabgenommen.9zentraleDateieninklbeiderEinbauorte,data,Home,Header,Consent,AffiliateSafety,Analytics,indexbytegleich9e05b3c7.
- [x] GeprüfterStandbereitfürCheckpointundbestehendenGitHub-main/Cloudflare-Veröffentlichungsweg;frischeLive-Abnahmeanschließend. Rollback9e05b3c714d4619aabaad141a1a5dbb4c241e2c2. AlteoffeneGerätegeste/ZIZausdrücklichunverändertundaußerhalbAuftrag.

## 27.11.2026 22:02/22:03 – Finale Hinweise und KDL-Reihenfolge
- [x] Neueste Nutzerweisung22:02:14: auch Bestpreisgarantie nicht nennen. Garantiezeile/Häkchen vollständig aus gemeinsamer KDL-/Hamburg-Box entfernt; weder Garantie- noch Stornierungshinweise, Regression auf Abwesenheit beider Texte ergänzt. Zwischencheckpoint5d49d85d dadurch überholt; noch keine finale Live-Behauptung für diesen Zwischenstand.
- [x] Nutzer22:03:44: Reisebox unter Galerie über FAQ, Anzeige an Stelle bisheriger Box. Ausschließlich KDL: gemeinsamer Boxrenderer im after-gallery-Slot direkt nach Live-Momente, bestehende quadratische Stage-Anzeige26180460 in after-faq-Slot an ehemaligen Boxplatz. Keine Änderung von Konfiguration, GruppenIDs, Clicklinks, Originalbildern, Pixelhandlern oder Consent der Stagekampagnen;26180470 bleibt im oberen Fließtext. Filter für genau26180460 ausschließlich wenn KDL-Reiseangebot existiert; alleanderenShows unverändert.
- [x] Initiales KDL-HTML rendert gemeinsame Reisebox vor FAQ; Stadtseitenrenderer einschließlich Hamburg unverändert. Hamburg-Box bleibt nach Programm. Bestehender Galerie-Reihenfolgetest nurneuerFiltertoken, zusätzliche KDL-spezifische Quellenassertionen und Browserprüfung Galerie→Box→FAQ→StageAnzeige, ohne Abschaltung von Tests/Gates.
- [x] Finale139Testdateien1083Tests/TypeScript/ProductionBuildalleAffiliateBild46SEOSitemapGates/diffPASS. VorschauundgebauterStandKDL/Hamburg3931440FotoLogoMaße/exaktebeideAwinLinks119145del5Leistungen/keineGarantieStorno/korrekteKDLReihenfolge/MJBerlinKontrollenPASS;8LogoConsentfälleamgebautenEndstand0/1lokalabgefangeneImpressionPASS,keineAffiliate-Testklicks. InitialesKDLHTMLBoxvorFAQ/HamburgPositionPASS. SeparaterRead-onlyDiffauditgegen5d49d85dKDL-onlySwapundalleAffiliate-/Stage-/Consent-/Converter-/DatenpfadeunverändertPASS. AlleanderenShows/HamburgRendererbytegleich,StageCreativeHashguardweiteraktiv. GeprüfteEndfassungbereitfürneuenCheckpointundbestehendenGitHubmainCloudflareWeg;frischeLiveprüfungfolgt. AlteoffeneZIZ/GerätegestenichtTeilAuftragunverändert.

## 27.11.2026 22:22 – MJ-Reisebox und goldfarbene Streichpreise
- [x] MJ-only-Reisebox mit Nutzerfoto1080×720imOriginal3:2,WebP92ohneCropStretchZoomGenerierung/CDNFifwZuZminvUpnAF.webp,FotocreditMorrisMacMatzen. Original/WebP/ManifestSHA256außerhalbRepo gesichert,Nutzeranhangnichterneutvisuellgeöffnet.
- [x] ExakterfreigegebenerAwinCTAawinmid9151/awinaffid2865727/uedmichael-jackson-musical-hamburg.109,00proPerson/139,00del/NurfürkurzeZeit/fünfexakteLeistungen.109+Leistungenoffiziellbestätigt,139Nutzerangabe. KeineGarantie/Storno/Rabattprozente/erfundenenFristen. TitelHotelTicketbenefitundAriajetztshowabhängig,alteKDLStringsidentisch.
- [x] Nutzer22:23:14/22:23:22: alleReisebox-StreichpreiseinvorhandenemGelbGoldtext-gold: MJ139undKDL145inklHamburg. AlleanderenKDLFelder/PositionenundHamburgKDL-onlyBoxunverändert.
- [x] Vorabklarangekündigt: bestehendeMJBanner/Ticketlinksbleibenerhalten;neuerCTAohneFallbackConverterKlicktrackerConsentSperre. BestehendesautorisiertesnativeTravelcircusLogoOriginalJPEG1818×519/Clicks4803309v9151q319940r2865727,visiblealways/ImpressionnuraffiliateTrackingtrue viaunveränderterBestandskomponente. KeineTrackingConsentConverterAnalyticsänderung. Rollback387f6046e8a695431314f4785d1e646736f01d63.
- [x] MJBoxim bestehendenafter-gallery-BereichvorFAQ;alleStageMJ26180462/26180466undAovo26068482mitConfigClickPixelHandlerPositionunverändert. KDL26180460RelocationjetztexplizitnurKDL. NoJSsharedgetOfferRendererautomatischMJvorFAQohneImpression;keinePrerender-/CityDetailänderung.
- [x] AchtneueMJTestsundgezielteKDLscope/goldErweiterung. AffiliategatebeideOffersaufEXACTlinks/approvedDestination/PublicWebPOriginalmaßeerweitert,übrigeGuardsunverändertaktiv.33fokussierteTests/TypeScriptPASS;Testfixture-IDArrayreihenfolgeundTSsyntaxgezieltkorrigiert,keinnativerBannerfix.
- [x] MJ-Abschluss: Gesamttests/Produktionsbuild/BrowsersichtMJ,KDL,Hamburg393/1440mitOriginalbildernBannerLinksGoldpreisenLogoConsentundvisuelleEndabnahme.
- [x] MJ-Veröffentlichung: geprüfterCheckpoint/bestehenderGitHub-mainCloudflareWeg/frischeöffentlicheEndprüfung. KeineanderenShowsStadtboxenHotelprogrammeausgerollt,TARZANdeaktiviert,alteunbestätigteZIZ/iPhoneGesteweiteraußerhalbAuftragunverändert.

## 27.11.2026 22:26 – Eiskönigin-Reisebox Stuttgart
- [x] Nutzerfreigabe zusätzlichEiskönigin mitexaktemAwinDeeplinkawinmid9151/awinaffid2865727/ued eiskoenigin-das-musical;109,00proPerson/135,00golddel/NurfürkurzeZeit. BeidePreiseundvierexakteLeistungenfrischaufTravelcircusbestätigt. PremiumHotelinStuttgart/Frühstück/EisköniginEintrittskartenStuttgart/HotelExtras;keinHamburgerSchiffShuttle,includesShuttlefalse. KDL/MJweiterfünfLeistungenunverändert.
- [x] NutzerTheaterfotoWebPOriginal2048×1155→1920×1083WebP92ohneCropStretchGeneration,CDNqbxITJacXQfeQODd.webp. Original/WebP/ManifestSHA256außerhalbRepo;keineerneuteAnhangsansicht. Fotografnichtbekannt/keineCreditmetadaten: neutraleCaptionStageApolloTheaterStuttgartstattfalscherZuschreibung.
- [x] Eiskönigin-onlyDetailbox ID eiskoenigin/Route die-eiskoenigin imbestehendenafterGalleryBereichvorFAQ. AlleStagebanner26185658/26185656/Ticket-/Click-/Impression-/Consent-/Converterpfadekomplettunverändert. KeineStuttgartStadtbox,keineanderenShowsaktiviert. SharedLogo/Gatingunverändert;KeineGarantieStorno,alleTravelcircusStreichpreisenutzerseitiggold.
- [x] SechsneueEisköniginRegressionen,Scope/GatepräziseaufdrittesfreigegebenesAngeboterweitert. KeinTest/Gateabgeschaltet. FinaleMJ/Eiskönigin/KDL/HamburgAbnahmeschließtdiesekombinierteFassungein;ZwischenbuildMJ-onlynichtalsEndfassungliefern.

## 27.11.2026 22:32 – Prada-Reisebox Hamburg
- [x] Nutzerfreigabe Teufel trägt Prada: exakter Awin-Deeplink awinmid9151/awinaffid2865727/ued der-teufel-traegt-prada-das-musical; 99,00 pro Person, Streichpreis 141,00 (gold, Nutzerangabe, offizielle Seite zeigt nur 99,00), Nur für kurze Zeit. Genau vier Leistungen, kein Schiff-Shuttle (includesShuttle false); offizielle Seite bestätigt 99,00 und alle vier Leistungen.
- [x] Nutzer-Keyvisual 460x259 (16:9) im Original als WebP 92 ohne Crop/Stretch, CDN snEmxoUBkwaUZWFI.webp, Credit neutral Key Visual; Original/WebP/Manifest SHA256 in webdev-static-assets/prada-travelcircus-2026-11-27. Quellbild klein: auf Desktop leicht weich, Hochauflösung kann nachgereicht werden.
- [x] Prada-only Detailbox vor FAQ; Stage-Banner 26185640/26185638 unverändert; Gate, Scope-Test und vier neue Prada-Tests; Browser-QA 393/1440 Consent false/true PASS.


## 27.11.2026 22:40 – &Julia-Reisebox Stuttgart
- [x] Nutzerfreigabe &Julia: exakter Awin-Deeplink awinmid9151/awinaffid2865727/ued und-julia-das-musical; 99,00 pro Person, Streichpreis 119,00 (gold, Nutzerangabe, offizielle Seite zeigt nur 99,00), Nur für kurze Zeit. Vier Leistungen Stuttgart/Stage Palladium, kein Schiff-Shuttle; offizielle Seite bestätigt 99,00 und alle Leistungen.
- [x] Nutzerfoto Stage Palladium 2048×1536 (4:3) → 1707×1280 WebP 92 ohne Crop/Stretch, CDN FWidVGVMJAlHrXZX.webp, Credit neutral (kein Fotograf bekannt); Original/WebP/Manifest in webdev-static-assets/julia-travelcircus-2026-11-27.
- [x] Box vor FAQ auf /musical/und-julia; Stage-Banner 26185666/26185664 unverändert; Gate, Scope-Test, vier Julia-Tests; Browser-QA 393/1440 Consent false/true PASS.

## Travelcircus-Boxen Nachtrag 27.11.2026 (22:48-23:12)
- [x] TINA (109/143 Nutzerangabe), ZIZ (109/140), TDV Stuttgart (109/120, Foto komprimiert 121 -> 85 KB, 1440x812 WebP), Salon Rosie Berlin (119/145, Hochformat 1033x1280 mit Höhenbegrenzung, ohne Crop)
- [x] ZIZ: "Weitere Extras" nur einmal. ZIZ-Deeplink/Rosie-Deeplink exakt nach Awin-Muster; ZIZ-Stuttgart-Terminbox unverändert (Nutzer: so lassen)
- [x] Headlines MJ, Eiskönigin, &Julia: "inkl. Übernachtung im Premium Hotel"
- [x] Prada-Keyvisual 1920x1080 statt 460x259
- [x] Nutzerauftrag 23:02: Aovo (alter Ticket-&-Hotel-Banner MJ 26068482) entfernt; das 300x250-Stage-Banner steht bei allen Show-Seiten mit Box an der Stelle nach der FAQ (nicht nur KDL). Native Stage-Banner sonst unverändert.
- [x] tsc, 1121 Tests, Build inkl. Gates, Browser-QA 393/1440 Consent false/true
- [x] WSAL-Travelcircus-Box (89,00 / Streichpreis 115,00 = Nutzerangabe), 3 Leistungen laut offizieller Seite, Hochformatfoto ohne Crop, Deeplink ued=wir-sind-am-leben-das-berlin-musical
- [x] (erledigt d2e9b9bb, hideExtras) Rosie: Nutzer nannte 3 Leistungen, Box zeigt zusätzlich "Weitere Extras" (offizielle Seite) – bei Bedarf entfernen

## News-Rubrik (Nutzerfreigabe 28.11.2026 01:23)
- [x] Datenmodul client/src/lib/news.ts (Pflege: Nutzer schickt Texte, Agent trägt ein; kein Admin-Editor)
- [x] /news Landingpage mit Filter Show/Stadt, /news/:slug mit Breadcrumb, Datum, Quelle, Ticket-CTA zur Showseite
- [x] Header-Menüpunkt "News" (Desktop/mobil), Links ohne Anker navigieren normal
- [x] Detailseiten: "Neuigkeiten zu [Show]" nach Tickets-Section, vor Quotes/Galerie; Fallback neueste allgemeine News
- [x] Startseite: 3 neueste News unter Top-Musicals
- [x] NoJS-Prerender (NewsArticle-/ItemList-Schema), Sitemap (Build + Server), Express-/Cloudflare-Routen, SEO-Gate
- [x] Startbestand: 3 Meldungen nur aus verifizierten Datenbestandsfakten (ZIZ Stuttgart, DKL-Tour, Dracula-Tour)
- [x] Nutzer 28.11.2026 01:50: Städtefilter in News entfernt (nur Show-Filter); Quellen nur als Text, keine Links (React + NoJS), Feld sourceUrl entfernt

## 28.11.2026 02:04–02:08 Startseiten-Artworks Phantom, Moulin Rouge, Starlight Express
- [x] Phantom: Nutzer-KV 1200×628 JPG 287 KB -> 800×419 WebP q85 76 KB (aTKqAeutTXsmNBmb.webp), ohne Crop
- [x] Moulin Rouge: Nutzer-Logo 1920×701 PNG 976 KB -> 1280×800 WebP 74 KB, Logo unverkürzt zentriert auf Original-Schwarz (QmjrNGYBmOnuvRUG.webp)
- [x] Starlight Express: Nutzer-KV 2048×1478 WebP 184 KB -> 1000×722 WebP q85 89 KB (zVqhIulNxEZYRBuA.webp)
- [x] Nur homepageArtworkImage/-ObjectPosition in data.ts, Detailseiten unverändert; Guards (data.ts-Hash, Musical-Hashes, Artwork-Liste) mit Freigabe aktualisiert
- [x] 1137 Tests, tsc, Build/Gates, Screenshots 393/1440 PASS
- [x] 02:16 Der kleine Lord (1920×1080 JPG 2,2 MB -> 1000×562 WebP 65 KB, Ausschnitt 70%) und Dracula (2048×1128 -> 1000×551 WebP 43 KB, rechts) auf Startseitenkarten
- [x] 02:19 Drei Haselnüsse (44 KB), Rapunzel (57 KB), Fack Ju Göhte (2,9 MB -> 900×506 WebP 115 KB) auf Startseitenkarten, Ausschnitt rechts, Logos vollständig
- [x] Guards mit Freigabe aktualisiert, 1137 Tests, tsc, Build, Screenshots 393/1440 PASS
- [x] 02:27 Aschenbrödel-Headerfoto Top 1 komprimiert (2048×1365 224 KB -> 1600×1066 WebP 159 KB, statt bisher 259 KB), Hero mobil/desktop geprüft
- [x] 02:29/02:30 Detailseiten zeigen nur News zur Show; ohne passende Meldung entfällt der Bereich (kein Fallback). Geprüft: Dracula/DKL/ZIZ mit, MJ/Aschenbrödel ohne
- [x] 29.11.2026 00:27 Städteseiten IMMER zuerst Stage-Entertainment-Shows in Startseitenreihenfolge, danach übrige Shows in Startseitenreihenfolge (sortCityMusicals in getActiveMusicalsByCity, wirkt auf React, NoJS-Prerender, ItemList-Schema). Regressionstest für alle Städte.
- [x] 29.11.2026 News-Seite: klein 'Backstage-Ticker', groß 'Was gerade auf den Bühnen passiert' (auch Teaser-Eyebrow)

- [x] 30.11.2026: Spielorte & Termine auf Stage-Ticket-Detailseiten: zusätzlicher goldumrandeter Button „Ticket + Premium-Hotel“ direkt unter Tickets sichern mit exaktem bestehenden Travelcircus-Awin-Deeplink. 10 gespeicherte Angebote inkl. Salon Rosie, nur passende Show-ID/Stadt; ZIZ nur Hamburg. Ticketlinks/Callbacks, Reiseboxen/Banner, Preise/Tourdaten, Consent/Converter unverändert. 1177 Tests, Typencheck, Produktionsbuild/Gates PASS. Browser-QA alle 10 Shows sowie negative Kontrollen und ZIZ-Stuttgart-Filter bei 320/393/1440: exakte Links, gleiche Buttonbreiten, 44px Touchziele, kein CTA-Overflow/JS-Fehler; Screenshots visuell geprüft, keine echten Affiliate-Testklicks.

## 07.12.2026 – Testweise kompakter Startseiten-Header
- [x] Sichtbaren Beschreibungsabsatz einschließlich „Licht aus, Magie an!“ auf Nutzerwunsch entfernt; dynamische Musical-/Städteanzahl und sechs Erlebnisbuttons unverändert erhalten.
- [x] Abgelehnte Testheadlines vollständig zurückgenommen; bisherige sichtbare Headline bleibt bis zur neuen Auswahl vorerst bestehen. Kein automatischer Wechsel und keine Veröffentlichung.
- [x] Google-Titel, Meta-Description, initiales NoJS-SEO-HTML und Validator, Headernavigation, Bild/Verlauf/Abstände, Daten und Affiliate-/Consent-/Converterpfade bytegleich zum vorherigen Stand. Nur Home.tsx und zugehörige Regressionen geändert.
- [x] 155 Testdateien / 1232 Tests, TypeScript, Produktionsbuild einschließlich Affiliate-/Bild-/SEO-Gates und diff --check PASS. Build nutzte bei vorübergehend unerreichbarem Sheet den bestehenden Fallback; Preisquellen/Preislogik unverändert.
- [x] Geschützte Chromium-QA bei 320/393/1440: Teaser entfernt, Zahlen 21/97, sechs sichtbare Erlebnisbuttons mit mindestens 44px Höhe, keine Überläufe/JS-Fehler, Reloadposition stabil und Blockbuster-Auswahl funktionsfähig; Mobil-/Desktop-Screenshots visuell geprüft. Keine Partnerklicks oder Veröffentlichung.

## 07.12.2026 07:52/07:53 – Finale Nutzerheadline und Top-Musical-Subline
- [x] Sichtbare H1 exakt „Entdecke die schönsten Musicals und finde dein nächstes Highlight“, vorhandene weiße/goldene Gestaltung, Zahlen und Erlebnisbuttons erhalten. Header-Beschreibung bleibt entfernt.
- [x] Direkt unter Top Musical-Empfehlungen kleine goldene Subline exakt „Entdecke Musicals, die dein Herz berühren“, h2 mb-2 / Subline mb-10 text-sm md:text-base text-gold. Keine weiteren Bereiche verändert.
- [x] Google-Titel und Meta-Description ausdrücklich unverändert; über drei Browseransichten mit Vorherstand exakt verglichen. Initiales NoJS-SEO-HTML und Validator sowie Daten/Affiliate/Consent/Converter unverändert. Nur Home-Guardhash für freigegebene Änderungen aktualisiert.
- [x] Final 155 Dateien/1233 Tests, TypeScript, Build einschließlich Affiliate-/Bild-/SEO-Gates und diff --check PASS. Chromium-QA 320/393/1440: exakte H1/Subline, Zahlen und sechs Erlebnisbuttons, kein Overflow/JS-Fehler, Reloadposition stabil, Kategorie funktioniert; Mobil-/Desktop-Endfassung visuell geprüft. Nur Vorschau, keine Veröffentlichung.

## 07.12.2026 08:25–08:26 – Präzisierte Textanordnung
- [x] H1 im Header exakt „Musicals, die dein Herz berühren“, Herz berühren im bestehenden Goldverlauf. Zahlen und Erlebnisbuttons erhalten, Beschreibung bleibt entfernt.
- [x] Nutzerkorrektur 08:26: H2 „Top Musical-Empfehlungen“ bleibt unverändert. Satz darunter klein in Gold exakt „Entdecke die schönsten Musicals und finde dein nächstes Highlight“. Keine zweite neue H2, keine doppelte bisherige Subline.
- [x] Nur freigegebene Home-Texte und zugehörige Regressionen/Schutzhash geändert. Google-Titel und Meta-Description in drei Browseransichten exakt unverändert, initiales NoJS-HTML/Validator und Daten/Consent/Converter/Affiliate-Pfade bytegleich.
- [x] 155 Testdateien/1233 Tests, TypeScript, Build/Affiliate-/Bild-/SEO-Gates und diff --check PASS. Chromium 320/393/1440: H1/H2/goldene Subline korrekt, Zahlen/6 Erlebnisbuttons und Kategorie erhalten, kein Overflow/JS-Fehler, Reload stabil. Endfassung mobil/desktop visuell geprüft. Nur Vorschau, keine Veröffentlichung.

## 07.12.2026 08:34 – Erwartungsbox über News
- [x] Bestehende Section „Was dich bei We Love Musicals erwartet:“ direkt nach den Top-Musicals und vor dem News-Teaser platziert. Bestehende Boxgestaltung, weiße Schrift und vier bisherige Nutzenpunkte erhalten.
- [x] Fünften Listenpunkt „News aus der Musical-Landschaft“ ergänzt. Drei Newsartikel, News-Überschrift/Links und übrige Startseitenbereiche unverändert.
- [x] Reihenfolge-/Listenregressionen aktualisiert, Hero-Copy-Test auf Featured-Bereich begrenzt; ausschließlich autorisierten Home-Guardhash angepasst. Google-Titel/Meta-Description, initiales NoJS-HTML/SEO-Validator, Daten/Preise/Bilder und Affiliate-/Consent-/Converterpfade unverändert.
- [x] Final 155 Testdateien/1233 Tests, TypeScript, Produktionsbuild einschließlich Affiliate-/Bild-/SEO-Gates sowie diff --check PASS. Abgesicherte Chromium-QA 320/393/1440: Box direkt vor News, fünf weiße Listenpunkte, drei Newsartikel, Metadaten exakt unverändert, keine Überläufe/JS-Fehler; 393/1440 visuell geprüft. Keine Partnerklicks. Vorschau/Checkpoint, keine Veröffentlichung. Baseline/Rollback 805b4141. Historische offene Bestätigungsthemen bleiben außerhalb dieses Auftrags.

## Startseite – Top-Show-Fotoslider und Erlebniswelt-Navigation (10.12.2026)
- [x] Generischen Hero mit H1 und Musical-/Städtezahlen durch elf einzeln dargestellte Top-Show-Header ersetzen: König der Löwen, MJ, Prada, Starlight Express, Moulin Rouge, Phantom der Oper, Eiskönigin, Zurück in die Zukunft, Tanz der Vampire, Weihnachten mit Bibi & Tina, & Julia.
- [x] Vorhandene Detailheader-Fotos, Showfarben/Verläufe, Erlebniswelttags, Titel und tatsächliche Städte/Theater unverändert wiederverwenden; Foto und Titel führen auf die jeweilige interne Detailseite, ohne Partnerklick oder aktive Standortabfrage.
- [x] Automatischen 5-Sekunden-Wechsel, Endlosschleife, Vor/Zurück, Position, Pause/Fortsetzen und Wischbedienung integrieren; Hover, Fokus, verborgenes Fenster, Offscreen und reduzierte Bewegung pausieren. Erstes Foto priorisieren, nächstes vorladen, stabile Hero-Höhe und sichere showeigene Bildfallbacks erhalten.
- [x] Exakten früheren Beschreibungstext aus f9e06c07 unter der unveränderten H2 „Top Musical-Empfehlungen“ wiederherstellen; Abschluss „Licht aus, Magie an!“ gold.
- [x] Darunter sechs horizontal schiebbare Erlebnisweltbuttons in unveränderter Reihenfolge integrieren; mobil zwei vollständige Buttons plus halber dritter, links Blockbuster, am Ende Drama & Komödie; mindestens 52px Höhe, Tastatur-/Touchbedienung, aktive Goldkontur.
- [x] Erlebniswelteinstiege nach dem React-Commit direkt am unbewegten ersten Keyvisual ausrichten, nicht am Filter; Preisnachladung, geteilte Kategorie-URLs, Wiederholung, schnelle Wechsel und Back/Forward absichern. Native History-Scrollrestoration nur während Kategorie-Ankerreisen übernehmen; neutrales Zurück setzt auf Hero und stellt danach das native Verhalten wieder her. Keine neue Scrollkorrektur beim initialen Laden/Reload.
- [x] Finale Technikprüfung: 159 Testdateien / 1273 Tests, TypeScript, Production-Build mit Affiliate-/Bild-/SEO-Gates für 50 Routen und Whitespace-/Schutzdiff PASS. Nur freigegebenen Home-Hash und gezielt veraltete Hero-/Sale-Platzierungserwartungen aktualisieren.
- [x] Geschützte Chromium-QA bei 320/393/1440px: alle elf Fotos/Titel/Tags/Spielorte/Links, Reload/Schleife, mobile 2,5-Button-Geometrie, Tastatur, ursprünglicher Text, direkte Kategorieanker und Filter-Erreichbarkeit PASS; Echtzeitwechsel ca. 5,02s, Pause/Fortsetzen/Hover/Fokus/Offscreen PASS. Elf mobile und elf Desktop-Header visuell geprüft. Keine Affiliate-Testklicks, Nicht-GET-/Partner-/Trackingrequests in der QA blockiert.
- [x] Google-Titel/Meta-Description, initiales NoJS-HTML, data.ts, Detailseiten, Headernavigation, Farben/CSS, Preise, Reiseangebote, Consent und Linkconverter unverändert bewahren; TARZAN deaktiviert lassen. Erwartungsbox direkt über News mit fünf weißen Punkten und übrige Startseitenbereiche erhalten.
- [x] Als Vorschau sichern, keine Veröffentlichung im Rahmen dieses Auftrags. Historische offene ZIZ-Zuordnung und echte iPhone-Pull-to-Refresh-Bestätigung bleiben außerhalb dieses Auftrags offen. Baseline/Rollback: 5d02f0a9.

## 10.–11.12.2026 – Finaler Startslider und Galeriebildvorschläge
- [x] Obere rechte Bedienleiste einschließlich Pause/Fortsetzen und Counter entfernt. Zwei transparente seitliche Pfeile mit Hoverfarben behalten; Desktop elf flache anklickbare Positionsstriche unten mittig, mobil ausschließlich Pfeile und keine sichtbaren/zugänglichen Positionsstriche.
- [x] Alle elf Shows, Reihenfolge und 5000ms-Wechsel erhalten. Hover, sichtbarer Tastaturfokus, Hidden, Offscreen und Reduced Motion pausieren weiterhin; Zeiger-/Touchklicks verursachen keine dauerhafte Fokus-Pause. Foto-Vorladung und showeigene Fallbacks erhalten.
- [x] Nutzerfreigabe 11.12.: Erlebniswelt-Tags aus dem Startslider entfernt; nur großer weißer Musicaltitel und kleine weiße Stadt-/Theaterzeile. Titel mobil 30px, ab md fließend clamp(56px, 5.2vw, 104px) mit natürlichem Zeilenumbruch. Separate weiche dunkle Transparenz hinter dem Text ohne Kasten, Bildfilter oder zusätzliche Klickfläche. Erlebniswelt-Navigation darunter vollständig erhalten.
- [x] KDL-Startslider mit Rafiki aus der bestehenden Galerie und ausdrücklich weißer Headline. KDL-Detailheader mit Galerie-Foto 7 „Schattenland“ samt Bildnachweis. In data.ts nur KDL heroImage/heroImageAlt geändert; keine anderen Showbilder umgestellt.
- [x] Große Desktops ab 1280px: höhere, auf sichtbare Browserhöhe begrenzte Header und spätere Farbverläufe; zentrierte Motive, KDL-Detailfoto kopfschonend bei center 15%, Rafiki bei 65% top. Mobile Höhengestaltung, Fixheader-Abstände und Detailseiten-JSX unverändert.
- [x] Erlebnisweltbuttons auf Desktop links am H2 ausgerichtet und links beschriftet; mobil unverändert zwei vollständige Buttons plus halber dritter. Sechs Kategorien und direkter Einstieg am ersten Keyvisual statt Filter erhalten.
- [x] Zehn weitere Detailheaderalternativen mit zehn dedizierten Auswahlagenten aus vorhandenen Galerien ausgewählt und separat als Bildvorschlagsdatei dokumentiert: neun Galeriefotos, bei Tanz der Vampire mangels Galerie vorhandenes Artwork empfohlen. Diese zehn übrigen Detailheader sind ausdrücklich noch nicht umgestellt.
- [x] Final 160 Testdateien / 1282 Tests, TypeScript, Produktionsbuild einschließlich Affiliate-/Bild-/SEO-Gates für 50 Routen und git diff --check PASS. Bestehende Chunkgrößenwarnung nicht blockierend.
- [x] Geschützte Chromium-QA: 61 Geometrie-/Touchfälle bei 320/393/1440/1920/2560px, 40 Sliderbedienungsfälle und 33 Kategorieankerfälle PASS. Große Titel, weiße Schrift, fehlende Tags, dunkle Transparenz, wirksame Desktophöhe, Pfeile ohne Textüberlagerung, Desktopstriche/Mobilausblendung, KDL-Foto 7, Links-/Touchbedienung und linksbündige Navigation abgesichert. Fünf-Sekunden-Wechsel, Reload, Schleife, Tastatur, Fokus/Hover/Offscreen, interne Detailnavigation und unveränderte Metadaten erhalten; finale KDL-/Moulin-Desktopansichten und KDL-Mobilansicht visuell geprüft.
- [x] Home.tsx, MusicalDetail.tsx, Headernavigation, Google-Titel/Meta-Description, initiales NoJS-HTML, Reiseangebote, Affiliate-/Consent-/Converterpfade, Preise, Tourtermine, Server/Skripte und Datenbank unverändert. Keine Partnerklicks; in QA Partner-/Trackingrequests und Nicht-GET blockiert. TARZAN überall deaktiviert. Nur passende KDL-Schutzhashes aktualisiert; neue Desktopregeln separat getestet und unveränderte Basis-CSS-Regeln weiter exakt geschützt.
- [x] Finalen Checkpoint auf Baseline 56e86c0b sichern; Veröffentlichung folgt der bestehenden aktivierten Auto-Publish-Einstellung. Historische offene ZIZ-Zuordnung und echte iPhone-Pull-to-Refresh-Bestätigung unverändert außerhalb dieses Auftrags lassen.

## 11.12.2026 – Unverdeckte Startslider-Fotos und zentrierte Erlebniswelt-Schrift
- [x] Auf Nutzerwunsch flächige dunkle Texttransparenz im Startslider vollständig entfernt. Nur das Startslider-Overlay ersetzt: transparente Fotofläche bis 94%, danach schmaler weicher neutraler Übergang zum Seitenhintergrund. Keine breiten Showfarbverläufe mehr im Startslider; keine Bildfilter oder Fotoänderungen.
- [x] Große weiße responsive Titel und kleine Stadt-/Theaterzeile erhalten. Lesbarkeit nur mit textbezogenem Schatten unterstützt, ohne die Fotos erneut abzudunkeln. Elf Shows, Reihenfolge, Bildausschnitte, Hero-Höhen, Pfeile, Desktopstriche und 5000ms-Wechsel unverändert.
- [x] Nutzerpräzisierung 00:21: Beschriftungen aller sechs Erlebnisweltbuttons mobil und Desktop zentriert. Nur md:justify-start/md:text-left aus den Buttons entfernt; die ganze Desktop-Reihe beginnt weiterhin links am Top-H2, mobil bleiben zwei volle Buttons plus halber dritter und direkte Keyvisualanker erhalten.
- [x] Final 160 Testdateien / 1283 Tests, TypeScript, Produktionsbuild einschließlich Affiliate-/Bild-/SEO-Gates für 50 Routen und git diff --check PASS. 61 geschützte Chromium-Geometrie-/Touchfälle bei 320/393/1440/1920/2560px PASS: alle elf Fotos ohne Scrim/Bildfilter, tatsächlich wirksamer sechsprozentiger Fade, weiße Titel/Textschatten, Pfeile ohne Textüberlagerung, mittige Beschriftungen aller sechs Buttons, linke Desktop-Reihe, mobile Strichausblendung und echter Touch-Autoplaywechsel geprüft. Alle elf Fotos bei 393/1920px und Desktop-Buttons visuell geprüft.
- [x] Alle übrigen CSS-Regeln inklusive Detailseiten-Verläufe exakt bytegleich nach Entfernung der ungenutzten Scrim-Regel. Home.tsx, MusicalDetail.tsx, Header, Daten, Google-Metadaten, Reiseangebote und sämtliche Partner-/Consent-/Converterpfade unverändert. TARZAN bleibt deaktiviert. Keine Partnerklicks; Tracking-/Affiliate-Requests und Nicht-GET in QA blockiert.
- [x] Neue Version auf Baseline/Rollback 527f0942 sichern; Veröffentlichung folgt bestehendem Auto-Publish. Historische offene ZIZ-Zuordnung und echte iPhone-Pull-to-Refresh-Bestätigung bleiben unverändert außerhalb des Auftrags.

## 11.12.2026 – Harte Slider-Unterkante, bessere Desktop-Crops und hochauflösender Rafiki
- [x] Letzte Nutzerpräzisierung 00:30 umgesetzt: harte Startslider-Unterkante wie gewünscht, vollständig ohne unteren Verlauf oder flächige Transparenz. Nur Startslider-Overlay auf background:none gesetzt; bestehende Detailseiten-Verläufe unverändert.
- [x] Rafiki-Auflösung geprüft: bisherige Startslider-Galeriedatei 676 × 496 Pixel, geliefertes neues WebP 2048 × 1365 Pixel, JPG 1980 × 1320 Pixel. Geliefertes WebP unverändert außerhalb des Projekts gesichert und über manus-upload-file --webdev hochgeladen; Bildpfad in Vorschau und lokal als image/webp mit 2048 × 1365 Pixeln geprüft. Nur KDL-Startslider verwendet die neue Datei über HOME_KDL_RAFIKI_PHOTO, data.ts und Detailgalerie samt Galerie-Foto 7 bleiben unverändert.
- [x] Neue Rafiki-Komposition: mobil rechts/oben, große Desktops mittig/60%, damit Gesicht und Sonne erkennbar bleiben. Ausschließlich Startslider ab 768px: Eiskönigin center top für vollständige Köpfe, Bibi & Tina center bottom für das Ensemble statt abgeschnittener unterer Bühnenpartie. Sonstige Showfotos, Bildhöhen, Abstände und mobile Eiskönigin-/Bibi-Crops unverändert.
- [x] Nutzerwunsch ohne Schrift-Schatten umgesetzt: KDL-Titel und Stadt-/Theaterzeile ohne text-shadow. Der kleine Lord explizit aus zukünftiger Startslider-Schattendarstellung ausgeschlossen; dessen aktuelle Detailseite bleibt ebenfalls schattenlos und unverändert. Große weiße Titel, zentrierte Erlebniswelt-Buttonschrift, linke Desktop-Reihe, sechs direkte Kategorieanker, elf Shows/Reihenfolge und 5000ms erhalten.
- [x] Final 160 Testdateien / 1284 Tests, TypeScript, Produktionsbuild mit Affiliate-/Bild-/SEO-Gates für 50 Routen und git diff --check PASS. 61 geschützte Chromium-Geometrie-/Touchfälle bei 320/393/1440/1920/2560px PASS: alle elf Shows ohne Scrim/Bildfilter/Gradient, neue KDL-Quelle mit 2048 × 1365 Pixeln und ohne Titelschatten/Ortsschatten, tatsächlich wirksame drei Crop-Positionen, weiße Titel, Pfeile/Text ohne Überlagerung, mittige Erlebniswelt-Schrift und echter Touch-Autoplaywechsel geprüft. Der-kleine-Lord-Detailtitel bei 393/1920px auf fehlenden Schatten geprüft. KDL/Eiskönigin/Bibi 1920px, KDL mobil393 und Bibi2560 visuell geprüft.
- [x] Home.tsx, MusicalDetail.tsx, Header, data.ts, Google-Titel/Meta-Description, initiales NoJS-HTML, zentrierte Erlebnisweltbuttons, Reiseangebote, Preise/Tourdaten, Affiliate-/Consent-/Converterpfade unverändert. Keine Partnerklicks; Nicht-GET/Partner-/Trackingrequests in QA blockiert. TARZAN deaktiviert. Neuer Checkpoint auf Baseline/Rollback a00fb837; bestehendes Auto-Publish. Historische offene ZIZ-Zuordnung/echt-iPhone-Bestätigung außerhalb dieses Auftrags unverändert.

## 11.12.2026 – Gleiche elf Headerfotos, kompakte Startseite und sichere Artwork-Anker
- [x] Nutzer 00:35: identische Fotoquellen und Alttexte auf Start- und Detailseite bei allen elf Top-Shows. data.ts ausschließlich KDL heroImage/heroImageAlt auf das neue Rafiki-WebP 2048 × 1365 geändert; Galerie-Foto 7 und alle übrigen Daten unverändert. Gemeinsame KDL-/Eiskönigin-/Bibi-Crops statt unterschiedlicher Start-/Detailausschnitte. Startslider bleibt ohne Verlauf mit harter Unterkante, Detailseiten behalten Showfarb-Verlauf und bestehenden Titel-Fade-in.
- [x] Nutzer 00:40: Erwartungsbox und große News-Section aus der Startseite entfernt. Stattdessen schlanker Top-3-Backstage-Ticker direkt unter dem Startslider: drei bestehende Schlagzeilen, ohne Bilder/Teasertexte, mobil horizontal schiebbar, Desktop einzeilig angeordnet, sämtliche Links zu /news. Newsinhalte, Newsseite und Detailseiten-News unverändert.
- [x] Nutzer 00:41: Desktop-Navigation 16px, ab 1024px 18px, ebenso Desktop-Ticketbutton. Responsive Abstände und kein Textumbruch; zusätzlicher Desktop-Ticketbutton erst ab 1024px für ausreichenden Platz. Mobile Navigation, Links, Hoverfarben und Fixheaderhöhe unverändert.
- [x] Nutzer 00:44: Kategorie-Scrollziel anhand tatsächlicher untransformierter Artworkfläche bestimmen; vorhandene feste Filterleiste einschließlich Entry/Exit reservieren. Zweite Kartenreihe mit stabilen offsetTop-Werten statt Motion-Transforms erkennen, damit eine animierte erste Desktopreihe keine vorzeitige Leiste auslöst. Repeat/Rapid/History/Shared-URLs, Preisnachladung und Nutzerinteraktionsabbruch erhalten; keine globale Startup-/Reloadkorrektur.
- [x] Nutzer 00:48: Home-Textabstand 48px mobil / 56px ab md. Auf mobilen Detailseiten Einführungspadding 48px statt 24px, damit 56px zwischen Preis-CTA und Text bleiben; Desktop 64px und sonstiges Detail-JSX unverändert.
- [x] Nutzer 00:51: klickbare Ergebniszeile kurz „X passende Showtipps“, korrekte Einzahl „1 passender Showtipp“; ungefiltert „X weitere Musicals & Shows“, Gesamtkatalog „Alle X Musicals & Shows“. Hervorgehobene Zahl, ehrliche Auswahlzustände und Sprungfunktion erhalten.
- [x] Final 162 Testdateien / 1325 Tests, TypeScript, Build mit Affiliate-/Bild-/SEO-Gates für 50 Routen und git diff --check PASS. 24 Fotopaar-/Klickfälle mit 44 Fotoansichten 393/1920px PASS; sechs responsive Newsticker-/Navigationsfälle 320/393/768/1024/1440/1920px PASS; 44 sichere Artwork-Ankerfälle 320/393/430/1440px einschließlich Touch, Repeat/Rapid/History/Shared/Deep-Scroll/Reduced Motion PASS. Neue Textabstände im Browser bei 320/393/1440px gemessen; mobile CTA/Text-Lücke 56px. Repräsentative Rafiki/Eiskönigin/Bibi/MJ-Detailheader, Ticker und mobile Artwork-Anker visuell geprüft.
- [x] Schutzdiff: Detail-JSX exakt eine mobile Paddingklasse, data.ts exakt zwei KDL-Bildfelder, sämtliche Basis-Farbverläufe unverändert. Google-Titel/Meta-Description und initiales NoJS-HTML, Slider/5000ms/Reihenfolge, Erlebnisweltbuttons, Reiseangebote, Preise/Tourdaten, Newsinhalte sowie Affiliate-/Consent-/Converterpfade unverändert. Keine Partnerklicks, Tracking-/Partner-/Nicht-GET-Requests in QA blockiert; TARZAN deaktiviert. Historische offene ZIZ-/echte iPhone-Pull-Gesten-Themen unberührt.
- [x] Endversion auf Baseline/Rollback 543a897e sichern; Veröffentlichung über bestehendes Auto-Publish.

## 11.12.2026 – Newsticker von der Startseite entfernen

- [x] Nutzer 00:58: „Newsticker vorne weg, zu viel“. Ausschließlich Home-Newsticker und seine beiden Imports entfernt; Top-Musicals folgen direkt auf den Fotoslider. Erwartungsbox und große News-Section bleiben entfernt.
- [x] Newsseite, Menüpunkt „News“, Newsinhalte und passende Detailseiten-News unverändert erhalten. Eigenständige Newsticker-Komponente und ihre Tests unverändert; keine neue Platzierung.
- [x] Drei veraltete Home-Ticker-Teststellen auf Abwesenheit und direkte Reihenfolge Slider → Featured umgestellt; Home-Guardhash mit ausdrücklicher Nutzerfreigabe aktualisiert. Final 162 Testdateien / 1325 Tests, TypeScript, Produktionsbuild mit Affiliate-/Bild-/SEO-Gates für 50 Routen und git diff --check PASS.
- [x] Geschützte Browser-QA 320/393/1440px PASS: kein Home-Newsticker/keine Erwartungsbox, neue Rafiki-Fotoquelle, erhaltenes 48/56px-Textpadding, erster Blockbuster-Artworkanker und News-Menülink funktionieren; keine JS-Fehler. Partner-/Tracking-/Nicht-GET-Requests blockiert, keine Affiliate-Testklicks.
- [x] Produktionsdiff exakt vier entfernte Zeilen in Home.tsx gegen ba1e25ad. Header, Detailseiten, Daten, CSS, Fotoquellen, Ankerhelper, Google-Titel/Meta/initiales NoJS-HTML, Preise/Tourdaten/Reiseangebote und Affiliate/Consent/Converter bytegleich; TARZAN weiterhin deaktiviert. Historische offene Themen unberührt.
- [x] Neue Endversion auf Baseline/Rollback ba1e25ad sichern; Veröffentlichung über bestehendes Auto-Publish.

## 11.12.2026 – KDL-Detailbild und verpixelten Live-Fallback korrigieren

- [x] Nutzer 01:04–01:05: nach Fotoklick fehlt Rafiki bzw. altes gelbes Bild, Desktop verpixelt. Auf welovemusicals.com bestätigt: neue relative /manus-storage-URL liefert HTML200 statt Bild; Home fällt auf alte Datei676×496 zurück, Detailimg naturalWidth0.
- [x] Dasselbe gelieferte WebP2048×1365 unverändert unter direkter files.manuscdn.com-URL RMDBEhHgvmvGGyNH.webp hochgeladen. HTTP200/image-webp/172108Bytes/Abmessungen undSHA256-Originalgleichheit bestätigt. Exakt zweiProduktions-URL-Ersetzungen: KDLheroImage indata.ts undHOME_KDL_RAFIKI_PHOTO imSliderhelper. Keine neueFotoauswahl/Komprimierung, Galerie7 undübrigeDaten unverändert.
- [x] HarteFoto-URL-Regression sowie ausschließlich freigegebeneKDL-Datei-/Objekthashes aktualisiert. Final162Dateien/1325Tests, TypeScript, Build/Gates50Routen unddiff PASS.
- [x] GeschützteChromiumQA393/1920px beiDPR2 PASS: Start/Detailidentisch2048×1365, echterFotoklick, DetailReload, Startohne/DetailmitVerlauf, keineJSFehler/Overflow. DesktopStart/Detail undMobileDetail visuellgeprüft. KeineAffiliateTestklicks; Tracking/Partner/NichtGET blockiert.
- [x] Schutzdiff gegen9c06d3b9 bestätigt exakt zweiURL-Ersetzungen imProduktionscode; HomeJSX/Newsentfernung/Navi/DetailJSX/CSS/Fotos/Crops/Meta/NoJS/Preise/Tourdaten/Reiseangebote/Affiliate/Consent/Converter unverändert. TARZANdeaktiviert, historischeoffeneThemenunberührt.

## 11.12.2026 – Ort finden auf Desktop links unter die Länder

- [x] Nutzer 01:09:57: bestehende Ortsauswahl inMusicalFilters ablg unterLänderbuttons linkspositioniert (lg:col-start-1/lg:justify-self-start). DasselbePopup ablg linksamButton ausgerichtet; mobilright-0 undbisherigeDarstellungunverändert. ExaktzweiKlassenänderungen, keinDuplikat/Callback-/Optionen-/Filterlogikwechsel.
- [x] GezielteLayoutregression ergänzt. GemeinsameEndfassunginklKDL:162Testdateien/1326Tests, TypeScript, ProductionBuild mitAffiliate-/Bild-/SEO-Gates50Routen unddiff PASS.
- [x] GeschützteBrowserQA393/1024/1440/1920 PASS: OrtsbuttonunterLändern/linksbündig, PopupimFenster, Hamburgsuche/Auswahl/Reset, keinOverflow/JSFehler. FinaleKDLQA393/1920 mitFotoklick/ReloaderneutPASS. Desktop1440 undMobile393Filteransichtenvisuellgeprüft.
- [x] Home/Navi/DetailJSX/CSS/Meta/NoJS/Erlebnisanker/Newsentfernung/Preise/Tourdaten/Affiliate/Consent/Converter erhalten. HistorischeoffeneThemenunberührt; TARZANdeaktiviert. GemeinsamenCheckpoint aufBaseline/Rollback9c06d3b9 sichern, bestehendesAutoPublish.

## 11.12.2026 – Einheitlicher Abstand unter der Ortszeile im Startslider

- [x] Nutzer 01:16: KDL mobil unter Hamburg/Stage Theater größerer Abstand als Folgeslides. Gemessen48px beiKDL statt24px beiMJ/Prada/STEX. Ursache: KDL-Detailpadding traf wegen gemeinsamer musical-detail-page-Klasse versehentlich auch Home.
- [x] Exakt einen CSS-Selektor um data-testid="musical-detail-page" eingeschränkt. Alle Startslides jetzt24px mobil/56px abmd; KDL-Detailheader bleibt48/64px. Keine Änderung an Bildern/Crops/Höhen/Verläufen/JSX/Sliderwechseln.
- [x] Neue gezielteHome-Paddingscope-Regression, zwei veralteteKDL-/Moulin-Schutzerwartungen minimal aktualisiert. Final162Testdateien/1327Tests, TypeScript, ProductionBuild mitAffiliate-/Bild-/SEO-Gates50Routen unddiff PASS.
- [x] GeschützteBrowserQA alleelfSlides bei320/393/430/1440 PASS: Abstand24/56px, konstanteHeaderhöhe, kompletteSchleife/Reload, StartohneVerlauf. Detailpadding48/64px undDetailverlauf erhalten. KDL/MJ393 visuellverglichen; keineJSFehler/Overflow, keinePartnerklicks/Tracking/NichtGET.
- [x] Schutzdiff gegen2555c8a8 exakt einCSS-Selektor; sämtliche anderenProduktionsdateien bytegleich. Neue direkteRafikiQuelle, OrtfindenDesktoplinks, Newsentfernung, GoogleMeta/NoJS, Erlebnisanker, Preise/Tourdaten/Affiliate/Consent/Converter undhistorischeoffeneThemen unverändert. Baseline/Rollback2555c8a8, bestehendesAutoPublish.

## 11.12.2026 – Dezenter MJ-Textschatten für alle elf Startslider-Header

- [x] Nutzer 01:22–01:23: „gerne auf allen 11 Sliderheadern“, „wenn sinnvoll“, „ja mach“. Vorhandenen MJ-Textschatten identisch auf alle Startslider-Titel und Ortszeilen angewandt; bisherige KDL-Ausnahme entfernt. Keine harte Kontur, keine Fotoabdunklung.
- [x] Produktionsdiff nur drei Textschattenzeilen in HomeShowCarousel.tsx: Ausnahmevariable entfernt, vorhandene Titel-/Ortsstyles bedingungslos verwendet. CSS, Bilder/Crops, 24/56px-Abstände, Headerhöhe, elf Shows/Reihenfolge/5000ms, Detailseiten, Navigation/Ortsfinder, Newsentfernung, GoogleMeta/NoJS und Affiliate/Consent/Converter unverändert.
- [x] Zwei betroffene Regressionstestdateien gezielt angepasst; alle elf SSR-Titel/Ortszeilen positiv auf Schatten geprüft. Final162Testdateien/1327Tests, TypeScript, ProductionBuild mitAffiliate-/Bild-/SEO-Gates50Routen unddiff PASS.
- [x] Geschützte Browser-QA alleelfShows bei393/1920 PASS: exakt gleicher MJ-Schatten, weiße Titel, Bilder ohne Filter/Abdunklung, 24/56px-Abstände, keinOverflow/JSFehler. KDL-Detailheader weiter ohne Textschatten und mit unverändertem Verlauf. KDL mobil/Desktop sowie MJ mobil visuell geprüft; keinePartnerklicks, Tracking/NichtGET blockiert.
- [x] Schutzdiff gegen a5b97d37 bestätigt: ausschließlich Startslider-Textstyles, alle übrigen Produktionsdateien bytegleich. TARZAN deaktiviert, historische offene Themen unberührt. Neue Endversion sichern, bestehendes Auto-Publish; Baseline/Rollback a5b97d37.

## 11.12.2026 – KDL-Mobilverlauf, weiße Detail-H1 und einheitlicher Header-Zeilenabstand

- [x] Nutzer 01:30–01:31: gelben Verlauf nur im mobilen KDL-Detailheader dezenter gestalten; mehr Originalfoto durch späteren Beginn und ausschließlich teiltransparentes Gelb, weichen Übergang zum grauen Content beibehalten.
- [x] Mobile CSS-Ausnahme exakt auf KDL + Detail-Testid und max-width:767px beschränken; Startslider ohne Verlauf und Desktop-Verlauf sowie sämtliche anderen Showverläufe unverändert.
- [x] Nutzerpräzisierung 01:31:30 erlaubt Angleichung in beide Richtungen: luftigeren bestehenden Detail-Zeilenabstand leading-tight (1.25) auch auf alle elf Startslider-H1 übernehmen; Detail-JSX, Schriftgrößen, Titeltexte und übrige Abstände unverändert.
- [x] Nutzer 01:34:11: KDL-Detail-H1 auch weiß; einzige separate Farbregel auf KDL-Detail-H1 begrenzen, dunkle Orts-/Tagfarben erhalten, kein neuer Textschatten und keine Fotoabdunklung.
- [x] Gezielte SSR-/KDL-/Moulin-Regressionen aktualisieren und vier neue Prüfungen für Detail-only-Mobile-Scope, Transparenz, gemeinsame Typografie und weiße KDL-H1 ergänzen.
- [x] Vollständige QA:163 Testdateien/1331 Tests, TypeScript, Productionbuild/Affiliate-/Bild-/SEO-Gates50Routen und git diff --check bestanden.
- [x] Geschützte Chromium-QA101Headerfälle: alle21Detailseiten393/1440 plus KDL320/430/768/1920 und alle11Startslides320/393/430/1440/1920. H1-Verhältnis1.25, weißeKDL-H1, nurmobilreduzierterFade, keineBildfilter, stabile24/56pxHomeabstände, keineJSFehler/Overflow. MobileKDLVorher/Nachher, DetailDesktop und HomeMobil/Desktop visuell geprüft.
- [x] Schutzdiff: Produktion nur HomeShowCarousel.tsx eine Leading-Klasse sowie zwei exakt begrenzte CSS-Regeln. Detailseiten-JSX, Fotoquellen/Crops, Navigation, Preis-/Tour-/Reise-/Newsdaten, GoogleMeta/NoJS, Kategorieanker und Affiliate/Consent/Converter unverändert. TARZANdeaktiviert; historischeoffeneBestätigungsthemen nicht geändert. Baseline/Rollbackcd1e359a; bestehendesAutoPublish.

## 11.12.2026 – Drei Haselnüsse nach MJ und alphabetischer Restkatalog

- [x] Nutzer 08:09, präzisiert08:10: Drei Haselnüsse für Aschenbrödel direkt nach MJ in den Top-Shows platzieren; Top-Shows ausdrücklich nicht alphabetisch sortieren, nur die übrigen Shows darunter.
- [x] FEATURED_MUSICAL_IDS um dreihaselnuesse anPosition3 erweitern und bestehendesfeatured-Flag auftrue setzen. AlleelfbisherigenTops behaltenrelativeReihenfolge; zwölfTop-Karten undStartslider nutzen dieselbe zentraleReihenfolge. KeinFoto-/Artworktausch.
- [x] getAdditionalMusicals nachdeutschemAnzeigenamen alphabetischsortieren; ältereGlöckner-nebenDracula-Sonderplatzierung durchneuesteNutzerfreigabe ersetzen. Restliste neunShows ohneTops/Aschenbrödelduplikat. GefilterteEditorialübersichten behaltenfesteTopsvorn undalphabetischenRest.
- [x] Stage-first aufStadtseiten erhalten, innerhalbderGruppen weiterStartseitenreihenfolge; HamburgerErwartung folgtderneuenTop-Ergänzung. TARZANweiterdeaktiviert.
- [x] GezieltTop-/Slider-/Footer-/Stadt-/Bibi-Regressionen aktualisieren. AusschließlichautorisiertenData-Guardhash undAschenbrödel-Objekthash aktualisieren; separaterAlt-Hash mitfeatured:false beweistalleübrigenAschenbrödelfelder unverändert.
- [x] Finale163Testdateien/1334Tests,TypeScript,ProductionBuild/Affiliate-/Bild-/SEO-Gates50Routen undgitdiff--checkPASS.
- [x] GeschützteChromiumQA56Fälle320/393/1440/1920PASS: zwölfTop-Karten infesterReihenfolgeKDL/MJ/Aschenbrödel..., neunRestshowsexaktalphabetisch, keineDuplikate, allezwölfSlider/Fotos/Links/Schleife,ReloadundWeihnachtenfilter mitAschenbrödel/WBT/DKL. KeineJSFehler/Overflow/Partnerklicks,TrackingundNichtGETblockiert. Top-KartenundRestmobil/Desktop sowieAschenbrödel-Mobilslidevisuellgeprüft.
- [x] Produktionsdiffnurdata.ts: einfeatured-Flag, eineTop-ID, RestsortierungundEditorial-Resthelper. Home/Slider-JSX/CSS/Detailseiten,Fotofelder/Preise/Tourdaten/Meta/NoJS/Reiseangebote/Affiliate/Consent/Converterbytegleich. TodoChronikergänzt,historischeoffeneBestätigungsthemenunberührt. Baseline/Rollback4638e58d; bestehendesAutoPublish.

## 11.12.2026 – Header-Schriften wieder ohne Textschatten

- [x] Nutzer 09:14: Header-Schriften ausdrücklich ohne den zuvor hinzugefügten Schatten. Exakt zwei Produktionszeilen in HomeShowCarousel.tsx geändert: Titel-textShadow entfernt, Weiß beibehalten; Ortszeilen-Schattenstyle entfernt. Keine Ersatzkontur, Fotoabdunklung oder neue Transparenz.
- [x] Alle zwölf empfohlenen Shows inklusive Aschenbrödel mit negativen SSR-Schattenregressionen prüfen; ausschließlich zwei direkt betroffene Testdateien angepasst. Schriftgrößen/leading-tight,24/56pxAbstände, Farben, Fotos/Crops, Reihenfolge/5000ms/Slidersteuerung unverändert. Detailheader bereits schattenlos und unverändert, KDL weiterhinweiß mit dezenteremMobilverlauf.
- [x] Geschützte ChromiumQA alle zwölfShows bei393/1920px (24Headerfälle) PASS: Titel/Ortstextschattennone, FotosohneFilter/Overlay, weißeTitel,24/56pxAbstand, keineJSFehler/Overflow. KDLDetailweiterohneSchattenundmitVerlauf. KDLmobil/MJDesktopvisuellgeprüft. TypeScript undProductionBuild/Affiliate-/Bild-/SEO-Gates50RoutenPASS.
- [x] Produktionsumfang nur zwei Textschattenzeilen; Daten/Top-Ergänzung/Alphabetrest, Home/CSS/Detail/Navi/Meta/NoJS/Preise/Tourdaten/Reiseangebote/Affiliate/Consent/Converter unverändert. TARZANdeaktiviert,historischeoffeneBestätigungsthemenunberührt; Baseline/Rollback45815151, bestehendesAutoPublish.
- [x] Final163Testdateien/1334Tests sowiegitdiff--checkPASS; alle QA-Artefakte unter /home/ubuntu/reports/wlm-header-no-shadow-2026-12-11.

## 11.12.2026 – Aschenbrödel-Detailheader: vier größte Tourstädte

- [x] Nutzer 09:16–09:17 präzisiert: nur im Aschenbrödel-Detailheader Berlin, Wien, Hamburg und München nennen. Zweite Zeile dynamisch „und 71 weitere Städte · 75 Städte gesamt“. Detail-only-Komponente mit eindeutiger Tourstädtezählung, max. vier vorhandenen Namen, Einzahl und Nichtmutation; vollständige Tourliste mit 88 Terminblöcken unverändert.
- [x] Geschützte Browser-QA: sechs Aschenbrödelbreiten 320/393/430/768/1440/1920 px mit genau zwei Zeilen, Reload stabil, kein Overflow/JS-Fehler; sechs Kontrollansichten KDL/MJ/DKL bei393/1920 identisch. Fotoquelle, contain/Originalformat, Crop, Verlauf, Headerhöhe und Meta unverändert. Mobil393/Desktop1920 vollständig eingeblendet visuell geprüft. Gewählte Alternative Städtekomprimierung umgesetzt, keine Fotovergrößerung/Cropänderung.
- [x] Zehn neue gezielte SSR-Regressionen. Final164Dateien/1344Tests, TypeScript, ProductionBuild/Affiliate-/Bild-/SEO-Gates50Routen und diff PASS. Produktionsdiff nur neue Komponente sowie ein Detailbranch/Import; Daten/Home/CSS/Slider/GoogleMeta/NoJS/Galerie/Preise/Tourdaten/Affiliate/Consent/Converter unverändert. TARZAN deaktiviert, historische offene Bestätigungen unberührt, keine Partnerklicks/Tracking/NichtGET in QA. Baseline/Rollback033fad88; bestehendesAutoPublish.

## 11.12.2026 – Aschenbrödel-Detailfoto wie KDL/Starlight vollflächig

- [x] Nutzer09:21: Detailfoto auf gleiche Maße/Höhe wie KDL oder Starlight aufziehen. Ursache contain-Sonderfall; exakt eine Produktionszeile in MusicalDetail.tsx: nur dreihaselnuesse objectFit cover, alle übrigen Shows weiter bisheriger heroImageFit-Fallback. Quelle/Originaldatei unverändert, zentrierter responsiver Ausschnitt statt kleiner vollständiger contain-Abbildung. Keine Bildstreckung, keine Höhen-/Abstands-/Overlay-/CSS-/Startseitenänderung.
- [x] Geschützte ChromiumQA20Fälle PASS: Aschenbrödel/KDL/Starlight jeweils320/393/430/768/1440/1920, exakt gleiche Header- und Fotoflächenhöhen 540/540/540/630/704/819px, alle Bilder geladen und cover; 3HNReloadstabil. Zusätzliche Home-Prüfung393/1920 bleibt contain/unverändert. Drei genannte Detailheader jeweils mobil393/Desktop1920 visuell geprüft, 3HNauch320; zentrale Köpfe sichtbar, kein Overflow/JSFehler. Vier größte Städte plus71weitere/75gesamt bleiben erhalten.
- [x] Fünf neue gezielte Regressionen; zwei bestehende Hero-/Moulin-Schutztests ausschließlich um die exakt autorisierte 3HN-Ausnahme aktualisiert, übriger Schutz erhalten. Final165Dateien/1349Tests, TypeScript, ProductionBuild/Affiliate-/Bild-/SEO-Gates50Routen und diff PASS. data.ts/Home/CSS/Städtekomponente/Fotos/Galerie/Meta/NoJS/Preise/Tourdaten/Affiliate/Consent/Converter bytegleich gegened669bbe. Keine Partnerklicks/Tracking/NichtGET in QA; TARZAN deaktiviert, historische offene Bestätigungen unberührt. Baseline/Rollbacked669bbe; bestehendesAutoPublish.

## 11.12.2026 – Aschenbrödel auch im Desktop-Startslider vollflächig

- [x] Nutzer 09:32: Desktop-Bildausschnitt über die gesamte Seite wie bei den anderen Shows. Verbleibender contain-Sonderfall lag im Startslider; ausschließlich ab768px und nur beim Aschenbrödelfoto object-fit:cover. Mobile Startansicht bleibt contain, bereits vollflächiger Detailheader unverändert.
- [x] Produktionsdiff exakt eine begrenzte Mediaregel in index.css und zwei data-photo-musical-id-Attribute am aktiven bzw. zurückbehaltenen Foto. Fotoidentität statt aktueller Root-ID hält den Bildausschnitt auch während der Nachfolger-Bildladung stabil. Keine Foto-/Quellen-/Motivpositions-/Höhen-/Abstands-/Timeränderung, keine neue Transparenz oder Textschatten.
- [x] Vier neue gezielte Regressionen; Final166Testdateien/1353Tests, TypeScript, ProductionBuild/Affiliate-/Bild-/SEO-Gates50Routen und gitdiff--check PASS. Bestehende Tests unverändert.
- [x] Geschützte ChromiumQA17Fälle PASS: Start/Detail393/767/768/1024/1440/1920/2560, volle Fensterbreite, mobilecontain/ab768cover, identische Fotoquelle, viergrößteDetailstädte plus71weitere/75gesamt; Resize767→768→1920 ohneReload. KeineJSFehler/Overflow/Partnerklicks,Tracking/NichtGETblockiert. Aufnahmen erst nach Fotodekodierung/zweiRenderframes; Home393/1920/2560 und Detail1920 visuell geprüft.
- [x] Schutzdiff bestätigt: nach Entfernung exakt dieser Mediaregel und zwei Attribute sind beide Produktionsdateien bytegleich gegen64d04713; alle übrigen Produktionsdateien unverändert. data.ts/Detail/Städtekomponente/Meta/NoJS/Preise/Tourdaten/Reiseangebote/Affiliate/Consent/Converter erhalten, TARZANdeaktiviert. Historische offene Bestätigungsthemen unberührt. Baseline/Rollback64d04713; bestehendesAutoPublish.

## 11.12.2026 – Aschenbrödel-Startheader mobil und Desktop: vier Städte und vollflächiges Foto

- [x] Nutzer09:43:19: Mobil noch nicht optimiert, lange Städtezeile sichtbar;09:43:58 ausdrücklich auchDesktop kürzen. Bisher nur Detailseite kompakt. Jetzt dieselbe bewährte Städtekomponente im Startslider auf allen Geräten: Berlin, Wien, Hamburg, München; zweiteZeile „und 71 weitere Städte · 75 Städte gesamt“. Rest/Gesamt dynamisch aus deduplizierten Tourstädten, cities-Fallback bei fehlendenTourterminen. Vollständige88Tourblöcke/75Städte darunter unverändert.
- [x] Bisherige Desktop-cover-Regel ausschließlich für das Aschenbrödel-Startfoto auf alleBreiten erweitert. Jetzt auchmobil volleHeaderfläche stattkleiner contain-Abbildung; Fotodatei/Originalquelle/Alttext, Motivposition, Headerhöhe/Abstände und sämtlicheanderenShows unverändert. Fotoidentitäten für aktives/zurückbehaltenesFoto weiterrobust; keineneuenFilter/Verläufe/Textschatten.
- [x] Produktionnur HomeShowCarousel: Städtebranch/Import; index.css: min-width-Hülle der3HN-Regel entfernen; gemeinsameStädtekomponente nurReactimport/Doccomment, Berechnung/Markupbytegleich. Detail-JSX/data.ts/Home.tsx/GoogleMeta/NoJS/Preise/Tourdaten/Reiseangebote/Affiliate/Consent/Converter unverändert. TARZANdeaktiviert.
- [x] Sechs neue gezielteHome-SSRTests: vierNamen/71+75, keinealte13erListe, identischeMobil/Desktopausgabe, deduplizierteTourpriorität, citiesFallback, tiefgefroreneNichtmutation/Originalfoto/Link undWBTunverändert. Desktop-Fotoregressionen aufalleBreiten aktualisiert; obsolete globale3HN-Negativassertion imDetailbildtest exakt aufBildzweig begrenzt, autorisierterStädtebranch zulässig, Bildschutz erhalten.
- [x] Final167Testdateien/1359Tests,TypeScript,ProductionBuild/Affiliate-/Bild-/SEO-Gates50Routen undgitdiff--checkPASS. GeschützteChromiumQA27Fälle: Home+Detailje320/360/393/430/767/768/1024/1440/1920/2560, Reload320/393/1920 stabil, Resize767/768/1920/320 ohneReload; cover, zweikompakteZeilen/vierNamen,71weitere/75gesamt, identischeQuelle, keineJSFehler/Overflow. Home320/393/1920visuellabgenommen. KeinePartnerklicks,Tracking/NichtGETblockiert; keineechte-iPhone-Garantie ausHeadlessprüfung.
- [x] Schutzdiff gegenfb2fdc54 geprüft; übrigeProduktion unverändert. Chroniknurergänzt,historischeoffeneZIZ-Zuordnung/echte-iPhone-Gesteunberührt. BestehendesAutoPublish; Baseline/Rollbackfb2fdc54.

## 11.12.2026 – Aschenbrödel: Gesamtzahl im Header entfernen

- [x] Nutzer09:50:45: „75 Städte gesamt“ entfernen. Ausschließlich Gesamtzahl und vorangestellten Trennpunkt in gemeinsamer Headerkomponente entfernt. Startslider und Detailseite, mobil/Desktop jetzt Berlin, Wien, Hamburg, München; darunter „und 71 weitere Städte“. Viergrößte-Auswahl und dynamische Restzählung unverändert; bei keinem Rest bleibt bisheriger Count-Span leer statt Gesamtangabe.
- [x] Zwei direkt betroffene Testdateien gezielt aktualisiert; Einzahl/Deduplizierung/Fallback/Nichtmutation/Foto-/Link-/WBT-Schutz erhalten, Negativassertions gegen Gesamtzahl und ein zusätzlicher Home-Test für1–4Städte. Final167Testdateien/1360Tests, TypeScript, ProductionBuild/Affiliate-/Bild-/SEO-Gates50Routen undgitdiff--checkPASS.
- [x] GeschützteBrowserQA6Fälle: Start/Detailje320/393/1920 exakt vierNamen plusund71weitereStädte, keinGesamtwert/Trennpunkt; Homefoto/Headergeometrie/H1/Title/Description gegen5577194f identisch, keinOverflow/JSFehler. Mobil393visuellbestätigt. KeinePartnerklicks, Tracking/NichtGETblockiert.
- [x] Produktionsschutzdiff exakt nur diese Textentfernung in AschenbroedelHeroCities.tsx. Daten/vollständigeTourliste/Fotos/CSS/Home-/Detail-JSX/Preise/Meta/NoJS/Affiliate/Consent/Converter unverändert. TARZANdeaktiviert; historischeoffeneBestätigungsthemenunberührt. Baseline/Rollback5577194f; bestehendesAutoPublish.

## 11.12.2026 – Phantom: neun Galeriefotos und Foto 08 im Startheader

- [x] Nutzer09:55: Alle neun gelieferten Phantom-WebP-Fotos in Reihenfolge01–09 in die Galerie übernommen. Bereits optimierte Originale bytegleich hochgeladen; HTTP200/image-webp, Abmessungen und SHA256 aller neun bestätigt. Keine Neukompression oder Farbänderung. Originalattachments nicht erneut mit dem Dateitool geöffnet.
- [x] Galerie vollständig/unverzerrt im Originalseitenverhältnis, bisherige Pfeile/Dots/Lazy-Loading erhalten. Credits01–06/09 Brinkhoff/Mögenburg und07/08 Julian Huke Photography in den Alttexten. Allgemeine Galeriekomponente unverändert.
- [x] Foto08 ausschließlich im Phantom-Startheader; Home-only-Auswahl mit bestehendem Fallback. Motivfokus62%27% für aktive/zurückbehaltene Phantomfotos: beide Gesichter und Maske frei, auch bei2560px oberhalb des Titels. Home393/1920/2560 und Desktopgalerie visuell geprüft. Phantom-Detailheader und Artwork unverändert.
- [x] Sechs neue gezielte Regressionen, nur obsolete Phantom-Fotoidentitätsassertions und autorisierte Datenhashes aktualisiert; zusätzlicher normalisierter Baselinehash schützt sämtliche Datenbytes außerhalb Phantom-Galerie/Flag. Final168Dateien/1366Tests, TypeScript, ProductionBuild mitAffiliate-/Bild-/SEO-Gates50Routen undgitdiff--check PASS.
- [x] Geschützte ChromiumQA27Fälle PASS: Home320/393/430/768/1440/1920/2560, alle neun Galeriefotos einzeln393/1920 geladen/dekodiert/unverzerrt/erreichbar, Detailheader393/1920 unverändert. KeineJSFehler/Overflow/Partnerklicks; Tracking/NichtGET blockiert. Keine echte-iPhone-Garantie behauptet.
- [x] Produktionsdiff ausschließlich drei Dateien: data.ts Phantom-Galerie/Flag, home-show-carousel.ts Home-only-Foto08, index.css eine Phantom-only-Cropregel. Alle anderen Shows/Detailheader, Höhen/Abstände, Aschenbrödel-vierStädte-plus71weitere-ohneGesamtzahl, Top-Reihenfolge/5000ms, GoogleMeta/NoJS, Preise/Tourdaten/Reiseangebote/Affiliate/Consent/Converter unverändert. TARZANdeaktiviert. Historische offene Bestätigungen unberührt. Baseline/Rollback5683d3dd; bestehendesAutoPublish.

## 11.12.2026 – News-Marquee und abgerundete Startslider-Titelfläche

- [x] Nutzer18:01: Eine schlanke goldene Top-3-News-Laufschrift unmittelbar unter dem Fotoslider. Vorhandene Newsdaten/getLatestNews(3), Sternchentrenner, nahtlose Wiederholung, Links direkt zu den Newsartikeln, Pause/Fortsetzen, Hoverpause, Tastaturmodus und statischer Reduced-Motion-Modus. Keine Fotos/Teaser/große Newsbox.
- [x] Migration: ursprüngliches Projekt/Git/Daten unverändert, pnpm dev verwaltet auf3000, lokale und HTTPS-Vorschau200, TypeScript-Diagnostik registriert. VorhandenesIcon alsLogo; Manifest aus bestehendenApp-Routen; Anforderungen/Architektur dokumentiert.
- [x] News-QA: alle168Testdateien/1368Tests, TypeScript, ProductionBuild/Affiliate-/Bild-/SEO-Gates50Routen unddiffPASS. GeschützteChromium11Fälle:320393430768144019202560 Bewegung/Pause/Keyboard/Wiederholungslinks; ReducedMotion3203937681920 vollständig lesbar. 44/48pxLeiste direktnachHero,48/56pxTopPadding,keinOverflow/JSFehler.
- [x] Nutzer18:07/18:11: Semmel-Titelhinterlegung mit abgerundeten Ecken ausdrücklich freigegeben. Semmel nutzt einehalbtransparenteFläche stattBuchstabenschatten. Nur einSpan innerhalbStart-H1 plus scopedCSS:46%dukleFläche,rundeEcken,weicheFlächenkante,box-decoration-break jeZeile. KeineFotoabdunklung/Detailänderung,keineTextschatten.
- [x] Produktionsschutz: Home exaktzweiImports+Ticker; bestehendesCSSbytegleich+scopedAppend; Carousel exaktTitelspan. Fotoquellen/Crops/Geometrie/5000ms/zwölfTops, Phantom08/Galerie,Newsdaten,Detailseiten,Preise/Tourtermine,GoogleTitles/Meta/NoJS,Affiliate/Consent/Converter unverändert. TARZANdeaktiviert,historischeoffeneThemenunberührt; QAblockiertPartner/Tracking/NichtGET/DBWrites. Baseline1158a0b6; bestehendesAutoPublish.
- [x] FinaleTitelflächenQA48Headerfälle:alle12Shows320/393/1920/2560,46%Hinterlegung/rundeEcken/ClonejeZeile,weißeH1ohneTextschatten,FotoohneFilter/Overlay,unveränderteHero-/Fotohöhen,keinTextoverflow/JSFehler. Mobil/ DesktopKDL,MJ,Phantomvisuellgeprüft. Zwei neue SSR-Titelflächentests; gezielte78Tests undTypeScriptPASS; erneuterProductionBuildPASS.
- [x] Endstand: alle168Testdateien/1370TestsPASS; nach kleinerTastatur-Scrollreset-Ergänzung nochmalsgezielte19Tests,TypeScriptundProductionBuild50RoutenPASS. Scrollreset ausschließlichbeimVerlassenderTicker-Tastaturnavigation,keineglobaleReloadkorrektur.

## 11.12.2026 – Offenes Herz als News-Trenner

- [x] Nutzer19:40: offenes Herz statt vierzackigem Stern gewählt. Ausschließlich Trennzeichen durch Lucide-Heart18px/Stroke1.8/ungefüllt/dunkelaufGold ersetzt, dekorativ aria-hidden. Sternklasse durch neutrale Separator-Klasse ersetzt; Animation/Tempo/Links/Pause/Newsinhalte/Header/Fotos/Geometrie unverändert.
- [x] 32 gezielteTests,TypeScript,ProductionBuild mitAffiliate-/Bild-/SEO-Gates50Routen unddiffPASS. SSRprüftsechsHerziconsinklWiederholung/keineSterne/ungefüllt/currentColor/aria-hidden. Browser393/1920 jeNormal/ReducedMotionPASS:Herz18px/gleicheGruppen/44-48pxLeistenhöhe/keineSterne/keinOverflow/JSFehler/Pausefunktionsfähig; mobilvisuellgeprüft. QAblockiertNichtGET/Partner/Tracking.
- [x] Anforderungen/Architektur inPlaceaktualisiert; keineanderenProduktionsänderungen. Orts-/Theaterzeile undPausentaste ausdrücklich nicht nebenbei geändert. Daten/Detailseiten/GoogleMeta/Affiliate/Consent/Convertererhalten,TARZANdeaktiviert. Baseline9a657b2a; bestehendesAutoPublish.

## 11.12.2026 – Dracula-Newsüberschrift korrigiert

- [x] Endgültige Nutzerfassung: „DRACULA – Das Musical: Auch 2027/2028 auf Tour“. Nur die zentrale title-Zeile geändert; identisch in Startseiten-Newslaufschrift, Newsübersicht, Artikelüberschrift, Show-News und abgeleiteten Artikelmetadaten. Die zunächst gewünschte geografische Fassung wurde ersetzt. URL, Teaser, Artikeltext und Tourtermine unverändert.
- [x] 19 gezielte News-/Ticker-Tests bestanden; TypeScript für die Einzeltextkorrektur bestanden; erneuter Produktionsbuild einschließlich Affiliate-, Bild- und SEO-Gates für 50 Routen bestanden. Erzeugte Newsübersicht und Artikel auf neue Überschrift geprüft. Produktionsdiff exakt eine Titelersetzung gegen f24d4264. Anforderungen abgeglichen; übrige Website, Google-Start-/Showmetadaten, Daten, Affiliate, Consent und Converter unverändert.

## 11.12.2026 – Newsleiste ohne Pausenzeichen; Der kleine Lord auf Tour

- [x] Nutzerwunsch: Pausenzeichen und Pause-/Fortsetzen-Button nur in der Newsleiste vollständig entfernt, einschließlich State, Imports und ungenutzter CSS-Regeln. Leiste läuft auch bei Mausberührung durch. Tempo, offene Herztrenner, interne Artikellinks und Top-3-Auswahl bleiben erhalten. Tastatur-Lesemodus und reduzierte Bewegung weiterhin zugänglich; separate Fotoslidersteuerung unverändert.
- [x] Lord-Newsüberschrift zentral auf „DER KLEINE LORD geht 2027/2028 auf Tour“ gekürzt. Dieselbe Fassung erscheint in Laufschrift, Newsübersicht, Newsartikel und abgeleiteten Artikelmetadaten. Dracula bleibt „DRACULA – Das Musical: Auch 2027/2028 auf Tour“. URL, Teaser, Artikeltext und tatsächliche Tourtermine unverändert.
- [x] 19 gezielte News-/Ticker-Tests, TypeScript, Produktionsbuild mit Affiliate-/Bild-/SEO-Gates für 50 Routen und Diffprüfung bestanden. Erzeugte Lord-Newsübersicht/Artikelseite geprüft. Vier geschützte Chromium-Laufzeitfälle 393/1920px normal/reduzierte Bewegung bestanden: keine Tasten/Pauseicons, volle Breite/kein Seitenüberlauf, Bewegung auch bei Hover, Herztrenner, Tastaturlinks und beide Artikelüberschriften. Keine Partner-/Trackingklicks oder Nicht-GET-Anfragen bei QA.
- [x] Anforderungen und Architektur abgeglichen. Außer Newsleiste/CSS und Lord-title keine Produktionsänderungen gegenüber dem gesicherten Dracula-Stand c2e61b9. Fotoslider, Bilder, Headerabstände, Musicaldaten, Home-/Show-Googlemetadaten, Affiliate, Consent und Linkconverter unverändert; TARZAN bleibt deaktiviert. Historische offene Themen nicht verändert.

## 11.12.2026 – Goldene Header-Kreise und Startslider ohne Ortszeilen

- [x] Nutzerfreigabe: Menü, Standort und Lupe als ausgefüllte Kreise im bisherigen Gold mit dunklen (#111111), kräftigeren 20px-Symbolen/2.75 Strichstärke. Gemeinsamer Stil für fünf Desktop-/Mobilbuttons und Schließen-X, ohne dekorative Ränder/Schatten/Sprünge.36px, unter360px echte32px-Kreise statt gestauchter Ellipsen; Headerhöhe und Funktionen unverändert.
- [x] Explizite Präzisierung: Nur Orts-/Theater-Unterzeilen in sämtlichen zwölf Startslides entfernt, einschließlich Aschenbrödel. Titelhinterlegung, vorhandene Erlebniswelteinstiege, Fotos/Crops/Höhen/Außenabstände/Reihenfolge/5000ms und Detailseiten unverändert. AschenbroedelHeroCities bleibt auf der Detailseite erhalten.
- [x] Gezielte persistente Header-/Slider-/Detail-/Foto-/News-/Tarzan-/Hashregressionen bestanden; TypeScript und Produktionsbuild mit Affiliate-/Bild-/SEO-Gates50Routen bestanden. Fünf geschützte Browserbreiten320/393/768/1024/1920: echte Kreise, Such-/Standort-/Burgersteuerung samt Schließen, stabile Headerhöhe/kein Überlauf; zusätzlich alle12Slidesje393/1920 ohne Unterzeile, Fotodekodierung, interner Detailpfad und Aschenbrödel-Detailstädte erhalten. Header393/1920 visuell geprüft. Keine Partner-/Trackingklicks/Nicht-GET.
- [x] Produktionsdiff nur Header.tsx und HomeShowCarousel.tsx; Header-Normalisierung schützt übrige Handler/Panelbytes. Anforderungen/Architektur abgeglichen, historische Themen unverändert. Daten, News, Google-Home-/Showmetadaten, Affiliate/Consent/Converter unverändert; TARZAN deaktiviert. Separater neuer Auftrag: vollständiger Aschenbrödel-Showslot-Terminabgleich läuft, noch keine Tourdatenänderung in diesem Checkpoint.

## 11.12.2026 – Mehr Navi-Abstand und transparente Detail-Zurückpfeile

- [x] Mobile Goldkreise von4px auf12px Abstand erweitert; unter360px8px und12px horizontaler Containerabstand, unveränderte Logo-/Icongrößen, Headerhöhe und Desktopabstände. Source-/SSR-Regressionen und Headerhashguard eng angepasst. Fünf geschützte Browserbreiten320/393/768/1024/1920 mit exakten Abständen/keinem Überlauf/Funktionsprüfung bestanden.
- [x] Zurück-Link auf allen21Musical-Detailseiten weiß und transparent mit ChevronLeft, wie die weißen Startsliderpfeile: Kreis44/56px, Symbol24/32px, weiße Kontur, kein schwarzer Hintergrund/Blur/Schatten, gleicher Hover/Fokus. Interner Übersichtspfad und Fixposition erhalten, übrige MusicalDetail-Bytes offline gegen109d579 geprüft.
- [x] 60 gezielte Tests in9Dateien, TypeScript, Produktionsbuild mit Affiliate-/Bild-/SEO-Gates50Routen bestanden.42geschützte Browserfälle alle21Detailseitenje393/1920 mit weißem transparentem Kreis, geladenem Rücklink und Übersichtsnavigation bestanden. KDLDetail393/1920 und Naviabstand393 visuell geprüft. Keine Partner-/Trackingklicks/Nicht-GET. Anforderungen/Architektur abgeglichen; separater Aschenbrödel-Terminabgleich läuft weiter, noch keine Datenänderung in diesem UI-Checkpoint.

## 11.12.2026 – Aschenbrödel: alle sieben Showslot-Ergebnisseiten abgeglichen

- [x] Offizielle GET-API statt fehlerhaft wiederholter HTML-Pagination geprüft: Deutsch und Englisch jeweils sieben verschiedene Seiten mit 12/12/12/12/12/12/1 Zeilen, 73 eindeutigen Stadt-IDs und dokumentierten Seiten-Hashes. Neue Quellfixture mit unveränderter 88er-Baseline, 73 aktuellen deutschen Stadtzeilen, 14 Sprachseitenbelegen und exaktem Delta; historische Fixture vom 22.11. unverändert.
- [x] Ergänzt: Ilsenburg, Harzlandhalle, 01.–02.01.2028; Neunkirchen/Saar, Neue Gebläsehalle, 08.–09.10.2027; Landau, Jugendstil-Festhalle, 06.–07.10.2027 separat neben dem Dezemberblock 2026. Dresden im Februar ab 11.02.2027 statt 12.02., Ende weiterhin 14.02.; Weimar am 13.01.2027 mit CC Weimarhalle statt Stadthalle. Bestehende Links unverändert, zwei neue Stadtlinks nach vorhandener Awin-Struktur.
- [x] Fünf vergangene Blöcke entfernt: Crailsheim 05.12., Fulda 06.12., Gera 07.–08.12., Halle 03.–04.12., Zwickau 09.12.2026. Nur Crailsheim/Gera aus der Stadtliste entfernt, alle weiteren zukünftigen Gastspiele erhalten. Endstand 86 Terminblöcke in 75 Städten. Würzburg am 11.12.2026 nicht reaktiviert; München, Weiden und andere bereits bestätigte künftige Termine außerhalb Showslot bleiben erhalten.
- [x] Ergänzende Sammelfensterprüfung über neun Eventim-Stadtlisten, darunter Berlin mit drei Seiten und 42 Einträgen; keine weiteren fehlenden Gastspielblöcke darin. Ravensburg lieferte bei der Extraktion nur einen Dezemberkalender, keine vollständige Einzelvorstellungsliste. Beide belegten Bestandsblöcke bleiben erhalten; keine vollständige neue Uhrzeiten-Inventur behauptet. Ältere Quellköpfe bei Heilbronn/Lüneburg und heutige Showslot-Randdaten dokumentiert. Befunde und Quellen im Reportordner gesichert.
- [x] Retentions-, Link-, Sammelfenster- und Städtezuordnungstests eng aktualisiert; sechs neue Tests sichern Pagination und exaktes Delta. Normalisierte Hashguards nehmen nur Aschenbrödels cities/tourDates aus; alle übrigen Datenbytes bleiben geschützt. Im Dracula-Althash wird die ursprüngliche Aschenbrödel-Tour eingesetzt; andere Showguards unverändert.
- [x] 19 betroffene Testdateien bestanden (105 Tour-/Bestandstests plus 90 verbundene Katalog-, Städte-, Affiliate-, Header- und Detailtests); TypeScript und Produktionsbuild einschließlich statischer SEO-Prüfungen für 50 Routen sowie diff --check bestanden. Bekannte große Bundle-Warnung unverändert, kein Buildfehler.
- [x] Geschützte Browserprüfung bei 393 und 1920px bestanden: 75 Stadtboxen, aktualisierte Ilsenburg-/Neunkirchen-/Landau-/Dresden-/Weimar-Boxen, getrennte Gastspiele, abgelaufene Blöcke entfernt, vier Headerstädte plus 71 weitere und funktionsfähiger Ilsenburg-Filter. Mobil/Desktop visuell kontrolliert, keine JavaScriptfehler oder seitlicher Überlauf. Keine Partnerklicks, Nicht-GET- und Trackingzugriffe blockiert.
- [x] Produktionsänderung ausschließlich in Aschenbrödels Städten und Tourdaten. Google-Suchtexte, Beschreibungen, FAQ, Preise, Bilder, weitere Shows, Affiliate, Consent und Linkconverter unverändert; TARZAN bleibt deaktiviert. Navi-Abstände und weiß-transparente Detail-Zurückpfeile aus der vorherigen gesicherten Version erhalten.

## 11.12.2026 – Aktives Burger-Menü wie die beiden anderen Navi-Buttons hervorheben

- [x] Exakt eine Produktionszeile in Header.tsx geändert: Bei geöffnetem Burger-Menü erhält der goldene Kreis dieselbe hellere Goldfüllung `bg-gold-light` wie aktive Suche und Standort. Nach Schließen kehrt er zum normalen Gold zurück. Dunkles Icon/Schließen-X, Größe, Strichstärke, Abstände und Funktionen bleiben unverändert.
- [x] Header-Regression erweitert; nur den autorisierten Header-Hash aktualisiert. Normalisierter Bestandsschutz für alle übrigen Headerbytes bleibt erhalten. Keine Daten-, Link-, Google-Text-, Preis- oder Bildänderungen.
- [x] Geschützte Browserprüfung 320/393/767px sowie 393px Detailseite bestanden: gleiche aktive Farben, Rückkehr zum Normalzustand, unveränderte Icons/Größen. Desktop 768/1920px unverändert geprüft, keine JS-Fehler oder seitlicher Überlauf. Aktives Menü mobil visuell bestätigt. Keine Partnerklicks oder Datenbankschreibzugriffe.
- [x] Sieben betroffene Testdateien mit 57 Tests, TypeScript, Produktionsbuild und Diff-Prüfung bestanden. Gemeinsamer Farbzustand zur Baseline wiederherstellbar; alle sonstigen Produktionsbytes unverändert. Bestehendes Auto-Publish bleibt aktiv.

## 11.12.2026 – Freundlichere Suchfenster und kürzere Umkreissuche

- [x] Lupe und Umkreissuche im Header als zusammengehörige warme dunkle Fenster neu gestaltet: gefüllte runde Eingabeflächen statt vieler feiner Konturen, weiße Texte, Website-Gold für Icons/Aktionen/Auswahl. Mobile Touchflächen und Desktopfenster bis 640px; scoped Header.search.css ohne globale Farb-, Hero-, Headerhöhen- oder Abstandsänderungen. Interne Scrollbarkeit bei langen Listen und kleiner sichtbarer Bildschirmhöhe.
- [x] Umkreissuche auf „Musicals in deiner Nähe“, Feld „Postleitzahl“ und Alternative „Standort verwenden“ gekürzt. Zweite Erklärungssubline und lange Beispiele entfallen. Ein beschrifteter Standortbutton auf allen Geräten statt zweier responsiver Varianten mit demselben Handler. Lupe mit „Musical finden“, Feld „Musical oder Stadt“ und sichtbarem Schließenbutton. Zugängliche Labels, ausgewählter Umkreis mit aria-pressed und Fehler mit role=alert.
- [x] PLZ-/Suchzustände, Handler, Fokus, Escape, Events, Länderunterstützung, Routing und gegenseitiger Fensterausschluss unverändert. 50km Standard und Optionen 25/50/100/150/200km erhalten. Topbar, aktive Goldkreise, Burger-Menü, Fotos, Daten, Preise, Google-Suchtexte, Affiliate, Consent und Linkconverter unverändert. TARZAN bleibt deaktiviert.
- [x] Fünf neue gezielte Regressionstests für Texte/Bedienelemente/Styles; betroffene alte Design-Erwartungen eng aktualisiert. Offline-Hash schützt sämtliche Headerbytes außerhalb genau der zwei freigegebenen Suchfenster und ihres CSS-Imports gegen ac2363e, einschließlich aller States/Callbacks. Nur autorisierten Header-Hash aktualisiert; übrige Bestands- und Partnerguards unverändert.
- [x] Elf betroffene Testdateien/106 Tests, TypeScript, Produktionsbuild inklusive Affiliate-/Bildintegrität und SEO-Prüfungen für 50 Routen sowie diff --check bestanden. Bestehende Bundlegrößen-Warnung ohne Fehler; kein neuer Abhängigkeitsbedarf.
- [x] Geschützte Browserprüfung bei 320/393/768/1024/1920px, neun gezielte Fälle bestanden: beide Fenster/kurze Überschriften/kein Überlauf, Umkreiswechsel, ungültige PLZ, Löschfunktion, echte PLZ20095-Suche, aktiver Zustand/Reset, Sprung zum ersten gefilterten Artwork, Dracula-Suche/Detailrouting, leere/inaktive Treffer, Escape und gegenseitiger Fensterausschluss. Das vorhandene sanfte Scrollen vollständig abgewartet statt zu früh zu messen.
- [x] Zusätzlich 393×400px: beide Fenster intern scrollbar, alle 18 Suchtreffer erreichbar, Titel weiß, initialer Eingabefokus, verweigerte Standortfreigabe/Fehleranzeige und Escape bestanden. Mobil und Desktop nach vollständiger Einblendung visuell kontrolliert. Keine Partnerklicks, keine Nicht-GET-Anfragen oder Datenbankschreibzugriffe; Standortverweigerung lokal simuliert, kein echter Standort abgerufen.


## 11.12.2026 – Logo-Klick ohne Neuladen und kurzen Links-rechts-Versatz

- [x] Ursache in Chromium reproduziert: Der native Logo-Link löste einen vollständigen Dokumentaufruf aus (ein neuer Dokumentrequest, JavaScript-Probe verloren). Dadurch wurde auch der Startslider neu aufgebaut; der Nutzer beschreibt das als kurzen Pixelversatz beziehungsweise Links-rechts-Blinken.
- [x] Ausschließlich Logo-Navigation in Header.tsx auf den bereits vorhandenen Wouter-Link umgestellt. Normaler Klick schließt die drei Headerfenster und führt intern zur Startseite; auf derselben Startseite wird der bestehende Scrollhelper verwendet, ohne den Slider neu aufzubauen. Modifizierte Klicks behalten ihr natives Verhalten. Keine Änderung an Logo-Styling, Headergeometrie, Fonts, Fotos, Carousel, App-Scrolllogik oder echtem Browser-Refresh/Pull-to-Refresh.
- [x] Header-SSR mit echtem Wouter-Link und Router statt unvollständigem Routermock geprüft. Neuer gezielter Logo-Regressionsfall; die Offline-Normalisierung nimmt exakt Logo-Link, Handler und Scrollhelper-Import zusätzlich aus. Der bisherige normalisierte Bestandsschutz-Hash bleibt unverändert; nur der autorisierte Headerdatei-Hash wurde aktualisiert.
- [x] Sieben betroffene Testdateien/91 Tests, TypeScript, Produktionsbuild inklusive Affiliate-/Bildintegrität und SEO-Prüfungen für 50 Routen sowie diff --check bestanden. Nach Typisierungskorrektur der SSR-Tests Tests und TypeScript erneut bestanden.
- [x] Geschützte Browserprüfung bei 393/1920px bestanden: wiederholte Logo-Klicks ohne Dokumentrequest, identische laufende Hero-DOM-Node, Suche schließen, nach oben scrollen, echte Detailseite über Suche öffnen und per Logo intern zurück. Ein echter Browser-Reload erzeugt weiterhin genau einen neuen Dokumentrequest. Keine JavaScriptfehler oder seitlicher Überlauf. Mobil/Desktop visuell kontrolliert.
- [x] Zusätzlich bei 320/393/1920px jeweils jeden Renderframe über 2,4 Sekunden mit mehrfachen echten Touch-/Mausklicks gemessen: Header, Logo, Schriftspans und Herz ohne Transformation oder Positions-/Größenänderung, maximaler Geometrieversatz jeweils 0px (140/145/146 Messframes). Dies ist ein Chromium-Browsertest, keine Zusage einer auf einem echten iPhone geprüften App.
- [x] Produktionsdiff nur Header.tsx; Daten, Google-Suchtexte, Preise, Tourtermine, Affiliate, Consent und Linkconverter bleiben unverändert. TARZAN bleibt deaktiviert. Anforderungen und Architektur aktualisiert, historische offene Punkte unberührt. Bestehendes Auto-Publish bleibt aktiv. Baseline/Rollback: 158a2c593ce7f91c0aa6d3aaff38f8ada77125bf.


## 11.12.2026 – Phantom-Detailheader identisch zur Startseite

- [x] Auf ausdrücklichen Auftrag dasselbe vorhandene Foto 08 mit Christine und dem maskierten Phantom auch im Detailheader verwendet. Ausschließlich Phantom-heroImage/heroImageAlt in data.ts ergänzt; bestehendes image-Fallback, Artwork, Keyvisual, Galerie 01–09 und Credits bleiben unverändert. Keine neuen Assets, Uploads oder Neukompression.
- [x] Bewährte Phantom-Motivposition 62% 27% zusätzlich auf den Phantom-Detailheader begrenzt. Startfoto/-crop unverändert; Detail-Farbverlauf, Schrift, Maße, Abstände, Galerieformat und andere Shows unverändert. Anforderungen und Architektur konsistent aktualisiert.
- [x] Vorhandene Regressionen gezielt angepasst: alle zwölf Top-Shows jetzt wieder mit identischer Home-/Detailquelle und Alttext geprüft. Phantom-Galerie-/Fallback-/Crop-Prüfungen erhalten und erweitert. Bestehende normalisierte Offline-Baselinehashes unverändert erhalten, nur exakt die zwei genehmigten neuen Herofelder zusätzlich rücknormalisiert; nur autorisierten Gesamtdatenhash aktualisiert.
- [x] Sieben betroffene Testdateien/200 Tests, TypeScript, Produktionsbuild einschließlich Affiliate-/Bildintegrität und SEO-Prüfungen für 50 Routen sowie diff --check bestanden. Produktionsdelta zusätzlich bytegenau belegt: data.ts nur zwei Phantom-Herofelder, index.css nur Erweiterung der vorhandenen Phantom-Cropregel samt Kommentar.
- [x] Geschützte Chromium-Prüfung bei 320/393/430/768/1440/1920/2560px: identische Quelle/Alttexte und Motivposition auf Home und Detail, Original-Querformat2048×1365 geladen, beide Gesichter/Maske oberhalb des Titels, keine Bildfilter/JS-Fehler/Seitenüberläufe; Detailverlauf und neun Galeriefotos erhalten. Direkter Detail-Reload bei393/1920px ebenfalls geprüft. Mobil393/Desktop1920/2560 visuell kontrolliert; nur erzeugte UI-Screenshots geöffnet, nicht die Originalattachments.
- [x] Header-/Navigationsaudit ausdrücklich nicht umgesetzt. Google-Suchtexte, Preise, Termine, Partnerlinks, Affiliate, Consent und Linkconverter unverändert; TARZAN bleibt deaktiviert. Keine Partnerklicks, Nicht-GET-/Trackingzugriffe in QA blockiert, keine Datenbankschreibzugriffe. Bestehendes Auto-Publish bleibt aktiv. Baseline/Rollback2954ab34bbf1b6a1a0fa19d0e26bdf7b28e41be6.


## 12.12.2026 – Veröffentlichungsdatum auf News- und Detailseiten entfernen

- [x] Sichtbares Veröffentlichungsdatum und Kalendericon aus der gemeinsamen NewsCard sowie redaktionelle Datumszeilen aus dem vollständigen Newsartikel entfernt. Gilt für Newsübersicht, Artikel, Weitere-News-Karten und Musicaldetail-News; vorhandene Showlabels, Überschriften, Teaser, Artikeltexte und Links erhalten.
- [x] Sichtbare Datumszeilen ebenfalls aus beiden News-Ausgaben des statischen Prerenders entfernt, damit kein Datum vor der React-Ladung oder ohne JavaScript erscheint. Newsquelle publishedAt/updatedAt, Sortierung, getNewsArticleSchema und strukturierte datePublished/dateModified unverändert. Spiel-/Tour-/Premierendaten und Google-Titles/Descriptions bleiben erhalten.
- [x] Sechs neue gezielte Regressionen mit echten Wouter-Links/SSR für alle vorhandenen News-Karten, gemeinsame Show-News und SEO-Daten; insgesamt fünf Testdateien/30 Tests, TypeScript, Produktionsbuild mit Affiliate-/Bildintegrität und SEO-Gates für50Routen sowie diff --check bestanden. Vorbestehende Script-Schema-Typdiagnostik an unveränderten Event-/FAQ-Pushstellen nicht Teil dieser Anzeigeänderung; Scriptbuild und bestehende SEO-Ausgabegates bestanden.
- [x] Geschützte Browserprüfung393/1920px jeweils Newsübersicht, Dracula-Artikel und Dracula-Musicalnews: keine Veröffentlichungsdaten/Kalendericons, Inhalte/Bilder/Links erhalten, keine JS-Fehler oder Seitenüberläufe. Mobil/Desktop visuell geprüft. Vier erzeugte statische Newsrouten ohne time-Elemente, Artikel-JSON-LD mit datePublished/dateModified bestätigt.
- [x] Produktion ausschließlich NewsTeaserSection.tsx, NewsArticle.tsx und sichtbare News-Prerenderzeilen; Anforderungen/Architektur aktualisiert. Newsquelle, Musicaldaten, Phantomfoto, Header, Navigation, Preise, Tourtermine, Affiliate, Consent und Linkconverter unverändert; TARZAN bleibt deaktiviert. Keine Partnerklicks/DB-Schreibzugriffe; Nicht-GET und Tracking in Browser-QA blockiert. Bestehendes Auto-Publish bleibt aktiv. Baseline/Rollbackdd95440bda771b6851ca24c26c06d22c496245f0.


## 12.12.2026 – Kompakte Standortzeile auf Stadtseiten

- [x] Nutzerpräzisierung Bremen: Der kleine Lord zeigt auf der Bremen-Stadtseite nur Bremen (Metropol Theater), nicht die gesamte Tourstädte-Aufzählung. CityDetail übergibt den aktuellen Stadtnamen an die gemeinsame MusicalCard; alle Stadtseiten verwenden konsistent ausschließlich ihre eigene Stadt und zugehörige Spielstätte.
- [x] Optionaler locationCity-Kontext: venuePerCity hat Vorrang, passender Tourstopp als Fallback; Hauptspielstätte nur bei identischem Hauptspielort. Fehlt eine passende Spielstätte, nur Stadtname statt falschem Theater. Ohne Kontext und bei showLocation=false bleibt die bisherige Kartendarstellung unverändert. Keine Showdatenkopien oder Änderungen an der zentralen Quelle.
- [x] Sieben neue Regressionen mit echten Wouter-Links und realen Lord-/Bremen-Daten: lokale Bremen-/Berlin-Zeile, Venue-Fallback, kein falsches Berliner Theater, feste Spielstätte, Default-/Ausblendungserhalt und Nichtmutation. Insgesamt sechs Testdateien/100 Tests bestanden, darunter alle49Lord-Datenprüfungen und24Stage-first-Stadtreihenfolgeprüfungen. TypeScript, kompletter Produktionsbuild mit Affiliate-/Bildintegrität und SEO-Gates für50Routen, diff --check bestanden.
- [x] Geschützte Chromium-QA: Bremen320/393/1920px, Berlin393/1920px und Hamburg393/1920px. Alle Karten nur lokaler Standort, stabile Reihenfolge, keine JS-Fehler/Seitenüberläufe. Lord-Karten mobil/Desktop visuell geprüft; echte interne Detailklicks behalten alle21Tourstädte samt Terminen. Keine Partnerklicks, Tracking und Nicht-GET blockiert.
- [x] Produktion ausschließlich MusicalCard.tsx und eine Prop-Übergabe in CityDetail.tsx; Anforderungen/Architektur aktualisiert. Show-/Newsdaten, vollständige Musicaldetail-Tourlisten, Bilder/Crops/CSS, Header, Startseite, Preise, Partnerlinks/Travelcircus/Consent/Linkconverter und Google-/Prerendertexte unverändert. Stage-first-Stadtseitenreihenfolge erhalten, TARZAN weiterhin deaktiviert. Baseline/Rollback3060eee344a9368854f027ac406244bd0c6739a1; bestehendes Auto-Publish unverändert.


## 12.12.2026 – Lokale Spieltermine direkt in allen Stadtseiten-Karten

- [x] Nutzerauftrag gilt ausdrücklich für alle Städte: Musicalkarten nennen nur die jeweilige Stadt und zugehörige Spielstätte, direkt darunter deren lokale Spieltermine. Keine anderen Tourstädte. Beispiel Bremen: Der kleine Lord, Metropol Theater,10.12.2027–12.12.2027. „Infos & Tickets“ führt weiterhin intern zur vollständigen Musical-Detailseite.
- [x] Neue gekapselte Ableitung city-card-program.ts: Nur lokale laufende/künftige Tourblöcke, offene Spielzeiten und vorhandene Ankündigungen; beendete Blöcke entfernt. Einzeltermine, getrennte Gastspiele, chronologische Reihenfolge, unterschiedliche Spielstätten und vorhandene displayLabels erhalten. Laufende begrenzte Spielzeiten zeigen „Bis“ statt historischem Premierenjahr; offene ohne Label „Ab“ mit vorhandenem Startdatum, kein erfundenes Ende. Nur exakte doppelte Anzeigen werden entfernt. Fehlende Daten erhalten die sichere reine Ortszeile.
- [x] MusicalCard nutzt den bereits bestehenden optionalen locationCity-Kontext; nur dort kleine goldene Terminliste samt Kalendericon. Gemeinsame Spielstätte steht einmal in Ortszeile; unterschiedliche Theater stehen am passenden Termin. Keine globale CSS-/Bild-/CTA-/Filteränderung. Karten außerhalb von Stadtseiten und showLocation=false unverändert.
- [x] Neun neue Helper-Regressionen, lokale Karten-Regressionen um Bremen-Termin, mehrere Theater/Gastspiele, fehlende Daten und gesamten Städtekatalog erweitert. Sieben Testdateien/112Tests bestanden, einschließlich49Lord-Datenchecks und24Stage-first-Stadtprüfungen. TypeScript, kompletter Produktionsbuild mit Affiliate-/Bild-/SEO-Gates für50Routen und diff --check bestanden.
- [x] Geschützte Browserprüfung aller23Stadtseiten393/1920px:46Ansichten,87Showkarten je Breite mit ausschließlich richtigen lokalen Terminen/Spielstätten, unveränderter Reihenfolge, korrekten Detail-Links/CTA, ohne JS-Fehler/Overflow. Bremen-Lordmobil/Desktop, Bremen-Aschenbrödelmobil, laufende Hamburg-KDL-Spielzeit und Zürichmobil visuell geprüft. Echte Lord-Detailklicks auf beiden Breiten behalten alle21Tourstädte. Keine Partnerklicks, Tracking/Nicht-GET blockiert.
- [x] Zentrale Show-/Newsdaten, Preise, Tourtermine, Ankündigungsdaten, Stadtzuordnung/Stage-first-Reihenfolge, CityDetail-JSX, vollständige Detailseiten, Header, Home, Bildquellen/Crops/CSS, Affiliate/Travelcircus/Consent/Linkconverter sowie Google-Metadaten und statischer Prerender unverändert. TARZAN bleibt deaktiviert. Anforderungen/Architektur aktualisiert; bestehendes Auto-Publish unverändert. Baseline/Rollbackbedca7f806d4a5a8c6371f83b14824b90f9cf7af.


## 12.12.2026 – Stadt-Terminübersicht vor Showteasern und weißer Zurückpfeil

- [x] Nutzerauftrag18:13: Die Zusatzübersicht Termine & Spielstätten steht auf allen Stadtseiten vor den ersten Showteasern. Bei nur einem aktuellen Termin oder nur einer lokalen Spielstätte entfällt der Kasten vollständig, die lokalen Termine bleiben in den Showteasern. Gemeinsame neue Auswahl city-program-overview.ts nutzt dieselbe zentrale getCityCardProgram-Ableitung wie die Teaser, inklusive offener Spielzeiten/Ankündigungen/Labels. Einzelfallentscheidung vor bestehender Sechser-Begrenzung, chronologische Reihenfolge erhalten; kein neuer Veranstalterabgleich.
- [x] React CityDetail und statisches Stadt-Prerender verwenden identische Auswahl/Position/Labels. Vorgerendertes HTML erhält dieselben lokalen Termine direkt unter jedem Showlink, auch ohne Zusatzkasten. Statische Stadtseiten-Gates für alle23Städte um Positions-/Ausblendungsprüfung ergänzt; veraltete Graz-Kasten-Erwartung gezielt ersetzt, lokale Spielstätten/Shows weiterhin geschützt.
- [x] Nutzerpräzisierung18:14: Stadtseiten-Zurückbutton exakt wie Musicaldetail: weißes ChevronLeft24/32px im transparenten44/56px-Kreis, weiße Kontur, kein Schwarz/Blur/Schatten, gleicher Hover/Fokus und unveränderter interner Link zur Startseite. Keine übrige Header-/Navigations-/Geometrieänderung.
- [x] Neue8Helperfälle für kein/ein Termin, eine Spielstätte, Schreibvarianten, mehrere Spielstätten, Sechser-Cap erst nach Entscheidung, abgelaufene/fremde Termine, offene Ankündigungen und Duplikate;3Integrationsfälle für React/Static-Parität, Reihenfolge/Teasererhalt und exakte Detail-Zurückklassen. Final9Testdateien/65Tests, TypeScript, kompletter Build mitAffiliate-/Bild-/SEO-Gates für50Routen und diff --check bestanden. Vorbestehende Event-/FAQ-Schema-Pushdiagnostik an unveränderten Scriptzeilen nicht Teil dieser Layoutkorrektur; Build und Outputgates bestanden.
- [x] Geschützte Chromium-QA alle23Stadtseiten393/1920:46Ansichten bestanden.12Städte mit Übersicht vor Shows,11ohne; alle lokalen Teasertermine/Reihenfolge/Links erhalten, Zurückpfeil computedweiß/transparenter Kreis/44-56px/24-32px/ohne Schatten oder Blur, keineJSFehler/Overflow. Echte Zurückklicks führen auf beidenBreiten intern zur Startseite. Berlin-Übersichtmobil/Desktop und Zürich-Einzelfallmobil visuell geprüft.23statischeStadtseiten auf Position/Ausblendung/allelokalenTeasertermine separat bestanden. Keine Partnerklicks; NichtGET/Tracking inQA blockiert.
- [x] Zentrale Show-/Newsdaten, Tour-/Preis-/Ankündigungsfelder, Kartenkomponente, vollständige Musicaldetailseiten, Startseite, Header, CSS/Fotos/Crops, Affiliate/Travelcircus/Consent/Linkconverter und Google-Titles/Meta-Descriptions unverändert; Stage-first-Stadtseitenreihenfolge erhalten, TARZAN weiterhin deaktiviert. Anforderungen/Architektur aktualisiert. Bestehendes Auto-Publish unverändert. Baseline/Rollback04fcfd9ac0d17d8008da034907b1dba5225fcef1.


## 12.12.2026 – Kompakter Übergang auf Stadtseiten zur Terminübersicht

- [x] Nutzerauftrag 18:48: Abstand nach dem Stadt-Kopfbereich zur Terminübersicht verringert. Ausschließlich zwei Klassenzeilen in CityDetail.tsx geändert: Kopfbereich-Inhalt unten 24px statt 40px, Programmblock oben 24px mobil/32px Desktop statt 48px/64px. Unteres Programmpadding bleibt 48px/64px. Gilt gemeinsam für alle Stadtseiten mit und ohne Zusatzkasten.
- [x] Überschriftenabstände, innere Übersichtspaddings, Showraster und Karten unverändert. Übersicht weiterhin vor Teasern, Einzelfallregel und lokale Termin-/Spielstättenangaben erhalten. Weißer transparenter Zurückpfeil unverändert. Keine Änderungen an Daten, Google-Suchtexten, Detailseiten, Header-Navigation, Fotos, Affiliate/Travelcircus/Consent/Linkconverter; TARZAN bleibt deaktiviert.
- [x] Zusätzliche Layoutregression für äußeren Abstand und erhaltene Innenabstände. Sechs betroffene Testdateien/50 Tests, TypeScript, vollständiger Produktionsbuild mit Affiliate-/Bild-/SEO-Gates für 50 Routen und diff --check bestanden.
- [x] Geschützte Chromium-QA Berlin, Bremen und Zürich je 320/393/430/1440/1920px: alle 15 Ansichten bestanden, korrektes oberes und unverändertes unteres Padding, Übersicht-Einzelfälle erhalten, weiße Zurückpfeile, keine JS-Fehler oder seitlichen Überläufe. Berlin-Vergleich: Übersicht mobil 40px und Desktop 48px weiter oben; beide Nachher-Ansichten visuell geprüft. Keine Partnerklicks; Nicht-GET und Tracking blockiert.
- [x] Anforderungen und Architektur gezielt aktualisiert. Bestehendes Auto-Publish bleibt unverändert. Baseline/Rollback 6ed29aff683484850a530380c866894f4e477bc6.


## 12.12.2026 – Größere Hochkantgalerien mit vollständiger Originalbildansicht

- [x] Nutzerauftrag 18:52/18:53: Fotogalerien an Showslot „Einblicke in die Show“ orientiert; Überschrift entsprechend geändert. Alle 17 vorhandenen Musicalgalerien verwenden einheitliche 3:4-Vorschauausschnitte, mobil 86 Prozent Breite mit Ansatz der nächsten Aufnahme und horizontalem Wischen, Desktop drei Bilder nebeneinander. Auf ausdrücklichen Wunsch weiße Pfeile und Punkte, auch bei langen Fotoreihen; ein Foto ohne unnötige Navigation.
- [x] Bildklick öffnet das unveränderte Original vollständig und unverzerrt per object-fit:contain in einer bildschirmfüllenden Radix-Dialogansicht. Weiße Vor-/Zurückpfeile, zyklische Pfeiltasten-Navigation, Escape/Schließen, Fokusbindung und Rückgabe an den auslösenden Bildbutton, Bildzählung und sichtbare Alttexte/Credits. Mobile echte Touch-Wischsteuerung, dynamische Viewporthöhe/Safe-Area und sichere Abgrenzung von Zweifinger-Gesten.
- [x] Keine Fotos ersetzt, heruntergerechnet oder dauerhaft zugeschnitten. Quellen, Alttexte/Credits, Zahlen/Reihenfolge sämtlicher Bilder und vorhandene Originalformat-Datenflags unverändert; einheitlicher Vorschau-Ausschnitt ersetzt ausdrücklich die alte h-auto-Darstellung, volle Originalformate bleiben in der Großansicht. MusicalDetail-Aufruf/Abschnittsposition und Reiseangebote vor FAQ erhalten.
- [x] Galerie-Regressionen erweitert; nur obsolete Phantom-Vorschau- und Farbflächen-Höhenassertions auf den neuen Auftrag angepasst. Alle vorhandenen Original-URL-/Credit-/Reihenfolge-/Flag-/Hero-/Datenhashschutzprüfungen erhalten. Neun betroffene Testdateien/71 Tests, TypeScript, kompletter Produktionsbuild mit Affiliate-/Bild-/SEO-Gates für 50 Routen und diff --check bestanden.
- [x] Geschützte Chromium-QA aller 17 Galerien 393/1920px: 34 Ansichten bestanden, 3:4-Karten, große mobile Darstellung, identische Fotos/Alttexte/Reihenfolge, weiße Pfeile/Punkte, vollständige Originalansicht, Keyboard-Navigation und Focus-Return, keine JS-Fehler/Overflow. Alle neun Fotos von Phantom, Lord und Aschenbrödel jeweils auf beiden Breiten einzeln vollständig geöffnet; Punkt-/Pfeilnavigation geprüft. Echte mobile Touch-Eingabe bei Phantom wechselt das Großbild korrekt. Phantom-Galerie und vollständige Originalansicht mobil/Desktop visuell geprüft.
- [x] Zusätzliche WebKit-QA Phantom/Lord/Dracula je 393/1920px: sechs Ansichten bestanden, Hochkantformat, geladenes vollständiges Originalbild, Keyboard-Wechsel, Schließen/Focus-Return und kein Overflow. Keine Behauptung einer Prüfung auf einem echten iPhone. Partner/Tracking und Nicht-GET in sämtlicher QA blockiert, keine Partnerklicks oder Datenbankwrites.
- [x] Produktionsänderungen ausschließlich MusicalGallery.tsx und neue gekapselte MusicalGallery.css; Anforderungen/Architektur aktualisiert. Zentrale Daten, Header-/Startfotos/Crops, Home, MusicalDetail, CityDetail samt gerade verkürzten Abständen, globale CSS, Google-Titles/Descriptions/Prerender, Affiliate/Travelcircus/Consent/Linkconverter unverändert; TARZAN bleibt deaktiviert. Bestehendes Auto-Publish unverändert. Baseline/Rollback 2d58a1791640aaa6cb6a34e88ed33b0fc07e8110.

## 12.12.2026 – Einblicke in die Show früh auf allen Musical-Detailseiten

- [x] Nutzerfreigabe 19:20: Auf allen Musical-Detailseiten Header/oberer Ticketbutton → kurze Einleitung → Einblicke in die Show → Spielorte und Termine → vollständige weitere Beschreibung, Trailer, Story und Highlights. Für die Einleitung wird ausschließlich der bereits vorhandene musical.description-Kurztext verwendet. Desktop-Keyvisual mit bestehendem Ticketlink bleibt im oberen Einleitungsbereich.
- [x] MusicalGallery steht genau einmal nach der kurzen Einleitung und vor TourDates, nur bei vorhandenen Fotos. Galeriekomponente und CSS bleiben bytegleich: 3:4-Vorschauen, große mobile Fotos, weiße Pfeile/Punkte, vollständige Originalansicht und Navigation erhalten. Keine Bildquellen, Credits, Fotos oder Datenflags geändert.
- [x] Die ursprüngliche detailDescription-Absatzmap mit sämtlichen Inlineaufnahmen, Kampagnen, mobilen Trailern und Originalindizes bleibt bytegleich hinter den Terminen erhalten. Desktop-Trailer danach. TourDates-Props, Auswahl/Filter/Callbacks, gesamter Header/oberer CTA sowie der untere Teil ab Story nach Entfernung der verschobenen Galerie bytegleich zur Baseline bestätigt. Großer Ticketkasten, News, Pressestimmen, Travelcircus-Reiseangebote und untere Anzeigen bleiben weiter unten, Reiseangebote vor FAQ.
- [x] Fünf neue Positions-/Kurztext-/Einzelgalerie-/Medien-/Partnerregressionen. Drei bestehende Testdateien nur bezüglich genehmigter Positionsassertions angepasst. 28 betroffene Testdateien/167 Tests, TypeScript, kompletter Produktionsbuild mit Affiliate-/Bild-/SEO-Gates für 50 Routen sowie diff --check bestanden.
- [x] Geschützte Chromium-QA sämtlicher 21 aktiven Detailseiten bei 393/1920px: 42 Ansichten bestanden. Kurztexte, einzelne Galerie mit unveränderten Fotos/Alttexten/Reihenfolge, DOM-Reihenfolge und Geometrie, alle vollständigen Beschreibungsabsätze/Zwischenüberschriften, untere Ticket-/Reiseangebote, kein Overflow und keine JS-Fehler geprüft. Bestehende öffentliche Preisüberschreibungen dürfen im Kurztext Preisangaben ersetzen; nur diese Preisstellen wurden beim Fixture-Vergleich normalisiert, der übrige Kurztext und sämtliche vollständigen Beschreibungen weiter exakt geprüft. Keine Preis- oder Textlogik geändert.
- [x] Originalbildöffnung bei Phantom, Aschenbrödel und König der Löwen jeweils mobil/Desktop bestätigt: unveränderte Originalquelle, geladenes Bild, contain und Escape. Phantom-Galerieposition mobil/Desktop visuell geprüft. Keine Originalattachments erneut geöffnet. Keine Partnerklicks; Tracking, externe Partnerhosts und Nicht-GET in QA blockiert, keine Datenbankwrites. Keine Behauptung einer echten iPhone-Geräteprüfung.
- [x] Produktionsänderung ausschließlich MusicalDetail.tsx. Anforderungen/Architektur und Abschlusschronik aktualisiert. Zentrale Show-/News-/Tour-/Preisdaten, Home/Header/CityDetail, globale CSS, Google-Titles/Descriptions und statisches Prerender, Affiliate/Travelcircus/Consent/Linkconverter unverändert. TARZAN bleibt deaktiviert, historische offene Punkte unberührt. Bestehendes Auto-Publish unverändert. Baseline/Rollback 21fce9598b1d3edf3d2bc57168800bb9aab8ec15.

## 12.12.2026 – Über uns vorerst aus dem Footer entfernen

- [x] Nutzerauftrag20:45: Ausschließlich den Eintrag „Über uns“ aus FOOTER_INFORMATION_LINKS entfernt, da keine zugehörige Seite existiert. Gilt über den gemeinsamen Footer auf allen Seiten; keine neue Seite oder Ersatzverlinkung angelegt.
- [x] Datenschutz und Impressum behalten ihre vorhandenen URLs; Datenschutz-Einstellungen, Musical-/Städtelinks, Bildquellen, Affiliate-Hinweis, Gestaltung und sämtliche übrigen Footer-Inhalte bleiben unverändert. Produktionsdiff exakt eine entfernte Datenzeile, Footer.tsx bytegleich bestätigt.
- [x] Bestehenden Footer-Linktest gezielt angepasst, Negativprüfung für Über uns sowie Schutz der verbleibenden URLs ergänzt. Zwei betroffene Testdateien/fünf Tests, TypeScript und diff --check bestanden. Anforderungen ergänzt; keine Änderungen an Showdaten, Galerieposition, Preisen, Tourterminen, Google-Suchtexten, Affiliate/Consent/Linkconverter. TARZAN bleibt deaktiviert. Baseline/Rollback11710c1693f951efbdb670809e1b69678284f473; bestehendes Auto-Publish unverändert.

## 12.12.2026 – Mehr mobiler Galerieabstand und größerer Newsheader

- [x] Nutzerauftrag20:47: Unter allen vorhandenen Musicalgalerien mobil mehr Platz zu Spielorte & Termine. Ausschließlich äußere Galerieklasse vonpy-12/md:py-16 aufpt-12/pb-20/md:py-16 geändert: unten80statt48px, obenweiter48px, ab768px oben/untenweiter64px. Ohne Galerie kein zusätzlicher Abstand. Galerie-CSS, Fotos, Navigation, Originalansicht, MusicalDetail und TourDates bytegleich erhalten.
- [x] Nutzerauftrag20:49: Headerfoto bei „Was gerade auf den Bühnen passiert“ auf /news größer wie die anderen Header. Bisherige192/256px ersetzt durch60vh/min26rem mobil,70vh/min32rem ab768px sowieclamp44rem/46vw/60rem mitViewportbegrenzung ab1280px. Vorhandenes Bühnenfoto1920×815 unverändert geladen; vollbreit und unverzerrt object-cover. Bildquelle, Overlay, Überschrift, Textposition, Newsinhalte, Filter, Links, Google-Suchtexte und statischer Prerender unverändert. Keine gemeinsamen Hero-CSS-Regeln geändert.
- [x] Je eine gezielte Galerie-Render-/Newsheader-Regression ergänzt. Fünf betroffene Testdateien/34Tests, TypeScript und diff --check bestanden. Enger Schutzvergleich: Galerieproduktion exakt eine Klassenänderung; zentrale Daten, Newsquelle, globale CSS, TourDates, MusicalDetail, Prerender und Affiliate-/Consent-/Linkconverterbereiche unverändert. Anforderungen/Architektur abgeglichen; Footer ohne Über uns erhalten, TARZAN deaktiviert.
- [x] Geschützte Chromium-QA14Ansichten bestanden: Newsheader320/393/430/768/1440/1920px mit echter geladener1920×815-Quelle, korrekter Höhe/ voller Breite, unverzerrtem Foto, vollständig sichtbarer Überschrift und ohne Overflow/JS-Fehler. Galerieabstand Phantom/Aschenbrödel/KDL jeweils393/1920: mobil80pxGaleriepadding plus16pxTerminpadding =96pxNavigation→Terminüberschrift; Desktopweiter64+64=128px. Rapunzel393/1920 ohne Galerie unverändert. Newsheader mobil/Desktop und mobiler Galerieabschluss visuell geprüft. Keine Partnerklicks; Tracking/Partnerhosts und Nicht-GET inQA blockiert, keine Datenbankwrites. Keine echte-iPhone-Prüfung behauptet.
- [x] Produktionsänderungen ausschließlich MusicalGallery.tsx und NewsList.tsx. Bestehendes Auto-Publish unverändert. Baseline/Rollback8b55ba27478207c106d15b9c07c7b22bee50b5f7.

## 12.12.2026 – Klareres Newsbild, kompakter Übergang, emotionaler Einstieg ohne Showfilter

- [x] Nutzerauftrag21:08: Die dunkle Gradient-Überlagerung im großen Newsheader vollständig entfernt, kein Ersatzschatten oder Bildfilter. Vorhandenes Foto, Bildhöhe/Ausschnitt, Überschrift und Textposition unverändert. Oberes Inhalts-Padding unter dem Foto von40auf24px mobil und56auf32px Desktop verringert; unteres Padding40/56px bleibt erhalten. Der zuvor vergrößerte mobile Galerieabstand auf Musicalseiten wird nicht geändert.
- [x] Nutzerauftrag21:09: Sichtbare News-Einleitung emotionaler mit praktischen Spielplaninfos: „Neue Shows, große Premieren und Bühnenmomente, die dein Herz berühren – dazu aktuelle Tourtermine und wichtige Spielplanänderungen. Entdecke, was die Musicalwelt bewegt.“ Nur vorhandener Absatz in NewsList.tsx geändert; Überschrift, zentrale Newsartikel, Google-Titles/Descriptions und statisches SEO-HTML bleiben unverändert.
- [x] Nutzerauftrag21:10: Showfilter samt Zurücksetzen-Taste, ausschließlich zugehörigen Zuständen/Ableitungen und Imports entfernt. NewsList zeigt direkt alle getNewsArticles()-Meldungen in vorhandener Reihenfolge mit unveränderten NewsCard-/Weiterlesen-Links; allgemeine Leermeldung erhalten. Zentrale Filterhelper und andere Seiten bleiben unberührt.
- [x] Bestehende Filterassertion auf genehmigte filterfreie Übersicht angepasst; neue Regressionen gegen Bildabdunklung/Schatten, für kompaktes Padding und emotionalen Text mit Tourterminen/Spielplanänderungen. Drei betroffene Testdateien/28Tests, TypeScript und diff --check bestanden.
- [x] Geschützte Chromium-QA393/1920px bestanden: vorhandenes1920×815-Newsfoto geladen, echte unveränderte600/883.1875px-Headerhöhe im1000px-Viewport, voller Breite/object-cover, keine Bildfilter/Bild-/Textschatten oder dunklen Overlayflächen. Inhalts-Paddings24/32px oben und40/56px unten bestätigt, emotionale Einleitung exakt, Showfilter/Reset fehlen, alle drei Newslinks exakt in Quellreihenfolge erhalten, keine JS-Fehler/Overflow. Beide Ansichten visuell geprüft. Keine Partnerklicks, Nicht-GET/Tracking/Partnerhosts blockiert, keine Datenbankwrites. Keine echte-iPhone-Geräteprüfung behauptet.
- [x] Produktionsänderung ausschließlich NewsList.tsx; Anforderungen/Architektur abgeglichen. News-/Show-/Preisdaten, Bilder, übrige Header, Galerie und mobiler Galerieabstand, Tourtermine, Google-Suchtexte/Prerender sowie Affiliate/Consent/Linkconverter unverändert. TARZAN bleibt deaktiviert, Footer ohne Über uns erhalten. Bestehendes Auto-Publish unverändert. Baseline/Rollbackbc8420a299c32424cb906c1d19ae8681bdc4ef06.

## 12.12.2026 – Blaue Hinterlegung der Backstage-Ticker-Beschriftungen

- [x] Nutzerauftrag21:37: Alle vorhandenen Backstage-Ticker-Beschriftungen im Newsheader sowie gemeinsamen Newsbereichen auf Musicaldetail- und Newsartikelseiten erhalten eine weiche dunkelblaue Fläche mit dezentem blauem Flächenschatten, stilistisch wie die abgerundeten Startslider-Titelflächen. Schrift und Zeitungsicon bleiben im vorhandenen Gold. Nur die kleine Beschriftung hinterlegt, kein großer Überschriftenkasten, kein Buchstabenschatten und keine erneute Bildabdunklung.
- [x] Neue gekapselte NewsTeaserSection.css mit .news-backstage-label, em-Padding/0.2em-Rundung, rgb12/28/56 bei80Prozent Hintergrund und25Prozent Schatten. Genau zwei bestehende Spans erhalten Klasse/Testid; NewsTeaserSection importiert CSS und stellt sie über den bestehenden NewsCard-Import auch NewsList bereit. Startslider/Starttitel-CSS, goldene Laufschrift, Bilder, große Headermaße, kompakter Inhaltsabstand, emotionaler Einstieg, filterfreie Newsübersicht und sämtliche Artikel/Links unverändert.
- [x] Drei neue Render-/Integrations-/Scope-Regressionen für Hinterlegung, Goldschrift/Icon, gemeinsamen CSS-Import und fehlendes Fotooverlay. Drei betroffene Testdateien/23Tests, TypeScript und diff --check bestanden. Schutzdiff bestätigt unveränderte Startslider, globale CSS, zentrale News-/Showdaten, MusicalDetail, Galerie sowie Google-Suchtexte und Prerender.
- [x] Geschützte Chromium-QA Newsübersicht, ZIZ-Newsartikel und Dracula-Detail je393/1920px: sechs Ansichten bestanden. Alle Labels exakt Backstage-Ticker, einheitliche blaue Hinterlegung/Schatten/Rundung, Goldschrift und identische Iconfarbe, kein Textschatten/Overflow/JS-Fehler. Newsfoto weiterhin ohne Filter/Bildschatten, bisheriges24/32px-Inhaltspadding und fehlender Showfilter erhalten. Newslabel mobil/Desktop visuell geprüft. Keine Partnerklicks; Nicht-GET/Tracking/Partnerhosts blockiert, keine Datenbankwrites. Keine echte-iPhone-Prüfung behauptet.
- [x] Anforderungen/Architektur und Abschlusschronik ergänzt. Affiliate/Travelcircus/Consent/Linkconverter unverändert, TARZAN bleibt deaktiviert. Bestehendes Auto-Publish unverändert. Baseline/Rollback74ae931368ae36f6c6312fa083f09ec68522d903.

## 12.12.2026 – Backstage-Ticker wie Startheader-Titel, ausdrücklich ohne Blau

- [x] Nutzerpräzisierung22:43: Nur die vorhandenen Backstage-Ticker-Beschriftungen wie die Startseiten-Headertitel hinterlegen, nicht blau. Ausschließlich .news-backstage-label in NewsTeaserSection.css erhält exakt die Startheader-Deklarationen: Padding0.08em/0.22em, Rundung0.2em, rgb(10 10 10 / 46%), neutraler16%-Flächenschatten, beide box-decoration-break:clone und text-shadow:none. Schrift/Icon bleiben gold; große Newsüberschrift und Foto unverändert.
- [x] Drei bestehende Beschriftungstests auf neutralen Stil umgestellt, mit exaktem Deklarationsvergleich zur unveränderten Startslider-Referenz. Drei betroffene Testdateien/23Tests, TypeScript und diff --check bestanden. Anforderungen/Architektur in place korrigiert; die missverstandene blaue Vorgabe ist nicht mehr aktiv.
- [x] Geschützte Chromium-QA Newsübersicht und Dracula-Detail je393/1920px: vier Ansichten bestanden, neutraler Hintergrund/Schatten, Goldschrift, kein Textschatten/Overflow/JS-Fehler. Newsfoto vollständig geladen, ohne Filter/Bildschatten; kein Showfilter. Aktuelle Newsübersicht mobil/Desktop visuell geprüft. Nicht-GET/Tracking/Partnerhosts blockiert, keine Partnerklicks oder Datenbankwrites, keine echte-iPhone-Geräteprüfung behauptet.
- [x] Produktionsdiff ausschließlich NewsTeaserSection.css. Startslider-CSS, NewsList/NewsTeaserSection-JSX, Fotos/Headermaße/Abstände, emotionale Einleitung, News-/Show-/Tour-/Preisdaten, Google-Suchtexte, Affiliate/Travelcircus/Consent/Linkconverter unverändert. TARZAN bleibt deaktiviert. Historische Chronik nur ergänzt, bestehendes Auto-Publish unverändert. Baseline/Rollback9e03edb8b379520365829a61c8ca3666fdd319dc.

## 13.12.2026 – Leere Stadtseiten samt Teasern ausblenden

- [x] Nutzerauftrag12.12.23:57: Städte ohne laufendes oder künftiges aktives Musicalprogramm inklusive Teasern ausblenden. Aktuell Oberhausen und Solingen;21andere Städte bleiben sichtbar. Keine Stadt-/Showdaten gelöscht, künftige Gastspiele und offene Spielzeiten bleiben geschützt. Bremen samt KleinerLord10.–12.12.2027 erhalten.
- [x] Zentrale getActiveCities-Ableitung aus bestehendem getActiveMusicalCountByCity; Startseitenraster, CityDetail-Direktguard/Weitere-Städte, Footer und Stadtlinks in TourDates filtern konsistent. Weitere-Städte vor Sortierung/Begrenzung gefiltert; vorhandene CityCard- und Route-Scrollnavigation bleiben bytegleich. Keine Änderung an Such-/PLZfiltern, Ticketbuttons oder Tourterminen. Stadtdaten erscheinen mit neuem aktivem Programm wieder, ohne permanente Sperrliste.
- [x] Statischer Prerender erzeugt nur die21aktiven Stadtseiten, verlinkt keine leeren Ziele und behält deren Google-Suchtexte unverändert. Sitemap war bereits aktiv gefiltert und bleibt bytegleich. Express-Guard vor dem Seitenfallback und bestehender Edge-Handler liefern für ausgeblendete/unbekannte Städte404/noindex/no-store mit GET/HEAD statt200/SPA. Clientseitig keine City-Schemas oder leeren Programmseiten. Statisches Buildgate prüft die fehlenden Stadtdateien und sämtliche internen Stadtlinks.
- [x] Elf neue Daten-/Nichtmutations-/Reaktivierungs-/Zukunfts-/Scope-/Hashregressionen plus fünf HTTP-/Edge-Tests. Autorisierte Gesamthashes für Datenhelper/Homefilter gezielt aktualisiert; neue exakte Normalisierung sichert sämtliche übrigen data.ts-/Homebytes gegen Baseline4ff83ef. Eine bereits in der Baseline fehlerhafte historische Dracula-Phantom-Hashassertion auf die am11.12.21:29freigegebenen heroImage/Alt-Felder korrigiert; volle Phantom-Baseline nachgewiesen, keine Produktionsbildänderung. Final31betroffene Testdateien/522Tests, TypeScript,diffcheck und vollständiger Produktionsbuild mit Affiliate-/Bild-/SEO-Gates48Routen bestanden.
- [x] Geschützte Chromium-QA393/1920px:21Stadtteaser, keine0-Musicalkarten/Links zu Oberhausen/Solingen; Bremen-Klick aus tiefer Startseitenposition landet oben, zukünftige lokale Gastspiele erhalten; clientseitige ausgeblendete Stadt ohne Header/Programm/City-Schema. Acht direkte HTTP-Fälle Oberhausen/Solingen jeweils GET/HEAD mit/ohneSlash404/noindex/no-store. Insgesamt14Fälle bestanden, keineJS-Fehler/Overflow. Finale mobile Städteübersicht und Desktop-Bremenseite mit geladenen Originalstadtfotos visuell geprüft. Bildhost images.unsplash.com in QA zugelassen, nachdem die erste Aufnahme ihn noch blockierte; keine Produktionsquelle verändert. Keine Partnerklicks, Nicht-GET/Tracking/Partnerhosts im Browser blockiert, keine Datenbankwrites, keine echte-iPhone-Prüfung behauptet.
- [x] Anforderungen/Architektur abgeglichen, historische Chronik nur ergänzt. Zentrale Datenobjekte, Fotos/Crops/CSS, Header/Startslider, News, Galerien, Preise, Tourtermine, aktive Google-Texte, Affiliate/Travelcircus/Consent/Linkconverter unverändert;TARZANdeaktiviert. BestehendesAuto-Publish unverändert. Baseline/Rollback4ff83efafa455a789b5c29f1ddafa919bcc697fa.

## 13.12.2026 – Galerieabstand außen und offenere showfarbige Infoflächen

- [x] Nutzerpräzisierung10:10: Zusätzlichen mobilen Galerieabstand aus der farbigen Fläche unter diese verlegt. MusicalGallery erhält ausschließlich py-12 mb-8 md:py-16 md:mb-0: inneres Padding oben/unten48px, Außenabstand32px vor Spielorte & Termine; Desktop64px und kein neuer Außenabstand. Flex-Elterncontainer verhindert Margin-Collapse. Ohne Fotos kein Zusatzabstand. Bilder, weiße Pfeile/Punkte, Originalansicht und Terminbereich unverändert.
- [x] Nutzerauftrag10:15: „Alles, was du wissen musst“ in jeweiliger vorhandener Showfarbe. Lokal gekapselte MusicalShowFacts.css: Abschnitt einfarbig --musical-color, Fakten-/FAQ-Felder einfarbig --musical-color-deep,24px-Rundung, ohne Rahmen/dekorative oder Hover-Schatten. Texte, Faktenicons und FAQ-Pfeile schwarz/weiß über vorhandene --musical-foreground-Kontrastwahl. Inhalte/Veranstalter und Radix-single/collapsible-Funktion erhalten; Tastaturfokus bleibt sichtbar. Keine neue Palette oder globale Accordion-/CSS-Änderung.
- [x] Nutzerauftrag10:17: „Das erwartet dich“ bei allen Shows mit uspItems ohne inneren Kasten, getönten Innenhintergrund, Headline-/Raster-Trennlinien oder kleine hinterlegte Iconkästen. Bestehende Showfarbfläche, Inhalte, Iconmap, Reihenfolge, responsive Anordnung und Motion-Einblendung bleiben erhalten. Nur gemeinsamer Highlights-Zweig verändert, keine Show-ID-Ausnahmen.
- [x] Final12betroffene Testdateien/105Tests, TypeScript,diffcheck und Produktionsbuild mit bestehenden Affiliate-/Bild-/SEO-Gates bestanden;47kanonische SEO-Routen generiert. Buildbedingte Sitemap-Dateiänderung verworfen, Sitemap-Quelle bleibt unverändert. Unabhängiger read-only Review meldet keine bestätigten Bugs/Scope- oder Kontrastprobleme.
- [x] Geschützte Chromium-QA:10Galeriefälle Phantom/Aschenbrödel/KDL/Rapunzel mobil/Desktop einschließlich767/768px. Exakt48px mobiles Innenpadding,32px neutraler Außenabstand,48px Farbunterkante bis Headline; Desktop64px Innenpadding/0Außenabstand, ohne Galerie unverändert. Acht weitere Info-/Highlights-Ansichten KDL/MJ/Eiskönigin/Rapunzel je393/1920px: Show-/Deepfarben,24px-Rundung, keine Rahmen/Schatten/Verläufe in Infofeldern, schwarze/weiße Icons und FAQ-Pfeile, FAQ per Enter öffnen/schließen, Inhalte und rahmenfreie transparente Highlights-Innenflächen bestanden. Kein Overflow/JS-Fehler. Galerieübergang mobil/Desktop, gelbe/rote Infoflächen und Desktop-Highlights visuell geprüft. Erster QA-Datenvergleich erwartete statischen Eiskönigin-Ticketpreis; auf vorhandenen dynamischen Sheet-Preisfall korrigiert, kein Produktionspreis geändert. Keine Partnerklicks, Nicht-GET/Tracking/Partnerhosts blockiert, keine DBwrites, keine echte-iPhone-Geräteprüfung behauptet.
- [x] Schutzdiff: MusicalDetail außerhalb Highlights bytegleich, MusicalGallery nach Normalisierung genau einer Klasse bytegleich. Show-/Tour-/Preis-/Newsdaten, Headerfotos/Crops, Startseite/Stadtlogik, Google-Suchtexte/Prerenderquelle, Affiliate/Travelcircus/Consent/Linkconverter unverändert; TARZAN bleibt deaktiviert. Anforderungen/Architektur in place abgeglichen, historische Chronik nur ergänzt. Bestehendes Auto-Publish unverändert. Baseline/Rollbackf65a9b9de4401647fd4df05b3802ec2d2a2f441c.

## 13.12.2026 – Klares KDL-Gelb und weiße Aschenbrödel-Infos, Pink/Rot erhalten

- [x] Nutzer11:09–11:15: Grau-/senfig wirkende KDL-Infofelder moderner; ausdrücklich bestätigte & JULIA-Pink- und MJ-Rot-Ton-in-Ton-Kombinationen bleiben erhalten. Nur KDL-Fakten/FAQ-Felder erhalten82Prozent bestehendes Showgelb plus18Prozent Weiß, ohne Grau-/Schwarzmischung. Abschnittsgelb und schwarze Schrift/Icons bleiben unverändert. Allgemeine Aufhellung anderer Shows verworfen, nicht gesichert/veröffentlicht.
- [x] Nutzer11:14: Weiße Font im gezeigten blauen Aschenbrödel-Bereich. Ausschließlich .musical-show-facts unter dreihaselnuesse erhält --foreground:white, kräftiges Blau#0873E6 und Feldblau#0869D4. Überschrift, Fakten, Icons, FAQ-Texte und Pfeile weiß; kleine Texte mit4,56:1/5,27:1Kontrast. Kein Farbwechsel in Header, Galerie, Highlights, Tickets oder globaler Palette; keine Rahmen/Schattenergänzung.
- [x] Zwei gezielte CSS-/Scope-/Kontrastregressionen. Final4Testdateien/51Tests, TypeScript und diffcheck bestanden. Vier geschützte KDL/&JULIA-Browserfälle393/1920 bestätigen klares Gelb beziehungsweise unverändertes Pink/Weiß. Vier weitere Aschenbrödel/MJ-Fälle393/1920 bestätigen weiße blaue Infos beziehungsweise unverändertes Rot/Weiß. Alle mit24px-Rundung, ohne Rahmen/Schatten/Verlauf in Infofeldern, erhaltenen Inhalten, FAQ-Enter-Öffnen/Schließen, ohne Overflow/JS-Fehler. KDLmobil sowie Aschenbrödelmobil/Desktop visuell geprüft. Nicht-GET/Partner-/Trackinghosts blockiert, keine Partnerklicks/DBwrites, keine echte-iPhone-Geräteprüfung behauptet.
- [x] Produktion ausschließlich drei lokale zusätzliche CSS-Regeln; MusicalDetail/ShowFacts-JSX, zentrale Farben/Daten/Preise/Tour-/Newsdaten, Header/Startseite/Stadtseiten, Galerieabstand, Google-Suchtexte, Reiseangebote/Affiliate/Consent/Linkconverter unverändert. TARZAN bleibt deaktiviert. Anforderungen/Architektur in place präzisiert, historische Chronik nur ergänzt; bestehendes Auto-Publish unverändert. Baseline/Rollbackfda4c9c1fd7ceb68509e047f544555153f0a87a7.

## 13.12.2026 – Showfarbige Pressestimmen und gleichmäßiger Ticketbox-Übergang

- [x] Nutzer11:18–11:19 präzisiert Farbgebung der Pressestimmen: gemeinsame MusicalQuotes-Section statt Grauverlauf einfarbig in vorhandener Showfarbe, Karten in vorhandener Deep-Ton-in-Ton-Farbe. Zitat, Quellenzeile und Quote-Icon im bestehenden Schwarz-Weiß-Showkontrast. Graue Kontur transparent statt sichtbar,1px-Geometrie erhalten, keine Hover-Schatten. Überschrift, Zitate/Quellen/Reihenfolge, maximal3Karten,8px-Rundung,32px-Kartenpadding und responsives Raster unverändert. Keine neuen Inhalte/Quellenlinks.
- [x] Nutzer11:21: Box-Abstände oben/unten optimieren und vereinheitlichen. Ticketabschnitt besitzt bereits symmetrische32/40px-Außenabstände und bleibt bytegleich; Pressestimmen von64px auf dieselben32px mobil/40px ab768px angeglichen. Direkter Abstand Ticketkasten-Unterkante bis Pressestimmenheadline jetzt64/80px statt96/104px. Newszwischenbereich unverändert. Keine inneren Ticketbox-, CTA-, Link- oder Positionsänderungen.
- [x] Zehn neue Render-/Scope-/Datenbestandsregressionen; Final5Testdateien/49Tests,TypeScript,diffcheck und Produktionsbuild mit bestehenden Affiliate-/Bild-/SEO-Gates bestanden;47kanonischeRouten. Generated-Sitemap-Dateidiff zurückgenommen, Quelle bleibt unverändert. Fehlender Reactimport für neue SSR-Tests minimal ergänzt; keine Produktionslaufzeitfehlermeldung.
- [x] GeschützteChromiumQA Prada/&JULIA/Dracula/Starlight je393/1920px: achtAnsichten bestanden. Show-/Deepfarben und schwarze/weiße Texte/Quellen/Icons exakt, keine Graufläche/Bildverläufe/Kartenschatten,Konturtransparent/Rundung8px/Innen32px erhalten; sämtliche sichtbaren Originalzitate/Quellen unverändert,keinOverflow/JSFehler. PradaTicketabstand real gemessen oben/unten32/32px mobil und40/40px Desktop; nächsteHeadline64/80px abBoxunterkante. Anzeige/Reiseangebot direkt danach unverändert vorhanden; mobile/Desktopansicht visuell geprüft. KeinePartnerklicks, NichtGET/Tracking/Partnerhosts blockiert,keineDBwrites,keineechte-iPhone-Geräteprüfung behauptet.
- [x] Produktion ausschließlich MusicalQuotes.tsx plus eigene MusicalQuotes.css. MusicalDetail samt Ticketbox/Anzeigen/Reiseangebote, Show-/Preis-/Tour-/Newsdaten,Header/Fotos,Gallery/Facts samt vorherigenKDL/Aschenbrödelkorrekturen,Google-Suchtexte,Affiliate/Consent/Linkconverter unverändert;TARZANdeaktiviert. Anforderungen/Architektur in place abgeglichen,historischeChroniknurergänzt. BestehendesAutoPublish unverändert. Baseline/Rollbackf5e18746 (vollerBaselineSHA via Git-Historie).

## 13.12.2026 – Mehr Luft oberhalb und unterhalb der Pressestimmen

- [x] Nutzer11:54 „Mehr Abstand nach oben und unten“: ausschließlich gemeinsame MusicalQuotes-Abschnittsklasse von py-8/md:py-10 auf py-16/md:py-20 erhöht. Farbiges Padding oben/unten jetzt64/64px mobil und80/80px ab768px statt32/40px. Alle Musicalseiten mit Pressestimmen nutzen denselben Abschnitt; ohne Zitate weiterhin kein Bereich.
- [x] Ticketabschnitt unverändert oben/unten32px mobil/40px Desktop. Direkter Prada-Abstand Ticketkasten-Unterkante bis Pressestimmenüberschrift real gemessen96px mobil/120px Desktop. Farben, Originalzitate/Quellen, Überschrift, maximal3Karten, Raster, Rundung, innere Kartenabstände, Anzeigen-/Reiseangebotsposition und Ticketlinks unverändert.
- [x] Zwei gezielte Testdateien/11Tests, TypeScript und git diff --check bestanden. Vier geschützte Chromium-Ansichten Prada/&JULIA je393/1920px bestätigen64/80px symmetrisches Padding, unveränderte Show-/Deepfarben und Texte/Icons, Originalzitate/Quellen, keine Rahmen-/Schattenänderung, kein Overflow/JSFehler. Prada mobil/Desktop visuell geprüft. Keine Partnerklicks/NichtGET/DBwrites; keine echte-iPhone-Geräteprüfung behauptet. Kein unnötiger neuer Vollbuild für die einzelne Abstandsklasse.
- [x] Produktionsschutz nach Klassen-Normalisierung exakt bytegleich zur Baseline. MusicalQuotes.css, MusicalDetail samt Ticketbox/Anzeigen/Reiseangebote, Show-/Preis-/Tour-/Newsdaten, Header/Fotos, Galerie/Facts und Google-Suchtexte/Affiliate/Consent/Linkconverter unverändert; TARZAN bleibt deaktiviert. Anforderungen/Architektur in place abgeglichen, historische Chronik nur ergänzt. Bestehendes AutoPublish unverändert. Baseline/Rollback52814fedb84048d84d380167d455dc81507f1ad4.

## 13.12.2026 – Kräftigere TINA-/Nicht-Top-Infofarben und sinnvolle weiße Schrift

- [x] Nutzer12:01–12:02: TINA und alle Nicht-Top-Shows farblich anpassen, weiße Font wo sinnvoll. Gemeinsamer musical-info-theme-Helper für alle9 aktiven Nicht-Top-Shows, zentrale FEATURED_MUSICAL_IDS schützt12Tops. Aktivität über getActiveMusicals, einschließlich vorhandenem Fack-ju-Göhte-Slugalias. TINA lokal klares Gelb#FFD500/Felder#FFDD2E statt Ocker. Andere vorhandene Farbfamilien klarer/voll gesättigt. Dunklere Blau-/Violett-/Rotflächen mit weißer Schrift/Icons und mindestens4,5:1Kontrast; helle Gelb-/Orange-/Türkisflächen dunkel beschriftet, Felder mit18Prozent Weiß statt schmutziger Deep-Abstufung.
- [x] Ausschließlich Fakten-/FAQ-Section erhält drei lokale Farbvariablen; Detailseite übergibt nur musicalId. Für Tops, inaktive/unbekannte IDs kein Override. KDLhellgelb, MJrot/weiß, &JULIApink/weiß und Aschenbrödelblau/weiß unverändert. Inhalte, Rundung24px, Layout, Sectionposition, Abstände, FAQ-Funktion/Fokus bleiben erhalten. Globale Palette, Header/Galerie/Highlights/Pressestimmen/Ticketbox/Anzeigen und Partnerpfade bleiben unverändert.
- [x] Final5gezielte Testdateien/207Tests, TypeScript und Productionbuild mit bestehenden Affiliate-/Bild-/SEO-Gates47kanonischeRouten sowie diffcheck bestanden.34neue Fälle sichern Nicht-Top-Abdeckung, Kontrast, Top-Schutz, Fallback, Nichtmutation und lokale Renderanbindung. Überholte Sourceassertion ausschließlich um die autorisierte Show-ID ergänzt. Buildbedingten generierten Sitemapdiff verworfen; keine Stadt-/SEO-Quelländerung. Unabhängiger read-only Review ohne weitere bestätigte Befunde, niedrigster berechneter Farbkontrast4,5344:1.
- [x] Geschützte Chromium-QA alle21aktivenShows jeweils393/1920px:42AnsichtenPASS. Fakten-/FAQ-Farben und Text-/Iconkontrast,24px-Rundung/keineRahmenSchattenVerläufe, Originalinhalte und FAQ-Enter-Öffnen/Schließen geprüft. Eltern-Showfarbe unverändert, Inline-Override nur9Nicht-Tops. Kein Overflow/JSFehler; TINA mobil/Desktop und Rapunzelmobil visuell geprüft. KeinePartnerklicks/NichtGET/DBwrites; Original-Screenshot nicht erneut geöffnet, keineechte-iPhone-Prüfung behauptet.
- [x] Schutzdiff: MusicalDetail nach Normalisierung des einen neuen Props bytegleich. Zentrale Show-/Preis-/Tour-/Newsdaten, Google-Suchtexte, Affiliate/Travelcircus/Consent/Linkconverter und weitere Produktionsdateien unverändert;TARZANdeaktiviert. Anforderungen/Architektur in place abgeglichen, Chronik nur ergänzt. BestehendesAutoPublish unverändert. Baseline/Rollbacka7f223738a2cb210f8090af8ddbce3560a0cbd17.

## 13.12.2026 – TINA: dunkleres Goldgelb mit durchgehend weißer Info-/FAQ-Schrift

- [x] Nutzer12:12: TINA weiterhin grau wahrgenommen, Schrift in allen FAQs ausdrücklich weiß und anderer Farbton. Präzisierung Goldgelb, zuletzt ausdrücklich etwas dunkler wegen Weißkontrast. Vorige Hellgelb-/Dunkelschriftvariante ersetzt: ausschließlich lokale TINA-Infofarbe#9C6800, Felder#8F5C00 und Vordergrund#FFFFFF. Überschrift, Fakten, FAQ-Fragen und -Antworten, Icons und FAQ-Pfeile gemeinsam weiß. Kein Grau, keine neue Rahmen-/Schatten-/Layoutänderung.
- [x] Zwei gezielte Testdateien/62Tests, TypeScript und diffcheck bestanden. Weißkontrast rechnerisch4,7796:1 auf Abschnitt/5,6775:1 auf Feldern. Vier geschützte Chromium-Ansichten TINA/&JULIA jeweils393/1920pxPASS; alle5TINA-FAQs jeBreite perEnter geöffnet/geschlossen und Frage-/Antwortschrift im aufgeklappten Zustand tatsächlich weiß geprüft. Icons/Farben,24px-Rundung/keineRahmenSchattenVerläufe, Originalinhalte und unveränderte Elternfarbe bestätigt. TINA-FAQs mobil/Desktop visuell geprüft. KeinePartnerklicks/NichtGET/DBwrites, keineechte-iPhone-Prüfung behauptet. Anfängliche Syntaxfehler nur in QA-Exportscript behoben, keine Produktionsregression.
- [x] Produktionsänderung ausschließlich TINA-Branch im vorhandenen lokalen Infohelper. Andere8Nicht-Top-Infofarben anhand vorheriger Erwartungswerte identisch,12TopshowsweiterohneOverride. MusicalDetail/ShowFacts-JSX/CSS, globale Showpalette, Daten/Preise/Tourtermine, Header/Bilder, Anzeigen/Reiseangebote/Affiliate/Consent/Linkconverter und Google-Suchtexte unverändert;TARZANdeaktiviert. Anforderungen/Architektur in place auf jüngste Präzisierung abgeglichen, Chronik nur ergänzt. BestehendesAutoPublish unverändert. Baseline/Rollback4c9b6d948629d0f86975a172dc72aba80b87b08c.

## 13.12.2026 – Weiße Showtexte, Dracula-Rot, klares KDL-Gelb und Salon ohne Galerie

- [x] Nutzerpräzisierungen22:13–22:25 vollständig umgesetzt: Eiskönigin, Aschenbrödel und Bibi & Tina Galerie-/Story-/Highlights-/Fakten-/FAQ-Schrift und Icons weiß auf lokal kontraststärkerem Blau#0873E6/#0869D4. KDL ausschließlich Highlights einfarbig#FFDD00 ohne Deep-Verlauf. Dracula zentrale Palette ausdrücklich Rot#E60B1D/#CF0A1A mit Weiß samt abgeleiteten Infoflächen. Salon Rosie Story/Highlights/FaktenFAQ weiß auf Orange#C04F00/#AD4700, nur dessen Galerie mit ID-Guard entfernt; Headerbild und Bilddaten erhalten. TINA gewünschte vier Flächen weiß auf bestätigtem Gold#9C6800/#8F5C00, Galerie/Story/Highlights ohne gedämpften Verlauf.
- [x] Sechs gezielte Testdateien/191Tests, TypeScript und diffcheck PASS. Geschützte Chromium-QA16Ansichten für die sieben geänderten Shows und MJ als Guard jeweils393/1920px PASS; 84FAQ-Öffnungen samt tatsächlich weißen Fragen/Antworten/Icons und Tastatur-Schließen geprüft. Originaltexte und Bildquellen/Alttexte unverändert, keine Galerie bei Salon Rosie, kein Overflow/JSFehler. Alle geänderten Shows mobil/Desktop visuell geprüft. Keine Partnerklicks/NichtGET/DBwrites; Originalattachments nicht erneut geöffnet, keine echte-iPhone-Prüfung behauptet. QA-Erwartung bei vorhandener dynamischer FAQ-Preisangleichung normalisiert; keine Preisänderung implementiert.
- [x] Produktionsumfang vier Dateien: index.css lokale Scopes, Visualpalette exakt Dracula, Infohelper exakt Salon-Branch, MusicalDetail exakt Salon-Galerieguard. Restliches Detail-JSX nach Normalisierung bytegleich; Daten/Preise/Tourtermine, Google-Suchtexte, Fotos/Crops/Headergeometrie, Partner/Travelcircus/Consent/Linkconverter unverändert; TARZAN deaktiviert. Unabhängiger read-only Review ohne bestätigte Implementierungsfehler (vor TINA-Ergänzung); TINA durch eigene Regression/Browserprüfung abgesichert. Anforderungen/Architektur konsistent ergänzt, Chronik nur angehängt. Baseline/Rollback952a208e9f9ead045c5b7ff8fa9fba65cb9f2523. Separater neuer Auftrag Umkreisfenster-Farbgebung wird unabhängig bearbeitet.

## 13.12.2026 – Umkreisfenster heller und einladender in Creme/Gold

- [x] Nutzer22:28: Farbgebung des gezeigten Header-Umkreisfensters freundlicher, knalliger und schöner. Ausschließlich eigener Header.location.css-Scope unter header-location-panel: Cremeweiß#FFFCF3, weiße Eingabe, Hellgelb#FFE9AD, kräftiges Gold#FFD22E, dunkle Schrift#241C0A, sichtbarer Goldfokus#805900. Hover, Disabled, Fehler und aktive Auswahl kontrastreich abgestimmt. Keine Änderung an Geometrie oder Beschriftungen.
- [x] Vier gezielte Testdateien/47Tests, TypeScript und diffcheck PASS. Geschützte Chromium-Interaktionsprüfung320/393/768/1920pxPASS: Öffnen, PLZ-Ziffernfilterung, Finden aktiv/deaktiviert, Löschen, Radius perEnter, aria-pressed, Escape/Schließen, gegenseitiger Ausschluss mit Lupe, Lupe weiterhin dunkel, Navi nach Schließen unverändert, kein Overflow/JSFehler. Vorhandene Ein-/Ausblend- und Farbtransitionen im QA-Script korrekt abgewartet; keine Produktionskorrektur nötig. Tatsächlich gemessener Textkontrast im aktiven Fenster mindestens11,65:1, ergänzende statische Disabled-/Fehler-/Fokuskontraste bestanden. Eigene393/1920Aufnahmen visuell geprüft. Kein echter Standort angefordert, keine Partnerklicks/NichtGET/DBwrites; Originalattachment nicht erneut geöffnet, keine echte-iPhone-Prüfung behauptet.
- [x] Header.tsx vollständig bytegleich; Header.search.css ausschließlich Import der eigenen Farbdatei ergänzt. Gemeinsame dunkle Lupe-Suche, Headerkreise, Hauptfilter, alle Funktionen, Showfarben, Daten/Preise/Termine, Google-Suchtexte, Bilder und Affiliate/Consent/Linkconverter unverändert. Drei Popup-Code-/Testdateien plus Anforderungs-/Architekturabgleich und append-onlyChronik. Baseline/Rollback8311b31608d7f27def6428595105af8c22409131, bestehendesAutoPublish.

## 13.12.2026 – KDL ausdrücklich weiße Schrift bei unverändertem leuchtenden Gelb

- [x] Nutzer22:34: KDL-Schrift ebenfalls weiß. Ausschließlich lokale --musical-foreground:#FFFFFF unter Detailtestid/Show-ID und gallery/story/highlights/facts ergänzt. Überschriften, Story-/Highlighttexte, Icons, Fakten, FAQ-Fragen und aufgeklappte Antworten/Pfeile weiß. Leuchtendes Gelb#FFDD00, Deep#E6C700, hellgelbe Infofelder und einfarbiger KDL-Highlightsgrund unverändert. Auf geringeren Weiß-Gelb-Kontrast ausdrücklich hingewiesen; keine erneute unerwünschte dunklere/graue Tönung eingeführt.
- [x] Fünf gezielte Testdateien/176Tests, TypeScript und diffcheck PASS. Geschützte Chromium-QA KDL/MJ393/1920px:4AnsichtenPASS, 16KDL-FAQ-Öffnungen mit tatsächlich weißen Antworten/Fragen/Pfeilen und Tastatur-Schließen geprüft. Alle vier Flächenschriften und Icons, Originaltexte, unveränderte Gelbtöne/Feldfarben, kein Overflow/JSFehler bestätigt. KDLmobil/Desktop visuell geprüft. Keine Partnerklicks/NichtGET/DBwrites, keine echte-iPhone-Prüfung behauptet.
- [x] Produktion exakt eine fünfzeilige lokale CSS-Regel, sonst nur Regression und konsistente Vorgaben/Architektur sowie append-onlyChronik. Zentrale Palette, Fakten-CSS, Detail-/Header-JSX, neues Umkreisfenster, Daten/Preise/Termine, Fotos und Affiliate/Consent/Linkconverter unverändert;TARZANdeaktiviert. Baseline/Rollback87460ecccaa6a292d50853f86181be5d589e8fa3; bestehendesAutoPublish.

## 14.12.2026 – Bibi & Tina Pink statt Blau

- [x] Nutzer07:41: Bibi & Tina erhält kräftiges Pink#E60870 mit dunklerem Pink#CF0765 statt Blau. Zentrale Palette nur für diese Show ersetzt, Bibi aus der lokalen blauen Eiskönigin-/Aschenbrödel-Ausnahme entfernt. Galerie, Story, Highlights und vollständige Fakten/FAQ übernehmen Pink mit Weiß; vorhandene Pressestimmen und Hero-Farbableitung folgen ebenfalls der zentralen Palette. Weißkontrast4,53:1 beziehungsweise5,42:1. Keine neue Farbsonderregel oder JSX-Änderung.
- [x] Sechs gezielte Testdateien/179Tests, TypeScript und diffcheck PASS. Geschützte Chromium-QA Bibi & Tina, Eiskönigin und Aschenbrödel jeweils393/1920: sechs Ansichten PASS. Pinkflächen, dunklere Pinkfelder, alle Überschriften/Texte/Icons weiß; 14 tatsächliche Bibi-FAQ-Öffnungen mit weißen Antworten und Tastatur-Schließen bestätigt. Beide anderen Shows bleiben blau. Originalstory und Galeriequellen/-alttexte erhalten, kein Overflow/JSFehler. Eigene Mobil-/Desktopaufnahmen visuell geprüft. Keine Partnerklicks/NichtGET/DBwrites, keine echte-iPhone-Prüfung behauptet.
- [x] Produktion nur zwei Dateien: genau eine Palette und der bereinigte blaue CSS-Selektor samt Kommentar. Nach Rücknormalisierung der einen Palette sämtliche Farbhelper/anderen Paletten bytegleich. Fotos/Crops/Headermaße, Detail-/Header-JSX, Umkreisfenster, Daten/Preise/Termine, Google-Suchtexte und Affiliate/Consent/Linkconverter unverändert; TARZAN deaktiviert. Anforderungen/Architektur konsistent in place angepasst, Blau-Test auf zwei Shows begrenzt, drei neue Pink-Regressionen. Baseline/Rollback3b28c3d0aa29fcc93e5f62257b559087a800d042; bestehendesAutoPublish.

## 14.12.2026 – Dunkle Filter und mobiler Vollbild-Einstieg mit Musicals-entdecken-Pfeil

- [x] Nutzer10:34–10:35: helle/weiße Umkreisfarben zurückgenommen; Lupe bleibt wie im gelieferten Screenshot dunkel/gold. Ausschließlich Header.location.css samt Import entfernt, gemeinsamer Header.search.css wieder exakt ursprünglicher SHA256a5fb6a88e760b67a689e9d610036829b381f9d4bc0ed79648e4146d286ff8cea. Header.tsx und sämtliche Such-/PLZ-/Radius-/Menüfunktionen bytegleich. Vier geschützte Interaktionsansichten3203937681920 PASS: dunkle Panels, aktive Radiusauswahl perEnter, Eingabe/Clear/Disabled/Escape/Schließen/gegenseitiger Ausschluss und unveränderte Navi. Eigene dunkle Mobilaufnahme visuell geprüft.
- [x] Nutzer10:36–10:41: mobil größere Startfoto-Fläche, Ticker am unteren Ende des ersten Bildschirms, kleiner Pfeil darunter; endgültige Beschriftung Musicals entdecken. Neue eng gekapselte Home.first-screen.css mit100svh statt dynamischem JS-Resize, flexiblem Slider und unverändertem65pxHeader-Ausgleich, Ticker und44pxScrollzeile inklusiveSafeArea. Native #top-musicals-Verankerung direkt an Highlights; Top Musical-Empfehlungen bleibt nach Klick unter der Navigation sichtbar, nicht Filter/ersteKarte. Desktopwrapper display:contents/Pfeilhidden, Slider-/Tickergeometrie exaktgegenBaselinegemessen. HomeShowCarousel/NewsTicker-JSX, Fotos/Crops und5SekWechsel unverändert. Keine dunkle Lücke über dem Foto übernommen.
- [x] Neun gezielte Testdateien/56Tests, TypeScript und diffcheck PASS. Ein vorhandener Detailabstandstest verlangte obsolete Intro-Marker/Paddings; auf tatsächlich bereits gespeicherte unveränderte Introklasse eingegrenzt, keine Detailproduktion geändert. Browser7AnsichtenPASS:320x568,393x852,430x932,767x1024,768x1024,1920x1080 sowie ReducedMotion/Resize. VierMobilgrößenmitallen12SlidesstabileHöhe/Reload/nativePfeilKeyboard;393x852Foto699px,Ticker44px,Pfeil44px,ersteH1außerhalbErstbildschirm. Kein Overflow/JSFehler, Tastaturfokus, ReducedMotion undDesktopbestand bestätigt. MobilErstbildschirmundfinalerHighlightsanker visuell geprüft. ReadonlyReview gab Hinweise zuSafeArea/Mindesthöhe/65pxHeaderreserve/nativeLink/Desktopscope, alle berücksichtigt. Keine echte-iPhone- oderBrowserleisten-Garantie behauptet.
- [x] Daten/Preise/Termine, Showfarben inklusiveBibiPink/KDLWeiß, Detailseiten, Header-/Seitenfilterfunktionen, Bilder/Slider-/Tickerlogik, GoogleSuchtexte undAffiliate/Consent/Linkconverterbytegleich;TARZANdeaktiviert. KeinePartnerklicks/NichtGET/DBwrites, Originalattachmentsnicht erneut geöffnet. Anforderungen/Architektur konsistent undChronikappendonly. Baseline/Rollbackd4b6937f3c4f095962e4be1e4ef6ff52920b434d;bestehendesAutoPublish.

## 14.12.2026 – Größerer Entdecken-Pfeil und sichtbare iPhone16-Bildschirmhöhe

- [x] Nutzer11:24: Pfeil und endgültige Beschriftung „Alle Musicals entdecken“ größer; der untere Ansatz von Highlights soll im ersten iPhone16-Bildschirm nicht erscheinen. ChevronDown28px/Strichstärke2, Text14px/Gewicht600,4pxAbstand und68pxHinweiszeile mit8pxInnenabständen/SafeArea. Der native #top-musicals-Link direkt an Highlights bleibt erhalten.
- [x] Nur mobile .home-first-screen ergänzt die progressive100vh/100svh-Kaskade um100dvh. Die Fläche folgt dadurch dem aktuell sichtbaren Viewport statt der kleinsten Safari-Toolbarfläche. Keine JS-Nachkorrektur oder neue Scrolllistener. Anforderungen/Architektur konsistent in place präzisiert: reguläre Bildhöhenanpassung bei Browserleistenbewegung erlaubt; Reload im gleichen Browserzustand maßgleich. Fotos/Crops/12Shows/5000ms, Header, Tickerinhalte und dunkle Filter unverändert; Desktopwrapper weiter display:contents/Pfeilhidden.
- [x] Neun gezielte Testdateien/57Tests, TypeScript, VorschauHTTP200 und diffcheck PASS. Chromium9Ansichten und WebKit9Ansichten PASS:320x568,393x659/740/852,430x932,767x1024, Desktop und ReducedMotion/Resize. Alle12Mobilslides gleichhoch/Reloadmaßgleich, Foto/Ticker/Pfeilanschluss korrekt, Highlights jeweils unterhalb des ersten Viewports;14pxText/28pxIcon/68pxZeile gemessen. NativeAnkernavigation perEnter zeigt Highlights undH2 unter demFixheader. SichtbareHöhenwechsel659/740/852 undDesktop-Rückwechsel geprüft; keinOverflow/JSFehler. Chromium1920x1080 gegenüber vorheriger Desktopmessbaseline identisch. WebKit/Linux hat bei768pxFensterbreite wegen8pxklassischerScrollleiste nur760pxCSSViewport; Desktoptest deshalb800px, Website-Breakpoint unverändert. EigeneChromium-/WebKit-Erstbildschirmaufnahmen undChromiumAnkeraufnahme visuell geprüft. Emulation ersetzt keine echte iPhone-/Browserleisten-/Pull-to-Refresh-Verifikation.
- [x] ReadonlyReview bestätigt engeScopes/nativeAnker und dokumentierten dynamischenToolbar-Tradeoff. Schutzdiff: HomeShowCarousel/NewsTicker/Header/Detail-JSX, Suchfenster, data.ts/Preise/Termine, Showfarben, GoogleSuchtexte undAffiliate/Consent/Linkconverter bytegleich;TARZANdeaktiviert. KeinePartnerklicks/NichtGET/DBwrites, Originalnutzerattachmentsnicht erneut geöffnet. Anforderungen/Architektur in place undChronikappendonly. Baseline/Rollback6432a2bceb84040090a725b8a3e8978e32be7fce; bestehendesAutoPublish undGitHubspiegel.

## 14.12.2026 – Kurzer Entdecken-Hinweis in Versalien mit mehr Luft nach unten

- [x] Nutzer12:23–12:25: mehr Abstand unter der Beschriftung, endgültig kurz „MUSICALS ENTDECKEN“ in Versalien; bewusst Schrift und Pfeil statt zusätzlichem Buttonkasten oder Schreibschrift. Vorhandene Schrift16px/Gewicht600/0.08emLaufweite, Chevron28px und4pxAbstand erhalten. Unteres Innenpadding24px statt8px plusSafeArea, oben8px; Hinweiszeile88pxMinimum. Native gemeinsame Antippfläche/aria-label „Musicals entdecken“ und #top-musicals bleiben erhalten.
- [x] Erste Fläche bleibt100dvh, zusätzliche Luft wird innerhalb der Fläche aus dem flexiblen Fotoplatz bereitgestellt; Highlights weiterhin erst nachScrollen. Desktop bleibt unverändert/display:contents/Pfeilhidden. Keine neue Buttonfläche, kein Rahmen, keine Navigation-/Slider-/Tickerlogikänderung.
- [x] Fünf gezielte Testdateien/28Tests, TypeScript und diffcheck PASS. Geschützte Chromium-/WebKit-QA je320x568,393x659,393x852,1920x1080:8Ansichten PASS. Gemessen16pxSchrift,28pxIcon,24pxUnterpadding, mindestens88pxZeile, Text vollständig/einzeilig auch320px, ersterViewport ausgefüllt/Highlightsdarunter, nativer Sprung perEnter direkt unterFixheader, keinOverflow/JSFehler. Desktopmesswerte gegenBaseline unverändert. EigeneChromium-Mobilaufnahme visuell geprüft, Nutzerattachment nicht erneut geöffnet; keine echteiPhoneprüfung behauptet.
- [x] Produktionsdiff ausschließlich mobileHinweis-CSS undText/aria-label inHome.tsx. HomeShowCarousel/NewsTicker/Header/Detail-JSX, Daten/Preise/Termine, GoogleSuchtexte, Partner/Consent/Converter unverändert;TARZANdeaktiviert. KeinePartnerklicks/NichtGET/DBwrites. Anforderungen/Architektur in place angepasst,Chronikappendonly. Baseline/Rollback3dab33b98a160fbdeb475b1807494e030da8feb0;bestehendesAutoPublish/GitHubspiegel.

## 14.12.2026 – Mobiler Randpuffer vor Highlights und tieferer Scrollhinweis

- [x] Nutzer19:08: Highlights am Browserrand noch angeschnitten sichtbar, Pfeil mobil etwas nach unten. Nur Home.first-screen.css bis767px: margin-bottom32px nach der unveränderten100dvh-Fläche und position:relative/top8px an der vorhandenen Hinweiszeile. Pfeil und „MUSICALS ENTDECKEN“ gemeinsam8px tiefer, unveränderte Flusshöhe/Fotohöhe/88pxZeile/16pxSchrift/28pxIcon. Kein neuer Button;24pxPadding/SafeArea bleiben, sichtbarer Restabstand zur Viewportkante reduziert sich durch den gewollten Versatz um8px. Highlights-Innenpadding48px, nativer #top-musicals-Anker undDesktop unverändert.
- [x] LiveHTML/CSS vor Änderung bestätigt: Nutzer hatte bereits aktuelle100dvh-/Versalienversion, kein veraltetesDeployment. GeschützteLivemessung393x659 beiScrollY0: Wrapper659px/Highlights707px, kein grundsätzlicher Flussfehler reproduzierbar. Unabhängiger ReadonlyReview bestätigt Flow undweist auf bewusste Home-Reload-/History-Scrollwiederherstellung sowie mögliche Browserleistenversätze hin; keine davon als bewiesene Screenshotursache ausgegeben, kein JSReset/Viewportlistener oder Ausblenden ergänzt.32pxPuffer federt kleine Abweichungen ab, keine Garantie gegen beliebig große gespeicherte Scrollpositionen.
- [x] Fünf gezielte Testdateien/29Tests, TypeScript unddiffcheck PASS. GeschützteChromium-/WebKit-QA jeweils320x568,393x659,393x852,1920x1080:8Ansichten PASS. Icon/Text exakt8px tiefer gegenüber vorherigen Messwerten, Hinweiszeilenhöhe unverändert; Text vollständig mit mindestens16px sichtbarer unterer Luft; Highlights80px unter Viewportende und selbst nach simuliertem64pxScrollversatz noch darunter. NativeTastaturankernavigation unterFixheader erhalten, keinOverflow/JSFehler; Desktop1920Baseline identisch. EigeneMobilaufnahmen Chromium/WebKit393x659 visuell geprüft; keine echteiPhone-/Toolbar-/Pull-to-Refresh-Verifikation behauptet. Originalnutzerattachment nicht erneut geöffnet.
- [x] Produktion ausschließlich vierDeklarations-/Kommentarzeilen inHome.first-screen.css; Home.tsx/Slider/Ticker/Header/Detailseiten/Fotodaten/Preise/Termine/GoogleSuchtexte/Affiliate/Consent/Converter bytegleich,TARZANdeaktiviert. KeinePartnerklicks/NichtGET/DBwrites. Anforderungen/Architektur konsistent in place,Chronikappendonly. Baseline/Rollbackc8145ad3486abd833f0c6d5d40749691261fa3a9; bestehendesAutoPublish/GitHubspiegel.

## 14.12.2026 – Mehr Innenluft in der mobilen Navigationsleiste

- [x] Nutzer19:35: dunkle mobile Navileiste höher, innen oben und unten mehr Padding wie bei Showslot. Zentrierte Headerzeile mobil64→80px innen, entsprechend8px mehr Luft je Seite; bestehende1pxUnterkante bleibt, Gesamthöhe81px. Logo-/Icon-/Kreisgrößen, horizontale Abstände, Farben und Funktionen unverändert. Desktop weiter80px innen/81px gesamt.
- [x] Gekoppelte mobile Geometrie konsistent: Home-/Detailhero-Margin65→81px, Home.first-screen-Ausgleich81px; feste Filterleiste top-20 und drei80pxHeader-/104pxFilter-Scrollreserven. Such-/Umkreisfenster folgen relativ automatisch; nur mobiles Höhenlimit88→104px, Desktop116px erhalten. Zurückpfeile auf Show-/Stadtseiten top-24/md:top-20; Seitenstartpolster News/Artikel/Impressum/Datenschutz pt-24 mit unverändertemDesktop, Stadt-/Nichtgefundenzweige mobil angeglichen. Kein zusätzlicher oberer Leerraum, keine neue JS-Höhenmessung.100dvh-Einstiegsfläche, Ticker-/Pfeilposition,32pxHighlights-Puffer und nativerHighlightsanker bleiben erhalten; flexible Homefotofläche gibt16px an die höhere Navigation ab.
- [x]20gezielte Testdateien/144Tests, TypeScript unddiffcheck PASS. Neuer dauerhafter Schutztest normalisiert ausschließlich erlaubte mobile Geometrieänderungen in allen11Produktionsdateien auf7c7a141 zurück und bestätigt dann vollständige Bytegleichheit; bestehende Header-/SuchCSS-Hashes behalten mit exakter Normalisierung ihre Baselines. Historische Home-Hashguards normalisieren nur die neuen Headeroffsets zurück, keine Partnerdaten/-hashes geändert. Ein bereits zu breit auf alle KDL-Flächen bezogener Herotest wurde auf seine tatsächlichen Hero-/Overlayselektoren eingegrenzt, ohne Produktions-CSS zu ändern.
- [x] GeschützteChromium-/WebKit-QA24Fälle PASS: Home je320x568/393x659/393x852/430x932/767x900/800x900/1920x1080; mobileHeader81px, unveränderte32/36pxKreise und20pxIcons, keinOverflow/JSFehler. Alle12Slides bei393gleichhoch; Resize852→659/Reload/zurück stabil. Ticker/Pfeil/Highlights bei vorhandenen Vergleichsgrößen positionsgleich gegenüberVorversion; nativerPfeilanker unterneuemHeader. Such-/Umkreisfenster393/800 innerhalbViewport, Suche nachKönig mit Ergebnisschaltflächen/Escape undmobilesMenüöffnen/-schließen geprüft. KDL/Bremen-Zurückpfeile96pxmobil/80pxDesktop, News/Impressum/Datenschutz96pxStartreserve. Desktop1920gegenbestehendeGeometriebaseline unverändert. EigeneChromium-/WebKit-Mobilaufnahmen393x659 undDesktop visuell geprüft. Keine echteiPhone-/Browserleisten-/Pull-to-Refresh-Garantie behauptet.
- [x] ReadonlyImpactreview berücksichtigt inklusiveScrollfallbacks undHeadertragenderNichtgefundenzweige. Daten/Preise/Termine, Fotoquellen/Crops/Sliderwechsel, Showfarben, GoogleSuchtexte, Affiliate/Consent/Linkconverter unverändert;TARZANdeaktiviert. KeinePartnerklicks/NichtGET/DBwrites, Originalnutzerattachmentsnicht erneut geöffnet. Anforderungen/Architektur in place präzisiert; Chronikappendonly. Baseline/Rollback7c7a141d01c918b986cdb7b0ebb38abd6fd48f13; bestehendesAutoPublish/GitHubspiegel.

## 15.12.2026 – Nur aktive Kategorie- und Länderbuttons gelb und fett

- [x] Nutzer07:49: Bei Musical-Kategorien und Ländern nur die aktive Auswahl gelb/fett, alle anderen weiß wie bei der Länderauswahl. Exakt fünf Produktionszeilen in MusicalFilters.tsx: allgemeines font-semibold aus beiden Basis-Pillklassen entfernt; bestehende aktive Kategorie-/Alle-Zweige und Länderzweig font-bold; inaktive Kategorien weiße Kontur/Schrift/weiße Hoverkontur und font-normal, Länder ebenso font-normal. Website-Gold, dunkle Flächen, aktive Kategoriekontur, Rundungen, Größen, Abstände, Fokus und Reduced-Motion bleiben erhalten. Headerkreise, Ortsfinder und separate Erlebniswelteinstiege unverändert.
- [x] Vier gezielte Testdateien/59Tests, TypeScript unddiffcheck PASS. Neuer SSR-Test prüft alle28Kombinationen aus sieben Kategorien einschließlichAlle und vier Ländern: proGruppe genau eine aktive goldene/fette Auswahl, alle Alternativen weiß/normal und ohne goldenen Hover; aria-pressed/Fokus erhalten. Neuer rücknormalisierter Ausgangshashbf3ad16f schützt alleKomponentenbytes außer den fünf freigegebenen Stilzeilen. Bestehende Hover-/Filtertests nur um autorisierte Klassen aktualisiert, keine Handler-/Datentestabschwächung.
- [x] GeschützteChromium-/WebKit-QA jeweils393x852 und1440x1000 PASS: alle sieben Kategorie- und vier Länderwechsel, Blockbuster/Deutschland-Kombination, Reset zuAlle/Alle, echte berechnete Schriftstärken700/400, inaktive Schrift undKontur rgb(255,255,255), Desktophover bleibtweiß, keinOverflow/JSFehler. Bestehende Farbtransitionen vor Messung abgeschlossen; keine Produktionsänderung daran. EigeneMobil-/Desktopaufnahmen erstellt undvisuell geprüft; OriginalnutzerattachmentIMG_9496nicht erneut geöffnet. KeinePartnerklicks/NichtGET/DBwrites.
- [x] Anforderungen/Architektur konsistent in place undChronikappendonly. Produktion ausschließlichMusicalFilters.tsx; Daten/Preise/Termine/GoogleSuchtexte, Headerhöhe, Startfoto/Ticker/Scrollpfeil, Detail-/Stadtseiten, Affiliate/Consent/Linkconverter unverändert;TARZANdeaktiviert. Baseline/Rollback7cf416e3b32c3eb64084d251c4b64f97a6b2a6b0; bestehendesAutoPublish/GitHubspiegel.

## 15.12.2026 – Passende Showtipps im Logo-Herzrot

- [x] Nutzer08:12: „X passende Showtipps“ in Herzrot. Exakt zwei Produktionszeilen in Home.tsx: Text-Span und Zahlen-Span verwenden bei hasNarrowingFilter das vorhandene text-red/Logo-Herzrot rgb(239,68,68). Wortlaut, Zahl, Schriftstärken, Ankerhandler, Goldpfeil und Fokus erhalten. Ungefilterte weitere-/Alle-Labels bleiben unverändert; keine globale Rot-/Goldänderung oder Filteränderung.
- [x] Vier gezielte Testdateien/33Tests, TypeScript unddiffcheck PASS. Exakter Rücknormalisierungshash schützt sämtliche übrigen Homebytes gegenübera054cff, bestehende Header-/Stadt-/Partnerguard-Ausnahmen nur um die beiden autorisierten Farbzeilen ergänzt; keine Partner-/Datenhashänderung. Einzahl/nullErgebnisse weiterhin über unveränderten Texthelper geprüft.
- [x] GeschützteChromium-/WebKit-QA je393/1440: vierAnsichten PASS. Echte Kategorieauswahl liefert3passendeShowtipps, gesamte Beschriftung/Zahl exakt rgb(239,68,68), Pfeil weiterhinWebsite-Gold, Desktophover weiterhinHerzrot, Anker klickbar undReset führtzur unveränderten ungefilterten Farbe. KeinOverflow/Partnerklick/NichtGET/DBwrite. EigeneMobilaufnahme visuell geprüft. Anforderungen/Architektur in place, Chronikappendonly. Daten/Preise/Termine/GoogleSuchtexte/Header/Fotos/Ticker/Detail-/Stadtseiten/Affiliate/Consent/Converter unverändert,TARZANdeaktiviert. Baseline/Rollbacka054cffc215214e7d331493ada2d580bdb402fe1; bestehendesAutoPublish/GitHubspiegel.

## 15.12.2026 – Ergebniszeile auch ohne Filter durchgehend herzrot

- [x] Nutzer08:18: bei ihm nochweiß; weitereShowtipps ebenso inHerzrot/Gold-Kombination. Vorher warHerzrot ausschließlichan hasNarrowingFilter gekoppelt. Exakt zweiProduktionszeilen inHome.tsx nun statischtext-red für Text undZahl; alleVarianten einschließlichweitererShows/Gesamtkatalog, Einzahl/null undReset durchgehend Logo-Herzrot. Pfeil/Fokus unverändertgold, keineFilter-/Text-/Zähl-/Ankeränderung. Anforderungen/Architektur in place entsprechendpräzisiert.
- [x] ViergezielteTestdateien/33Tests,TypeScript/diffcheckPASS; bestehendeexakteHome-Hashnormalisierungen ausschließlichvonbedingterzuunbedingterTextfarbausnahmeangepasst, sämtlicheübrigenBytes geschützt. GeschützteChromium-/WebKit-QA16Fälle:je393/1440,initial9weitereShows,3passendeShowtipps,Alle21ShowsundResetzu9weiterenShows; Text/Zahl durchgehendrgb(239,68,68),Goldpfeil/Hovererhalten,keinOverflow. EigeneMobileWeitere-Zeilevisuellgeprüft. KeinePartnerklicks/NichtGET/DBwrites.
- [x] ProduktionausschließlichzweiHome-Textklassen, Daten/Preise/Termine/GoogleSuchtexte,Header/Filter/Foto/Ticker/Detail-/Stadtseiten/Affiliate/Consent/Converterunverändert,TARZANdeaktiviert. Chronikappendonly. Baseline/Rollbackc23773e026b984ac21aedebcf254fc161a4188a3;bestehendesAutoPublish/GitHubspiegel.

## 15.12.2026 – Weiß/Gold wiederhergestellt und transparenter Kreis um die Ergebniszahl

- [x] Nutzer08:29: Rot rückgängig, wiederursprünglichesWeiß/Gold. NochvorSicherung Nutzer08:31: Ergebniszahl inrundemtransparentemnichtausgefülltemKreis bessererkennen. Gemeinsamumgesetzt: Home-Ergebnistext wiedertext-cream/90, Zahl/PfeilGold;32pxZahlenring border/border-gold/rounded-full/bg-transparent,zentrierteZahl,keinSchatten/keineFüllung. Textwrapperinline-flex/items-center/flex-wrap/gap2 undPfeilmt2 passendausgerichtet. EinegemeinsameAnkerfläche,keinzusätzlicherZahlenbutton. Allepassenden/weiteren/Alle-Ergebnisvarianten einschließlichEinzahl/null bleibeninhaltlichgleich.
- [x] FünfgezielteTestdateien/62Tests,TypeScript/diffcheckPASS. NeueRing-/Farbrücknahme-Assertions undexakteRücknormalisierungderdreiRingklassen bestätigenHomebytegleich mita054cffvorbeidenRotversuchen. BestehendeHeader-/Stadt-/PartnerhashesbehaltenOriginalbaselines mitnurautorisiertenRingnormalisierungen.29Filterzustandschecks bestätigendievorherigeWeiß/Gold-Aktivmarkierungweiterhin.
- [x] GeschützteChromium-/WebKit-QA16FällePASS:je393/1440,initial9weitereShows,3passendeShowtipps,Alle21ShowsundResetzu9weiterenShows. Ringexakt32x32,1pxKontur,transparenterHintergrundrgba(0,0,0,0),keinSchatten;Zahl/PfeilgleichGold,TextwiederWeiß/Creme,Hovererhalten,keinOverflow. EigeneMobilaufnahmenderpassendenundAlle-Zeilevisuellgeprüft. KeinePartnerklicks/NichtGET/DBwrites. Anforderungen/Architektur in place,Chronikappendonly.
- [x] Produktionsdiff ausschließlichdreiHome-Klassenstellen;Header/Filter/Fotos/Ticker/Daten/Preise/Termine/GoogleSuchtexte/Detail-/Stadtseiten/Affiliate/Consent/Converterunverändert,TARZANdeaktiviert. Baseline/Rollbackd7892c36ffbecb92a3522543e80a762a892f8197;Weiß/Gold-Referenza054cffc215214e7d331493ada2d580bdb402fe1. BestehendesAutoPublish/GitHubspiegel.

## 15.12.2026 – KDL-Content auf Orange und Einzelterminüberschriften desktopzentriert

- [x] Nutzer23:37: KDL-Content statt Gelb in Orange aus der Keyvisual-Farbwelt mit weißer Schrift. Bestehendes KDL-Artwork und Logo-Keyvisual visuell geprüft, unverändert. Ausschließlich lokaler Detailtestid-/KDL-Scope für gallery/story/highlights/facts: #BF5700, Info-/FAQ-Felder #B85000, Weißkontrast4,59:1/5,02:1, einfarbig ohne Verlauf/graue Tönung. Frühere helle82Prozent-Gelb/Weiß-Feldausnahme entfernt. Zentrale Gelbpalette, Heroverlauf, Fotos, Katalogkarten, Pressestimmen und Partnerangebote unverändert.
- [x] Nutzer23:39: Desktop „Spielorte & Termine“ nur bei einem Terminkasten wie Galerieüberschrift zentrieren. TourDates zählt gerenderte Stadtboxen nach Ablauf-/Stadtfilter plus separate Ankündigungskästen; mehrere Terminzeilen derselben Stadt zählen als ein Kasten. Nur H2 erhält bei exakt einem Kasten md:text-center ab768px. Mehrere/null Kästen und Mobil behalten bisherige Ausrichtung. Raster, Kästen, Filter, Texte, Reihenfolge und Links unverändert.
- [x] 17gezielteTestdateien/256Tests, TypeScript, Affiliate-Integritätsgate, Bildstandard unddiffcheckPASS. NeueexakteKDL-CSS-Rücknormalisierung schütztalleübrigenCSSBytes gegen2cd488f. AlteKDL-Heroselektorassertion auftatsächlicheHero-/Overlayregelnbegrenzt; bestehendegelbeHero-/Fotoguards erhalten.20neueTourDates-Rendertests fürEinzel/Mehrfach,TerminzeilenderselbenStadt,Ablaufgrenze,FilterundAnkündigungen.
- [x] GeschützteChromium-/WebKit-QA16AnsichtenPASS:KDL/MoulinRouge/Dracula/Eisköniginje393/1440. KDLvierFlächenorange/einfarbig, sichtbareTexte/Icons/FAQPfeileweiß, Infofelderdunklerorange, echteFAQaufgeklappt/Antwortweiß. UnverändertesKDLHeroasset2048x1365 undGaleriefotogeladenaufMobil/Desktop. EinzelüberschriftenDesktopcenter/Mobilstart,DraculaMehrfachstart;vierDraculaStadtfilterwechselaufEinzelbox/Resetgeprüft. KeinOverflow/JSFehler. KDLGalerie/FAQmobil,Story/Highlights/EinzelterminDesktopundDraculaMehrfachDesktopvisuellgeprüft. ErsteQA-Routennamenkorrigiert,keineProduktionsroutenänderung. Keineechte-iPhone-Garantie.
- [x] Produktionausschließlichindex.css/MusicalShowFacts.css/TourDates.tsx. Anforderungen/Architektur konsistentinplace,Chronikappendonly. Daten/Preise/Termine/GoogleSuchtexte/Header/Fotos/Affiliate/Consent/Converterunverändert,TARZANdeaktiviert. QAnurfreigegebeneGETs,keinePartnerklicks/NichtGET/DBwrites. Baseline/Rollback2cd488f8aac5a011607d32c6347b1bda939cfb43; bestehendesAutoPublish/GitHubspiegel.


## 16.12.2026 – Mobile Scrollhinweis-Position und identische Musicalheaderhöhen

- Nutzerfreigaben08:30–08:34: nur Pfeil und MUSICALS ENTDECKEN weitere16px tiefer, mittig im unteren freien Bereich; Startfoto unverändert groß, Highlights/Top-Musicals erst nach Scrollen.
- Alle Musical-Detailheader folgen derselben tatsächlichen Fotohöhe wie der Startslider bei gleichem Viewport. Unsichtbare/inert mobile Referenz mit gleichen News und Safe-Area berücksichtigt reduzierte Bewegung, Fontladen und Resize; Tablet70vh/min32rem, große Desktopregeln erhalten. Lange Headertexte bleiben per internem Scrollen zugänglich. Fotos, Crops, Showfarbverläufe, Titel, Ortsangaben und Affiliatepfade bleiben unverändert.
- Prüfung:48gezielte Tests, TypeScript und Produktionsbuild einschließlich Affiliate-/Bild-/SEO-Gates PASS; zusätzlich isolierter vorgemerkter Veröffentlichungsstand gebaut.135Headerpaare inChromium/WebKit mit21Shows mobil/Desktop, reduzierter Bewegung und Randformaten320/767/768/1279/1280 PASS. Scrollhinweis8Mobil/Desktopfälle und unveränderte Fotohöhe/Anker PASS.
- Ältere offene Stage-/Sale-/Datenänderungen bleiben separat und werden nicht mitgesichert. Rollback-Basis072eb39.


## 16.12.2026 – MUSICALS ENTDECKEN als transparenter Goldbutton

- Nutzerfreigabe10:45: abgerundeter Goldrahmen, transparenter Hintergrund, goldene Beschriftung; separaten Pfeil entfernt. Mindestens44px hohe Buttonfläche mit8px/18px Innenabstand und sichtbarem Tastaturfokus.
- Bestehender Link zu #top-musicals, untere Position,88px-Hinweisbereich, Bildhöhe und100dvh-Einstieg bleiben erhalten. Unsichtbare Detailhöhenreferenz gleichgezogen; Desktop unverändert. Keine Affiliate-/Daten-/Fotoänderung, ältere offene Stage-/Sale-Arbeit bleibt separat.


## 16.12.2026 – Deutlichere Artwork-Farben in zwei Detailheadern

- Nutzer11:00: Eiskönigin Eisblau, Drei Haselnüsse für Aschenbrödel warmes Artwork-Rot statt neutralgrauer Hero-Ableitung. Ausschließlich zwei lokale Hero-Farbvariablen pro Show; transparente Fotobereiche, weiche neutrale Unterkante, Startslider und alle weiteren Flächen unverändert.
- Gezielte Header-/Foto-/Verlaufs-/Desktoptests, TypeScript und Produktionsbuild mit Affiliate-/Bild-/SEO-Gates PASS. Acht geschützte Chromium/WebKit-Fälle393/1440 mit echten internen Sliderklicks, geladenen identischen Fotos, unveränderter Höhe/Crop/Contentpalette und sichtbarer Farbänderung PASS. Mobil/Desktop beider Shows visuell geprüft. Ältere offene Stage-/Sale-/Datendiffs nicht übernommen. Rollback-Basisd89232d.


## 21.12.2026 – Dracula-Star-Cast, Newsfoto und freiwillige Instagram-Einblicke

- [x] Pressemitteilung und beide echten ShowSlot-Ergebnisseiten abgeglichen: 20 bestätigte Gastspiele in18Städten. Kölnstart29.10.2027; Duisburg/Wien jeweils getrennte Blöcke. Innsbruck21.–23.04.2027 ohneStornobeleg bewahrt, als aktuell nicht bestätigt gekennzeichnet und nicht als bestätigtes Event ausgezeichnet. BestehendeURLs/Spielstätten/Preise/Google-Suchtexte erhalten; Stadt-/Detailtermine weiterhin aus gemeinsamer Quelle.
- [x] ThomasBorchert, JanAmmann und FilippoStrocchi als wechselnde Titelbesetzung in Kurz-/Langtext; neue eigenständige Cast-News vom21.12.2026 mit Szenenfoto/Credit und ausgewähltem offiziellen Reel. AlteNewsURLs/-Titel erhalten, keine sichtbaren Veröffentlichungsdaten oder Quellenlinks.
- [x] Newsartikel mit größerem rahmenlosen Editorialfoto und lesbarer Textbreite; optionalem Bildfokus/Credit. NeuesFoto über bestehendePipeline als1920×1280WebP/148096Bytes aufbereitet. Wegen nachgewiesenerHTML-Antwort des öffentlichen Speicherpfads kleine direkteAuslieferungskopie mitgebaut, Header-/Galeriefotos unverändert.
- [x] Wiederverwendbare Instagram-Posteinbindung und optionale gemeinsameLandingpage-Section; aktuell nur verifiziertesDracula-Reel. KeineInstagramressourcen vorEinwilligung oder vorzusätzlichemLadeklick. Widerruf, sichereURLs, Fallbacklink und Datenschutzhinweise; kein vorgetäuschterAutomatikfeed. Affiliate/Linkconverterunverändert. Ältere offeneStage-/Sale-/Bannerdiffs ausdrücklich nicht Bestandteil dieser Sicherung.
- [x] 139 gezielte Tests, TypeScript und Produktionsbuild einschließlich48SEO-Routen bestanden; acht geschützte Browserfälle in Chromium/WebKit jeweils393/1440px für News und Dracula bestanden: Foto1920×1280/24pxRundung, Cast/Terminhinweise, keineMeta-Anfragen vorEinwilligung oder zusätzlichemKlick, Widerruf/keinÜberlauf/keineJS-Fehler. Meta im Browsertest isoliert; öffentlicher Original-Embed separat verifiziert. KeinePartnerklicks/Nicht-GET/DBWrites.
- [x] Isolierter Client-Baselinevergleich: HEAD13Fehler/1522bestandeneTests; neuerStand dieselben13Fehler/1617bestandeneTests,95zusätzlichegrüneTests. Keine neuen Fehler und keine verschwiegenenAltfehler. Ausschließlich zwei neu betroffene Header-Byteguards mittels eingefrorener exakter Freigabefragmente rücknormalisiert; alteHashwerte/übrigeGuards unverändert. Fremde alteHome-/Aschenbrödel-/Moulin-Guards nichtpauschalkorrigiert. ÜbrigeKatalogbytes, Googletexte, Preise und Ticketlinks im vorgesehenen Index separat unverändert belegt.

## 21.12.2026 – Unbestätigten Dracula-Apriltermin Innsbruck streichen

Auf ausdrücklichen Nutzerauftrag um23:36 entfällt ausschließlich der unbestätigte Dracula-Block21.–23.04.2027 aus der zentralen Tourliste; damit verschwindet auch sein bisheriger Bestätigungshinweis. Der bestätigte Innsbruck-Block10.–11.12.2027 bleibt samt Spielstätte und Ticketlink erhalten. Es bleiben20bestätigteTourblöcke in18Städten. Stadtprogramm und Detailtermine folgen weiterhin derselben Quelle. Allgemeine Bestätigungstypen/-Schemafilter, Cast, News, Bilder, Preise, Google-Suchtexte und Affiliatepfade bleiben unverändert. Historische Quellfixtures bleiben als Nachweis erhalten; gezielte Regressionen werden an die neue ausdrückliche Freigabe angepasst. Ältere offeneStage-/Sale-/Bannerdiffs nicht übernommen.

Gezielte57Tour-/Cast-/Stadtprogramm-/Schema-Tests im isolierten Veröffentlichungsbaum bestanden; der bekannte fachfremde Fremdmusical-Hashfehler gezielt ausgeschlossen. TypeScript und Produktionsbuild mit48SEO-Routen bestanden. Produktionsdiff bytegenau ausschließlich eine gelöschte Dracula-Tourzeile; alle übrigen Katalogbytes und Partnerpfade erhalten.

## 21.12.2026 – Newsbeschreibung kürzen

- [x] Nutzer23:43: Ausschließlich „und wichtige Spielplanänderungen“ aus dem sichtbaren Einleitungsabsatz auf /news entfernt. Restlicher Wortlaut, Überschrift, Google-Suchtexte, Artikel, Fotos, Instagram-Einbindung und Affiliatepfade unverändert. Bestehende Textregression gezielt angepasst; ältere offene Änderungen nicht übernommen.

## 21.12.2026 – Instagram in Galerie und News, nicht zusätzlich am Detailseitenende

- [x] Nutzer23:47–23:48 ausdrücklich präzisiert: Dracula-Reel in „Einblicke in die Show“ UND im passenden Newsartikel, separaten unteren Detailseitenblock entfernen. Gemeinsame Galerie ergänzt gültige redaktionelle Reels nach allen unveränderten Fotos; keine Fotoquelle/-reihenfolge oder vollständige Fotoansicht geändert. Neue lokale Reelkachel ohne Meta-Vorschaubild, eigener zugänglicher Dialog mit bestehender Einwilligung und zusätzlichem Ladeklick; Fokusbereich pausiert während der Datenschutzeinstellungen. News-Einbettung, Tourdaten, Suchtexte und sämtliche Affiliatepfade unverändert. Ältere offene Stage-/Sale-/Bannerdiffs nicht Bestandteil dieses Auftrags.

## Burlesque und Video-Hover –21./22.12.2026
- [x] Pressemitteilung mit vollständiger ShowSlot-Ticketliste/API abgeglichen: sechs bestätigte Gastspiele, davon fünf bereits im offiziellen Vorverkauf.
- [x] München als bestätigten Termin mit Vorverkauf erst Frühjahr2027 und ohne vorzeitigen Stadt-Buchungsbutton führen.
- [x] Burlesque als neue Topshow nach bisherigen zwölf Tops, eigene Detailseite und News ergänzen; Alt-Reihenfolge/Stage-first/Google-Bestandstexte erhalten.
- [x] Zwei Keyvisuals und elf UK-Szenenfotos durch WebP-Pipeline geprüft, Originale archiviert; sichtbarer UK2026-/Neuproduktionshinweis ergänzt.
- [x] Gelieferte Awin-Textlinkkennung3694861 und Banner3742375/4643443 exakt eingebunden; native Originale unverändert.
- [x] Standbild/Hover-Vorschau für die verifizierten Burlesque-/Dracula-Reels in Galerie und passenden News: eigene zehnsekündige H.264/720×1280-CDN-Kopien ohne Audiospur; Poster zuerst, Videoquelle erst bei erlaubter Interaktion. Touch, ReducedMotion, SaveData, Fokus/Blur, Offscreen, Tab-hidden, Modal und Fehlerzustand persistent getestet. Meta weiterhin nur nach Einwilligung plus Ladeklick.
- [x] Isolierter Freigabebaum ohne ältere Stage-/Sale-/Bannerdiffs:190gezielteTests/19Dateien, TypeScript und Produktionsbuild einschließlich Affiliate-/Bild-/50SEO-Routengates bestanden. Alle25bestehenden Showdatensätze einschließlich Googletexten, Fotos, Preisen, Terminen und Affiliatepfaden exakt erhalten; bisherige zwölf Tops in identischer relativer Reihenfolge, TARZAN inaktiv.
- [x] Geschützte Chromium-/WebKit-QA je393/1440px, Burlesque und Dracula: acht Fälle für Standbild, stummen Hover/Stop, Touch ohne Autoplay, ReducedMotion, unveränderte Fotoansicht und zweistufiges Consent-Gate bestanden. Zusätzlich320/393/1440px:13Tops, gleiche Home-/Detailfotohöhe, elf wirklich geladene UK-Fotos, sechs Termine/München ohne Button, native sichtbare Bannergrößen, Querkeyvisual, Bremen-Terminparität und neun Phantomfotos bestätigt. Mobil/Desktop visuell geprüft; keine echte iPhone-Gerätegarantie. Keine Partnerklicks, NichtGET/Tracking blockiert, keine Datenbankwrites. Voriger öffentlicher Instagram-Restcheck WebKit1440/Galerie+News ebenfalls bestanden; frühere Cleanup-Race nur im Prüfsystem korrigiert.
- [x] Freigegebener Stand für bestehenden Checkpoint-/Auto-Publish-Weg vorbereitet; anschließende öffentliche Versions-, Routen-, Asset- und Hoverprüfung bleibt Teil der Veröffentlichung. Die bereits stark komprimierten gelieferten WebPs wurden nicht durch größere Neukodierungen ersetzt; zwei kleinere Ergebnisse übernommen, keine pauschale große Kompressionsersparnis behauptet.

## 22.12.2026 – Titanic regulär integrieren und Dracula-Reel an den Galerieanfang

- [x] Neuer ausdrücklicher Nutzerauftrag: Instagram-Integration nur Dracula, erste Galerieposition; Burlesque-News/-Galerie ohne Instagram. Standbild/stummer Hover, Consent und vollständige Originalfotos beibehalten.
- [x] Titanic-Pressemitteilung und alle offiziellen ShowSlot-Ergebnisseiten abgleichen; neue aktive Detailseite und alphabetischen Katalogeintrag ergänzen, ausdrücklich keine Topshow/kein Startslider.
- [x] Gelieferte beide Keyvisuals optimieren/archivieren und dauerhafte CDN-Auslieferung prüfen; native Banner4303139/4303132 sowie Textlink3910536 mit unveränderten Awin-Partnerkennungen integrieren.
- [x] Änderungen isoliert von älteren Stage-/Sale-/Bannerarbeiten testen, mobil/Desktop prüfen und gezielte Sicherung vorbereiten; öffentliche Bestätigung folgt nach dem bestehenden Auto-Publish.

### Anschließende Nutzerpräzisierung vom22.12.2026,00:22–00:25

- [x] Nach der anfänglichen Entfernung liefert der Nutzer ausdrücklich das separate Burlesque-Reel Dgu3OxZxm0u. Dieses ist damit wieder für Burlesque-Galerie und passende News freigegeben; Dracula behält ausschließlich DhN9zThBxl6. Beide Reels stehen zuerst, vor allen unveränderten Originalfotos. Die zwischenzeitliche Entfernung ist durch diese neue Freigabe ersetzt.
- [x] Titanic mit allen13bestätigten Gastspielen der vollständigen zweitseitigen ShowSlot-API/Pressemitteilung, lokalen Ab-Preisen und neuer Detailseite integriert; regulärer alphabetischer Katalog, ausdrücklich kein Top/Startslide. Eigene Marian-Lux-Produktion, keine Film-/Broadway-Behauptungen.
- [x] Zwei gelieferte Titanic-Keyvisuals proportional als kleinere WebPs vorbereitet, Originale archiviert und dauerhafte CDN-Bytegleichheit bestätigt; native Banner4303139/4303132 bytegleich, Textlink3910536 exakt.
- [x] Die zwei neu gelieferten offiziellen YouTube-Trailer N8YANNLQwAM/Burlesque und wIj7Abaa4Bs/Drei Haselnüsse am oberen Keyvisualplatz vor dem Kurztext, mobil/Desktop einmalig, eigene Poster und bestehendes zweistufiges Consent-Gate.
- [x] Akute Nutzermeldung „Unable to preload CSS …InstagramEmbed-lXM3zPN1.css“ geprüft: exakte CSS/JS-Dateien aktuell200/korrekterMIME, frischer öffentlicher Kartenwechsel ohne Fehler. Vorbeugende gemeinsame initiale CSS-Bündelung statt CSS-Nachladung pro Route; Lazy-JavaScript/native Reload-/Scrolllogik unverändert. Keine unbewiesene dauerhafte Cacheursache behaupten.
- [x] Abschließender isolierter Freigabebaum:307gezielteTests/31Dateien, TypeScript, Produktionsbuild und Affiliate-/Bild-/SEO-Gates bestanden. Alle26vorherigen Showdatensätze bis auf die zwei autorisierten Trailer-IDs,13Top-Reihenfolge, Städte, Provider und TARZAN-Sperre unverändert. Ältere Stage-/Sale-/Bannerdiffs nicht übernommen.
- [x] Produktions-Browser-QA: acht Chromium-/WebKit-Fälle393/1440px für beide Reels zuerst, Standbild/Hover/Stop/Touch/ReducedMotion, Fotos/Modal und zweistufige Einwilligung bestanden. Zusätzliche Inhaltsprüfung320/393/1440px für Titanic ohne Top/Slider,13Gastspiele, bytegleiche native Banner, Bremen-Terminparität, beide oberen Trailer und neun Phantomfotos bestanden. Kompakte Trailer-Caption unter dem freien Poster bei320px/Desktop visuell abgenommen.
- [x] Build-CSS-Prüfung: genau eine initiale Stylesheetdatei in beiden Ausgabeordnern, identische Referenz aller HTMLs, keine dynamischen CSS-Abhängigkeiten; Cacheheader unverändert. Echte Karten-/Logo-Wechsel auf vier Detailseiten in Chromium/WebKit ohne Dokument-Neuladung, CSS-Nachladung, PageErrors oder fehlgeschlagene Assets bestanden. Keine Partnerklicks, Tracking/NichtGET blockiert, keine Datenbankwrites. Bestehender Checkpoint-/Auto-Publish-Weg vorbereitet; anschließende öffentliche Versions-/Asset-/Browserbestätigung gehört zur Veröffentlichung.

## 22.12.2026,00:38 – Der kleine Lord und Bestätigung der drei Trailer

- [x] Gelieferten offiziellen ShowSlot-Trailer KgfpQnHH_Jg für Der kleine Lord verifiziert und zentral ergänzt; Burlesque N8YANNLQwAM und Drei Haselnüsse wIj7Abaa4Bs sind exakt die bereits veröffentlichten Videos und bleiben unverändert.
- [x] Lord-Trailer genau einmal am oberen Keyvisualplatz vor dem Kurztext, mit freiem16:9-Poster und Caption darunter; vorhandenes eigenes optimiertes Header-Szenenfoto wiederverwendet. Keine YouTube-Verbindung vor Einwilligung plus ausdrücklichem Playklick, keine neue Bilddatei oder externe Thumbnail-Anfrage.
- [x] Isolierte gezielte Tests, TypeScript, Produktionsbuild, Katalog-/Affiliate-/Bildschutz sowie Mobil-/Desktop-/Consentprüfung bestanden; Veröffentlichung und öffentlicher Nachweis folgen im gemeinsamen Freigabeschritt unten.

## 22.12.2026,00:44–00:45 – Burlesque direkt zur jeweiligen Stadt buchen

- [x] Nutzerbeanstandung geprüft: fester Awin-Textlink unterscheidet bisher nur clickref, nicht die Stadt. Vier offizielle deutsche Eventim-Stadtauswahlen und Wiener Oeticket-Ziel22402374 auf ShowSlot bestätigt; keine Affiliate-Testklicks.
- [x] Nutzerfreigabe00:45: „Wien direkt zu Oeticket verlinken, auch ohne Affiliate-Tracking“. Nur diesen Wiener Termin direkt ohne fremde Kennungen verlinken; vier deutsche Termine mit eigenem Awin-Programm11388/Publisher2865727, exaktem cityname und bisherigen Stadt-clickrefs. Allgemeine Text-/Hero-/Sticky-/Boxlinks und Originalbanner unverändert, München weiter ohne Buchungsbutton. Lokaler sichtbarer Hinweis unterscheidet Wien ohne Affiliate-Tracking.
- [ ] Gemeinsamen isolierten Lord-/Burlesque-Stand prüfen, ältere Stage-/Sale-/Bannerdiffs vollständig bewahren und gezielt veröffentlichen; anschließend öffentliche Version und tatsächliche Stadt-URLs ohne Partnerklick bestätigen.

### Oeticket-Folgefreigabe00:51 ersetzt die vorläufige ungetrackte Wien-Variante

- [x] Nutzer liefert eigenen Awin-Oeticketlink awinmid13859/awinaffid2865727 und bestätigt ausdrücklich alle sieben vorhandenen Oeticket-Terminlinks. Inventar: Burlesque/Wien; Dracula/Wien zweimal, Graz, Innsbruck; Fack ju Göhte/Graz und Wien.
- [x] Bestehende Show-/Stadtziele mit eigenem Oeticket-Deeplinkhelper erhalten, fremde Affiliate-/UTM-Parameter entfernt, funktionales cityname bewahrt und eigene Gastspiel-clickrefs ergänzt. Eventim-Helper und alle anderen Programme unverändert. Lokale13859-Anbieter-/Fallback-Erkennung ergänzt; überholten Hinweis ohne Affiliate-Tracking entfernt. Consent/Converter/Banner bleiben aktiv, Google-/Schema-URLs und Termine unverändert.
- [x] Isolierter20-Dateien-Freigabebaum: beide gezielten Testblöcke168/168 und101/101, TypeScript, Produktionsbuild mit Bild-/Affiliate-/SEO-Gates51Routen, unabhängiger27-Show-Katalogschutz und ein initiales CSS bestanden. Historische Dracula-Quellfixtures unverändert; nur vier ausdrücklich freigegebene AT-URLs im historischen Vergleich normalisiert und bereits veröffentlichte Burlesque-News berücksichtigt.
- [x] Chromium320/393/1440 und WebKit393: zwölf Trailer-/Zweistufen-Consentfälle sowie acht Dracula-/Fack-ju-Göhte-Kontexte bestanden, alle elf konkreten Stadt-URLs, korrekte Anbieterhinweise und München ohne Button bestätigt. Keine Partner-/Trackingklicks oder Datenbankwrites. Unabhängige read-only-Quellprüfung PASS. Ältere Stage-/Sale-/Bannerdiffs und fünf alte untracked Dateien exakt erhalten und aus dem Release ausgeschlossen.
- [ ] Geprüften Stand gezielt über bestehenden Auto-Publish speichern/veröffentlichen und anschließend öffentliche Version, Assets und tatsächliche Buttons ohne Partnerklick bestätigen.

### Folgeaufträge01:01–01:04 – News-Platztausch und Titanic-Stadtziele

- [x] Nutzerwunsch01:01: Dracula-Star-Cast vor Burlesque. Nur zwei zentrale Plätze getauscht, echte Datumsfelder und Artikel unverändert, spätere neue News weiterhin möglich. Sechs News-/Ticker-/Instagram-Testdateien mit52/52Prüfungen bestanden; sichtbare Datumsfreiheit getrennt von Datumsbestandteilen eigener CDN-Pfade geschützt.
- [x] Nutzerbeanstandung01:03: Alle13Titanic-Terminbuttons auf direkte offizielle Show-/Stadtziele aus beiden ShowSlot-API-Seiten umgestellt. Berlin zusätzlich mit direkt bestätigtem cityname=berlin bei erhaltenem calendarview=1; Wien als achter eigenerOeticket-Link13859. EigenePublisher2865727/Stadt-clickrefs erhalten; allgemeine fünfTitanic-CTAs, Banner, Preise und Termine unverändert. Unabhängige27Show-Originalhashes aus7475bc5 unverändert, Allowlist jetzt24URL-Felder. Kombinierter26Dateien-Stand:183Trailer/Affiliate-,105Oeticket-/Katalog- und52News-Tests, TypeScript, Produktionsbuild/51SEO-Routen/eininitialesCSS bestanden.
- [x] Erweiterten28Dateien-Freigabebaum erneut geprüft und alleälteren Änderungen exakt erhalten. Frühere abgeschlossene20-/26-Dateien-Prüfungen bleiben als Zwischenstände dokumentiert; aktuellbestandenerBuildnachfolgend. ÖffentlicheBestätigungfolgtimzugehörigenReleasebericht.

### Folgeauftrag01:07–01:10 – Burlesque und Titanic vollständig im Querformat

- [x] Nutzer präzisiert quadratisch statt quer bei Burlesque und oben abgeschnittene Schrift bei Titanic auf der Startseite. Ursache: MusicalCard bevorzugte bei beiden das quadratische Alternativmotiv und beschnitt es perobject-cover. Nur diese beiden Karten verwenden jetzt das unveränderte vorhandene Querkeyvisual vollständig/proportional perobject-contain ohne nachträglichen Hover-Zoom. Gemeinsamer16:10-Bildplatz, Karten-/Stadttexte und Links bleiben erhalten; andere Motive, Hero-/Galeriefotos und übrigeKarten-Crops unverändert. Keine Bilddatei bearbeitet.
- [x] Isolierter28Dateien-Freigabebaum:183Trailer/Affiliate-,105Oeticket/Katalog-,52News- und31Kartenprüfungen, TypeScript, Build/51SEO-Routen, eininitialesCSS sowie unabhängiger27Show-/24URL-Schutz bestanden. Read-only-Zweitprüfung bestätigt ausschließlich autorisierte Produktionsdiffs. AlleälterenTrackedDiffs und fünfältereuntrackedDateien bytegleich erhalten; keinealtenSale-Hunks imRelease.
- [x] Frischer Produktionsbuild: Chromium320/393/1440 undWebKit393 bestätigen12Trailer-/Consentfälle,8Dracula-/FJG-Kontexte, alle13Titanic-Stadtziele mitAnbieterfiltern, getauschtenTicker/Newsreihenfolge undvollständigeQuerbilderohneHoverbeschnitt. BeideMotive393/1440visuellabgenommen. WebKit-Test wartete nach belegtem reinemdecode-Sourcewechsel künftig explizit aufvollständigesBild; danachalleZusatzfällePASS,keineProduktionsänderungnötig.
- [x] Nutzerpräzisierung01:14: Stadtseiten und allgemeineobereTerminübersichten immermitdenken, alsdauerhafteAnforderungfestgehalten.21bestehendeStadtprogramm-/ÜbersichtsregressionenPASS; echteBerlin-/Bremen-/Wien-/Hamburgseiten inChromium393/1440 undWebKit393: identischelokaleTermine/Spielstätten,ÜbersichtvorTeasern,Stage-firstundbeideQuerbilderbestätigt. KeinePartner-/Trackingklicks,NichtGEToderDatenbankwritesinQA.
- [x] Exaktgeprüfter28Dateien-Stand als5b476e6überbestehendenAutoPublishgespeichertundveröffentlicht; öffentlicheVersion,Lord-Trailer/Oeticket/Burlesque-StadtzieleundeininitialesCSS01:19bestätigt. GitHub-Spiegelerfolgreich; ältereStage-/Sale-/Bannerdiffs bleiben separat erhalten. VollständigeerneuteöffentlicheBrowserprüfungwirdmitdemfolgendenStadtübersichts-Fixverbunden.

## 22.12.2026,01:19–01:22 – bestehende Stadtübersichten immer vollständig

- [x] Vorheriger28Dateien-Auftrag als5b476e6 gespeichert,überbestehendenAutoPublishveröffentlichtundGitHub-Spiegelaktualisiert; öffentlicheVersion,LordKgfpQnHH_Jg,eigenesOeticket13859,vierBurlesque-DEStadtzieleundeininitialesCSS01:19nachgewiesen. ÄltereStage-/Sale-/Bannerdiffsbytegleichseparaterhalten.
- [x] ÖffentlicherBerlinbefund:elfShowteaserinklusiveTitanic/Burlesquevorhanden,obereTerminübersichtabernur6EinträgewegengetCityProgramOverview.slice(0,6). NutzerfordertimmerVollständigkeitundPrüfungallerStadtseiten. NurBegrenzungentfernt; bestehendeChronologie,gemeinsameTerminquellen,Einzelfallausblendung,Stage-first-KartenundGoogle-Suchtexteerhalten. NeueRegressionenfür7Termineundalle11realenBerlinerShows.
- [x] Alle13Titanic-TourstädteimzentralenlokalenShowkatalogenthalten; zwölfdavonhabeneigeneStadtseiten. NeueKielseiteaufNutzerpräzisierungausdrücklichNICHTergänzen. KeineStadtdaten/-bilder/-Hotelpfadeverändern,keinTourstoppautomatischalsMusicalstadtanlegen. ArchivierteunbenutzteBildvorbereitungnichtintegrieren.
- [x] Enger Sechs-Dateien-Folgeauftrag einschließlich des veralteten Hamburger Reihenfolgetests: 119/119 gezielte Tests, TypeScript, Produktionsbuild mit 51 SEO-Routen, alle 20 statischen Stadtprogramme und weiterhin ein initiales CSS bestanden. Hamburger Erwartung ergänzt nur die bereits vorhandene Titanic; sämtliche Daten und Partnerpfade bleiben unverändert. Alle 702 isolierten Quelldateien entsprechen dem geprüften Index. Unabhängige read-only-Zweitprüfung PASS.
- [x] Browserprüfung aller 20 aktiven bestehenden Stadtseiten jeweils Chromium393/1440 sowie WebKit393 für Berlin/Wien bestanden: vollständige obere Übersichten vor allen lokalen Showkarten, identische Termine/Spielstätten, Stage-first, kein Überlauf oder JavaScriptfehler, unveränderte vollständige Burlesque-/Titanic-Querbilder. Titanic auf allen zwölf bestehenden Tourstadtseiten vorhanden; Berlin oben elf Einträge. Keine Partner-/Trackingklicks oder Datenbankwrites. Ältere Änderungen separat bytegleich erhalten.

Der geprüfte Stand wird über den bestehenden Auto-Publish gespeichert; der öffentliche Versions- und Stadtprogramm-Nachweis wird anschließend im zugehörigen Releasebericht dokumentiert.

## 22.12.2026,07:22 – Jan Ammann als Dracula-Reelstandbild

Der Nutzer wünscht Jan Ammann als Standbild bei den Dracula-Instagram-Videos. Aus dem bereits bestätigten offiziellen Reel DhN9zThBxl6 wurde der Originalframe bei sechs Sekunden gewählt: Jan Ammann stellt sich selbst vor und sein Name steht im unveränderten Bild. Das echte Original720×1280 ist archiviert, proportional als WebP675×1200 mit44642Bytes optimiert und über eine neue dauerhafte projektgebundene CDN-Adresse bytegleich bereitgestellt.

Nur DRACULA_CAST_INSTAGRAM.previewImage und previewAlt ändern; Galerie, Reel-Dialog und News erhalten dadurch automatisch dasselbe Standbild. Reelziel, stumme Hover-Videodatei, Touch-/Modalverhalten, Einwilligung, Burlesque und sämtliche Header-/Szenenfotos, Preise, Termine und Partnerpfade bleiben unverändert. Der eigentliche externe Instagram-Player bleibt unter Kontrolle von Instagram. Anforderungen/Architektur und eine gezielte Galerie-/Newsregression ergänzen den Auftrag. Ältere offene Stage-/Sale-/Bannerdiffs werden separat erhalten und nicht veröffentlicht. Gezielte Tests, Produktionsbuild und mobile/Desktop-Abnahme folgen vor dem bestehenden AutoPublish; öffentlicher Nachweis danach im Releasebericht.

Abnahme des isolierten Jan-Ammann-Auftrags:87/87gezielte Galerie-/News-/Hover-/Consenttests, TypeScript und Produktionsbuild mit51SEO-Routen bestanden. Chromium393/1440 undWebKit393 bestätigen dasselbe neue echte Standbild inGalerie,Reel-Dialog undNews, korrekte675×1200CDN-Datei, unverändertesReelziel, keineMeta-Anfragen/Videovorladen vorInteraktion undkeinenOverflow. Bestehende strenge CDN-Pfadvalidierung unverändert; neuerimmutableDateiname innerhalbdesbereitsfreigegebenenMedienbereichs. Produktionnur zweiPosterfelder, älteretracked/untrackedArbeiten exakt erhalten. Der Stand wird überdenbestehendenAutoPublishgespeichert, öffentlicherVersions-/Bildnachweis imReleasebericht.

## 22.12.2026,07:45 – Titanic-Artwork mobil vollflächig im Teaser

Nutzerwunsch: mobiles Titanic-Artwork über die gesamte Teaser-Bildfläche bis in die runden Ecken ausfüllen. Nur Titanic-Bildhülle erhält mobil das tatsächliche Querbildformat1400:772 (350:193); dadurch keine schwarzen Balken und trotzdem vollständigeSchrift/Artwork ohneCoverbeschnitt. Ab768px bleibt16:10. VorhandenerundeKartenecken, untereTexte/Termine undInfos&Tickets, Bilddatei/Quelle, Burlesque/andereKarten, Header, Affiliate-/Google-/Preisdatenunverändert. GemeinsameKarteversorgtHome/Such-/Filter-/Stadtseiten. EngerFünf-Dateien-Auftrag, gezielteTests undisolierterBuild mitMobildesktopabnahmevorbestehendemAutoPublish; ältereoffeneStage-/Sale-/Bannerdiffsseparaterhalten.

## 22.12.2026,07:56–08:05 – Titanic-Header mobil ohne Schriftbeschnitt und Rahmen

Nutzer meldet abgeschnittenes Header-Artwork, bestätigt Desktop-Querformat und fragt nach mobilem Quadrat; final „Ohne Rahmen und mit bestem Bildausschnitt“. Nur Titanic-Detailheader: vorhandenes echtes quadratisches Motiv mobil, unverändertes Querformat ab768px, native picture-Auswahl und contain/top für vollständige Artworkschrift. Kein Rahmen, keine Bildbearbeitung, kein neuer Headerhöhen-/Verlauf-/Textumbau. Separates Detail-Keyvisual und bereits veröffentlichte Teaserkorrektur bleiben erhalten. Andere Shows, Preise, Tour-/Stadttermine, Affiliatepfade und Google-Suchtexte unverändert. Betroffene Tests/TypeScript/isolierterBuild und echte Mobil-/Desktopabnahme vor bestehendemAutoPublish; alteStage-/Sale-/Bannerdiffsseparaterhalten.

## 22.12.2026,09:01 – Bühne & Backstage auf allen Musical-Landingpages

Nutzer bestätigt „Bühne & Backstage“ statt „Einblicke in die Show“ für alle Landingpages. Gemeinsame MusicalGallery: nur H2 und zugänglichen Foto-Dialogtitel umbenennen, keine zusätzliche Unterzeile. Alle bestehenden Fotos/Reels, Galerie- und Modalbedienung, weiße Pfeile/Punkte, Farben, Abstände, Preise, Termine, Header und Affiliate-/Consentpfade unverändert. Die vier betroffenen Galerie-/Reel-/Trailer-Testdateien erhalten passende HTML-Erwartungen; eine zusätzliche Prüfung deckt alle aktiven Show-Galerien ab. Seiten ohne passende Medien bleiben ohne leere Galerie. Ältere offene Arbeiten separat erhalten.

## 22.12.2026,09:10 – Desktop-Mausrad direkt nach dem Laden reagiert verzögert

Nutzer beschreibt eine kurze vermeintliche Bildschirmstarre. Öffentliche frühe Mausradprobe reproduziert auf Dracula450px Bewegung, danach294/43/0px durch eine verspätete automatische Scrollkorrektur. Body-/HTML-Overflow sichtbar, kein initialer Dialog-Lock, keine verhinderten Wheel-Events; Header-/Consent-Prüfung unabhängig bestätigt. Gemeinsamer route-scroll-Helper erhält instant statt CSS-abhängigem auto und beendet noch ausstehende Frame-/120ms-Korrekturen sofort bei eigener Mausrad-/Touch-/Zeiger-/Tastatureingabe. Startposition ohne Eingabe bleibt abgesichert; Listener/Timer/Frame werden idempotent entfernt. Keine Änderung an Darstellung, Bildern, Seiten-JSX, Filtern/Ankern, nativer Home-Wiederherstellung, Google-Suchtexten, Affiliate-/Consentpfaden oder Daten. Enger fünf-Dateien-Auftrag, gezielte Abbruch-/Cleanup-/SSR-Tests und isolierter Build sowie frühe Mausrad-Abnahme vor bestehendem AutoPublish; ältere offene Arbeiten separat erhalten.

## 22.12.2026,09:17–09:19 – Burlesque ohne Galerie-Reel und kurzer Instagram-Hinweis

Nutzer meldet noch alte Burlesque-Überschrift und entfernt ausdrücklich das doppelte Galerie-Reel. Gemeinsame H2 ist bereits „Bühne & Backstage“; frische öffentliche Abnahme folgt mit dieser neuen Veröffentlichung. Nur Burlesque-Zuordnung aus postsByMusical entfernen, elf UK-Fotos/Originalansicht/Notice, oberer YouTube-Trailer und News-Reel erhalten; Dracula bleibt mit Jan-Ammann-Reel. Nutzer bestätigt exakt: „Die Vorschau lädt ohne Instagram-Verbindung. Der Beitrag lädt erst nach Zustimmung und Ladeklick. Dabei können Daten an Meta übertragen werden – auch in Drittländer. Mehr im Datenschutz.“ InstagramEmbed übernimmt nur diese Beschreibung samt Linklabel, Ziel/Consent/Ladeklick/Vorschau/Player unverändert. Betroffene SSR-/News-/Previewtests präzisieren, keine Daten-/CSS-/Header-/Termin-/Affiliateänderung. Vorheriger geprüfter Scrollfix separat gespeichert; alte Arbeiten weiter exakt getrennt.

## 22.12.2026,09:35–09:36 – Starlight Express als Startseiten-Einstieg

Nutzer wünscht zunächst Tausch mit König der Löwen, präzisiert dann ausdrücklich KDL an zweiter Stelle vor MJ. Finale gemeinsame Reihenfolge: Starlight Express, König der Löwen, MJ; übrige Shows relativ unverändert. Nur Starlight-ID aus Position5 an Position1 der FEATURED_MUSICAL_IDS verschieben, keine Showdaten/Bilder/Crops/Preise/Termine/Links verändern. Startslider und Top-Empfehlungen zentral identisch; Stage-first-Städte und alphabetischer Rest erhalten. Drei direkt betroffene Reihenfolge-/Erstslide-Tests aktualisieren, KDL-Motiv-/CSS-/Ortsschutz unabhängig vom Erstslide erhalten. Enger acht-Dateien-Auftrag: zusätzlich drei in unverändertem HEAD bereits scheiternde Phantom-Testverträge präzisiert (Galerie-Props, alte zwölfstattdreizehnListe, Baselinehash mit Rücknormalisierung nur der exakten neuen Topliste), keine weitere Produktionsänderung. 92 Tests in sieben Dateien, TypeScript, isolierter Build mit51SEORouten und unabhängiger read-only Review PASS; mobil/Desktop-Abnahme vor bestehendem AutoPublish. Ältere offene Arbeiten separat erhalten.

## 22.12.2026,14:05–14:09 – Stabiler mobiler Header und Luft zum iPhone-Rand

Nutzer meldet größer werdenden Fotoausschnitt beim Hochscrollen, belegt unten klebenden MUSICALS-ENTDECKEN-Button mit iPhone-Screenshot, verlangt etwas kürzere mobile Fotos/weniger oberen Leerraum und Präzisierung analog Landingpages mit erhaltenem Farb-Wechseleffekt. Öffentliche Messung: reine Scrollbewegung verändert bei gleicher Viewporthöhe nichts;100dvh-Wechsel852→932 vergrößert Foto509→589px ohne transform. Hinweis top24px drückt den Goldbutton bis ca6px an den unteren Rand. Nur mobile CSS:100svh stabil, gemeinsame Hinweisreserve112 statt88px, top0 statt24px, unteresPadding32 statt24 plus Safe-Area; Foto24px kürzer. Gemeinsamer fester16px-Toptrim auf Home-/direkten Detailfotos, originale Motivpositionen/Quellen erhalten; Titanic-picture ausdrücklich ausgenommen. Detailhöhenreferenz bleibt lokal gekoppelt, Fallbacksvh/237px; Home ohne und Detail mit unverändertem Farbverlauf. Keine JS-/Scrollzoomlogik, keine Änderung an Desktop/Tablet, Navigation, Schriftgrößen, Goldbuttonformat, Slider13/STEX-KDL-MJ/5000ms, Daten, Googletexten, Partner-/Consentpfaden oder früheren abgeschlossenen Arbeiten. Tests und bestehender Byteguard präzisiert, isolierte QA und Veröffentlichung; ältere offene Stage-/Sale-/Bannerdiffs separat erhalten.
