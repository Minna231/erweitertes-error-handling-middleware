# 🛑 Erweitertes Error Handling & Middleware (Express.js)

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Middleware-Express-000000?style=flat-square&logo=express&logoColor=white)
![Fehler](https://img.shields.io/badge/Konzept-Error_Handling-C21330)

## Projektübersicht
Dieses Projekt ist ein entscheidendes Beispiel für **robustes Backend-Design**. Es demonstriert, wie man eine zentrale **Fehler-Middleware** in Express.js implementiert, um alle Fehler (erwartete und unerwartete) aufzufangen.

Ziel ist es, dem Endbenutzer stets eine **standardisierte und sichere JSON-Antwort** zu senden und gleichzeitig umfassende Fehlerprotokolle auf der Serverseite zu führen. 

## 🛠️ Verwendete Technologien
* **Node.js** & **Express.js**: Für die Server- und Routing-Struktur.

## 🔑 Hauptfunktionalitäten
* **Zentrale Fehler-Middleware:** Ein einziger `app.use((err, req, res, next) => ...)`-Block fängt Fehler aus allen Routen ab.
* **Benutzerdefinierte Fehler:** Die Klasse `ApiFehler` ermöglicht die Erstellung von Fehlern mit spezifischen HTTP-Statuscodes (z.B. 404).
* **Logging:** Fehlerdetails werden auf dem Server protokolliert (`console.error`), ohne sie dem Endbenutzer preiszugeben.
* **Sichere 500-Antwort:** Bei unerwarteten Fehlern wird eine generische Nachricht gesendet, um interne Serverdetails zu verbergen.

## ⚙️ Installation und Ausführung

Dieses Projekt ist in einer einzigen Datei enthalten (`error_handler.js`).

1.  **Dateien erstellen:** Erstellen Sie die Datei `error_handler.js` in Ihrem Projektordner.

2.  **Abhängigkeiten installieren:**
    ```bash
    npm install express
    ```

3.  **Server starten:**
    ```bash
    node error_handler.js
    ```

4.  **Testen der Fehlerfälle:**
    * **Testen 404:** Senden Sie eine Anfrage an `http://localhost:3000/api/daten/999`.
    * **Testen 500:** Senden Sie eine Anfrage an `http://localhost:3000/api/interner-fehler`. Die Konsole zeigt den Fehler an, aber der Browser erhält die sichere 500-Antwort.
Wenn Sie mehr erfahren möchten, besuchen Sie https://homecontractorhub.info/

