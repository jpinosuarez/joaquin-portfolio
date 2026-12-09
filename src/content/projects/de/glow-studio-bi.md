---
locale: 'de'
slug: 'glow-studio-bi'
translationSlug: 'glow-studio-bi'
order: 2
featured: true
category: 'data-analytics'
categoryLabel: 'Data & Analytics · Business Intelligence'
audienceTag: 'Für wachsende Unternehmen & Data-Teams'
title: 'Glow Studio BI — Retention-Analytics-Pipeline'
subtitle: 'Eine automatisierte Star-Schema-BI-Pipeline, die verstreute operative Exporte in Entscheidungen zu Cohort-Retention, CAC, LTV und Marge übersetzt.'
role: 'Mitgründer & Operations-Lead'
clientContext: 'Ein wachsendes Beauty-Studio-Unternehmen, in dem Buchungen, Personalplanung, Warenbestand und Marketing-Budget in getrennten Exporten lagen — ohne gemeinsame Reporting-Ebene.'
timeline: '12 Wochen: Pipeline, Dashboard, Übergabe'
summary: 'Eine durchgängige Power-BI-Pipeline auf Star-Schema-Basis, die Buchungen, Personalauslastung, Warenbestand und Marketing-Budget in Cohort-Retention, blended CAC, 12-Monats-LTV und Service-Margen zusammenführt — genutzt zur operativen Steuerung bis zum profitablen Exit.'
metrics:
  - value: '4'
    label: 'Datenquellen in einem Star-Schema'
    detail: 'Buchungen · Personal · Warenbestand · Marketing-Budget'
  - value: '24 Mon.'
    label: 'Cohort-Retention im Blick'
    detail: 'Rebooking-Kurven je Kundenkohorte'
  - value: '12-Mon.-LTV'
    label: 'Modelliert gegen blended CAC'
    detail: 'Unit Economics je Leistungslinie'
stack:
  - 'Power BI (DAX)'
  - 'Power Query (M)'
  - 'SQL'
  - 'Excel'
  - 'Unit Economics'
---

## 1. Management Summary

Als Mitgründer und Operations-Lead eines wachsenden Beauty-Studio-Unternehmens habe ich den Betrieb und die Zahlen dahinter verantwortet. Buchungen, Personalplanung, Warenbestand und Marketing-Budget lagen in vier unterschiedlichen Exportformaten, und der Monatsreport war eine mehrtägige Excel-Übung, die bereits veraltet war, als sie fertig wurde. Ich habe den Ersatz gebaut: ein Star-Schema in Power BI, gespeist über Power Query (M) und SQL, mit DAX-Kennzahlen für Cohort-Retention, blended CAC, 12-Monats-LTV und Service-Margen.

Das Modell wurde zur operativen Sicht für Schichtplanung, Preisgestaltung und bezahlte Akquise. Es beantwortete die Fragen, die ein Beauty-Business wirklich steuern — welche Kohorten buchen erneut, was kostet die Gewinnung einer neuen Kundin tatsächlich, was ist eine Kundin über zwölf Monate wert, und welche Leistungslinien tragen die Marge — ohne eigenes Data-Team. Die dokumentierte KPI-Historie war Teil des operativen Bildes, das das Unternehmen bei einem profitablen Exit vorlegen konnte.

Datenschutz war von Anfang an eine Designvorgabe: Das Modell enthält ausschließlich aggregierte und pseudonymisierte Schlüssel. Namen, Kontaktdaten oder Zahlungsdaten von Kundinnen gelangen nie in die Dashboard-Ebene.

## 2. Ausgangslage & Zielsetzung

Das Unternehmen wuchs von einem einzelnen Standort auf mehrere, mit gemischter Lauf- und Terminkundschaft. Das Wachstum legte ein Datenproblem offen, das ein kleines Studio eine Zeit lang tragen kann, aber nicht skalierbar ist: Jedes System lieferte einen brauchbaren Export, und keiner stimmte mit dem anderen überein. Buchungszahlen im Buchungstool passten nicht zu den Umsatzzahlen im POS-Export, Personalstunden lagen in Planungsdateien, der Warenbestand bewegte sich durch Lager-Tabellen, und das Marketing-Budget kam aus den Werbeplattformen in noch einer anderen Form.

Das Reporting war manuell, langsam und umstritten. Jede Monatsbesprechung begann mit einem Abstimmungsstreit statt mit einer Entscheidung. Fragen, die Routine sein sollten — welcher Akquise-Kanal Kundinnen bringt, die bleiben; ob der neueste Standort die älteren kannibalisiert; ob ein Aktionsangebot Retention kauft oder nur Marge verbrennt — wurden aus dem Bauch beantwortet, weil die Zahlen nicht rechtzeitig vorlagen.

Der Einsatz war konkret: Schichtplanung anhand echter Auslastung statt Vermutung, Preis- und Sortimentsentscheidungen auf Basis von Marge statt Umsatz, und bezahlte Akquise im Zaum gehalten durch das Verhältnis von blended CAC zu einer belastbaren LTV-Schätzung. Und weil die Gründer das Unternehmen auf einen späteren Exit vorbereiteten, brauchten sie eine saubere, erklärbare KPI-Historie statt eines Ordners mit Einzel-Tabellen.

## 3. Architektur-Entscheidungen & Trade-offs

**Ein Star-Schema, kein Ordner voller Einzelreports.** Das Modell trennt messbare Ereignisse von beschreibendem Kontext: eine Faktentabelle auf Buchungs- und Transaktionsebene, verbunden mit Dimensionen für Datum, Kundenkohorte (pseudonymisierter Schlüssel), Leistung, Mitarbeitende, Standort, Akquise-Kanal und Kampagne. Jede Kennzahl ist danach ein Measure über derselben Körnung statt einer neuen Tabellenformel. Der Preis ist Modellierungsdisziplin am Anfang; der Gewinn ist, dass eine Kennzahldefinition genau einmal existiert und nicht zwischen Reports auseinanderläuft.

**Power Query (M) als ETL-Schicht, SQL dort, wo es sich lohnt.** Der größte Teil der Bereinigung — uneinheitliche Exportformate, doppelte Buchungen, Datumsnormalisierung, Typdurchsetzung — passiert in Power Query, damit die Transformation für jeden sichtbar bleibt, der die Datei öffnet. SQL kommt für die schwereren Joins und Aggregationen zum Einsatz, bei denen M langsam oder fragil wird. Der Trade-off sind zwei Transformationswerkzeuge statt einem; die Grenze ist im Datenwörterbuch dokumentiert, damit eine Nachfolgerin genau weiß, wo welche Regel liegt.

**DAX-Measures für die Entscheidungen, die wirklich zählen.** Cohort-Retention wird auf rollierenden Monatskohorten mit Rebooking-Kurven berechnet statt als einzelne Churn-Zahl. Blended CAC ist das gesamte Akquise-Budget geteilt durch die in der Periode gewonnenen Neukundinnen. Der 12-Monats-LTV ist Margenbeitrag, nicht Umsatz, weil Umsatz ein rabattlastiges Leistungsmix beschönigt. Service-Marge und Personalauslastung vervollständigen das operative Set. Jedes Measure ist einmal definiert und in klarer Sprache dokumentiert.

**Excel bewusst als Szenario-Ebene.** Preisänderungen und Personal-Szenarien liegen in einer kontrollierten Unit-Economics-Arbeitsmappe, die dieselben Aggregate liest. Der Betrieb kann eine Preisänderung modellieren, ohne das BI-Modell anzufassen, und alle Beteiligten kennen das Werkzeug bereits. Zwei Werkzeuge statt einem sind ein bewusster Preis: Die Reporting-Ebene bleibt governiert, die Szenario-Ebene bleibt zugänglich.

**Kein eigenes Warehouse und keine Warehouse-Attribution in dieser Phase.** Eine Multi-Touch-Attribution — etwa eine Warehouse-Schicht mit BigQuery und dbt — war zu diesem Zeitpunkt ausdrücklich außerhalb des Umfangs. Das Unternehmen brauchte Reporting, das der Betrieb selbst besitzt und pflegen kann, keine Datenplattform mit eigener Roadmap und eigenen Kosten. Kampagnenbezogene Attribution bleibt die natürliche nächste Schicht, sobald das Volumen sie rechtfertigt.

**Refresh-Takt passend zum Entscheidungsrhythmus.** Das Modell aktualisiert sich in einem geplanten Tages- und Wochenzyklus statt in Echtzeit. Echtzeit-Infrastruktur hätte Kosten und Komplexität ergänzt, ohne eine einzige Planungs- oder Preisentscheidung zu verändern.

**Datenschutz by Design.** In das Modell gelangen ausschließlich aggregierte Werte und pseudonymisierte Kohortenschlüssel. Dashboards zeigen keine Namen, Kontaktdaten oder Zahlungsinformationen, und die Quelldateien auf Zeilenebene bleiben in kontrollierter Ablage.

## 4. Überprüfbare Artefakte

- Ein Datenwörterbuch mit Tabellen, Spalten, Körnung, Refresh-Zeitplan und der Stelle, an der jede Transformationsregel liegt.
- Eine dokumentierte Measure-Liste mit Definitionen in klarer Sprache für Cohort-Retention, blended CAC, 12-Monats-LTV, Service-Marge und Personalauslastung.
- Abstimmungsprüfungen, die Buchungszahlen und Umsatzsummen gegen die Quellsysteme abgleichen, bevor einer Dashboard-Zahl vertraut wird.
- User Acceptance Testing mit den operativen Stakeholdern, die mit den Zahlen planen, kalkulieren und Media einkaufen.
- Übergabedokumentation, die es einer Nachfolgerin erlaubt, das Modell zu aktualisieren, zu erweitern und zu erklären, ohne es neu zu bauen.
- Eine anonymisierte, aggregierte KPI-Historie, die die Exit-Due-Diligence unterstützt hat — ohne personenbezogene Kundendaten.

## 5. Ergebnis & Nächste Schritte

Die Pipeline hat das operative Gespräch verändert. Die Schichtplanung wanderte von Bauchgefühl zu Auslastungsdaten, sodass Schichten gegen die Nachfrage statt gegen Gewohnheiten geplant wurden. Retention-Hebel — Rebooking-Erinnerungen, Service-Bundles, Timing von Follow-ups — ließen sich nach Kohorte bewerten statt nach Gefühl. Bezahlte Akquise bekam eine Leitplanke: blended CAC gegen eine margenbasierte LTV-Schätzung, je Kanal. Und die Margentransparenz pro Leistungslinie machte es möglich, ein beliebtes, aber dünnmargiges Angebot mit Zahlen auf dem Tisch zu hinterfragen. Die dokumentierte KPI-Historie wurde während des profitablen Exits Teil des operativen Bildes.

Hätte die Arbeit weitergelaufen, wären die nächsten Schritte klar gewesen:

1. Automatisierter Refresh mit Alarmierung, wenn Retention oder Marge vereinbarte Schwellenwerte verlassen.
2. Kampagnenbezogene Attribution, die eine Warehouse-Schicht voraussetzt und bewusst zurückgestellt wurde.
3. Erweiterung des Kohortenmodells zur Analyse des Leistungsmix über die gesamte Kundenbeziehung.

Die wichtigste Vorgabe blieb über die gesamte Zeit gleich: Jede Ergänzung musste für den Betrieb erklärbar bleiben, denn ein Dashboard, dem niemand vertraut, ist schlechter als kein Dashboard.
