# Presentación SEO 2026 - ENERTED Ingeniería

Presentación interactiva desarrollada en React para el Plan Estratégico SEO 2026 de ENERTED Ingeniería.

**Desarrollado por:** Henry Ortegon  
**Empresa:** ENERTED Ingeniería S.A.S  
**Fecha:** Diciembre 2025

---

## 📋 Contenido de la Presentación

**13 slides completas:**

1. Portada - Plan SEO 2026
2. Resumen Ejecutivo
3. Servicios Integrales ENERTED
4. Análisis de Competencia
5. RETIE 2024 - Oportunidad Empresarial
6. Eficiencia Energética - Oportunidad Industrial
7. Automatización PLC/SCADA - Industria 4.0
8. Estrategia SEO - 3 Pilares Prioritarios
9. Keywords Estratégicas
10. Plan de Acción & Timeline
11. Proyecciones de Crecimiento 2026
12. Conclusiones Clave
13. Gracias

---

## 🚀 Instalación y Uso Local

### Requisitos Previos

- **Node.js** versión 16 o superior
- **npm** (incluido con Node.js)

### Descargar Node.js

Si no tienes Node.js instalado:

**Windows/Mac:**
1. Ve a: https://nodejs.org/
2. Descarga la versión LTS (recomendada)
3. Ejecuta el instalador
4. Verifica instalación: abre terminal/cmd y escribe `node --version`

**Verificar instalación:**
```bash
node --version
npm --version
```

### Pasos de Instalación

**1. Descomprime el proyecto**
```bash
# Extrae el archivo ZIP descargado
# Navega a la carpeta extraída
cd presentacion-enerted-completa
```

**2. Instala las dependencias**
```bash
npm install
```

Este comando instalará:
- React 18
- Lucide React (iconos)
- Tailwind CSS
- React Scripts

**Tiempo estimado:** 2-5 minutos dependiendo de tu conexión.

**3. Inicia el servidor de desarrollo**
```bash
npm start
```

La presentación se abrirá automáticamente en: `http://localhost:3000`

---

## 🌐 Compilar para Producción (Subir a Web)

### Paso 1: Compilar el proyecto

```bash
npm run build
```

Esto creará una carpeta `build/` con todos los archivos optimizados.

### Paso 2: Contenido de la carpeta build/

Después de compilar, verás:
```
build/
  ├── index.html
  ├── static/
  │   ├── css/
  │   ├── js/
  │   └── media/
  └── ...otros archivos
```

### Paso 3: Subir a tu servidor

**OPCIÓN A - FTP (FileZilla, WinSCP):**

1. Conecta a tu servidor:
   - Host: `enertedingenieria.com.co`
   - Usuario: [tu usuario FTP]
   - Contraseña: [tu contraseña]

2. Navega a: `/public_html/`

3. Crea carpeta: `/public_html/seo2026/`

4. **Sube TODO el contenido de la carpeta `build/`** a `/public_html/seo2026/`
   - ⚠️ IMPORTANTE: Sube el CONTENIDO, no la carpeta build misma
   - Debe quedar: `/public_html/seo2026/index.html`
   - NO debe quedar: `/public_html/seo2026/build/index.html`

**OPCIÓN B - cPanel:**

1. Accede a cPanel de tu hosting
2. Ve a "Administrador de archivos"
3. Navega a `public_html`
4. Crea carpeta `seo2026`
5. Entra a la carpeta `seo2026`
6. Sube todos los archivos de `build/`
7. Verifica que `index.html` esté directamente en `seo2026/`

### Paso 4: Acceder a la presentación

URL final:
```
https://enertedingenieria.com.co/seo2026/
```

---

## ⌨️ Controles de Navegación

**Durante la presentación:**

- `←` `→` - Navegar entre slides
- `F` - Pantalla completa / Salir pantalla completa
- `🏠` (botón Home) - Volver al inicio
- Click en flechas del menú superior

---

## 📁 Estructura del Proyecto

```
presentacion-enerted-completa/
├── public/
│   └── index.html          # HTML base
├── src/
│   ├── App.jsx             # Componente principal (13 slides)
│   ├── index.js            # Punto de entrada
│   └── index.css           # Estilos globales + Tailwind
├── package.json            # Dependencias del proyecto
├── tailwind.config.js      # Configuración Tailwind CSS
├── postcss.config.js       # Configuración PostCSS
└── README.md               # Este archivo
```

---

## 🛠️ Comandos Disponibles

```bash
npm start          # Inicia servidor desarrollo (localhost:3000)
npm run build      # Compila para producción (crea carpeta build/)
npm test           # Ejecuta tests (si los hay)
```

---

## 🎨 Tecnologías Utilizadas

- **React 18** - Framework JavaScript
- **Tailwind CSS** - Framework de estilos
- **Lucide React** - Biblioteca de iconos
- **React Scripts** - Herramientas de desarrollo

---

## 📝 Notas Importantes

### Para Desarrollo Local:

- El servidor de desarrollo se recarga automáticamente al guardar cambios
- Los errores se muestran en consola y en pantalla
- Puerto por defecto: 3000

### Para Producción (Web):

- La carpeta `build/` contiene código optimizado y minificado
- Tamaño típico: 1-2 MB
- Compatible con todos los navegadores modernos
- Requiere HTTPS para algunas funcionalidades (recomendado)

### Datos Actualizables:

Para actualizar métricas de Google Search Console:
- Edita `src/App.jsx`
- Busca "Situación Actual"
- Actualiza valores de visitas, impresiones, etc.
- Recompila con `npm run build`

---

## 🐛 Solución de Problemas

### Error: "npm no se reconoce como comando"
**Solución:** Node.js no está instalado o no está en PATH. Reinstala Node.js.

### Error: "Puerto 3000 ya está en uso"
**Solución:** 
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID [número] /F

# Mac/Linux
lsof -ti:3000 | xargs kill
```

### Error: "Module not found"
**Solución:**
```bash
rm -rf node_modules
npm install
```

### La presentación no carga en el navegador
**Solución:** Verifica que subiste TODO el contenido de `build/`, no solo index.html

---

## 📞 Soporte

**Desarrollador:** Henry Ortegon  
**Email:** henryor@via-tecno.com  
**Empresa:** KYRBOT INNOVATIONS S.A.S  
**Cliente:** ENERTED Ingeniería S.A.S

---

## 📄 Licencia

Este proyecto es propiedad de ENERTED Ingeniería S.A.S.  
Desarrollado por Henry Ortegon - KYRBOT INNOVATIONS S.A.S.

**Uso privado** - No redistribuir sin autorización.

---

## ✅ Checklist Rápida

**Para presentar en local:**
- [ ] Node.js instalado
- [ ] Proyecto descomprimido
- [ ] `npm install` ejecutado
- [ ] `npm start` funcionando
- [ ] Laptop cargada
- [ ] Presentación probada en pantalla completa

**Para subir a web:**
- [ ] `npm run build` ejecutado
- [ ] Carpeta `build/` generada
- [ ] Contenido subido a `/public_html/seo2026/`
- [ ] URL probada: `enertedingenieria.com.co/seo2026/`
- [ ] Funciona en diferentes navegadores

---

¡Listo para presentar! 🚀
