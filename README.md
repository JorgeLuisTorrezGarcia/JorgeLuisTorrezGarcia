# Portafolio de Jorge Torrez

Frontend en Next.js con App Router y exportación estática. La portada y la landing de SIMU tienen HTML por ruta.

## Desarrollo

Con Node.js 20.9 o superior, abre PowerShell en esta carpeta y ejecuta lo siguiente.

```powershell
npm.cmd install
npm.cmd run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Actualizar la landing de SIMU

`/proyectos/simu/` reúne las funciones del producto, la guía de uso y el relato «Cómo construí SIMU». Su apariencia se configura en `app/proyectos/simu/simu.module.css`.

Crea la carpeta `public/simu/` cuando estén listos los archivos. La página detecta y muestra cada recurso por separado. Usa para la captura el trayecto de la Gabriel al Ventura Mall. Si eliges otra captura, actualiza el texto alternativo y el pie de imagen en `app/proyectos/simu/page.jsx`.

| Archivo | Contenido |
| --- | --- |
| `public/simu/navegacion.webp` o `public/simu/navegacion.png` | Captura de navegación de la Gabriel al Ventura Mall. Si existen ambas, se usa WebP. |
| `public/simu/recorrido.mp4` | Ejemplo de recorrido 3D exportado |

Para añadir el botón «Abrir SIMU», define `SIMU_APP_URL` con la dirección pública de la aplicación antes de iniciar o compilar. Para publicar novedades, agrega entradas a `updates` en `app/proyectos/simu/page.jsx`. Cada entrada lleva `date` en formato `AAAA-MM-DD`, `label` con la fecha legible, `title` y `description`. La sección aparece a partir de la primera novedad.

## Compilar para publicar

En PowerShell, configura el dominio real antes de compilar para que las rutas tengan URL canónica y aparezcan en el mapa del sitio. Sustituye el ejemplo por la dirección oficial.

```powershell
$env:SITE_URL = "https://tu-dominio.example"
npm.cmd run build
```

Publica el contenido de `out/` en un alojamiento estático. Para probar esa compilación localmente, sirve esa carpeta por HTTP.
