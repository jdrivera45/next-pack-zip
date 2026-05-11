#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const rootDir = process.cwd(); // Usa la ruta donde se ejecuta el comando
const standaloneDir = path.join(rootDir, '.next', 'standalone');
const nextDir = path.join(standaloneDir, '.next');
const staticSrc = path.join(rootDir, '.next', 'static');
const staticDest = path.join(nextDir, 'static');
const publicSrc = path.join(rootDir, 'public');
const publicDest = path.join(standaloneDir, 'public');
const zipFile = path.join(rootDir, 'deploy.zip');

function copyRecursiveSync(src, dest) {
  if (!fs.existsSync(src)) return;
  const stats = fs.statSync(src);
  if (stats.isDirectory()) {
    if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
    fs.readdirSync(src).forEach(childItemName => {
      copyRecursiveSync(path.join(src, childItemName), path.join(dest, childItemName));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

try {
  if (!fs.existsSync(standaloneDir)) {
    console.error('Error: La carpeta .next/standalone no existe. Corre "npm run build" primero.');
    process.exit(1);
  }

  console.log('Copiando archivos estaticos...');
  if (!fs.existsSync(nextDir)) fs.mkdirSync(nextDir, { recursive: true });
  copyRecursiveSync(staticSrc, staticDest);

  console.log('Copiando carpeta public...');
  copyRecursiveSync(publicSrc, publicDest);

  console.log('Actualizando server.js (puerto 3300)...');
  const serverJsPath = path.join(standaloneDir, 'server.js');
  if (fs.existsSync(serverJsPath)) {
    let serverCode = fs.readFileSync(serverJsPath, 'utf8');
    serverCode = serverCode.replace(
      /const currentPort = parseInt\(process\.env\.PORT, 10\) \|\| 3000/g,
      'const currentPort = process.env.PORT || 3300'
    );
    fs.writeFileSync(serverJsPath, serverCode, 'utf8');
  }

  console.log('Creando archivo ZIP (deploy.zip), por favor espere...');
  if (fs.existsSync(zipFile)) fs.unlinkSync(zipFile);
  
  const psCommand = `Compress-Archive -Path "${standaloneDir}\\*" -DestinationPath "${zipFile}" -Force`;
  execSync(`powershell.exe -NoProfile -Command "${psCommand}"`, { stdio: 'inherit' });
  
  console.log('Listo! deploy.zip creado exitosamente en la raiz del proyecto.');
} catch (err) {
  console.error('Error durante el proceso:', err.message);
  process.exit(1);
}
