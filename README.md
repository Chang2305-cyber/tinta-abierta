# Tinta Abierta

Plataforma literaria para leer poemas, escritos, frases y libros.
Creada por Heberto Chang.

Es un sitio estático (HTML, CSS y JavaScript, sin base de datos) que se aloja
gratis en **GitHub Pages**. Los lectores envían sus obras por correo y el
fundador las publica agregándolas a `js/datos.js`.

## Estructura

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Estructura de la página: menú, pie y ajustes de lectura |
| `css/estilos.css` | Todo el diseño (colores, letras, modo nocturno, celular) |
| `js/datos.js` | **Todo el contenido**: autores, obras, frases del día, glosario, reto y correo de contacto |
| `js/app.js` | Secciones de la página, lector de obras y formularios |

## Publicar una obra nueva

1. Abre `js/datos.js` en GitHub y pulsa el lápiz (*Edit this file*).
2. En la lista `OBRAS`, copia una obra parecida (poema, escrito, frase o libro),
   pégala justo debajo de `const OBRAS = [` y cambia sus datos:
   `id` (sin espacios ni tildes, único), `titulo`, `autor`, `fecha`, `texto`…
3. Si el autor es nuevo, agrégalo también en la lista `AUTORES`.
4. Pulsa **Commit changes**. En un par de minutos aparece en la página.

## Publicar el sitio

**Settings → Pages → Deploy from a branch → main / (root) → Save.**

## Probar en tu computadora

```bash
python3 -m http.server 8000
```
y abre http://localhost:8000

## Derechos

Cada autor conserva los derechos de su obra.
