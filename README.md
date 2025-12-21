# 🍽️ Qamarero - Divide la Cuenta sin Conflictos

<div align="center">
  <img src="public/logo.svg" alt="Qamarero Logo" width="120" />
  
  ### La app que resuelve el momento más incómodo de cada cena
  
  [![React](https://img.shields.io/badge/React-19.1.2-blue.svg)](https://reactjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue.svg)](https://www.typescriptlang.org/)
  [![Vite](https://img.shields.io/badge/Vite-7.3-purple.svg)](https://vitejs.dev/)
  [![Tests](https://img.shields.io/badge/Tests-Playwright%20%2B%20Vitest-green.svg)](https://playwright.dev/)
</div>

---

## 🎯 El Problema

Has terminado de cenar con amigos. La comida fue excelente, las conversaciones geniales. Pero entonces llega **ese momento**: la cuenta.

- _"¿Quién pidió el jamón ibérico?"_
- _"Yo solo tomé ensalada, ¿por qué tengo que pagar lo mismo?"_
- _"¿Dividimos las bebidas entre todos o cada uno paga lo suyo?"_
- _"Alguien que sepa matemáticas que calcule esto..."_

**10 minutos después**, con una calculadora compartida en pantalla, notas de papel garabateadas y el camarero esperando pacientemente, finalmente logras dividir la cuenta. Pero el ambiente ya se enfrió.

### La Realidad de los Camareros

Desde el lado del servicio, este caos se multiplica por cada mesa. Los camareros tienen que:

- Esperar mientras los clientes hacen cálculos eternos
- Responder "¿cuánto lleva cada uno?" mil veces
- Ver cómo se forma una cola en caja por una mesa indecisa
- Perder tiempo valioso que podrían usar atendiendo otras mesas

**Qamarero** nace para eliminar este problema de raíz.

---

## ✨ La Solución

Una aplicación web progresiva que permite a camareros y comensales dividir cuentas de tres formas distintas, con precisión matemática y sin fricciones.

### 📱 El Flujo Completo

#### 1️⃣ Vista General de la Cuenta

El camarero ve la orden completa con todos los items de la mesa.

![Vista General](.playwright-mcp/screenshots/01-overview.png)

#### 2️⃣ Selección del Método de Pago

Tres opciones claras según la situación:

![Selector de Método](.playwright-mcp/screenshots/02-method-selector.png)

#### 3️⃣ División Individual: Definir Comensales

Indica cuántas personas hay en la mesa con selección rápida.

![Conteo de Invitados](.playwright-mcp/screenshots/03-guest-count.png)

#### 4️⃣ Asignación Inteligente de Productos

Asigna cada producto a quien lo consumió. Funcionalidad destacada:

- **Compartir items**: ¿Compartieron la pizza? El sistema divide automáticamente el costo en partes iguales o proporcionales
- **Control de cantidades**: Productos con múltiples unidades se pueden asignar individualmente
- **Validación en tiempo real**: Alerta si quedan productos sin asignar

**Vista Desktop:**
![Asignación de Productos](.playwright-mcp/screenshots/04-split-individual-empty.png)

**Vista Móvil (iPhone):**

El diseño se adapta perfectamente a móviles con un menú de comensales **sticky** que permanece visible al scrollear:

<table>
<tr>
<td width="50%">
<img src=".playwright-mcp/screenshots/mobile-01-split-individual-top.png" alt="Vista inicial móvil" />
<p align="center"><em>Vista inicial - Menú de comensales en la parte superior</em></p>
</td>
<td width="50%">
<img src=".playwright-mcp/screenshots/mobile-04-split-individual-current-view.png" alt="Vista scrolleada móvil" />
<p align="center"><em>Al scrollear - El menú permanece sticky (fijo)</em></p>
</td>
</tr>
</table>

**Resumen Final (Móvil):**

Una vez asignados todos los productos, el resumen muestra el desglose completo de cada comensal con indicador visual de pago completado:

<div align="center">
  <img src=".playwright-mcp/screenshots/mobile-06-summary-completed.png" alt="Resumen completado móvil" width="440" />
  <p><em>Resumen con todos los pagos marcados - Desglose detallado por comensal</em></p>
</div>

#### 5️⃣ División Equitativa

Para grupos que prefieren dividir todo por igual, cálculo instantáneo.

![División Equitativa](.playwright-mcp/screenshots/06-split-equal.png)

#### 6️⃣ Resumen y Seguimiento de Pagos

- Vista clara del total de cada comensal
- Sistema de checkboxes para marcar quién ya pagó
- Validación: no puedes cerrar la mesa hasta que todos hayan pagado
- Botones de "Marcar todos" / "Desmarcar todos" para agilizar

![Resumen del Pago](.playwright-mcp/screenshots/07-summary.png)

![Todos Pagados](.playwright-mcp/screenshots/08-summary-paid.png)

#### 7️⃣ Confirmación de Cierre

Diálogo de seguridad antes de cerrar la mesa definitivamente.

![Confirmación](.playwright-mcp/screenshots/09-confirm-dialog.png)

#### 8️⃣ Mesa Cerrada

Feedback claro de que el proceso finalizó correctamente.

![Completado](.playwright-mcp/screenshots/10-complete.png)

---

## 🚀 Cómo Empezar

### Prerrequisitos

- **Node.js** 18 o superior
- **npm** 9 o superior

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/alvaroo278/prueba-qamarero.git
cd prueba-qamarero

# Instalar dependencias
npm install
```

### Desarrollo

```bash
# Iniciar servidor de desarrollo
npm run dev

# La aplicación estará disponible en http://localhost:5173
```

### Build de Producción

```bash
# Compilar para producción
npm run build

# Previsualizar el build
npm run preview
```

---

## 🧪 Testing

El proyecto cuenta con dos niveles de testing:

### Tests Unitarios (Vitest)

```bash
# Ejecutar tests unitarios
npm test

# Ejecutar con interfaz visual
npm run test:ui

# Generar reporte de cobertura
npm run test:coverage
```

Los tests unitarios cubren:

- ✅ Cálculos de división de cuenta
- ✅ Asignación de items a comensales
- ✅ Validaciones de datos
- ✅ Funciones de utilidad

### Tests End-to-End (Playwright)

```bash
# Ejecutar tests e2e
npm run test:e2e

# Ejecutar con interfaz visual
npm run test:e2e:ui

# Ver reporte de resultados
npm run test:e2e:report
```

Los tests e2e cubren:

- ✅ Flujo completo de pago único
- ✅ Flujo completo de división equitativa
- ✅ Flujo completo de división individual
- ✅ Navegación y casos edge

---

## 📖 Historia del Desarrollo

### Evolución del Proyecto

Este proyecto fue construido de forma iterativa, tomando decisiones conscientes en cada paso. Aquí está la historia:

#### **Commit 1: First Upload** (hace 2 días)

_Fundación del proyecto_

Se estableció la base tecnológica y los componentes fundamentales:

- Stack inicial: **React 19 + TypeScript + Vite**
- Implementación de los 3 métodos de pago desde el día 1
- UI Components con **Tailwind CSS** y **shadcn/ui**
- Hooks personalizados para lógica de negocio compleja:
  - `useItemAssignments`: Gestión de asignación de productos
  - `usePeopleManagement`: Control de comensales
  - `useAppNavigation`: Navegación condicional basada en estado

**Decisión clave**: Empezar con TypeScript desde el inicio para prevenir errores en cálculos monetarios.

#### **Commit 2: Fix Minor Issues** (hace 2 días)

_Optimización de código_

Limpieza de linter warnings y mejoras en el hook `useFooterHeight`.

**Aprendizaje**: Los detalles importan, especialmente en espaciado UI para móviles.

#### **Commit 3-4: Add React Router + Zustand** (hace 18 horas)

_Arquitectura de estado escalable_

Un cambio fundamental en la arquitectura:

**Antes**: Todo el estado en `useLocalStorage` hooks individuales

```typescript
// Approach antiguo - Frágil y difícil de sincronizar
const [people, setPeople] = useLocalStorage("people", []);
const [assignments, setAssignments] = useLocalStorage("assignments", []);
```

**Después**: Estado centralizado con Zustand + persistencia

```typescript
// Approach nuevo - Centralizado y persistente
const useAppStore = create(
  persist(
    (set) => ({
      people: [],
      assignments: [],
      selectedMethod: null,
      // ... acciones
    }),
    { name: "qamarero-app-state" }
  )
);
```

**Por qué este cambio fue crucial**:

1. **Persistencia automática**: El usuario puede refrescar sin perder datos
2. **Sincronización**: Todos los componentes ven el mismo estado
3. **Navegación inteligente**: React Router permite flujos condicionales
4. **Separación de concerns**: La lógica de estado sale de los componentes

#### **Commit 5: Add Tooltip + Payment Tracking** (hace 17 horas)

_Mejoras de UX y testing_

Se agregaron dos funcionalidades críticas:

**1. Sistema de seguimiento de pagos**

```typescript
// Nuevo en el store
paidStatus: Record<string, boolean>
togglePaidStatus: (personId: string) => void
markAllAsPaid: (personIds: string[]) => void
```

Permite al camarero marcar quién ya pagó antes de cerrar la mesa.

**2. Testing Infrastructure**

- **Vitest**: 513 líneas de tests de cálculos críticos
- **Playwright**: Tests e2e de todos los flujos
- Configuración de coverage

**Decisión técnica**: Tests antes de features complejas. Los cálculos monetarios no pueden fallar.

#### **Commit 6: Refactor Persona → Comensal** (hace 15 horas)

_Terminología correcta_

Cambio de "Persona" a "Comensal" en todo el código. Parece menor, pero:

- Mejor dominio del problema (lenguaje de restauración)
- Más profesional para presentar
- Consistencia en español/inglés

#### **Commit 7: ShareItemDialog Component** (entre commits 5-6)

_Feature más compleja_

Implementación del diálogo para **compartir items entre comensales**:

- División proporcional automática
- Cálculo de fracciones (ej: 0.75 unidades = 25% del costo)
- Selección múltiple de comensales
- Validación de cantidades disponibles

Esta fue la feature más desafiante porque requiere:

- Matemáticas precisas (Decimal.js para evitar errores de punto flotante)
- UX clara (mostrar "25% del total" en lugar de números complejos)
- Estado complejo (cantidades fraccionadas)

#### **Commit 8-10: UI Refinements** (hace 13 minutos)

_Polish final_

- Mejora en la página de selección de invitados
- Optimización de la lógica de gestión de personas
- Limpieza de imports y código muerto
- Refinamiento de textos UI

---

## 🏗️ Arquitectura

### Diagrama de Componentes

```
┌─────────────────────────────────────────────────────────────────┐
│                         QAMARERO APP                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │                    REACT ROUTER                           │ │
│  │  (Navegación entre páginas con estado persistente)        │ │
│  └───────────────────────────────────────────────────────────┘ │
│                           │                                     │
│                           ▼                                     │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │                   ZUSTAND STORE                           │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │  State Global:                                      │ │ │
│  │  │  • selectedMethod: PaymentMethod | null            │ │ │
│  │  │  • people: Comensal[]                              │ │ │
│  │  │  • assignments: ItemAssignment[]                   │ │ │
│  │  │  • numberOfPeople: number                          │ │ │
│  │  │  • paidStatus: Record<string, boolean>             │ │ │
│  │  └─────────────────────────────────────────────────────┘ │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │  Persistencia con localStorage                      │ │ │
│  │  └─────────────────────────────────────────────────────┘ │ │
│  └───────────────────────────────────────────────────────────┘ │
│                           │                                     │
│           ┌───────────────┼───────────────┐                    │
│           ▼               ▼               ▼                    │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐          │
│  │   PÁGINAS    │ │  COMPONENTES │ │    HOOKS     │          │
│  ├──────────────┤ ├──────────────┤ ├──────────────┤          │
│  │ • Overview   │ │ • TableOver  │ │ • useItem    │          │
│  │   Page       │ │   view       │ │   Assignments│          │
│  │ • MethodSele │ │ • PaymentMe  │ │ • usePeople  │          │
│  │   ctorPage   │ │   thodSelec  │ │   Management │          │
│  │ • GuestCount │ │   tor        │ │ • useAppNavi │          │
│  │   Page       │ │ • SplitEqual │ │   gation     │          │
│  │ • SplitIndiv │ │   ly         │ │ • useFooter  │          │
│  │   idualPage  │ │ • SplitByPer │ │   Height     │          │
│  │ • SplitEqual │ │   son        │ └──────────────┘          │
│  │   Page       │ │ • SummaryVie │                            │
│  │ • SummaryPa  │ │   w          │                            │
│  │   ge         │ │ • CompleteSc │                            │
│  │ • CompletePa │ │   reen       │                            │
│  │   ge         │ └──────────────┘                            │
│  └──────────────┘                                              │
│           │                                                     │
│           ▼                                                     │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │                  CALCULATIONS LIB                         │ │
│  │  (Lógica de negocio pura con Decimal.js)                 │ │
│  │  • calculateOrderTotal()                                  │ │
│  │  • calculateSplitEqually()                                │ │
│  │  • calculatePersonTotals()                                │ │
│  │  • getUnassignedItems()                                   │ │
│  │  • canCloseTable()                                        │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

                            ▼

        ┌───────────────────────────────────┐
        │        TESTING LAYERS             │
        ├───────────────────────────────────┤
        │  • Vitest (Unit Tests)            │
        │    - Tests de calculations.ts     │
        │    - 513 líneas de coverage       │
        │                                   │
        │  • Playwright (E2E Tests)         │
        │    - Flujos completos             │
        │    - Tests de navegación          │
        │    - Screenshots on failure       │
        └───────────────────────────────────┘
```

### Separación de Concerns

El proyecto sigue una arquitectura clara con separación de responsabilidades:

#### **1. Capa de Presentación** (`/src/pages` + `/src/components`)

- **Responsabilidad**: Renderizar UI y manejar interacciones del usuario
- **No contiene**: Lógica de negocio ni cálculos
- **Ejemplo**: `SummaryPage` solo muestra datos, no calcula totales

#### **2. Capa de Estado** (`/src/store`)

- **Responsabilidad**: Gestión del estado global de la aplicación
- **Patrón**: Single source of truth con Zustand
- **Persistencia**: Automática con middleware de Zustand
- **Ventaja**: Estado sincronizado en toda la app, sobrevive a refreshes

#### **3. Capa de Lógica** (`/src/hooks` + `/src/lib`)

- **Responsabilidad**: Lógica de negocio reutilizable
- **Hooks personalizados**: Encapsulan comportamientos complejos
  - `useItemAssignments`: 187 líneas de lógica de asignación
  - `usePeopleManagement`: Gestión CRUD de comensales
  - `useAppNavigation`: Rutas dinámicas según método de pago
- **Funciones puras**: Cálculos matemáticos sin side effects
  ```typescript
  // Ejemplo: función pura, fácil de testear
  export function calculateOrderTotal(order: Order): number {
    return order.items
      .reduce(
        (sum, item) => sum.plus(new Decimal(item.qty).times(item.unitPrice)),
        new Decimal(0)
      )
      .toNumber();
  }
  ```

#### **4. Capa de Tipos** (`/src/types`)

- **Responsabilidad**: Contratos de datos TypeScript
- **Ventaja**: Prevención de errores en tiempo de compilación
- **Ejemplo**: `ItemAssignment` asegura que cantidad sea number, no string

#### **5. Capa de Testing** (`/src/lib/__tests__` + `/e2e`)

- **Unit tests**: Validan lógica aislada (calculations)
- **E2E tests**: Validan flujos completos de usuario
- **Coverage**: Enfocado en código crítico (cálculos monetarios)

---

## 🎯 Decisiones Técnicas

### ¿Por qué estas tecnologías?

#### **React 19 + TypeScript**

- **React**: Ecosistema maduro, componentes reutilizables
- **TypeScript**: Errores de cálculo atrapados en compile-time
- **Trade-off aceptado**: Complejidad inicial vs bugs en producción

#### **Vite en lugar de Create React App**

- **Velocidad**: HMR instantáneo (< 100ms vs varios segundos)
- **Build size**: Optimizaciones automáticas
- **Developer Experience**: Configuración mínima

#### **Zustand sobre Redux/Context**

```typescript
// Por qué Zustand es perfecto para este proyecto:

// 1. Menos boilerplate
const useStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
}));

// vs Redux: actions, reducers, providers, connect...

// 2. Persistencia built-in
const useStore = create(
  persist(
    (set) => ({
      /* state */
    }),
    { name: "storage-key" }
  )
);

// 3. Performance: solo re-renderiza componentes que usan la parte del estado que cambió
```

#### **Decimal.js para Cálculos Monetarios**

```typescript
// ❌ MALO: JavaScript floating point
0.1 + 0.2 === 0.30000000000000004;

// ✅ BUENO: Decimal.js
new Decimal(0.1).plus(0.2).equals(0.3); // true
```

**Justificación**: En aplicaciones monetarias, errores de redondeo son inaceptables.

#### **Tailwind CSS + shadcn/ui**

- **Tailwind**: Utility-first, no CSS custom a mantener
- **shadcn/ui**: Componentes copiables (no npm dependency), customizables
- **Trade-off**: HTML verbose vs velocidad de desarrollo

#### **Playwright + Vitest**

- **Playwright**: E2E tests confiables, cross-browser
- **Vitest**: Rápido, compatible con Vite, sintaxis Jest
- **Separación**: Unit tests para lógica, E2E para flujos críticos

---

## 🔮 Próximos Pasos

### Visión de Producto

Qamarero está diseñado para escalar. Estas son las próximas iteraciones:

### **🎯 Fase 1: Adopción (MVP Actual)**

✅ División de cuentas básica
✅ 3 métodos de pago
✅ Interfaz móvil-first

### **🎯 Fase 2: Empoderamiento del Comensal (Q1 2025)**

#### **Feature: Código QR por Mesa**

**El Problema**: Actualmente el camarero controla todo. Pero, ¿y si los comensales pudieran autogestionar?

**La Solución**:

```typescript
// Backend añade QR generation
interface Table {
  id: string;
  name: string;
  sessionId: string; // ← UUID único por sesión
  qrCode: string; // ← Data URL del QR
  expiresAt: Date; // ← Expira al cerrar la mesa
}
```

**Flujo propuesto**:

1. **Camarero inicia la sesión**

   - Crea la orden en el sistema
   - Se genera un QR único con el `sessionId`
   - QR se muestra en pantalla o se imprime

2. **Comensales escanean el QR**

   - Cada comensal escanea con su móvil
   - Acceden a una vista personalizada:
     ```
     https://qamarero.app/table/abc-123-xyz?guest=1
     ```
   - Se les asigna un número de comensal automáticamente

3. **Asignación colaborativa**

   - Cada comensal ve la lista de productos
   - Puede marcarse items individuales: _"Yo pedí la pizza"_
   - Puede participar en productos compartidos: _"Compartí el vino con Ana y Carlos"_

4. **Vista en tiempo real para el camarero**

   - Dashboard con estado de asignaciones
   - Alerta cuando todos finalizaron
   - Puede corregir si alguien se equivocó

5. **Pago individual**
   - Cada comensal ve solo su total
   - Puede pagar con su método preferido:
     - Tarjeta (integración Stripe/PayPal)
     - Bizum (España)
     - Efectivo (marca para que el camarero lo registre)

**Arquitectura técnica**:

```
┌──────────────────────────────────────────────────────────────┐
│                    QAMARERO CLOUD                            │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  Frontend (Actual)          ←──┐                            │
│    • React SPA                  │                            │
│    • Vista Camarero             │  WebSocket                 │
│                                 │  (Sincronización           │
│  Frontend (Nuevo)           ←──┤   en tiempo real)          │
│    • Vista Comensal             │                            │
│    • PWA installable            │                            │
│                                 │                            │
│  Backend (Nuevo)            ←──┘                            │
│    • Node.js + Express / Hono                                │
│    • PostgreSQL (persistencia de sesiones)                   │
│    • Redis (cache de sesiones activas)                       │
│    • Socket.io (sincronización real-time)                    │
│                                                              │
│  Payment Gateway                                             │
│    • Stripe Connect                                          │
│    • Bizum API                                               │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

**Beneficios**:

- ⚡ **Velocidad**: No más esperar al camarero para dividir
- 🎯 **Precisión**: Cada quien marca lo que consumió
- 💳 **Pago directo**: No más "¿alguien tiene cambio?"
- 📊 **Analytics**: Restaurante ve qué productos se comparten más

**Desafíos técnicos**:

1. **Sincronización**: Múltiples usuarios editando simultáneamente
   - Solución: Optimistic UI + conflict resolution
2. **Seguridad**: Evitar que alguien modifique la cuenta de otra mesa
   - Solución: Tokens JWT con scope limitado
3. **Offline-first**: ¿Qué pasa si alguien pierde conexión?
   - Solución: Service Workers + sync cuando reconecta

### **🎯 Fase 3: Integración con POS (Q2 2025)**

- API para conectar con sistemas punto de venta
- Importación automática de órdenes
- Exportación de splits para cierre de caja

```typescript
// API Proposal
interface POSIntegration {
  // Webhook que recibe órdenes del POS
  POST /api/orders/webhook

  // Notifica al POS cuando la mesa está cerrada
  POST /api/orders/:orderId/close

  // Exporta splits para conciliación contable
  GET /api/orders/:orderId/splits
}
```

### **🎯 Fase 4: Features Avanzadas (Q3-Q4 2025)**

#### **1. Divisiones híbridas**

- "Ana y yo compartimos todo, pero Luis paga lo suyo"
- Grupos dentro de la mesa

#### **2. Tips inteligentes**

- Calculadora de propina por persona
- Pre-configuración de % típicos (10%, 15%, 20%)

#### **3. Historial y Analytics**

- "¿Cuánto gasto en promedio cuando salgo con este grupo?"
- Estadísticas para el restaurante: tiempo promedio de cierre de mesa

#### **4. Multi-idioma**

- i18n con react-i18next
- Inglés, francés, portugués

#### **5. Accesibilidad (a11y)**

- Screen reader support
- Contraste alto
- Navegación por teclado

#### **6. White-label**

- Restaurantes pueden personalizar la app con su branding
- Subdominio propio: `turestaurante.qamarero.app`

---

## 🛠️ Stack Tecnológico Completo

### Frontend

- **React 19.1.2** - UI Library
- **TypeScript 5.5** - Type Safety
- **Vite 7.3** - Build Tool
- **React Router DOM 7.11** - Routing
- **Zustand 5.0.9** - State Management
- **Tailwind CSS 3.4** - Styling
- **Radix UI** - Headless Components
- **Lucide React** - Icons
- **Decimal.js 10.6** - Precise Calculations

### Testing

- **Vitest 4.0** - Unit Testing
- **Playwright 1.57** - E2E Testing
- **@testing-library/react 16.3** - Component Testing
- **jsdom 27.3** - DOM Simulation

### Dev Tools

- **ESLint 9** - Linting
- **PostCSS 8.4** - CSS Processing
- **Autoprefixer** - CSS Vendor Prefixes

---

## 📝 Scripts Disponibles

```bash
# Desarrollo
npm run dev              # Servidor de desarrollo
npm run build            # Build de producción
npm run preview          # Preview del build
npm run lint             # Ejecutar linter
npm run typecheck        # Validar tipos TypeScript

# Testing
npm test                 # Tests unitarios
npm run test:ui          # Tests con interfaz visual
npm run test:coverage    # Reporte de cobertura
npm run test:e2e         # Tests end-to-end
npm run test:e2e:ui      # E2E con interfaz visual
npm run test:e2e:report  # Ver reporte de E2E
```

---

## 👨‍💻 Autor

**Álvaro Navarro Navarro**

- GitHub: [@alvaroo278](https://github.com/alvaroo278)
- Email: alvaronn99@gmail.com

---

## 📄 Licencia

Este proyecto es privado y está en desarrollo activo.

---

## 🙏 Agradecimientos

- A todos los camareros que inspiraron este proyecto
- A los grupos de amigos que sufren dividiendo cuentas
- A la comunidad open source por las increíbles herramientas

---

<div align="center">
  
  **¿Quieres contribuir o probar Qamarero en tu restaurante?**
  
  [Contáctame](mailto:alvaronn99@gmail.com) | [Reportar Bug](https://github.com/alvaroo278/prueba-qamarero/issues)

---

Hecho con ❤️ y ☕ por Álvaro

</div>
