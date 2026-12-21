# Chulín · Auditoría de marca

Presentación web de la auditoría de marca del sector pastelería, realizada para **Chulín** (pastelería artesanal de autor, Parque Chacabuco, CABA).

Sigue el método de gestión técnica de la identidad de **Norberto Chaves y Raúl Belluccia** — *La marca corporativa* (Paidós, 2003) y *Marca. Los significados de un signo identificador* (Infinito, 2010).

## Contenido

1. Perfil de la institución y números del caso
2. Contexto marcario — perfiles, calidad gráfica, tipologías, análisis cromático
3. Necesidades identificatorias
4. Estrategia de marca
5. Recomendaciones finales

## Cómo se usa

- **↓ ↑ / Espacio** — navegar entre láminas
- **Inicio / Fin** — primera y última
- **Clic sobre una marca** en la lámina de calidad gráfica — la mueve entre niveles (sin clasificar → alta → media → baja). El gráfico de la lámina siguiente se recalcula solo.
- **Exportar JSON** — baja la clasificación para usarla en el informe.

La clasificación se guarda en el navegador (`localStorage`), así que se conserva entre visitas en la misma máquina.

## Sobre los datos

- Los **números del caso** (precio, presupuesto, plazos) son datos declarados por la comitente en las entrevistas de septiembre y diciembre de 2026.
- La **jerarquía de soportes** es una estimación del estudio para ordenar prioridades de diseño, no una medición de mercado.
- Los **parámetros de rendimiento** son el grado exigible derivado del perfil, no una evaluación de una marca existente.
- La **valoración de calidad gráfica** la hace el diseñador: la web solo la registra y la grafica.

## Imágenes

La presentación espera dos carpetas de imágenes. Mientras falten, no se rompe nada: los logotipos muestran el monograma de iniciales y las fotos un marcador de pendiente.

- **`assets/logos/`** — un archivo por marca, nombrado con su slug (`laduree.svg`, `havanna.png`…). Se prueban las extensiones `.svg`, `.png`, `.jpg` y `.webp` en ese orden. La lista completa de nombres está en el README de esa carpeta.
- **`assets/usos/`** — nueve referencias de implantación, de `01.jpg` a `09.jpg`. El README de la carpeta dice qué va en cada una.

El contador de la lámina 06 muestra cuántos logotipos están cargados.

Los logotipos son marcas de terceros y se usan acá con fines de análisis comparativo. No están versionados en el repositorio original: los aporta el diseñador.

## Estructura

```
index.html        las 16 láminas
styles.css        paleta espresso / crema / arcilla
app.js            marcas, parámetros, animaciones y navegación
assets/logos/     logotipos del sector
assets/usos/      referencias de implantación
```

Sin dependencias ni build. Se abre directamente o se publica con GitHub Pages.

---

Martín Orsini · Diciembre 2026
