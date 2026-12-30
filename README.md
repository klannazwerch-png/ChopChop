# Chop Chop

Gemeinsame Einkaufsliste mit Rezepten, als Web-App.

## Stand
Login (E-Mail/Passwort), gemeinsame Liste und Rezepte über Firestore, PDF-Import.

## Einrichten
1. Firebase-Konsole: Authentication (E-Mail/Passwort) aktivieren, zwei Nutzer anlegen.
2. Firestore-Datenbank erstellen (Produktionsmodus).
3. In `firestore.rules` UID_1 und UID_2 durch die beiden Nutzer-IDs ersetzen.
4. `npx firebase-tools login`, dann `npx firebase-tools deploy`

## Offen
- Rezeptimport per Link (Server-Funktion, Tarif Blaze)
- Diktierte Aufzählungen in einzelne Einträge teilen
