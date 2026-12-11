---
locale: 'de'
slug: 'solana-del-mar'
translationSlug: 'solana-del-mar'
order: 1
featured: true
category: 'web-cro'
categoryLabel: 'Websites & Buchung · Zweisprachig DE/EN'
audienceTag: 'Für Solo-Gründer & lokale Unternehmen'
title: 'Solana del Mar – zweisprachige Website & geführte Buchung'
subtitle: 'Eine schnelle, zweisprachige Website mit geführter Buchung für zwei Standorte – für eine Berliner Nagelstylistin, mit einem klaren Weg zur Buchung in beiden Studios.'
role: 'Freiberuflicher Webentwickler & Website-Berater'
clientContext: 'Eine Berliner Nagelstylistin mit zwei Studios in Charlottenburg und Prenzlauer Berg, gemischter Lauf- und Terminkundschaft und ohne eigenes Technikteam.'
timeline: '4 Wochen (Architektur, Design & Staging)'
summary: 'Eine schnelle, zweisprachige Website, die Kunden sicher zum richtigen Studio führt – zwei Standorte, ein klarer Weg zur Buchung – und einer Solo-Gründerin einen wartungsarmen Auftritt gibt, den sie wirklich pflegen kann.'
metrics:
  - value: '2 Standorte'
    label: 'Geführte Buchung für zwei Standorte'
    detail: 'Charlottenburg & Prenzlauer Berg'
  - value: '0 KB'
    label: 'Client-JavaScript (Kernseiten)'
    detail: 'nur Buchungs- und Galerie-Module laden dort, wo sie genutzt werden'
  - value: 'DE / EN'
    label: 'Zweisprachige Website mit strukturierten Daten'
    detail: 'lokale Schriften · § 5 DDG-konform'
stack:
  - 'Astro'
  - 'TypeScript'
  - 'Tailwind CSS'
  - 'React Islands'
  - 'Cloudflare'
repoUrl: 'https://github.com/jpinosuarez/solanadelmar-web'
---

## 1. Management Summary

Solana del Mar ist ein Berliner Nagelstudio, das eine Solo-Gründerin an zwei Standorten führt: Charlottenburg und Prenzlauer Berg. Vor diesem Relaunch bestand der Webauftritt aus einer Link-in-Bio-Seite — ein einziger generischer Link, keine transparenten Preise und ein Buchungsziel, das nie gefragt hat, welches der beiden Studios gemeint ist. Für einen kleinen Betrieb war diese Unklarheit teuer: Kundinnen buchten den falschen Standort, die Gründerin verbrachte Stunden mit dem Umbuchen von Hand, und es war nicht erkennbar, an welcher Stelle aus Interesse tatsächlich ein bestätigter Termin wurde.

Der Relaunch ist eine schnelle, zweisprachige Website. Jede Seite wird als fertige Seite direkt vom Server ausgeliefert und öffnet so auch auf dem Handy schnell; die einzigen interaktiven Elemente sind zwei kleine Module – ein geführter Buchungsdialog und eine Portfolio-Galerie –, die nur dort laden, wo sie genutzt werden. Das Projekt ist zu rund 90 Prozent fertiggestellt und für den Produktiv-Launch vorbereitet. Was bleibt, ist operativ und nicht technisch: Fotos ersetzen, deployen, fertig.

## 2. Ausgangslage & Zielsetzung

Das Studio bedient zwei Gruppen mit unterschiedlichem Verhalten. Lokale Kundinnen entdecken das Studio meist über Instagram, landen auf dem Handy und buchen, wenn die nächsten zwei Schritte offensichtlich sind. Internationale und englischsprachige Kundinnen brauchen genau dieselbe Klarheit auf Englisch. Beide Gruppen treffen auf dieselbe Hürde: zwei Studios, eine Marke und ein Buchungsweg, der die Standorte nicht trennt.

Für eine Solo-Unternehmerin stehen Zeit und Ruf auf dem Spiel. Eine verlorene oder falsch geleitete Buchung ist keine abstrakte Kennzahl, sondern eine Stunde, die nicht bezahlt wird, und eine Kundin, die bereits im falschen Stadtteil steht. Der erste Eindruck entsteht im Handy-Browser in wenigen Sekunden, oft über eine mobile Verbindung – wie schnell die Seite lädt und wie klar sie ist, zählt also mehr als visueller Aufwand. Gleichzeitig will die Gründerin keine Content-Management-Software pflegen, hat kein eigenes Technikteam und kein Budget für einen monatlichen Website-Retainer. Der Aufbau musste deshalb etwas sein, das sie monatelang in Ruhe lassen kann, das sie über einen dokumentierten Rebuild-Ablauf aktualisiert und das trotzdem bewusst wirkt, sobald eine neue Leistung oder ein neuer Preis dazukommt.

Daraus ergab sich der Auftrag: ein vierwöchiger Build, laufende Kosten nahe null, zwei unverwechselbare Standorte und ein zweisprachiger Auftritt, den Erstbesucherinnen und Suchmaschinen auf den ersten Blick verstehen.

## 3. Architektur-Entscheidungen & Trade-offs

Fünf Entscheidungen haben den Aufbau geprägt. Jede folgt einer konkreten Vorgabe aus dem Briefing, und jede hat einen sichtbaren Preis, den die Kundin vorab akzeptiert hat.

**Ein statischer Astro-Kern statt einer App-Hülle.** Inhaltsseiten werden zur Build-Zeit vorgerendert und als reines HTML ausgeliefert. Über eine mobile Verbindung sind Leistungen, Preise, Standortdetails und Öffnungszeiten lesbar, bevor irgendein JavaScript ankommt — und statisches Hosting ist in dieser Größenordnung praktisch kostenlos. Der Trade-off: Eine Inhaltsänderung bedeutet einen Rebuild und ein Deployment statt eines Logins und eines Klicks. Für ein Studio, das Preise und Leistungen wenige Male im Jahr anpasst, ist dieser Tausch klar richtig; der Update-Ablauf ist dokumentiert, damit die Gründerin oder eine künftige Entwicklerin ihn ohne Rätselraten wiederholen kann.

**Zwei selektive Islands im Repository der Kundin.** `BookingRouterModal` und `PortfolioGallery` gehören zum eigenen Codebase der Kundin (`jpinosuarez/solanadelmar-web`), nicht zu dieser Portfolio-Website. Sie werden nur dort hydratisiert, wo Interaktion wirklich einen Mehrwert bringt. Der Router stellt zwei Fragen — welches Studio und welche Leistung — und schickt die Besucherin anschließend direkt an das richtige Buchungsziel. Das ist die eine Stelle, an der ein statischer Link das Problem nicht lösen kann, weil die Antwort von der Auswahl der Besucherin abhängt. Die Galerie öffnet Portfolio-Bilder in voller Größe auf Abruf, statt beim ersten Aufbau jedes Foto zu laden. Alles andere, auch der Leistungskatalog und die Preise, ist statisches Markup. Ein seitenweites Framework hätte Laufzeitkosten auf Seiten gebracht, die sie nie gebraucht hätten.

**Lokal ausgelieferte Schriften.** Display-, Fließtext- und Mono-Schrift kommen über Fontsource-Pakete von derselben Herkunft wie die Seite. Es gibt keine Anfrage an Google Fonts, kein Font-CDN eines Drittanbieters und kein render-blockierendes Stylesheet von einem anderen Host. Das hat zwei Vorteile: vorhersehbar schnelle Darstellung und keine Drittverbindung, bevor die Besucherin irgendetwas zustimmt.

**Strukturierte `HealthAndBeautyBusiness`-Daten als JSON-LD.** Die Website veröffentlicht beide Standorte, Öffnungszeiten, den Leistungskatalog und zweisprachige `inLanguage`-Angaben als strukturierte Daten. Such- und Kartendienste können die beiden Standorte unterscheiden und das Angebot verstehen, ohne es aus dem Seitentext raten zu müssen.

**Deutsche Compliance-Bereitschaft, ehrlich beschrieben.** Der Build hält die Routen für Impressum und Datenschutz bereit und lässt die Website standardmäßig cookie-frei und ohne eingebettete Drittanbieter. So können die Rechtstexte den Verantwortlichen benennen und die technischen Maßnahmen beschreiben, die tatsächlich vorhanden sind. Das ist eine Beschreibung der technischen Umsetzung, ausdrücklich keine Rechtsberatung (_keine Rechtsberatung_). Die finalen Texte müssen weiterhin gegen die reale Konfiguration der Betreiberin geprüft werden.

**Akzeptierte Trade-offs auf einen Blick:**

- Statische Inhalte statt CMS: nahezu keine laufenden Kosten und hohe Geschwindigkeit, dafür ein dokumentierter Rebuild für Änderungen.
- Ein maßgeschneiderter Buchungs-Router statt einer generischen Buchungsseite: die Standortfrage ist im eigenen Ablauf gelöst, dafür gehört ein kleines Stück Interaktionscode dem Studio.
- Zwei Islands statt einer kompletten App: 0 KB Core-JavaScript auf den Seiten, dafür ist Interaktion bewusst selten.

## 4. Überprüfbare Artefakte

Die Arbeit lässt sich prüfen, statt sie zu glauben:

- Das öffentliche Repository unter `github.com/jpinosuarez/solanadelmar-web` enthält das vollständige Astro-Projekt, beide Islands und die Anleitung zum Aktualisieren der Inhalte.
- Die Build-Prüfung bestätigt, dass vorgerenderte Inhaltsseiten 0 KB JavaScript ausliefern; die Islands sind der einzige clientseitige Code und laden nur dort, wo sie eingebunden sind.
- Eine Core-Web-Vitals-Baseline ist im Repository festgehalten, damit der Launch mit einem bekannten Ausgangspunkt verglichen werden kann.
- Ein Accessibility-Durchgang deckt Focus-visible-Outlines, 44×44-Touchziele, Reduced-Motion-Verhalten, beschriftete Bedienelemente und semantische Landmarks ab.
- Die Zweisprachigkeit ist verifiziert: reziproke `hreflang`-Angaben, `x-default`, eine Sitemap und ein Sprachwechsel, der immer die Partner-Seite erreicht.
- Strukturierte Daten sind mit gängigen Structured-Data-Werkzeugen validiert.
- Das Projekt ist gestaged, nicht live: Die Produktivstellung ist der letzte Schritt und wartet auf den Austausch der Fotos. Das README des Repositories nennt den aktuellen Stand offen.

## 5. Ergebnis & Nächste Schritte

Für eine Solo-Gründerin leistet die Architektur zwei nützliche Dinge. Erstens entfernt sie die teuerste Art von Unklarheit, die eine Buchungsseite schaffen kann: Eine Besucherin beantwortet die Frage „welches Studio?" jetzt einmal, ausdrücklich, und landet im richtigen Buchungsablauf, statt den Fehler erst vor Ort zu bemerken. Zweitens entfällt die Wartungslast, an der kleine Unternehmenswebsites sonst scheitern — es gibt keine Content-Management-Software zu pflegen, kein Plugin zu patchen und keine monatliche Plattformgebühr. Der Weg von Instagram zum richtigen Buchungsziel dauert zwei Taps, und dank der zweisprachigen Struktur sind englischsprachige Kundinnen kein nachträglicher Anhang.

In dieser Fallstudie steht bewusst keine Vorher-nachher-Buchungszahl. Die Website geht ohne Cookies, ohne Analytics und ohne Drittanbieter-Anfragen vor der Zustimmung live — es gibt also nichts zu messen, solange die Inhaberin nicht selbst in die Messung einwilligt. Was heute existiert, ist eine Grundlage, auf der diese Messung ethisch ergänzt werden kann, ohne Geschwindigkeit und Datenschutz zu verspielen, die die Website erst funktionsfähig machen.

Die nächsten Schritte, in dieser Reihenfolge:

1. Die Platzhalter-Fotografie durch die finalen echten Bilder des Studios ersetzen.
2. Auf Cloudflare Pages in Produktion gehen und Domain, Weiterleitungen und Sitemap prüfen.
3. Eine § 25 TDDDG-konforme, einwilligungsbasierte Analyse ergänzen, damit die Gründerin endlich den Weg von der Anfrage zur Buchung sieht — mit einer Ablehnung, die so einfach ist wie die Zustimmung.
4. Den dokumentierten Ablauf für Inhaltsaktualisierungen pflegen, während Leistungen und Preise sich weiterentwickeln.
