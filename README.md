# ZenDrop 🌬️💧 - Aplicación de Respiración Consciente

[![Quasar Framework](https://img.shields.io/badge/Quasar-2.6.0-1976D2?logo=quasar&logoColor=white)](https://quasar.dev/)
[![Vue 3](https://img.shields.io/badge/Vue-3.0-4FC08D?logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.9.5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Capacitor](https://img.shields.io/badge/Capacitor-7.2.0-119EFF?logo=capacitor&logoColor=white)](https://capacitorjs.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Android](https://img.shields.io/badge/Android-Supported-3DDC84?logo=android&logoColor=white)](https://developer.android.com/)
[![iOS](https://img.shields.io/badge/iOS-Supported-000000?logo=apple&logoColor=white)](https://developer.apple.com/ios/)

**ZenDrop** es una aplicación móvil de mindfulness y respiración consciente diseñada para ayudarte a encontrar calma y reducir el estrés en tu día a día. Desarrollada con tecnologías modernas para una experiencia fluida en web y dispositivos móviles.

## 🚀 Características Principales

### 🧘‍♂️ **Experiencia de Meditación**
- **Guía de Respiración Visual**: Animación sincronizada que guía tu ritmo respiratorio
- **Ciclos Personalizables**: Configura duración de inhalación, retención y exhalación
- **Sonidos Relajantes**: Efectos de sonido de agua y naturaleza para inmersión total

### 📱 **Funcionalidades Móviles Nativas**
- **Vibración Háptica**: Feedback táctil al completar cada ciclo respiratorio
- **Notificaciones Locales**: Recordatorios personalizables para practicar regularmente
- **Funcionamiento en Segundo Plano**: Continúa funcionando incluso con la pantalla bloqueada
- **Optimización de Batería**: Modo "invencible" que evita suspensiones por ahorro de energía

### 🎨 **Interfaz de Usuario**
- **Tema Claro/Oscuro**: Adaptación automática a las preferencias del sistema
- **Diseño Responsive**: Experiencia optimizada para móvil, tablet y escritorio
- **Animaciones Fluidas**: Transiciones suaves y efectos visuales relajantes
- **Accesibilidad**: Compatible con lectores de pantalla y controles de accesibilidad

## 🛠️ Stack Tecnológico

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **Quasar Framework** | 2.6.0 | Framework Vue.js para aplicaciones multiplataforma |
| **Vue 3** | 3.0.0 | Framework JavaScript progresivo |
| **TypeScript** | 4.9.5 | Tipado estático para mayor robustez |
| **Capacitor** | 7.2.0 | Puente nativo para Android/iOS |
| **Vue I18n** | 11.1.3 | Internacionalización y localización |
| **Vue Router** | 4.0.0 | Navegación entre vistas |

## 📦 Instalación y Configuración

### Prerrequisitos
- Node.js 18+ (recomendado) o 16/14.19
- npm 6.13.4+ o yarn 1.21.1+
- Android Studio (para desarrollo Android)
- Xcode (para desarrollo iOS, solo macOS)

### Instalación Local
```bash
# Clonar el repositorio
git clone https://github.com/gaitan2266-pixel/zen-proyect.git
cd zen-proyect

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo (web)
npm run dev
# o
quasar dev
```

### Compilación para Producción
```bash
# Compilar para web (SPA)
npm run build
# o
quasar build

# Compilar para PWA
npm run build:pwa
# o
quasar build -m pwa

# Compilar para Android/iOS
quasar build -m capacitor
```

### Integración con Android
```bash
# Sincronizar assets web con proyecto Android
npx cap sync android

# Abrir en Android Studio
npx cap open android

# Construir APK
cd android
./gradlew assembleDebug
```

## 🏗️ Estructura del Proyecto

```
zen-proyect/
├── src/
│   ├── components/     # Componentes Vue reutilizables
│   │   └── ZenDrop/   # Componentes específicos de la app
│   ├── composables/   # Lógica reusable (Vue 3 Composition API)
│   ├── pages/         # Vistas/páginas de la aplicación
│   ├── layouts/       # Layouts principales
│   ├── router/        # Configuración de enrutamiento
│   ├── services/      # Servicios de negocio y APIs
│   ├── boot/          # Archivos de inicialización de Quasar
│   ├── i18n/          # Internacionalización
│   ├── css/           # Estilos globales
│   └── assets/        # Recursos estáticos
├── android/           # Proyecto Android nativo
├── src-capacitor/     # Configuración de Capacitor
├── public/           # Archivos públicos
└── package.json      # Dependencias y scripts
```

## 🔧 Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia servidor de desarrollo web |
| `npm run build` | Compila para producción (SPA) |
| `npm run build:pwa` | Compila como Progressive Web App |
| `npx cap sync android` | Sincroniza con proyecto Android |
| `npx cap open android` | Abre en Android Studio |
| `npx standard` | Ejecuta linter StandardJS |
| `npx standard --fix` | Corrige automáticamente problemas de estilo |

## 📱 Capacidades Nativas

### Android
- **Notificaciones Locales**: `@capacitor/local-notifications`
- **Feedback Háptico**: `@capacitor/haptics`
- **Estado de la App**: `@capacitor/app`
- **Barra de Estado**: `@capacitor/status-bar`
- **Teclado Virtual**: `@capacitor/keyboard`

### Permisos Requeridos
- **Android**: `VIBRATE`, `POST_NOTIFICATIONS`
- **iOS**: `UNAuthorizationOptionAlert`, `UNAuthorizationOptionSound`

## 🧪 Testing y Calidad

### Linting
El proyecto utiliza **StandardJS** para mantener consistencia en el código:
```bash
# Verificar estilo
npx standard

# Corregir automáticamente
npx standard --fix
```

### Type Checking
TypeScript está configurado en modo estricto:
```bash
# Verificar tipos
npx tsc --noEmit
```

## 🌐 Internacionalización

La aplicación soporta múltiples idiomas mediante Vue I18n:
- Español (predeterminado)
- Inglés (en desarrollo)
- Configuración en `src/i18n/`

## 🔒 Seguridad y Privacidad

- **Sin tracking**: No recopilamos datos personales
- **Local-first**: Los datos se almacenan localmente en el dispositivo
- **Sin anuncios**: Experiencia completamente libre de publicidad
- **Código abierto**: Transparencia total del código fuente

## 🤝 Contribuir

1. **Fork** el repositorio
2. **Crea una rama** para tu feature (`git checkout -b feature/amazing-feature`)
3. **Commit** tus cambios (`git commit -m 'feat: add amazing feature'`)
4. **Push** a la rama (`git push origin feature/amazing-feature`)
5. **Abre un Pull Request**

### Convenciones de Commits
- `feat:` Nueva característica
- `fix:` Corrección de bug
- `docs:` Documentación
- `style:` Formato (sin cambios en código)
- `refactor:` Refactorización de código
- `test:` Tests
- `chore:` Mantenimiento

## 📄 Licencia

Este proyecto está licenciado bajo la **Licencia MIT** - ver el archivo [LICENSE](LICENSE) para más detalles.

## 📞 Soporte y Contacto

- **Issues**: [Reportar problemas](https://github.com/gaitan2266-pixel/zen-proyect/issues)
- **Email**: gaitan2266@hotmail.com
- **Autor**: Jhonatan Stiwar Gaitan Pabon

## 🌟 Características Futuras

- [ ] Integración con Apple Health/Google Fit
- [ ] Estadísticas de uso y progreso
- [ ] Sonidos de meditación adicionales
- [ ] Modos de respiración predefinidos
- [ ] Widgets para pantalla de inicio
- [ ] Sincronización cloud opcional
- [ ] Comunidad de usuarios

---

**✨ Creado con ❤️ para promover el bienestar mental y emocional.**

*"La respiración es el puente que conecta la vida con la conciencia."* - Thich Nhat Hanh