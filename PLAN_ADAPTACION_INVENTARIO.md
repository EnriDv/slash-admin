# 📋 Plan de Adaptación: Slash-Admin → Sistema de Inventario

## 🎯 Resumen Ejecutivo

Tu plantilla **slash-admin** es muy sólida profesionalmente. Es una admin dashboard completa con autenticación, temas, i18n, etc. **Casi todo lo que necesitas ya está aquí**. Solo hay que:

- **MANTENER**: 70% de la arquitectura (componentes, API client, estado global, UI, auth)
- **MODIFICAR**: Rutas, servicios API y páginas específicas (~20%)
- **QUITAR**: Demos y documentación de ejemplo (~10%)

---

## 📦 LO QUE MANTENER (ARQUITECTURA BASE)

### ✅ Mantener para la Semana 1 (CRÍTICO)

#### 1. **Sistema de Componentes UI** (`src/components/`)
```
components/
├── animate/          ✅ MANTENER (transiciones profesionales)
├── auth/             ✅ MANTENER (guard y hooks)
├── chart/            ✅ MANTENER (ApexCharts integrado)
├── loading/          ✅ MANTENER (progress bar global)
├── toast/            ✅ MANTENER (notificaciones Sonner)
├── ui/               ✅ MANTENER (todos los componentes shadcn/ui)
└── icon/             ✅ MANTENER (Iconify integrado)
```

**Por qué**: Ya están profesionales, responsive y accesibles.

#### 2. **API Client** (`src/api/apiClient.ts`)
```typescript
// ✅ MANTENER COMO ESTÁ
- Axios preconfigurado
- Interceptores (auth, errores)
- Manejo de Result<T> genérico
- Toast automático de errores
```

#### 3. **Gestión de Estado Global** (`src/store/`)
```
store/
├── userStore.ts      ✅ MANTENER (pero sin lógica de login)
└── settingStore.ts   ✅ MANTENER (tema, idioma)
```

**Necesitarás agregar**:
- `companyStore.ts` - Empresa activa (NUEVA)
- `warehouseStore.ts` - Almacén activo (NUEVA)

#### 4. **Sistema de Rutas y Layout** (`src/routes/`, `src/layouts/`)
```
✅ MANTENER:
- Router structure (React Router)
- Layout sidebar + topbar
- Auth guard
- 404 page

❌ QUITAR:
- Rutas de auth (login/register/forgot-password)
- Rutas de demo (functions, management/users, etc)
```

#### 5. **Configuración Global** (`src/global-config.ts`, `tsconfig.json`)
```
✅ MANTENER: Variables de ambiente, baseURL API
```

---

## 🔄 LO QUE MODIFICAR

### 1. **Servicios API** (`src/api/services/`)

**REEMPLAZAR completamente**:
```
❌ demoService.ts       → ❌ ELIMINAR
❌ menuService.ts        → ❌ ELIMINAR
❌ userService.ts        → ✏️ MODIFICAR (solo login, no logout)

✅ CREAR NUEVOS:
├── companyService.ts       (GET /api/Company, /api/Company/{id})
├── inventoryService.ts     (GET dashboard, stock, kardex, POST adjust)
├── productService.ts       (GET products, search, import)
└── warehouseService.ts     (GET warehouses)
```

### 2. **Páginas** (`src/pages/`)

**REEMPLAZAR**:
```
❌ /pages/dashboard/analysis/    (ELIMINAR - es demo)
❌ /pages/dashboard/workbench/   (ELIMINAR - es demo)
❌ /pages/functions/             (ELIMINAR - todo es demo)
❌ /pages/management/            (ELIMINAR - todo es demo)
❌ /pages/menu-level/            (ELIMINAR - es demo)
❌ /pages/sys/                   (ELIMINAR - es demo)

✅ CREAR NUEVAS CARPETAS:
inventory/
├── company-selector/
│   └── index.tsx              (Selector empresa activa - para navbar)
├── dashboard/
│   └── index.tsx              (KPIs: total productos, stock, alertas)
├── products/
│   └── index.tsx              (Listado de productos por empresa)
├── stock/
│   ├── by-product.tsx         (Stock por producto - US-05)
│   └── by-warehouse.tsx       (Stock por almacén - US-06)
├── adjustments/
│   └── index.tsx              (Registrar ajustes - US-07)
└── kardex/
    └── index.tsx              (Historial movimientos - US-08)
```

### 3. **Tipos** (`src/types/`)

**AGREGAR**:
```typescript
// src/types/entity.ts - AGREGAR ESTOS
export interface Company {
  id: string;
  name: string;
  code: string;
  status: 'active' | 'inactive';
}

export interface Product {
  id: string;
  code: string;
  name: string;
  category: string;
  unit: string;
  status: 'active' | 'inactive';
}

export interface Warehouse {
  id: string;
  companyId: string;
  name: string;
  code: string;
}

export interface Stock {
  productId: string;
  warehouseId?: string;
  quantity: number;
  lastUpdated: string;
}

export interface StockAdjustment {
  productId: string;
  warehouseId?: string;
  quantity: number;
  reason: string;
  date: string;
}

export interface KardexEntry {
  id: string;
  productId: string;
  type: 'entrada' | 'salida' | 'ajuste';
  quantity: number;
  reason: string;
  date: string;
  warehouse?: string;
}

export interface InventoryDashboard {
  totalProducts: number;
  totalStock: number;
  lowStockAlerts: number;
  lastUpdated: string;
}
```

---

## 🗑️ LO QUE ELIMINAR

### ❌ Carpetas Completas a Eliminar:

```
src/
├── _mock/              ❌ Todo (MSW para demostraciones)
├── pages/
│   ├── components/     ❌ (Ejemplos de componentes)
│   ├── dashboard/analysis/      ❌ (Demo)
│   ├── dashboard/workbench/     ❌ (Demo)
│   ├── functions/      ❌ (Todas las demostraciones)
│   ├── management/     ❌ (CRUD de usuarios - demo)
│   ├── menu-level/     ❌ (Ejemplo de menús multinivel)
│   └── sys/            ❌ (Página de sistema - demo)
├── routes/sections/main.tsx    ❌ (Rutas de demo)
└── components/
    ├── code/           ❌ (Demostración de código)
    ├── editor/         ❌ (Editor de características demo)
    ├── locale-picker/  ✏️ (Mantener pero restylear)
    └── upload/         ❌ (Componente demo descartado)
```

---

## 📊 ESTRUCTURA RECOMENDADA POST-ADAPTACIÓN

```
src/
├── _mock/              ❌ ELIMINAR
├── api/
│   └── services/
│       ├── companyService.ts        ✅ NUEVO
│       ├── inventoryService.ts      ✅ NUEVO
│       ├── productService.ts        ✅ NUEVO
│       ├── warehouseService.ts      ✅ NUEVO
│       └── userService.ts           ✏️ Mínimo (solo auth)
├── components/
│   ├── animate/                     ✅ MANTENER
│   ├── auth/                        ✅ MANTENER (con guard)
│   ├── chart/                       ✅ MANTENER
│   ├── icon/                        ✅ MANTENER
│   ├── loading/                     ✅ MANTENER
│   ├── toast/                       ✅ MANTENER
│   ├── ui/                          ✅ MANTENER
│   ├── inventory/                   ✅ NUEVO (componentes específicos)
│   │   ├── company-select.tsx
│   │   ├── stock-table.tsx
│   │   ├── kardex-table.tsx
│   │   └── adjustment-form.tsx
│   └── [ELIMINAR: code/, editor/, locale-picker/, upload/]
├── hooks/
│   ├── use-copy-to-clipboard.ts     ✅ MANTENER
│   ├── use-media-query.ts           ✅ MANTENER
│   └── [AGREGAR: use-company.ts, use-inventory.ts]
├── layouts/
│   ├── dashboard/                   ✅ MANTENER (pero actualizar nav)
│   └── [ELIMINAR: simple/]
├── pages/
│   └── inventory/                   ✅ NUEVO
│       ├── dashboard/
│       ├── products/
│       ├── stock/
│       ├── adjustments/
│       └── kardex/
│       └── [ELIMINAR: todo lo demás]
├── routes/
│   └── sections/
│       ├── dashboard.tsx            ✏️ ACTUALIZAR (solo rutas de inventario)
│       ├── auth.tsx                 ✅ MANTENER
│       ├── index.tsx                ✅ MANTENER
│       └── [ELIMINAR: main.tsx]
├── store/
│   ├── userStore.ts                 ✅ MANTENER (sin logout)
│   ├── settingStore.ts              ✅ MANTENER
│   ├── companyStore.ts              ✅ NUEVO
│   └── warehouseStore.ts            ✅ NUEVO (opcional)
├── theme/                           ✅ MANTENER
├── types/
│   ├── api.ts                       ✅ MANTENER
│   ├── entity.ts                    ✏️ ACTUALIZAR (nuevas entidades)
│   ├── enum.ts                      ✏️ ACTUALIZAR
│   └── router.ts                    ✅ MANTENER
├── ui/                              ✅ MANTENER
├── utils/                           ✅ MANTENER
├── locales/                         ✅ MANTENER
├── App.tsx                          ✅ MANTENER
└── main.tsx                         ✅ MANTENER
```

---

## 🎯 PLAN DE IMPLEMENTACIÓN SEMANA 1

### Fase 1: Limpieza (2-3 horas)

1. **Eliminar carpetas demo**:
   ```bash
   # Eliminar estas carpetas:
   src/_mock/
   src/pages/dashboard/analysis/
   src/pages/dashboard/workbench/
   src/pages/functions/
   src/pages/management/
   src/pages/menu-level/
   src/pages/sys/
   src/components/code/
   src/components/editor/
   src/components/upload/
   ```

2. **Limpiar rutas**:
   - Eliminar `src/routes/sections/main.tsx` (rutas de demo)
   - Actualizar `src/routes/sections/dashboard.tsx` (solo inventario)

3. **Simplificar mocks**:
   - Desactivar MSW o eliminarlo de `main.tsx`

### Fase 2: Crear Servicios API (3-4 horas)

```typescript
// src/api/services/companyService.ts
export const getCompanies = async () => 
  api.get<Company[]>({ url: '/api/Company' });

export const getCompanyById = async (id: string) =>
  api.get<Company>({ url: `/api/Company/${id}` });

// src/api/services/inventoryService.ts
export const getDashboard = async (companyId: string) =>
  api.get<InventoryDashboard>({ 
    url: `/api/Inventory/company/${companyId}/dashboard` 
  });

export const getStockByWarehouse = async (companyId: string, warehouseId: string) =>
  api.get<Stock[]>({ 
    url: `/api/Inventory/company/${companyId}/warehouse/${warehouseId}/stock` 
  });

export const adjustStock = async (companyId: string, data: StockAdjustment) =>
  api.post({ 
    url: `/api/Inventory/company/${companyId}/adjust`,
    data 
  });

export const getKardex = async (productId: string) =>
  api.get<KardexEntry[]>({ 
    url: `/api/Inventory/product/${productId}/kardex` 
  });

// src/api/services/productService.ts
export const getProducts = async (companyId: string) =>
  api.get<Product[]>({ 
    url: `/api/Product/company/${companyId}` 
  });

export const searchProducts = async (companyId: string, query: string) =>
  api.get<Product[]>({ 
    url: `/api/Product/company/${companyId}/search?q=${query}` 
  });

// src/api/services/warehouseService.ts
export const getWarehouses = async (companyId: string) =>
  api.get<Warehouse[]>({ 
    url: `/api/Warehouse/company/${companyId}` 
  });
```

### Fase 3: Crear Stores (Zustand) (2 horas)

```typescript
// src/store/companyStore.ts
export const useCompanyStore = create<CompanyStore>()(
  persist((set) => ({
    activeCompany: null,
    companies: [],
    actions: {
      setActiveCompany: (company) => set({ activeCompany: company }),
      setCompanies: (companies) => set({ companies }),
    },
  }))
);

// src/store/warehouseStore.ts (opcional para Semana 1)
export const useWarehouseStore = create<WarehouseStore>()(
  persist((set) => ({
    activeWarehouse: null,
    warehouses: [],
    actions: {
      setActiveWarehouse: (warehouse) => set({ activeWarehouse: warehouse }),
      setWarehouses: (warehouses) => set({ warehouses }),
    },
  }))
);
```

### Fase 4: Crear Páginas Core (6-8 horas)

1. **Selector de Empresa** (US-01)
   - Componente en navbar
   - Carga lista de empresas al montar
   - Guarda en companyStore

2. **Dashboard** (US-02)
   - Muestra KPIs: total productos, stock, alertas
   - Chart simple de tendencia
   - Refetch cada 5 min

3. **Listado Productos** (US-04)
   - Tabla con columnas: código, nombre, categoría, unidad, estado
   - Búsqueda/filtro
   - Paginación

4. **Stock por Producto** (US-05)
   - Tabla interactiva
   - Total en stock
   - Link a detalles

5. **Stock por Almacén** (US-06)
   - Selector de almacén
   - Tabla stock por almacén
   - Chart de distribución

6. **Ajustes de Stock** (US-07)
   - Formulario con: producto, cantidad, motivo
   - Validación
   - Submit registra en kardex

7. **Kardex** (US-08)
   - Tabla historial
   - Filtros: fecha, tipo movimiento
   - Búsqueda por producto

---

## 🔌 COMPONENTES REUTILIZABLES A CREAR

```typescript
// src/components/inventory/
├── company-select.tsx         // Dropdown empresa
├── stock-table.tsx            // Tabla genérica de stock
├── kardex-table.tsx           // Tabla historial
├── adjustment-form.tsx        // Formulario ajustes
└── dashboard-card.tsx         // Card de KPI
```

---

## 📋 CHECKLIST DE TAREAS (en orden)

- [ ] **ELIMINAR**: Carpetas demo obsoletas
- [ ] **CREAR**: Tipos en `src/types/entity.ts`
- [ ] **CREAR**: Servicios API (4 archivos)
- [ ] **CREAR**: Stores (companyStore, warehouseStore)
- [ ] **CREAR**: Componentes inventory (5 componentes)
- [ ] **CREAR**: Página inventory/dashboard
- [ ] **CREAR**: Página inventory/products
- [ ] **CREAR**: Página inventory/stock/by-product
- [ ] **CREAR**: Página inventory/stock/by-warehouse
- [ ] **CREAR**: Página inventory/adjustments
- [ ] **CREAR**: Página inventory/kardex
- [ ] **ACTUALIZAR**: Rutas (dashboard.tsx)
- [ ] **ACTUALIZAR**: Layout navbar (agregar selector empresa)
- [ ] **TEST**: Conexión a API en localhost:7057

---

## 💡 RECOMENDACIONES CLAVE

### ✅ Lo Que Funciona Bien
1. **API Client** - Mantenlo, es robusto
2. **UI/Components** - Ya son profesionales y responsive
3. **Store pattern (Zustand)** - Perfecto para estado
4. **react-query** - Usa para cachear datos de API
5. **TypeScript** - Aprovechar tipado fuerte

### ⚠️ Lo Que Necesita Cuidado
1. **Llamadas API repetidas** - Configura `useQuery` con `staleTime` adecuado
2. **Refetch automático** - Dashboard debe refrescar datos periódicamente
3. **Validación de permisos** - Asume que el usuario logueado es válido
4. **Paginación** - Implementa para listados grandes

### 🎨 Color & Componentes Listos
- Tailwind + shadcn/ui ya están integrados
- Temas (light/dark) funciona
- i18n listo para traducción
- ApexCharts para gráficos

---

## ⏱️ TIEMPO ESTIMADO

| Tarea | Horas | Prioridad |
|-------|-------|-----------|
| Limpieza de código | 2 | 🔴 Alta |
| Servicios API | 3 | 🔴 Alta |
| Stores (Zustand) | 2 | 🔴 Alta |
| Tipos TypeScript | 1 | 🔴 Alta |
| Dashboard | 2 | 🔴 Alta |
| Selector Empresa | 1 | 🔴 Alta |
| Productos | 3 | 🔴 Alta |
| Stock (2 vistas) | 4 | 🔴 Alta |
| Ajustes | 3 | 🔴 Alta |
| Kardex | 2 | 🔴 Alta |
| **TOTAL** | **27 horas** | - |

**Realista para una persona**: 3-4 días de trabajo intenso, o 1 semana a ritmo normal.

---

## 📝 NEXT STEPS

¿Quieres que comencemos por:

1. **Limpieza** - Eliminar todo el código demo
2. **Servicios** - Crear conexiones a API
3. **Tipos** - Definir entidades TypeScript
4. **Dashboard** - Primer componente visual

**¿Cuál prefieres que hagamos primero?**
