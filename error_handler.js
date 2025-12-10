// Datei: error_handler.js

const express = require('express');
const app = express();
const PORT = 3000;

// ------------------------------------------------------------------
// 1. Benutzerdefinierte Fehlerklasse (Custom Error Class)
// ------------------------------------------------------------------

/**
 * Definiert einen Standardfehler für HTTP-Routen.
 */
class ApiFehler extends Error {
    constructor(nachricht, status = 500) {
        super(nachricht);
        this.name = 'ApiFehler';
        this.status = status;
        this.isOperational = true; // Markiert den Fehler als erwartbar
    }
}

// ------------------------------------------------------------------
// 2. ROUTEN
// ------------------------------------------------------------------

// Route 1: Funktioniert normal
app.get('/api/status', (anfrage, antwort) => {
    antwort.json({ nachricht: "Status OK", zeitstempel: new Date().toISOString() });
});

// Route 2: Erzeugt einen Fehler (404)
app.get('/api/daten/:id', (anfrage, antwort, naechste) => {
    const id = anfrage.params.id;
    
    if (id !== '123') {
        // Werfen Sie unseren benutzerdefinierten Fehler
        // (Lemparkan error kustom kita)
        const fehler = new ApiFehler(`Daten für ID ${id} nicht gefunden.`, 404);
        naechste(fehler); // Leitet den Fehler an die Fehler-Middleware weiter
    } else {
        antwort.json({ id: id, inhalt: "Gefundene Testdaten." });
    }
});

// Route 3: Erzeugt einen unerwarteten Fehler (500)
app.get('/api/interner-fehler', (anfrage, antwort, naechste) => {
    // Dies simuliert einen Code-Fehler, der nicht abgefangen wurde
    // (Ini mensimulasikan kesalahan kode yang tidak tertangkap)
    throw new Error("Datenbankverbindung ist fehlgeschlagen.");
});


// ------------------------------------------------------------------
// 3. Fehler-Middleware (MUSS VIER ARGUMENTE HABEN: err, req, res, next)
// ------------------------------------------------------------------

app.use((fehler, anfrage, antwort, naechste) => {
    // Protokollierung des Fehlers auf dem Server
    console.error(`\n[FEHLER] Status: ${fehler.status || 500} | Pfad: ${anfrage.originalUrl}`);
    console.error(`[LOG]: ${fehler.message}`);
    
    // Bestimmen Sie den Statuscode und die Nachricht
    const status = fehler.status || 500;
    
    // Für unerwartete Fehler (500) verwenden wir eine generische Nachricht
    // (Untuk error tak terduga (500), kita gunakan pesan generik)
    const nachricht = (status === 500 && !fehler.isOperational) 
        ? "Interner Serverfehler. Bitte versuchen Sie es später erneut." 
        : fehler.message;
    
    // Senden Sie eine standardisierte JSON-Antwort zurück
    antwort.status(status).json({
        erfolgreich: false,
        nachricht: nachricht,
        // In der Produktion sollte der Stacktrace nicht gesendet werden
        stacktrace: process.env.NODE_ENV === 'development' ? fehler.stack : undefined 
    });
});


// Server starten
app.listen(PORT, () => {
    console.log(`✅ Server gestartet auf http://localhost:${PORT}`);
    console.log("➡️ Testen Sie 1: http://localhost:3000/api/daten/123");
    console.log("➡️ Testen Sie 2: http://localhost:3000/api/daten/456 (Fehler 404)");
    console.log("➡️ Testen Sie 3: http://localhost:3000/api/interner-fehler (Fehler 500)");
});
