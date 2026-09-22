# BKI2 IN – Messkette

Start: `index.html` direkt im Browser öffnen. Statische Offline-Seite ohne Installation, externe Bibliotheken oder Netzverbindung. Den gesamten Ordner unverändert auf den Webspace hochladen.

## QR-Code nach dem Hochladen

1. Erstellen Sie einen QR-Code für die endgültige Adresse.
2. Exportieren Sie ihn als echte PNG-Datei.
3. Kopieren Sie ihn als **QR_Code.png** direkt neben `index.html` und ersetzen Sie die vorbereitete Bilddatei.
4. Seite neu laden; bei Bedarf Browsercache leeren.

Die vorbereitete PNG ist eine beschriftete Platzhaltergrafik, kein scannbarer Code. PNG und SVG nicht durch bloßes Umbenennen vertauschen. Ein fehlendes Bild wird durch einen sichtbaren Platzhalter abgefangen. Es ist keine Codeänderung nötig.

## Unterricht

- 01: Sensor, Verstärkung, Eingangsgrenze; Aufgaben passend zu 03.1.
- 02: Tiefpass, Störung und Verzögerung mit einstellbarer Zeitkonstante.
- 03: Kanalwahl, Erfassen, Halten, Wandeln, Ergebniszuordnung. Nach Hold den Eingang ändern, um die Haltefunktion zu untersuchen.
- 04: Begriffe und Selbstkontrolle mit der Formelsammlung, gedruckte S. 12.
- 05: Gesonderter Ausblick für die Folgewoche. Ideale Quantisierung und Endpunktskalierung werden ausdrücklich getrennt. Dieser Bereich enthält Vergleichsergebnisse und sollte erst zur vorgesehenen Unterrichtsphase geöffnet werden.

Durchgehend Sie-Anrede. Berechnungen und Begründungen können auf den karierten Arbeitsblättern erfolgen. Keine Speicherung personenbezogener Daten oder externer Dienste. Reset-Schaltflächen setzen den jeweiligen Versuch zurück.

## Herkunft und Pflege

Gestaltungsbasis: `../IF2_Zaehler/style.css`. Logo und Impressum unverändert aus `../IF2_Zaehler/` kopiert. Ergänzende Gestaltung: `messkette.css`. Fachmodell: `model.js`; Oberfläche: `app.js`.

Quellen: Unterrichtseinheit 03_Messkette, Bildungsplan Informationstechnik BPE 5.1, Formelsammlung vom 25.01.2025 (gedruckte S. 12), Heinrich Mikrocontrollertechnik S. 41 und 70–71. Die Quellen-PDFs werden nicht öffentlich mitkopiert.

Prüfen: `node test.cjs`. Die Seite unterstützt optional `document.modelContext` mit einem Werkzeug zum Einstellen der Messkette. Browser ohne diese Schnittstelle funktionieren vollständig. Der WebMCP-Aufruf wurde ohne unterstützenden Browserkontext nicht live verifiziert.
