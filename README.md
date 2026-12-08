# Una carta para Damaris ❤️

Carta de amor digital e interactiva hecha con **React + Vite + Tailwind CSS + Framer Motion + Lucide**.

## Abrirlo en Visual Studio Code

1. Instala **Node.js 20 o superior** (https://nodejs.org).
2. Descomprime el zip y abre la carpeta `carta-damaris` en VS Code (*Archivo → Abrir carpeta*).
3. Abre la terminal de VS Code (`Ctrl + ñ` o *Terminal → Nueva terminal*) y ejecuta:

   ```bash
   npm install
   npm run dev
   ```

4. Abre el enlace que aparece (normalmente http://localhost:5173).
   Para verlo en tu celular, conéctate a la misma red wifi y abre la dirección "Network" que muestra la terminal.

VS Code te sugerirá extensiones útiles (Tailwind CSS IntelliSense, Prettier). Son opcionales.

## Qué editar

| Quiero cambiar…                   | Archivo                         |
|-----------------------------------|---------------------------------|
| El texto de la carta              | `src/data/carta.js`             |
| La fecha de inicio del contador   | `src/config.js` → `FECHA_INICIO`|
| Las canciones (nombre y archivo)  | `src/config.js` → `CANCIONES`   |
| Los audios                        | `public/musica/`                |
| Stickers / imágenes               | `public/imagenes/stickers/` (sin usar: `extras/`) |
| Lirios reales                     | `public/imagenes/flores/`       |
| Letras recortadas del nombre      | `public/imagenes/letras/`       |
| Fotos (si quieres añadir)         | `public/fotos/`                 |
| Colores y tipografías             | `src/index.css` (bloque `@theme`)|

### Contador
En `src/config.js` cambia:
```js
export const FECHA_INICIO = null
```
por la fecha real, por ejemplo:
```js
export const FECHA_INICIO = '2026-09-01T14:30:00-05:00'
```
Mientras sea `null`, se muestra fija la referencia de la carta: 97 días, 23 horas y 30 minutos.

### Música
En `public/musica/`:
- `silence.mp3` → música de fondo de toda la carta. Empieza cuando ella toca "Abrir comunicación" (nunca antes) y se repite.
- `mostaza.mp3` → el fragmento del «granito de mostaza». Solo suena si ella toca "Escuchar este momento"; mientras tanto el fondo se pausa y luego vuelve donde se quedó.

El reproductor de abajo a la derecha permite pausar, cambiar el volumen y ver qué suena. Al pulsar "Continuar..." la música se detiene.
Todo se configura en `src/config.js` (`CANCIONES`, `CANCION_PRINCIPAL`, `MUSICA_AL_ABRIR`).

## Estructura

```
src/
  data/carta.js        ← todo el texto (separado del diseño)
  config.js            ← fecha y canciones
  escenas/             ← las 9 escenas (Portada, Saludo, Contador, Mostaza, Historia,
                          Anecdotas, Sentimientos, Declaracion, Cierre, PantallaFinal)
  components/          ← flores SVG, reproductor, pétalos, stickers, etc.
  hooks/useMusica.jsx  ← lógica de la música
public/
  imagenes/  musica/  fotos/
```

## Publicarlo

- **Vercel**: sube la carpeta a GitHub e impórtala en vercel.com (ya incluye `vercel.json`).
- **Netlify**: igual, o arrastra la carpeta `dist` (después de `npm run build`) a app.netlify.com/drop.

> Ojo: la carta incluye el DNI de Damaris (está en `src/data/carta.js`). Si la publicas en internet,
> cualquiera con el enlace podrá verlo. La página ya lleva `noindex` para que no aparezca en Google.

Accesibilidad: si el dispositivo tiene activado "reducir movimiento", las animaciones se suavizan y los pétalos se ocultan.
