# We Love Musicals – Architektur

Die bestehende Website verwendet React 19, TypeScript, Tailwind 4, Vite, Wouter, Vitest und Express/tRPC. Die vorhandenen Abhängigkeiten, Serverstruktur, Datenbank und Git-Historie werden beibehalten. Der verwaltete Entwicklungsprozess läuft mit `pnpm dev` auf Port 3000 aus dem Projektverzeichnis.

## Gestaltung

Die vorhandene Theatrical-Noir-/Art-Deco-Gestaltung mit nahezu schwarzem Header, dunklen Grauflächen, goldenen Akzenten und kräftigen showbezogenen Detailfarben bleibt erhalten. Die Newsleiste nimmt das bestehende Gold als Hintergrund auf und verwendet dunkle, gut lesbare Schrift sowie kleine offene Herz-Linienicons als Trenner. Die Herzicons stammen aus der vorhandenen Lucide-Bibliothek, sind ungefüllt und für assistive Technik verborgen. Sie ersetzen den vierzackigen Stern. Die Leiste bleibt eine einzelne schmale Zeile, kein weiterer großflächiger Inhaltsblock.

## Newsleiste

`Home.tsx` bindet unmittelbar nach `HomeShowCarousel` die bestehende Komponente `NewsTicker` mit `getLatestNews(3)` ein. Die vorhandenen Newsdaten und ihre Sortierung bleiben die einzige Inhaltsquelle. Links nutzen `getNewsUrl` und Wouter.

Eine auf die Newsleiste beschränkte CSS-Animation verschiebt zwei identische Gruppen um genau eine Gruppenbreite. Die zweite Gruppe ist für assistive Technik und Tastaturnavigation verborgen. Keine Timer, neue Bibliotheken oder Änderungen am Fotoslider. Die Komponente benötigt keinen lokalen React-State und hat auf Nutzerwunsch keine Pausentaste. Hover unterbricht die Animation nicht; Tastaturfokus und reduzierte Bewegung schalten weiterhin auf einen statischen, zugänglichen Lesemodus um.

Die Leiste bleibt im normalen Dokumentfluss zwischen Fotoslider und Top-Empfehlungen. Die bestehenden Header- und Contentabstände werden nicht überschrieben. Tests prüfen Top-3-Begrenzung, interne Links, Wiederholung, Barrierefreiheit und Einfügeposition; Browser-QA prüft durchgehende Bewegung auch bei Hover, fehlende Pausentaste, Tastatur, reduzierte Bewegung, Mobil/Desktop und Seitenüberlauf.

## Abgerundete Startslider-Titelfläche

Ein Inline-Span innerhalb der bestehenden H1 erhält ausschließlich unter `data-testid="home-show-carousel"` einen dunklen Hintergrund mit 46 Prozent Deckkraft, em-basierten runden Ecken und einer schwachen weichen Flächenkante. `box-decoration-break: clone` übernimmt Hintergrund und Rundung je Textzeile. Die H1-Klassen, Schriftgrößen, Zeilenhöhe und Ortsschrift bleiben unverändert. Der CSS-Scope schließt Detailseiten aus; das vollflächige Fotooverlay bleibt `background: none`.

## Kopfbereich-Icons und reduzierte Startslide-Beschriftung

Die fünf Werkzeugbuttons (zwei Desktop, drei Mobil) teilen eine gemeinsame Klasse: ausgefülltes Website-Gold, dunkle Symbole #111111, 20px und Strichstärke2.75. Keine dekorativen Ränder oder Schatten; Fokusmarkierung bleibt. Kreisdurchmesser36px, nur unter360px32px und nicht schrumpfbar, damit sehr schmale Mobilansichten keine Ellipsen erzeugen. Öffnungszustände bleiben leicht heller. Die Logik der Such-/Standort-Panels bleibt erhalten; deren Gestaltung wird gemäß dem folgenden Abschnitt modernisiert.

HomeShowCarousel zeigt unter der bestehenden Titelhinterlegung keine Orts-/Theater-Unterzeile mehr. Der zuvor dafür verwendete AschenbroedelHeroCities-Zweig ist nur aus dem Startslider entfernt; dieselbe Komponente bleibt unverändert für die Detailseite erhalten. Fotos, Crops, Höhen, Außenabstände, zwölf Shows, 5000ms, Pfeile und die vorhandenen Erlebniswelteinstiege bleiben unverändert.

Mobile Iconreihe: gap12px ab360px, sonst8px; shrink-0 hält die Kreise unverformt. Unter360px reduziert sich nur der horizontale Headercontainer-Innenabstand auf12px. Logo-/Symbolgrößen, Desktopabstände und Headerhöhe bleiben gleich.

MusicalDetail: Der bestehende interne Floating-Back-Link erhält ausschließlich den weißen transparenten Sliderpfeil-Stil mit ChevronLeft (44/56px-Kreis,24/32px-Symbol), gleicher Hover-/Fokuslogik und ohne schwarze Fläche/Blur/Schatten. Keine Änderung an Routing, Hero, Fotos, Daten oder Ticketlinks.

## Such- und Standortfenster

Header.tsx behält sämtliche Such-/PLZ-Zustände und Handler. Eine eigene Header.search.css kapselt die Präsentation unter .header-search-panel: warmer dunkler Fond, gefüllte Eingabeflächen, gerundete Buttons, klare weiße Texte und Gold für Aktion, Auswahl und Fokus. Mobil steht das Fenster mit kleinem Seitenabstand unter dem unveränderten Header, ab 768px als rechts ausgerichtete Fläche mit maximal 640px Breite. Die Fensterhöhe ist auf den sichtbaren Viewport begrenzt, längere Ergebnislisten scrollen intern. Keine globalen Farb-, Hero- oder Layoutregeln werden überschrieben.

Die Umkreisüberschrift und Eingabe werden auf „Musicals in deiner Nähe“ und „Postleitzahl“ reduziert; die Erklärungssubline entfällt. Die kurze Alternative lautet „Standort verwenden“. Die Lupe erhält „Musical finden“, eine klar beschriftete Eingabe und einen sichtbaren Schließenbutton. Tastaturfokus, Schließen mit Escape, gegenseitiger Fensterausschluss, Umkreisoptionen und Ergebnisrouting bleiben erhalten. Ausschließlich Präsentation und zugängliche Beschriftungen ändern sich.

## Logo-Navigation ohne Dokument-Reload

Das Headerlogo verwendet den vorhandenen Wouter-Link anstelle eines nativen vollständigen Seitenaufrufs. Ein normaler Klick schließt die Headerfenster; auf der Startseite verwendet er die bestehende resetScrollToTop-Funktion, sonst übernimmt die vorhandene Router-Scrolllogik den Seitenwechsel. Modifizierte Klicks werden nicht durch den Logo-Handler verändert. Der laufende Startslider bleibt beim Klick auf derselben Seite erhalten; keine neue Animation und keine Änderung an echtem Reload/Pull-to-Refresh.

## Phantom: identisches Headerfoto

Phantom erhält in data.ts heroImage/heroImageAlt mit genau dem vorhandenen Galeriefoto 08, das der Startslider bereits verwendet. Die bestehende Phantom-Cropregel (62% 27%) gilt zusätzlich ausschließlich für den Phantom-Detailheader. Keine neuen Assets, keine Neukompression, keine Änderung an Galerie, Katalogartwork, Headermaßen, Detailverlauf, Navigation oder anderen Shows.

## News ohne sichtbare Datumszeile

NewsCard in NewsTeaserSection.tsx und der vollständige NewsArticle.tsx rendern nur die bestehenden Showlabels statt redaktioneller Datumszeilen. Dadurch gilt die Änderung gemeinsam für Newsübersicht, weitere Meldungen und Musicaldetail-News. scripts/prerender-seo-routes.ts entfernt dieselbe sichtbare Datumsanzeige aus dem initialen News-HTML; getNewsArticleSchema, Newsquelle und Sortierung bleiben unverändert. Keine Änderung an Tourdaten, Layoutstruktur oder Navigation.

## Lokale Standortzeile der Stadtseiten

CityDetail übergibt city.name als optionalen locationCity-Kontext an MusicalCard. city-card-program.ts leitet nur die lokalen laufenden oder künftigen Tourblöcke und vorhandenen Spielzeitankündigungen aus den unveränderten Musicaldaten ab; offene Spielzeiten bleiben gültig, displayLabel bleibt erhalten, getrennte Gastspiele werden nicht zusammengezogen. Laufende Zeiträume zeigen „Bis“, zukünftige den Datumsbereich, Einzeltermine nur ein Datum. Exakte doppelte Anzeigen werden entfernt, Reihenfolge bleibt chronologisch.

MusicalCard zeigt die gemeinsame lokale Spielstätte und darunter eine kompakte Terminliste mit kleinem Kalendericon. Bei mehreren lokalen Theatern steht die jeweilige Spielstätte am passenden Termin. Ohne lokale Termindaten bleibt die ausgewählte Stadt und ihre Spielstätte aus venuePerCity, alternativ einem passenden Tourstopp oder der Hauptspielstätte bei identischem Hauptspielort. Kein Rückgriff auf eine Spielstätte einer anderen Stadt. Ohne Kontext bleibt die bestehende Kartenanzeige unverändert; Musicaldaten, vollständige Tourlisten, Links, Sortierung und Google-Metadaten bleiben erhalten.

city-program-overview.ts leitet die zusätzliche Stadtübersicht über dieselbe getCityCardProgram-Funktion ab. Nur bei mehreren aktuellen Terminen und mehreren lokalen Spielstätten gibt es einen Übersichtskasten; die Entscheidung erfolgt vor der bisherigen Begrenzung auf sechs chronologische Einträge. CityDetail rendert ihn mit Abstand vor dem Showraster, scripts/prerender-seo-routes.ts verwendet dieselbe Auswahl und Position vor den Showlinks. Die Show-Teaser behalten ihre lokalen Termine auch ohne Übersicht; das statische HTML zeigt die identischen lokalen Angaben direkt unter jedem Showlink. Die bestehenden statischen Stadtseiten-Gates sichern Position und Einzelfallausblendung zusätzlich für alle Städte. Keine Änderung an SEO-Titles/Descriptions oder Terminquellen. CityDetail übernimmt außerdem exakt die vorhandenen Klassen und das ChevronLeft-Symbol des weißen transparenten Musicaldetail-Zurückbuttons.

Der äußere Stadtseiten-Übergang verwendet im Kopfbereich pb-6 statt pb-10 und im Programmblock pt-6/md:pt-8 statt py-12/md:py-16. Unteres Programmpadding bleibt pb-12/md:pb-16. Nur zwei Klassenzeilen ändern sich; keine globalen CSS-Regeln, Änderungen an der fixierten Header-Navigation, Fotos oder inneren Box-/Kartenabständen.

getActiveCities(catalog) filtert den unveränderten Stadtkatalog anhand von getActiveMusicalCountByCity >0. Home und CityDetail verwenden denselben verwalteten Showkatalog; Weitere-Städte werden vor Sortierung/Begrenzung gefiltert. Footer und TourDates verwenden die zentrale Verfügbarkeit, ohne Tourblöcke oder Affiliate-Links zu entfernen. Der Prerender erzeugt nur aktive Stadtseiten und verlinkt nur solche; die vorhandenen Sitemapfilter bleiben konsistent. Direkte leere oder unbekannte Stadt-URLs werden durch server/cityAvailability.ts vor dem Express-Seitenfallback sowie durch functions/_seo-static.ts mit404/noindex/no-store beantwortet. Clientseitig verwendet CityDetail für ausgeblendete Städte den bestehenden Nichtgefunden-Zustand ohne City-Schema. Keine Hardcode-Sperrliste, keine Datenlöschung; zukünftige und offene Spielzeiten bleiben über die vorhandene Terminlogik gültig.

## Einblicke in die Show – Hochkantgalerie und Originalbildansicht

MusicalGallery steht in MusicalDetail.tsx einmal nach der kurzen Show-Einleitung und vor TourDates. Die Einleitung verwendet den vorhandenen musical.description-Kurztext; die vollständige ursprüngliche detailDescription-Absatzmap bleibt mit identischen Indizes, Inline-Medien und Kampagnen nach den Terminlisten erhalten. Der Desktop-Keyvisual samt Ticketlink bleibt im oberen Einleitungsbereich, der Trailer folgt der längeren Beschreibung. Story, Highlights, großer Ticketkasten, News, Pressestimmen und Reiseangebote vor FAQ bleiben weiter unten. Keine neuen Showtexte oder Datenkopien. Ausschließlich die äußere Galerieklasse py-12 mb-8 md:py-16 md:mb-0 stellt das innere mobile Padding oben/unten auf48px zurück und verlegt den zusätzlichen32px-Abstand nach außen in den neutralen Seitenhintergrund vor TourDates. Der Detailseiten-Elterncontainer verwendet flex-col, sodass der Außenabstand nicht kollabiert; ab768px bleiben oben/unten64px und kein zusätzlicher Außenabstand. Galerie-CSS und TourDates bleiben unverändert; ohne Fotos rendert die Galerie null und erzeugt keinen zusätzlichen Abstand.

Die vorhandenen gekapselten MusicalGallery.css-Regeln zeigen weiterhin Vorschauen mit 3:4-Ausschnitt und object-fit:cover, mobil 86 Prozent der sichtbaren Breite für ein großes Foto und den Ansatz des nächsten, ab 768px drei gleichformatige Aufnahmen. Originalquellen und Alttexte/Credits bleiben unverändert; preserveAspectRatio-Props bleiben kompatibel. Der vorhandene Radix-Dialog zeigt das Originalfoto vollständig mit object-fit:contain, Escape, Fokusbindung/-rückgabe, Pfeiltasten und mobiler Wischsteuerung. Dynamische Viewporthöhe und Safe-Area-Abstände bleiben erhalten. Keine neue Bibliothek, Fotoexporte, Quellenwechsel, globalen CSS-Regeln oder Änderungen am Detailheader, an Daten und Partnerangeboten. Pfeile und Punkte bleiben weiß; auch lange Fotoreihen behalten umbrechende Punkte und zugängliche Bildzählung.

## Showfarbige Fakten- und FAQ-Flächen

MusicalShowFacts verwendet eine eigene MusicalShowFacts.css unter dem lokalen Scope .musical-show-facts. Die Abschnittsfläche übernimmt --musical-color, die Faktenkarten und FAQ-Infofelder --musical-color-deep, jeweils einfarbig ohne Verlauf. --foreground übernimmt die bestehende --musical-foreground-Schwarz-Weiß-Wahl aus getMusicalVisualThemeStyle; Faktenicons, FAQ-Pfeile und sämtliche Texte erben diesen Kontrast. Eine lokale Ausnahme unter [data-musical-id="koenig-der-loewen"] mischt für KDL-Infofelder82Prozent vorhandenes Showgelb mit Weiß, statt die senfig wirkende Deep-Abstufung zu verwenden. Abgesehen von der nachfolgend beschriebenen Aschenbrödel-Ausnahme bleiben die übrigen Shows, ausdrücklich & JULIA mit kräftigem Pink/dunklerem Pink und weißer Schrift, unverändert. Infofelder behalten rounded-3xl (24px), keine Rahmen und keine dekorativen oder Hover-Schatten. Radix-single/collapsible, sichtbarer Tastaturfokus, Inhalte, Position und Abstände bleiben erhalten. Keine neue Farb-/Kontrastlogik, Änderung an zentraler Palette, globaler CSS, Accordion-Basis, Headern oder Partnerangeboten. Leere Abschnitte rendern weiterhin null.

Eine weitere ausschließlich auf [data-musical-id="dreihaselnuesse"] .musical-show-facts begrenzte Regel setzt --foreground:white und den flächigen Blaugrund #0873E6; die Infofelder erhalten #0869D4. Dadurch werden Überschrift, Fakten, Icons, FAQ-Texte und Pfeile gemeinsam weiß, bei4,56:1Abschnitts- und5,27:1Feldkontrast. Keine JSX-/Daten-/Palettenänderung und keine Wirkung auf Aschenbrödel-Hero, Galerie, Highlights, Tickets oder andere Shows. Die bestätigten & JULIA-/MJ-Ton-in-Ton-Flächen bleiben bytegleich.

Der gemeinsame USP-/Highlights-Zweig in MusicalDetail behält .musical-tone-section und sein responsives Raster. Nur innere Präsentation entfällt: Rahmen und getönter Verlauf der Motion-Hülle, Headline-Trennlinie, inline gesetzte rechte/untere Rasterlinien sowie kleine getönte Iconkästen. Inhalte stehen direkt auf der unveränderten Showfarbfläche, Icons erben text-foreground. Keine ID-Ausnahme; dieselbe Darstellung gilt bei allen Shows mit uspItems. Daten, Iconmap, Texte, Reihenfolge, Motion-Einblendung und Abschnittsabstände bleiben erhalten.

## Newsheader in großen Musicalheader-Maßen

NewsList.tsx verwendet die responsive Musicalheader-Geometrie: h-[60vh]/min-h-[26rem], ab768px h-[70vh]/min-h-[32rem] und ab1280px clamp(44rem,46vw,60rem) mit Begrenzung auf100svh minus5rem minus1px. Die Änderung bleibt lokal auf /news; keine gemeinsam genutzten Hero-CSS-Regeln oder anderen Seiten werden verändert. Auf Nutzerwunsch entfällt das zusätzliche dunkle Gradient-Overlay, ohne Ersatzschatten oder Bildfilter. Der Inhaltscontainer erhält ausschließlich pt-6/md:pt-8 statt bisher40/56px oben; pb-10/md:pb-14 bleiben erhalten. NEWS_LIST_IMAGE, object-cover, dekorativer Alttext, Bildhöhe, Textposition, bestehende Newsartikel und SEO bleiben unverändert. data-testid news-list-hero und news-list-content ermöglichen die Prüfung der echten Bildfläche, Originalquelle und Übergangsabstände auf Mobil/Desktop. Die mobile Galerie-Abstandskorrektur bleibt unberührt.

Die sichtbare Einleitung in NewsList.tsx verbindet neue Shows, Premieren und emotionale Bühnenmomente mit aktuellen Tourterminen und Spielplanänderungen. Sie bleibt ein vorhandener Absatz im Inhaltscontainer. NEWS_LIST_SEO, Überschrift, zentrale Newsquelle, Artikel und statisches SEO-HTML werden nicht geändert.

Auf ausdrücklichen Wunsch rendert NewsList.tsx alle getNewsArticles()-Einträge direkt. Nur das dortige Showfilter-Markup samt selectClass, options, musicalId/setMusicalId, visible und hasFilter sowie den exklusiv genutzten Imports useState/filterNews/getNewsFilterOptions entfällt. Die zentralen Newsfilter-Helfer und alle anderen Seiten bleiben unberührt; leere Übersicht behält ihren vorhandenen allgemeinen Hinweis.

## Backstage-Ticker-Hinterlegung identisch zum Startheader

NewsTeaserSection.css kapselt ausschließlich .news-backstage-label mit exakt denselben CSS-Deklarationen wie .home-show-title-backdrop im Startslider:0.08em/0.22em-Padding,0.2em-Rundung, neutrale46%-Fläche rgb(10 10 10), neutraler16%-Flächenschatten, box-decoration-break:clone und kein Textschatten. Die missverstandene blaue Fläche wird ersetzt, ohne Startslider-CSS zu verändern. NewsTeaserSection importiert die Datei; dadurch erhält auch NewsList über seinen bestehenden NewsCard-Import dieselbe Darstellung. Klasse und Testid bleiben nur an den beiden vorhandenen Backstage-Eyebrow-Spans. Schrift/Icon bleiben gold. Keine globalen CSS-Regeln, Fotofilter, Headeroverlay, Daten-/Text-/Linkänderung oder Änderung der goldenen Startseiten-Laufschrift; Startslider-Titel, große Newsüberschrift und Foto bleiben unverändert.
