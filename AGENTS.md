# AGENTS.md - ZenDrop Frontend

This document provides guidelines for AI agents working on the ZenDrop frontend codebase.

## Project Overview

ZenDrop is a mindfulness breathing application built with:
- **Quasar Framework v2.6.0** (Vue 3 + Vite)
- **TypeScript** for type safety
- **Capacitor** for native Android/iOS capabilities
- **Vue 3 Composition API** with `<script setup>` syntax

## Build & Development Commands

### Development
```bash
# Install dependencies
npm install

# Start development server (web)
npm run dev
# or
quasar dev

# Development with specific mode
quasar dev -m [spa|pwa|ssr|cordova|capacitor|electron|bex]
```

### Building
```bash
# Build for production (SPA by default)
npm run build
# or
quasar build

# Build for PWA
npm run build:pwa
# or
quasar build -m pwa

# Build for Capacitor (Android/iOS)
quasar build -m capacitor
```

### Android Integration
```bash
# Sync web assets with Android project
npx cap sync android

# Open Android Studio
npx cap open android
```

### Testing
```bash
# Run tests (currently minimal - see package.json)
npm test
```

**Note**: The project currently has minimal test setup. Consider adding proper testing with:
- Vitest for unit tests
- Cypress for E2E tests
- Testing Library for component tests

## Code Style Guidelines

### File Structure
```
src/
├── components/     # Reusable Vue components
│   └── ZenDrop/   # Feature-specific components
├── composables/   # Vue 3 composables (shared logic)
├── pages/         # Route-level components
├── layouts/       # Layout components
├── router/        # Vue Router configuration
├── services/      # Business logic services
├── boot/          # Quasar boot files (app initialization)
├── i18n/          # Internationalization
├── css/           # Global styles
└── assets/        # Static assets
```

### TypeScript
- Use strict TypeScript with Quasar's preset (`@quasar/app-vite/tsconfig-preset`)
- Always define component props with proper types
- Use interfaces for complex data structures
- Prefer `type` over `interface` for simple type aliases
- Enable strict mode (already configured via Quasar preset)

### Vue 3 Composition API
```typescript
// ✅ Preferred: Composition API with <script setup>
<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const count = ref(0)
const doubleCount = computed(() => count.value * 2)

function increment() {
  count.value++
}
</script>

// ❌ Avoid: Options API unless necessary for migration
```

### Component Structure
```vue
<template>
  <!-- Template content with Quasar components -->
  <q-card>
    <q-card-section>
      <div class="text-h6">{{ title }}</div>
    </q-card-section>
  </q-card>
</template>

<script setup lang="ts">
// Imports grouped by: Vue, Quasar, Composables, Services, Types
import { ref, computed } from 'vue'
import { useQuasar } from 'quasar'
import { useZenTimer } from 'src/composables/useZenTimer'
import { ZenLogger } from 'src/services/logger.service'
import type { TimerConfig } from 'src/types/timer'

// Props with TypeScript interfaces
interface Props {
  initialTime?: number
  autoStart?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  initialTime: 120,
  autoStart: false
})

// Emits
const emit = defineEmits<{
  'timer:complete': [time: number]
  'timer:error': [error: Error]
}>()

// Composables
const { tiempoFormateado, corriendo } = useZenTimer()
const $q = useQuasar()

// Reactive state
const isLoading = ref(false)

// Computed properties
const displayTitle = computed(() => `Timer: ${tiempoFormateado.value}`)

// Methods
async function handleStart() {
  try {
    isLoading.value = true
    // Business logic
    ZenLogger.info('Timer started')
  } catch (error) {
    ZenLogger.error('Failed to start timer', error)
    $q.notify({
      type: 'negative',
      message: 'Failed to start timer'
    })
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
/* Component-scoped styles */
.timer-container {
  max-width: 400px;
  margin: 0 auto;
}
</style>
```

### Naming Conventions
- **Components**: PascalCase (e.g., `BreatheCircle.vue`, `TimerControls.vue`)
- **Composables**: camelCase starting with "use" (e.g., `useZenTimer.ts`, `useZenNotifications.ts`)
- **Services**: PascalCase with "Service" suffix (e.g., `LoggerService.ts`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `ZEN_CONFIG` in `zen.constants.ts`)
- **Variables/Functions**: camelCase (e.g., `tiempoTotal`, `activateVibration`)
- **Types/Interfaces**: PascalCase (e.g., `TimerConfig`, `NotificationOptions`)

### Imports Order
1. Vue/Quasar framework imports
2. External library imports
3. Internal module imports (relative paths)
4. Type imports
5. Style imports

```typescript
// 1. Framework imports
import { ref, computed } from 'vue'
import { useQuasar } from 'quasar'

// 2. External libraries
import { LocalNotifications } from '@capacitor/local-notifications'

// 3. Internal modules (use absolute paths from src/)
import { useZenTimer } from 'src/composables/useZenTimer'
import { ZenLogger } from 'src/services/logger.service'

// 4. Types
import type { TimerConfig } from 'src/types/timer'

// 5. Styles (in .vue files)
// <style scoped>...</style>
```

### Error Handling
- Use the centralized `ZenLogger` service for all logging
- Wrap async operations in try-catch blocks
- Provide user-friendly error messages via Quasar Notify
- Log errors with context for debugging

```typescript
try {
  await someAsyncOperation()
} catch (error) {
  ZenLogger.error('Operation failed', { error, context: 'specific-context' })
  $q.notify({
    type: 'negative',
    message: 'Something went wrong. Please try again.',
    position: 'top'
  })
}
```

### Internationalization (i18n)
- Use Vue I18n for all user-facing text
- Keys should follow `feature.context.description` pattern
- Keep translations in `src/i18n/messages.ts`

```vue
<template>
  <div>{{ $t('timer.breathe_title') }}</div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
console.log(t('actions.configure'))
</script>
```

### Styling
- Use Quasar's CSS utility classes when possible
- Component-scoped styles with `<style scoped>`
- Follow Quasar's spacing scale (q-pa-md, q-mt-sm, etc.)
- Use CSS custom properties for theming
- Mobile-first responsive design

### Capacitor/Native Features
- Check platform before using native APIs
- Handle permissions appropriately
- Test on actual devices, not just browsers
- Use Capacitor's web fallbacks for development

```typescript
import { Capacitor } from '@capacitor/core'

if (Capacitor.isNativePlatform()) {
  // Use native APIs
  await LocalNotifications.requestPermissions()
} else {
  // Web fallback
  console.log('Notifications not available on web')
}
```

## Linting & Formatting

The project uses **StandardJS** via ESLint configuration:
```json
{
  "eslintConfig": {
    "extends": "node_modules/standard/eslintrc.json"
  }
}
```

### Key StandardJS Rules:
- 2-space indentation
- No semicolons (except where necessary)
- Single quotes for strings
- Trailing commas in multiline objects/arrays
- Space after function names: `function name () {`

### Running Lint:
```bash
# Check with StandardJS
npx standard

# Fix automatically
npx standard --fix
```

## Git Commit Guidelines

- Use conventional commit messages
- Reference issues/tickets when applicable
- Keep commits focused and atomic
- Test changes before committing

Example:
```
feat(timer): add vibration feedback on cycle completion
fix(notifications): handle permission denied gracefully
docs(readme): update installation instructions
```

## Performance Considerations

1. **Bundle Size**: Keep dependencies minimal; use Quasar components
2. **Mobile Performance**: Optimize animations and avoid blocking UI thread
3. **Memory**: Clean up intervals, event listeners, and subscriptions
4. **Battery**: Be mindful of background processes and notifications

## Testing Strategy (To Be Implemented)

When adding tests:
1. Unit tests for composables and services
2. Component tests for UI components
3. E2E tests for critical user flows
4. Mock Capacitor APIs for testing

## Additional Resources

- [Quasar Framework Documentation](https://quasar.dev/)
- [Vue 3 Documentation](https://vuejs.org/guide/introduction)
- [Capacitor Documentation](https://capacitorjs.com/)
- [How to use Capacitor with Quasar] (https://quasar.dev/quasar-cli-vite/developing-capacitor-apps/introduction)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

*Last Updated: February 9, 2026*
