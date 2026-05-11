# next-pack-standalone

Automatiza la creación de un archivo ZIP listo para producción a partir de la build `standalone` de Next.js. 

Ideal para despliegues en servidores propios, IIS con iisnode, o cualquier entorno Node.js, ahorrando el trabajo manual de copiar las carpetas estáticas y empaquetar.

## ¿Qué hace exactamente?

Cuando ejecutas el comando, el script:
1. Verifica que exista la carpeta `.next/standalone`.
2. Copia `.next/static` dentro de `.next/standalone/.next/static`.
3. Copia la carpeta `public` dentro de `.next/standalone/public`.
4. Modifica `server.js` para usar el puerto definido en tus variables de entorno (`process.env.PORT`) o el puerto `3300` por defecto.
5. Comprime todo el resultado en un archivo `deploy.zip` en la raíz de tu proyecto.

## Requisitos Previos

Tu proyecto Next.js debe estar configurado para generar una build `standalone`. 
En tu archivo `next.config.js` o `next.config.ts`, asegúrate de tener:

```javascript
module.exports = {
  output: 'standalone',
}
```

## Instalación

Instala el paquete como dependencia de desarrollo:

```bash
npm install -D next-pack-standalone
```

## Uso

1. Agrega un script en tu `package.json`:

```json
{
  "scripts": {
    "build": "next build",
    "deploy": "next-pack"
  }
}
```

2. Ejecuta la build de Next.js:

```bash
npm run build
```

3. Ejecuta el empaquetador:

```bash
npm run deploy
```

Al finalizar, tendrás un archivo `deploy.zip` en la raíz de tu proyecto, listo para ser subido a tu servidor.

## Licencia

ISC
