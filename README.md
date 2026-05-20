# song-analyzer

CLI para analizar archivos de audio y mostrar metadatos usando `ink` en terminal.

## Stack

- Bun
- TypeScript
- Ink (UI en terminal)
- music-metadata
- commander

## Instalacion

```bash
bun install
```

## Uso

```bash
bun run src/index.ts analyze /ruta/a/archivo.mp3
```

O usando script:

```bash
bun run analyze /ruta/a/archivo.mp3
```

## Ejemplo de salida

- Titulo
- Artista
- Album
- Ano
- Duracion
- Bitrate
- Sample rate
- Canales
- Codec/Container

## Roadmap

1. Soporte de analisis por carpeta completa.
2. Exportar resultados a JSON y CSV.
3. Normalizacion de tags inconsistentes.
4. Modo interactivo con filtros y busqueda.
5. Pruebas unitarias y fixtures de audio.
