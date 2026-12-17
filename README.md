# Mi tutor de inglés

App web para aprender inglés desde el español: pronunciación, oído, lectura, vocabulario por temas, frases hechas y conversación.

- **Gratis:** no hay servidor, ni cuentas, ni claves de API, ni suscripciones.
- **Independiente:** no depende de Claude ni de ningún otro servicio de IA de pago.
- **Para el móvil:** se instala en la pantalla de inicio como una app y funciona sin internet.
- **Privada:** tu progreso se guarda solo en tu dispositivo.

## Cómo funciona la IA sin coste

El tutor de IA (conversación, correcciones, textos y audios nuevos) es un modelo de lenguaje abierto que se ejecuta **dentro de tu móvil u ordenador**. Para ello usa [WebLLM](https://github.com/mlc-ai/web-llm) (licencia Apache-2.0) y la GPU del dispositivo (WebGPU).

- El modelo se descarga **una sola vez** desde Hugging Face. Usa wifi para esa descarga.
- Después funciona **sin internet** y sin coste por uso.
- Lo eliges en **Progreso → Ajustes → Tutor IA en tu dispositivo**:

| Opción | Modelo | Descarga | Para |
|---|---|---|---|
| Ligero | Llama 3.2 1B | ~1,1 GB | móviles con 4–6 GB de RAM |
| Recomendado | Qwen 2.5 3B | ~1,9 GB | móviles con 8 GB de RAM o más |
| Máximo | Qwen 3.5 4B | ~3,9 GB | ordenador o móvil de gama alta |

**Requisitos:** un navegador con WebGPU. Sirven Chrome reciente en Android y ordenador, y Safari 26 o posterior en iPhone, iPad y Mac.

**Sin IA también se puede usar** todo lo demás:
- prueba de nivel;
- 11 bloques de pronunciación con puntuación por palabra;
- pares mínimos, habla encadenada y shadowing;
- temas con vocabulario, frases hechas y test de oído;
- audios y lecturas incluidos;
- repaso espaciado y traducción inversa;
- fluidez de 1 minuto y diario.

**Limitaciones:**
- Los modelos pequeños corrigen peor que los grandes de pago: tómate sus correcciones como orientación.
- La puntuación de pronunciación dice si el reconocimiento de voz del navegador entendió cada palabra; no analiza el sonido exacto.

## Publicarla gratis con GitHub Pages

1. **Sube el código** a un repositorio de GitHub. GitHub Pages gratis necesita que sea **público**. En el repositorio solo está el código; tu progreso nunca se sube.
2. **Publicación automática:** cada vez que subas cambios a `main`, el flujo `.github/workflows/pages.yml` copia la carpeta `public/` a la rama `gh-pages`, que es la que publica GitHub Pages (Settings → Pages → Source: rama `gh-pages`, carpeta `/`).
3. **Tu enlace** será `https://TU-USUARIO.github.io/tutor-ingles/`. Esta app está en https://pablorsmotor-svg.github.io/tutor-ingles/.
4. **Instálala en el móvil:** abre ese enlace en el móvil.
   - **Android (Chrome):** menú ⋮ → **Instalar app** o **Añadir a pantalla de inicio**.
   - **iPhone (Safari):** botón Compartir → **Añadir a pantalla de inicio**.

¿Prefieres un repositorio privado? Cloudflare Pages también es gratis. Conecta el repositorio, deja el comando de build vacío y pon `public` como directorio de salida.

## Probarla en tu ordenador

```bash
cd public
python3 -m http.server 8000
```

Después abre http://localhost:8000. El micrófono y WebGPU funcionan en `localhost`. En otra dirección necesitan `https`.

## Tus datos

- **Dónde se guardan:** el progreso está en el almacenamiento del navegador del dispositivo.
- **Copia de seguridad:** desde **Progreso → Copia de seguridad** puedes exportarla e importarla, por ejemplo para pasar tu progreso del móvil al ordenador.
- **Cuidado al borrar:** si borras los datos del navegador sin copia, se pierde el progreso.

## Estructura

```
public/
  index.html             la app completa (HTML, CSS y JS)
  llm-worker.js          worker que ejecuta el modelo de IA
  sw.js                  service worker (funciona sin conexión)
  manifest.webmanifest   datos para instalarla como app
  icons/                 iconos
  vendor/web-llm/        WebLLM 0.2.89 (Apache-2.0)
.github/workflows/pages.yml   despliegue en GitHub Pages
```
