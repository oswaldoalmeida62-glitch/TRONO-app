# TRONO

TRONO MVP como liga fitness competitiva, web app responsive y PWA optimizada para Android.

## Qué incluye

- Diseño mobile-first con navegación inferior tipo app.
- Manifest PWA para instalación desde Chrome en Android.
- Service worker con caché de app shell para carga offline básica.
- Inicio enfocado en registro de usuario.
- Interfaz oscura y dorada inspirada en la referencia visual.
- Opciones principales en paneles plegables para evitar saturacion.
- Lista plegable de ejercicios por grupo muscular y estilo de entrenamiento.
- Registro local MVP con cuenta administradora de prueba.
- Retos, rankings, teams, gyms, jueces y subida de intento con video.
- Base preparada para evolucionar a React Native o Flutter separando pantallas, estado, permisos y flujos.

## Probar localmente

Sirve la carpeta por HTTP para que el service worker funcione:

```powershell
node dev-server.mjs
```

Después abre `http://localhost:4173`.

Tambien puedes usar:

```powershell
npm run dev
npm run start
npm run preview
```
