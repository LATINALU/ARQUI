# 🏛️ ARQUI - Arquitectura Digital Minimalista

![Next.js](https://img.shields.io/badge/Next.js-16.1-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Docker](https://img.shields.io/badge/Docker-Ready-blue?logo=docker)
![Tailwind](https://img.shields.io/badge/Tailwind-4-cyan?logo=tailwindcss)

Una landing page premium con diseño minimalista inspirada en **EldoraUI**. Construida con React, Next.js y completamente dockerizada.

## ✨ Características

- 🎨 **Diseño Minimalista Premium** - Estética dark mode con gradientes y animaciones
- ⚡ **Animaciones Fluidas** - Framer Motion para micro-interacciones
- 📱 **Totalmente Responsive** - Optimizado para todos los dispositivos
- 🐳 **Docker Ready** - Configuración para desarrollo y producción
- 🔍 **SEO Optimizado** - Meta tags y estructura semántica
- ♿ **Accesible** - Mejores prácticas de accesibilidad

## 🚀 Inicio Rápido

### Desarrollo Local (sin Docker)

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Desarrollo con Docker

```bash
# Iniciar contenedor de desarrollo con hot reload
docker-compose --profile dev up --build

# O usando el Dockerfile.dev directamente
docker build -f Dockerfile.dev -t arqui-dev .
docker run -p 3000:3000 -v $(pwd):/app arqui-dev
```

### Producción con Docker

```bash
# Build y ejecutar para producción
docker-compose --profile prod up --build

# O manualmente
docker build -t arqui-prod .
docker run -p 3000:3000 arqui-prod
```

## 📁 Estructura del Proyecto

```
📦 arqui
├── 📂 src
│   ├── 📂 app                    # Next.js App Router
│   │   ├── globals.css           # Estilos globales
│   │   ├── layout.tsx            # Layout principal
│   │   └── page.tsx              # Página principal
│   ├── 📂 components
│   │   ├── 📂 layout             # Componentes de layout
│   │   │   ├── navbar.tsx        # Navegación
│   │   │   └── footer.tsx        # Pie de página
│   │   ├── 📂 sections           # Secciones de la landing
│   │   │   ├── hero-section.tsx
│   │   │   ├── features-section.tsx
│   │   │   ├── testimonials-section.tsx
│   │   │   └── cta-section.tsx
│   │   └── 📂 ui                 # Componentes reutilizables
│   │       ├── animated-gradient-border.tsx
│   │       ├── animated-shiny-text.tsx
│   │       ├── blur-fade.tsx
│   │       ├── floating-particles.tsx
│   │       ├── glowing-card.tsx
│   │       ├── magnetic-button.tsx
│   │       └── text-reveal.tsx
│   └── 📂 lib
│       └── utils.ts              # Utilidades (cn)
├── 📂 public                     # Archivos estáticos
├── Dockerfile                    # Producción
├── Dockerfile.dev                # Desarrollo
├── docker-compose.yml            # Orquestación
└── next.config.ts                # Configuración Next.js
```

## 🧩 Componentes UI Disponibles

| Componente | Descripción |
|------------|-------------|
| `AnimatedShinyText` | Texto con efecto de brillo animado |
| `AnimatedGradientBorder` | Borde con gradiente animado |
| `BlurFade` | Animación de entrada con blur |
| `FloatingParticles` | Partículas flotantes de fondo |
| `GlowingCard` | Tarjeta con efecto glow en hover |
| `MagneticButton` | Botón con efecto magnético |
| `TextReveal` | Revelado de texto palabra por palabra |

## 🎯 Scripts Disponibles

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build de producción
npm run start    # Iniciar producción
npm run lint     # Linting
```

## 🐳 Comandos Docker

```bash
# Desarrollo
docker-compose --profile dev up

# Producción
docker-compose --profile prod up --build

# Ver logs
docker-compose logs -f

# Detener
docker-compose down
```

## 🎨 Personalización

### Colores

Los colores principales se pueden modificar en `globals.css`:

```css
:root {
  --background: #000000;
  --foreground: #ffffff;
}
```

### Gradientes

Los gradientes de acento usan violeta/indigo. Modifica en los componentes:

```tsx
"from-violet-600 to-indigo-600"
```

## 📦 Tecnologías

- **Framework:** Next.js 16 (App Router)
- **UI:** React 19
- **Estilos:** Tailwind CSS 4
- **Animaciones:** Framer Motion
- **Iconos:** Lucide React
- **Tipografía:** Inter (Google Fonts)
- **Lenguaje:** TypeScript 5

## 📄 Licencia

MIT © 2026 ARQUI

---

**Creado con ❤️ usando arquitectura limpia y mejores prácticas**
