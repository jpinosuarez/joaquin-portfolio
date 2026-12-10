---
locale: 'de'
slug: 'glow-studio-bi'
translationSlug: 'glow-studio-bi'
order: 2
featured: true
category: 'data-analytics'
categoryLabel: 'Data & Analytics · Business Intelligence'
audienceTag: 'Für wachsende Unternehmen & Data-Teams'
title: 'Glow Studio — inflationsbereinigte BI-, Retention- & Operations-Pipeline'
subtitle: '36 Monate rohe Buchungsexporte und Excel-Kontoblätter, übersetzt in reale Profitabilität, RFM-Retention und What-If-Preisentscheidungen bis zum profitablen Exit.'
role: 'Mitgründer & Operations / BI-Lead'
clientContext: 'Unabhängiges Multi-Service-Beauty-Studio in Argentinien (2022–2025, Hochinflationsumfeld), von 2 angestellten Spezialisten über die Verdopplung der Arbeitsplätze bis zum Exit in Monat 36'
timeline: '36 Monate im Produktivbetrieb (iterativer Aufbau bis zum Exit)'
summary: 'Ein 9-Tabellen-Analysesystem mit Power BI und Power Query (M) auf 14.475 abgeschlossenen Terminen — CPI-Inflationsbereinigung, RFM-Segmentierung, automatisierte wöchentliche Provisionsabrechnung und What-If-Preissimulationen als Grundlage für Expansion und profitablen Exit.'
metrics:
  - value: '51,7 %'
    label: 'Nettobetriebsmarge'
    detail: '87,5 % variable Kostenstruktur · VPI-bereinigt'
  - value: '86,5 %'
    label: 'Stammkundenanteil'
    detail: 'von 41,9 % gestiegen · 19-Tage-Median beim Rebooking'
  - value: '−59,2 %'
    label: 'Rückgang der No-Show-Quote'
    detail: '7,1 % → 2,9 % in 6 ausgewerteten Quartalen'
stack:
  - 'Power BI (DAX)'
  - 'Power Query (M)'
  - 'Excel'
  - 'DoyTurnos CRM'
  - 'Inflation-Adjusted Unit Economics'
---

## 1. Management Summary

Glow Studio ist der Codename für ein Multi-Service-Beauty-Studio in Argentinien, das mein Mitgründer und ich von 2022 bis 2025 geführt haben. Wir sind mit einem geteilten Google Calendar und zwei angestellten Spezialisten gestartet. 36 Monate später hatte das Studio seine Arbeitsplätze verdoppelt, arbeitete mit bis zu sieben Spezialisten parallel — insgesamt 18 verschiedene Spezialisten — und wurde in Monat 36 mit einem profitablen Exit verkauft.

Ich verantwortete Administration, Finanzen und Business Intelligence; mein Mitgründer führte den Salonbetrieb und die Nagel-Leistungen. Diese Aufteilung bedeutete, dass ich das Geschäft doppelt gesehen habe: einmal als Betriebsbudget und einmal als Termindaten. Diese Fallstudie beschreibt das Analysesystem, mit dem ich beides zusammengeführt habe: ein Power-BI-Semantikmodell mit 9 Tabellen, gespeist aus einer Power-Query-(M)-Schicht mit 7 Queries und über 90 Transformationsschritten, aufgebaut auf 14.844 Rohdatensätzen (14.475 abgeschlossene Termine) und 2.431 registrierten Kundenprofilen aus dem DoyTurnos CRM.

Das System beantwortete drei Fragen, die das Studio aus rohen Exporten nicht beantworten konnte: wie viel Gewinn nach Abzug der argentinischen Inflation wirklich übrig bleibt, welche Kundschaft tatsächlich wiederkommt und welche Expansionsentscheidung — mehr Fläche oder ein Retail-Zusatz — die Unit Economics stützen. Die letzte Frage wurde getestet statt angenommen, und die Antwort hat den Exit geprägt, nicht umgekehrt.

Datenschutz ist hier eine Designvorgabe und keine Fußnote. In das Modell gelangen ausschließlich aggregierte Werte, normalisierte Indizes und pseudonymisierte Kohortenschlüssel. Keine Kundennamen, keine Kontaktdaten, keine Mitarbeitendennamen und keine Rohbeträge in Peso tauchen in dieser Beschreibung auf.

## 2. Ausgangslage & Zielsetzung

Das Studio wuchs in drei Schritten. Wir starteten als zwei Gründer mit einem Google Calendar und zwei angestellten Spezialisten — Termine per Hand vergeben, Auszahlungen per Hand abgestimmt, den Servicemix aus dem Gedächtnis gelernt. Als die manuelle Planung durch Doppelbuchungen und falsch zugeordnete Termine Geld kostete, zog das Terminbuch in das DoyTurnos CRM um. Als die Nachfrage die Fläche überholte, verdoppelten wir die Zahl der Arbeitsplätze. In der Spitze liefen bis zu sieben Spezialisten parallel, und über die 36 Monate haben 18 verschiedene Spezialisten mit uns gearbeitet — auf Provisionsbasis, saisonal und in Teilzeit. Damit wurde die Provisionsabrechnung der fehleranfälligste wiederkehrende Prozess im ganzen Betrieb.

Die strategische Frage für den Horizont von 18 bis 24 Monaten war nicht kosmetisch. Wir konnten umziehen und die Fläche verdoppeln, oder wir konnten die Fläche halten und einen Retail-Zusatz mit einem Umsatzziel von +30 % testen. Beide Optionen brauchten dieselbe Evidenz: wie die Kostenstruktur in größerem Maßstab tatsächlich aussieht und welche Umsatzlinie die Kundschaft bindet. Die Daten aus dem ersten Jahr beantworteten das. In der größeren Studiofläche blieb die Fixmiete bei nur 7,0 % der Gesamtausgaben, während Löhne und Provisionen mit der Nachfrage mitgingen und 85,4 % der Ausgaben ausmachten, gefolgt von 5,5 % Steuern und 2,1 % Material. Das Modell war grundsätzlich variabel, zusätzliche Kapazität trug also nur begrenztes Fixkostenrisiko.

Der Servicemix machte die zweite Hälfte der Entscheidung noch klarer. Die Nagel-Kernleistungen erzeugten 92,6 % des Umsatzes, Wimpern- und Augenbrauen-Zusätze trugen 6,7 % bei. Die periphere Retail-Linie blieb selbst mit aktivem Upselling am Empfang unter 1 % des Umsatzes. Der Retention-Motor, der die Kapazitätsverdopplung rechtfertigte, saß in den Kernleistungen und den Zusätzen daran — nicht im Regal. Genau dieses Ergebnis brauchte der +30-%-Retail-Test, und er hat die Hypothese beendet, bevor Geld in Lagerbestand floss.

Das makroökonomische Umfeld kam als zusätzliche Ebene dazu, die die meisten Dashboards ignorieren. Argentinien durchlief über den gesamten Zeitraum eine anhaltende Hochinflation, und der nominale Durchschnittsbon des Studios wuchs auf das 11,6-Fache — von Index 100 auf 1.158 — ohne dass dieses Wachstum real auch nur annähernd 11,6-fach bedeutete. Jede Entscheidung auf Basis nominaler Peso war eine Entscheidung gegen einen unsichtbaren Trend. Dazu kam: Die Gründer bereiteten den Verkauf in Monat 36 vor, also musste die operative Dokumentation sauber, erklärbar und reproduzierbar sein statt ein Ordner mit Monatstabellen.

## 3. Architektur-Entscheidungen & Trade-offs

**Erst reale Werte, dann nominale.** Die erste Kennzahl im Modell ist nicht der Umsatz, sondern der deflationierte Umsatz. Ein Zweig mit 17 Schritten verbindet den Monatsumsatz mit der offiziellen CPI- bzw. IPC-Reihe (argentinischer Verbraucherpreisindex), setzt die Reihe auf Index 100 im Eröffnungsmonat des Studios zurück und erzeugt einen monatlichen Realwert-Faktor. Jede P&L-Seite zeigt danach nominale und deflationierte Werte nebeneinander. Diese eine Entscheidung hat verhindert, Inflation als Wachstum zu lesen, und sie ist der Grund, warum die Fallstudie eine Nettobetriebsmarge von 51,7 % nennen kann, ohne die Zahlen zu schönen.

**Sieben Queries, über 90 Schritte, eine ETL-Schicht.** Statt jeden Export in einer neuen Arbeitsmappe zu bereinigen, betreibt das Studio eine einzige Power-Query-(M)-Schicht mit sieben Queries. Die DoyTurnos-CRM-Query übernimmt 16 Schritte für Formung, Typdurchsetzung und Status-Mapping. Die Kunden-Query läuft 28 Schritte: Sie dedupliziert Profile aus der Google-Calendar-Ära und der CRM-Ära, isoliert Laufkundschaft in einen eigenen Schlüssel, damit anonyme Besuche die Retention-Rechnung nicht verzerren — 1.357 anonyme Besuche, 9,4 % der Termine und 8,8 % des Umsatzes — und vergibt RFM-Stufen, die sich bei 25,1 % High, 56,6 % Medium und 18,3 % Low einpendelten. Die Umsatz-Query läuft 20 Schritte und erledigt die unspektakuläre Arbeit: Sie fasst 322 Freitext-Servicebezeichnungen zu 6 sauberen Servicefamilien zusammen, löst einen Drift im Zahlungsspalten-Schema nach der CRM-Umstellung, indem sie alle 4 Zahlungsspalten angleicht, und parst No-Show-Kennzeichen aus rohem Statustext. Ausgaben brauchen 6 Schritte, um fixe und variable Zeilen zu trennen, und Provisionsregeln 3 Schritte, um Auszahlungsaufteilungen je Spezialist zu kodieren.

**Ein Star-Schema mit 9 Tabellen und einer Definition je Kennzahl.** Drei Faktentabellen tragen die messbaren Ereignisse: Fact_Revenue auf Transaktionskorn, Fact_Expenses auf monatlichem Kostenzeilen-Korn und Fact_Monthly_Revenue als CPI-verbundenes Monatsaggregat. Fünf Dimensionen und Lookups geben den Fakten Kontext: Dim_Calendar, Dim_Clients plus Dim_CRM, Dim_Commission_Rules und Dim_IPC. Das sind neun Tabellen, jede mit einem Korn und einem dokumentierten Schlüssel. Jede Kennzahl — Marge, Retention, No-Show-Quote, Provisionsauszahlung, deflationierter Bon — ist ein DAX-Measure über demselben Modell, das heißt: eine Definition existiert genau einmal und kann nicht zwischen Reportseiten auseinanderlaufen.

**What-If-Preise als diskonnektierter Parameter, nicht als Kopie des Modells.** Die neunte Tabelle ist bewusst diskonnektiert: ein What-If-Tarif-Simulator, angetrieben von einem DAX-Parameter, der eine prozentuale Änderung auf den dynamischen Durchschnittspreis anwendet. Er erzeugt Dynamic Average Price und Dynamic Revenue, ohne eine einzige Faktzeile anzufassen, und teilt den simulierten Umsatz entlang der gemischten Provisionsstruktur von 42,2 % Studio und 57,8 % Team. So ließ sich eine Preisänderung vor dem Sonntags-Payroll testen, mit beiden Seiten der Aufteilung sofort sichtbar — Studio-Marge und Auszahlung der Spezialisten — statt in einer zweiten Arbeitsmappe, die von der Wahrheit abdriftet.

**Excel bleibt das Kontoblatt, Power BI bleibt die Entscheidungsschicht.** Die Umsatz- und Ausgabenbücher wurden nie ersetzt, weil Excel bereits das Werkzeug war, dem das Studio vertraute und das die Buchhaltung prüfte. Power Query liest sie, bereinigt sie und gleicht sie gegen das CRM ab; Power BI macht daraus Entscheidungen. Der Preis ist sichtbar: Manuelle Exporte bedeuten Schema-Drift, und genau dafür existieren die 20-Schritt-Umsatzbereinigung und die Abstimmungsprüfungen. Der Gewinn ist, dass niemand ein neues Buchhaltungswerkzeug lernen musste, um den Betrieb am Laufen zu halten.

**Wochenrhythmus statt Echtzeit.** Das Modell aktualisiert sich in einem geplanten Wochenzyklus, getaktet auf den Payroll-Lauf und den Montags-Review. Echtzeit-Infrastruktur hätte Kosten und Komplexität ergänzt, ohne eine einzige Buchungs-, Preis- oder Personalentscheidung zu verändern — in einem Studio, das Schichten eine Woche im Voraus plant.

**Die Warehouse-Schicht ist bewusst zurückgestellt.** Ein vollständiger Warehouse-Attributions-Stack — BigQuery plus dbt — ist ausdrücklich Roadmap-Arbeit für v1.1 und nicht Teil dieses Systems. Bei diesem Volumen ist ein governiertes Power-BI-Modell, das zwei Personen pflegen können, die ehrlichere Architektur. Diese Grenze zu benennen ist wichtig: Die Fallstudie behauptet nur, was tatsächlich im Produktivbetrieb war, und die schwere Arbeit der Kampagnen-Attribution wartet auf ein Datenvolumen und ein Team, die sie rechtfertigen.

Die Grafik unten zeigt den vollständigen Produktionsweg von den Rohdatenexporten bis zu den Entscheidungsseiten.

![Glow Studio BI ETL-Architektur in vier Stufen: fünf Rohdatenquellen (DoyTurnos CRM, Umsatz- und Ausgabenbücher in Excel, Provisionsregeln, offizieller CPI-/IPC-Index), eine Power-Query-(M)-Schicht mit sieben Queries und über 90 Schritten, ein Power-BI-Star-Schema mit neun Tabellen inklusive diskonnektiertem What-If-DAX-Parameter sowie acht Entscheidungsseiten](../../../assets/projects/glow-studio-etl-architecture.svg)

## 4. Überprüfbare Artefakte

- Ein Datenwörterbuch über alle 9 Tabellen mit Korn, Schlüsseln, Refresh-Reihenfolge und der Query, aus der jede Spalte stammt.
- Ein Query- und Schritt-Inventar, das die 7 Power-Query-(M)-Queries und über 90 einzelne Schritte festhält, damit eine Nachfolgerin jede Zahl bis zur Transformation zurückverfolgen kann.
- Eine dokumentierte Measure-Liste mit DAX-Definitionen in klarer Sprache für Nettobetriebsmarge, deflationierten Bon, Stammkundenanteil, Median-Rebooking-Zyklus, No-Show-Quote und Provisionsauszahlung.
- Die RFM-Stufenlogik als schriftliche Schwellenwerte statt als Erfahrungswissen, inklusive der erreichten Verteilung von 25,1 % High, 56,6 % Medium und 18,3 % Low.
- Die Laufkundschafts-Regel, die 1.357 anonyme Besuche (9,4 % der Termine, 8,8 % des Umsatzes) von identifizierten Kunden trennt, bevor Retention berechnet wird.
- Eine Provisionsregel-Tabelle mit Auszahlungsaufteilungen je Spezialist, abgeglichen gegen die gemischte Struktur von 42,2 % Studio und 57,8 % Team.
- Abstimmungsprüfungen, die Terminzahlen, Umsatzsummen und Payroll-Auszahlungen gegen CRM und Kontoblätter abgleichen, bevor einer Dashboard-Zahl vertraut wird.
- User Acceptance Testing mit den zwei Personen, die mit den Zahlen Schichten planten, Preise setzten und das Team auszahlten.
- Eine anonymisierte, aggregierte KPI-Historie, die die Exit-Due-Diligence unterstützt hat — ausschließlich Prozentsätze, normalisierte Indizes und Kohortenaggregate, ohne personenbezogene Kundendaten.

## 5. Ergebnis & Nächste Schritte

Der Retention-Motor ist das klarste Ergebnis im Modell. Der Stammkundenanteil an den Terminen stieg von 41,9 % im Q3 2022 auf 67,6 % im Q1 2023, hielt sich durch die Kapazitätsverdopplung über 75 % und erreichte 86,5 % im Q1 2025, bevor er sich im Q2 2025 bei 86,1 % einpendelte. Die aggregierte Sicht ist noch pointierter: 60,6 % der Kundschaft sind wiedergekommen, und diese Stammkunden erzeugen 93,1 % des registrierten Umsatzes. Der Median-Rebooking-Zyklus liegt bei 19 Tagen, 86,1 % der Stammkunden buchen innerhalb von 35 Tagen erneut, und allein die Top-20-%-Pareto-Gruppe trägt 76,6 % des registrierten Umsatzes. Retention war in diesem Studio kein Gefühl, sondern eine wöchentlich gemessene Größe, auf die Preis- und Personalentscheidungen sich stützen konnten.

Die No-Show-Reihe zeigt, was passiert, wenn dieselben Daten den Betrieb steuern. Über sechs ausgewertete Quartale von Q1 2024 bis Q2 2025 fiel die Quartals-No-Show-Quote von 7,09 % auf 2,89 % — ein relativer Rückgang von 59,2 % in 18 Monaten. Weil die Termindichte bereits auf Arbeitsplatz-Ebene modelliert war, übersetzte sich dieser Rückgang direkt in zurückgewonnene Stuhlauslastung, ohne zusätzliche Werbeausgaben. Die automatisierte wöchentliche Provisionsabrechnung, gegen dasselbe Modell abgeglichen, hat zusätzlich Auszahlungsfehler beseitigt — deshalb enthält der Report-Satz eine Seite zur fehlerfreien wöchentlichen Payroll-Aufteilung.

![Glow Studio BI Retention- und Operations-Grafik: Stammkundenanteil steigt von 41,9 % im Q3 2022 auf 86,5 % im Q1 2025 über zwölf Quartale, und die Quartals-No-Show-Quote fällt von 7,09 % im Q1 2024 auf 2,89 % im Q2 2025 über sechs ausgewertete Quartale](../../../assets/projects/glow-studio-retention-operations.svg)

Die Treasury-Auswertung war genauso wichtig wie die Wachstumskurven. Der Zahlungsmix verschob sich im ausgewerteten Fenster von 71,9 % Bargeld auf 39,1 %, während Banküberweisungen von praktisch null auf 49,0 % der Einnahmen stiegen. Das ist zuerst eine Working-Capital-Story und dann eine Bequemlichkeits-Story: weniger Bargeld in den Räumen, sauberer Abgleich und eine Zahlungsspur, die die Exit-Due-Diligence vereinfachte. Gleichzeitig hielt die CPI-deflationierte GuV eine Nettobetriebsmarge von 51,7 % bei einer Kostenstruktur, die zu 87,5 % variabel ist — die Zahl, die die Expansionsentscheidung belastbar machte.

Die Evidenz hat die Retail-Hypothese endgültig beendet. Ein Retail-Ziel von +30 % konnte in einem Servicemix nicht bestehen, in dem peripherer Retail unter 1 % des Umsatzes blieb, während Nagel-Kernleistungen 92,6 % und Wimpern- und Augenbrauen-Zusätze 6,7 % trugen. Statt Lagerbestand zu kaufen, haben wir die Arbeitsplätze verdoppelt und die Fixmiete bei 7,0 % der Gesamtausgaben gehalten — eine Entscheidung, die das Modell stützte, weil Löhne und Provisionen (85,4 % der Ausgaben) mit der Nachfrage flexibel mitgehen. In Monat 36 wurde das Studio mit einer sauberen, reproduzierbaren KPI-Historie verkauft, die Margen, Retention-Kohorten, No-Show-Trends, Payroll-Aufteilungen und die reale Umsatzkurve abdeckte.

Was ich als Nächstes bauen würde, ist bewusst begrenzt:

1. Eine BigQuery-plus-dbt-Warehouse-Schicht für Attribution auf Kampagnen- und Kanalebene — der ausdrückliche v1.1-Roadmap-Punkt, den dieses System absichtlich ausgelassen hat.
2. Nachfrageprognosen auf Ebene von Arbeitsplatz und Servicefamilie, damit Personalplanung vom Wochen-Review zu einem vorausschauenden Schichtplan wird.
3. Kohorten-Servicemix-Analyse über die gesamte Kundenbeziehung, die die RFM-Stufen zu prognostiziertem Wert statt retrospektiver Segmentierung weiterentwickelt.
4. Alarmierungsschwellen bei Retention- und Margen-Drift, damit das Modell die Frage stellt, bevor es ein Monats-Review tut.

Die Vorgabe, die über alle 36 Monate konstant blieb, ist die, die sich zu wiederholen lohnt: Jede Ergänzung musste für die zwei Personen erklärbar bleiben, die das Studio führten. Ein Dashboard, dem niemand vertraut, ist schlechter als kein Dashboard, und ein Analysesystem, das einen Exit übersteht, ist eines, dessen Zahlen sich auch nach dem Ausscheiden der Gründer noch verteidigen lassen.
