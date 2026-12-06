# Solsticio · juego educativo

PWA educativa en español sobre calor nocturno, construida con los materiales originales del proyecto y conservando el estilo pixel art de Solsticio.

## Ejecutar en el ordenador

No abras `index.html` directamente: para que funcione la PWA usa un servidor local.

```bash
cd /Users/alinettegaldamesaraya/Documents/Solsticio
python3 -m http.server 4173
```

Abre [http://localhost:4173](http://localhost:4173).

## Probar desde un iPhone

1. Conecta el iPhone y el Mac a la misma red.
2. Inicia el servidor con la dirección de red local:

   ```bash
   python3 -m http.server 4173 --bind 0.0.0.0
   ```

3. Obtén la IP del Mac en Preferencias del Sistema o con `ipconfig getifaddr en0`.
4. En Safari, abre `http://IP-DEL-MAC:4173`.
5. Toca **Compartir → Añadir a pantalla de inicio**.

Para probar el recorrido por red local basta con HTTP. Sin embargo, iOS solo registra por completo el service worker y la caché de una PWA cuando la página se publica mediante **HTTPS** (o desde `localhost`). Para probar también el acceso sin conexión, publica esta carpeta en un alojamiento estático HTTPS o usa un túnel HTTPS hacia el puerto 4173.

El acceso añadido es una PWA web. No es una app nativa de App Store.

## Materiales conservados

- Identidad original en `assets/Identidad/`.
- Vectores `.ai` originales en `assets/VECTORES/`.
- Personajes, escenas y documentos `Recorrido` en `assets/Pixel app/`.
- Copia original nocturna en `assets/Plaza noche/`.
- Vistas previas derivadas para el Archivo visual en `assets/Archivo visual/`.

## Sprites de personajes

`Personajes.png` es una hoja original, no una escena lista para mostrar completa. La interfaz usa recortes individuales y cambia los cuadros según reposo, observación, caminar e interacción.

Las posiciones y dimensiones editables están en `assets/sprites/sprite-config.json`. Para regenerar los PNG derivados después de ajustar un recorte:

```bash
python3 scripts/extract-sprites.py
```

Este script requiere Pillow. La hoja original se conserva sin modificaciones.

## Datos climáticos

La ficha “Noche más cálida” consulta el API público de ARClim para Providencia. El valor mostrado pertenece al periodo climático de referencia histórico 1980–2010; no es una observación actual ni un pronóstico.
