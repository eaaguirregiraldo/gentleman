## Proyecto de ejemplo: Todo List full stack

Este repositorio contiene un ejemplo de **aplicación Todo List completa** para usar con la herramienta `gentle-ai` y agentes de código (Cursor, Claude Code, etc.).  
El objetivo es mostrar un flujo realista de desarrollo end‑to‑end con:

- **Frontend**: Angular (SPA, TypeScript)
- **Backend**: Python + FastAPI (API REST)
- **Base de datos**: SQLite (embebida, un solo archivo)

Todo lo que se indica en este archivo son **reglas para agentes**: no son requisitos para humanos, pero los agentes deben seguirlos con alta prioridad.

---

## Objetivo funcional de la app

- Gestionar una lista de tareas personales (Todo List) con:
  - Crear tarea
  - Listar tareas
  - Marcar tarea como completada / pendiente
  - Editar título y descripción
  - Eliminar tarea
- Persistir todos los datos en **SQLite**, nunca solo en memoria.
- La app debe ser usable íntegramente desde el **frontend Angular** hablando con el **backend FastAPI**.

---

## Arquitectura general

- **Frontend** (`frontend/`):
  - Framework: Angular estable LTS.
  - SPA con routing mínimo (por ahora se puede usar una sola ruta `/`).
  - Comunicación con backend mediante **HTTP JSON** (no websockets).
  - Uso de servicios Angular (`TodoService`) para acceso a API, no llamadas HTTP directas en componentes.

- **Backend** (`backend/`):
  - Framework: FastAPI.
  - Estructura mínima recomendada:
    - `backend/main.py` – punto de entrada FastAPI.
    - `backend/models.py` – modelos Pydantic/ORM.
    - `backend/db.py` – conexión y funciones de acceso a SQLite.
    - `backend/routers/todos.py` – rutas para recursos de tareas.
  - API REST limpia, versión inicial `/api/v1/todos`.

- **Base de datos**:
  - SQLite a través de librería estándar de Python o SQLAlchemy.
  - Archivo de base de datos dentro de `backend/` (por ejemplo `backend/todos.db`) o en un subdirectorio `backend/data/`.
  - Migraciones no son obligatorias para el ejemplo, pero el esquema debe crearse automáticamente al arrancar el backend si la BD no existe.

---

## Modelo de dominio

Entidad principal: **Todo**.

- Campos mínimos:
  - `id`: entero autoincremental (clave primaria).
  - `title`: string corto obligatorio.
  - `description`: string opcional.
  - `completed`: booleano, por defecto `false`.
  - `created_at`: fecha/hora de creación (UTC).
  - `updated_at`: fecha/hora de última actualización (UTC).

Reglas:

- `title` no puede ser vacío ni solo espacios.
- `description` puede ser vacía.
- `completed` solo puede cambiarse explícitamente por una acción (no mágicamente en otros endpoints).

---

## API esperada (FastAPI)

Base path recomendada: `/api/v1/todos`.

Los agentes deben documentar los endpoints (docstring + tipado) y mantener consistencia en nombres y formatos.

- **GET** `/api/v1/todos`
  - Devuelve lista de todos.
  - Soporte opcional de query params simples (ej. `completed=true|false`).

- **POST** `/api/v1/todos`
  - Crea una nueva tarea.
  - Body JSON mínimo: `{ "title": string, "description"?: string }`.
  - Devuelve la tarea creada incluyendo `id`, `completed`, `created_at`, `updated_at`.

- **GET** `/api/v1/todos/{id}`
  - Devuelve una tarea concreta.
  - Si no existe, responde 404.

- **PUT** `/api/v1/todos/{id}`
  - Actualiza título y/o descripción y/o estado `completed`.
  - Debe actualizar `updated_at`.

- **DELETE** `/api/v1/todos/{id}`
  - Elimina una tarea.
  - Si no existe, responde 404.

Respuesta de error:

- Formato JSON consistente: `{ "detail": "<mensaje>" }`.

---

## Reglas para el frontend Angular

- **Estructura mínima sugerida**:
  - `frontend/` con proyecto generado por Angular CLI.
  - Módulos y componentes:
    - `AppComponent` como raíz.
    - Un `TodoListComponent` que orquesta la lista.
    - Opcional: componentes separados para ítem (`TodoItemComponent`) y formulario (`TodoFormComponent`).
  - `TodoService` encargado de todas las llamadas HTTP al backend.

- **Flujo principal**:
  - Al cargar la página, obtener todos los todos con `GET /api/v1/todos`.
  - Permitir crear una nueva tarea desde el formulario (con validación mínima de título).
  - Permitir marcar/desmarcar completado sin recargar toda la página (actualizar estado local después de respuesta OK).
  - Permitir editar título/description (puede ser en modal, inline o nuevo formulario).
  - Permitir eliminar y actualizar la lista local sin recargar por completo.

- **Convenciones**:
  - Usar **TypeScript estricto**.
  - Definir una interfaz `Todo` en el frontend que refleje el modelo de la API.
  - Manejar errores de red mostrando mensajes discretos al usuario (no dejar la app en estado inconsistente).

---

## Reglas de calidad y estilo

- Mantener el código **tipado y documentado** donde aporte claridad (especialmente en el backend y servicios de Angular).
- Evitar duplicación innecesaria de lógica entre frontend y backend.
- Nombres claros en inglés para código (`Todo`, `TodoService`, `TodoRepository`, etc.), aunque la documentación de este archivo esté en español.
- No introducir librerías pesadas salvo que sean claramente necesarias para Angular/FastAPI/SQLite.

## Estilos del Frontend (Tailwind CSS v3 + Shadcn/UI Variables)

**IMPORTANTE:** Para garantizar consistencia visual con el tema "notebook" de tweakcn, se debe usar **Tailwind CSS v3.4.19**. Tailwind CSS v4 no es compatible con la integración nativa de Angular.

### 1. Estructura de Archivos Necesaria

#### `src/index.html`
Agregar importación de fuente de Google Fonts:
```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Todo List Dashboard</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/x-icon" href="favicon.ico">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Architects+Daughter&display=swap" rel="stylesheet">
</head>
<body>
  <app-root></app-root>
</body>
</html>
```

#### `src/styles.css`
Copiar exactamente este bloque. Incluye definiciones de variables CSS (tema claro/oscuro) y estilos base.
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@custom-variant dark (&:is(.dark *));

:root {
  --background: rgb(249, 249, 249);
  --foreground: rgb(58, 58, 58);
  --card: rgb(255, 255, 255);
  --card-foreground: rgb(58, 58, 58);
  --popover: rgb(255, 255, 255);
  --popover-foreground: rgb(58, 58, 58);
  --primary: rgb(96, 96, 96);
  --primary-foreground: rgb(240, 240, 240);
  --secondary: rgb(222, 222, 222);
  --secondary-foreground: rgb(58, 58, 58);
  --muted: rgb(227, 227, 227);
  --muted-foreground: rgb(80, 80, 80);
  --accent: rgb(243, 234, 200);
  --accent-foreground: rgb(93, 64, 55);
  --destructive: rgb(200, 122, 122);
  --destructive-foreground: rgb(255, 255, 255);
  --border: rgb(116, 114, 114);
  --input: rgb(255, 255, 255);
  --ring: rgb(160, 160, 160);
  --chart-1: rgb(51, 51, 51);
  --chart-2: rgb(85, 85, 85);
  --chart-3: rgb(119, 119, 119);
  --chart-4: rgb(153, 153, 153);
  --chart-5: rgb(187, 187, 187);
  --sidebar: rgb(240, 240, 240);
  --sidebar-foreground: rgb(58, 58, 58);
  --sidebar-primary: rgb(96, 96, 96);
  --sidebar-primary-foreground: rgb(240, 240, 240);
  --sidebar-accent: rgb(243, 234, 200);
  --sidebar-accent-foreground: rgb(93, 64, 55);
  --sidebar-border: rgb(192, 192, 192);
  --sidebar-ring: rgb(160, 160, 160);
  --font-sans: 'Architects Daughter', sans-serif;
  --font-serif: "Times New Roman", Times, serif;
  --font-mono: "Courier New", Courier, monospace;
  --radius: 0.625rem;
  --shadow-x: 1px;
  --shadow-y: 4px;
  --shadow-blur: 5px;
  --shadow-spread: 0px;
  --shadow-opacity: 0.03;
  --shadow-color: #000000;
  --shadow-2xs: 1px 4px 5px 0px hsl(0 0% 0% / 0.01);
  --shadow-xs: 1px 4px 5px 0px hsl(0 0% 0% / 0.01);
  --shadow-sm: 1px 4px 5px 0px hsl(0 0% 0% / 0.03), 1px 1px 2px -1px hsl(0 0% 0% / 0.03);
  --shadow: 1px 4px 5px 0px hsl(0 0% 0% / 0.03), 1px 1px 2px -1px hsl(0 0% 0% / 0.03);
  --shadow-md: 1px 4px 5px 0px hsl(0 0% 0% / 0.03), 1px 2px 4px -1px hsl(0 0% 0% / 0.03);
  --shadow-lg: 1px 4px 5px 0px hsl(0 0% 0% / 0.03), 1px 4px 6px -1px hsl(0 0% 0% / 0.03);
  --shadow-xl: 1px 4px 5px 0px hsl(0 0% 0% / 0.03), 1px 8px 10px -1px hsl(0 0% 0% / 0.03);
  --shadow-2xl: 1px 4px 5px 0px hsl(0 0% 0% / 0.07);
  --tracking-normal: 0.5px;
  --spacing: 0.25rem;
}

.dark {
  --background: rgb(43, 43, 43);
  --foreground: rgb(220, 220, 220);
  --card: rgb(51, 51, 51);
  --card-foreground: rgb(220, 220, 220);
  --popover: rgb(51, 51, 51);
  --popover-foreground: rgb(220, 220, 220);
  --primary: rgb(176, 176, 176);
  --primary-foreground: rgb(43, 43, 43);
  --secondary: rgb(90, 90, 90);
  --secondary-foreground: rgb(192, 192, 192);
  --muted: rgb(69, 69, 69);
  --muted-foreground: rgb(160, 160, 160);
  --accent: rgb(224, 224, 224);
  --accent-foreground: rgb(51, 51, 51);
  --destructive: rgb(217, 175, 175);
  --destructive-foreground: rgb(43, 43, 43);
  --border: rgb(79, 79, 79);
  --input: rgb(51, 51, 51);
  --ring: rgb(192, 192, 192);
  --chart-1: rgb(239, 239, 239);
  --chart-2: rgb(208, 208, 208);
  --chart-3: rgb(176, 176, 176);
  --chart-4: rgb(144, 144, 144);
  --chart-5: rgb(112, 112, 112);
  --sidebar: rgb(33, 33, 33);
  --sidebar-foreground: rgb(220, 220, 220);
  --sidebar-primary: rgb(176, 176, 176);
  --sidebar-primary-foreground: rgb(33, 33, 33);
  --sidebar-accent: rgb(224, 224, 224);
  --sidebar-accent-foreground: rgb(51, 51, 51);
  --sidebar-border: rgb(79, 79, 79);
  --sidebar-ring: rgb(192, 192, 192);
  --font-sans: 'Architects Daughter', sans-serif;
  --font-serif: Georgia, serif;
  --font-mono: "Fira Code", "Courier New", monospace;
  --radius: 0.625rem;
  --shadow-x: 1px;
  --shadow-y: 4px;
  --shadow-blur: 5px;
  --shadow-spread: 0px;
  --shadow-opacity: 0.03;
  --shadow-color: #000000;
  --shadow-2xs: 1px 4px 5px 0px hsl(0 0% 0% / 0.01);
  --shadow-xs: 1px 4px 5px 0px hsl(0 0% 0% / 0.01);
  --shadow-sm: 1px 4px 5px 0px hsl(0 0% 0% / 0.03), 1px 1px 2px -1px hsl(0 0% 0% / 0.03);
  --shadow: 1px 4px 5px 0px hsl(0 0% 0% / 0.03), 1px 1px 2px -1px hsl(0 0% 0% / 0.03);
  --shadow-md: 1px 4px 5px 0px hsl(0 0% 0% / 0.03), 1px 2px 4px -1px hsl(0 0% 0% / 0.03);
  --shadow-lg: 1px 4px 5px 0px hsl(0 0% 0% / 0.03), 1px 4px 6px -1px hsl(0 0% 0% / 0.03);
  --shadow-xl: 1px 4px 5px 0px hsl(0 0% 0% / 0.03), 1px 8px 10px -1px hsl(0 0% 0% / 0.03);
  --shadow-2xl: 1px 4px 5px 0px hsl(0 0% 0% / 0.07);
}

@layer base {
  * {
    @apply border-border;
    outline: none;
  }
  body {
    @apply bg-background text-foreground;
    letter-spacing: var(--tracking-normal);
  }
}
```

#### `tailwind.config.js`
Mapea las clases de Tailwind a las variables CSS definidas arriba.
```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        card: {
          DEFAULT: 'var(--card)',
          foreground: 'var(--card-foreground)',
        },
        popover: {
          DEFAULT: 'var(--popover)',
          foreground: 'var(--popover-foreground)',
        },
        primary: {
          DEFAULT: 'var(--primary)',
          foreground: 'var(--primary-foreground)',
        },
        secondary: {
          DEFAULT: 'var(--secondary)',
          foreground: 'var(--secondary-foreground)',
        },
        muted: {
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted-foreground)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          foreground: 'var(--accent-foreground)',
        },
        destructive: {
          DEFAULT: 'var(--destructive)',
          foreground: 'var(--destructive-foreground)',
        },
        border: 'var(--border)',
        input: 'var(--input)',
        ring: 'var(--ring)',
        chart: {
          1: 'var(--chart-1)',
          2: 'var(--chart-2)',
          3: 'var(--chart-3)',
          4: 'var(--chart-4)',
          5: 'var(--chart-5)',
        },
        sidebar: {
          DEFAULT: 'var(--sidebar)',
          foreground: 'var(--sidebar-foreground)',
          primary: {
            DEFAULT: 'var(--sidebar-primary)',
            foreground: 'var(--sidebar-primary-foreground)',
          },
          accent: {
            DEFAULT: 'var(--sidebar-accent)',
            foreground: 'var(--sidebar-accent-foreground)',
          },
          border: 'var(--sidebar-border)',
          ring: 'var(--sidebar-ring)',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'sans-serif'],
        serif: ['var(--font-serif)', 'serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      boxShadow: {
        '2xs': 'var(--shadow-2xs)',
        xs: 'var(--shadow-xs)',
        sm: 'var(--shadow-sm)',
        DEFAULT: 'var(--shadow)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
        xl: 'var(--shadow-xl)',
        '2xl': 'var(--shadow-2xl)',
      },
      letterSpacing: {
        tighter: 'var(--tracking-tighter)',
        tight: 'var(--tracking-tight)',
        normal: 'var(--tracking-normal)',
        wide: 'var(--tracking-wide)',
        wider: 'var(--tracking-wider)',
        widest: 'var(--tracking-widest)',
      },
    },
  },
  plugins: [],
}
```

#### `postcss.config.js`
```javascript
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

### 2. Instalación y Configuración

Ejecuta estos comandos en la carpeta `frontend/`:

```bash
# 1. Instalar dependencias (Tailwind v3 compatible con Angular)
npm install -D tailwindcss@3.4.19 postcss autoprefixer

# 2. Inicializar configuración (si no existe tailwind.config.js)
npx tailwindcss init

# 3. Crear/Actualizar los archivos de configuración listados arriba
#    - src/index.html
#    - src/styles.css
#    - tailwind.config.js
#    - postcss.config.js

# 4. Iniciar el servidor de desarrollo
npm start
```

### 3. Notas Importantes para Agentes

- **Versiones**: Usar estrictamente **Tailwind CSS v3.4.19**. No usar v4 (incompatible con Angular actualmente).
- **Fuente**: La fuente `Architects Daughter` se carga desde Google Fonts en `index.html`.
- **Variables CSS**: Las variables (`--background`, `--foreground`, etc.) definen los colores y se usan en `tailwind.config.js`.
- **Estructura Layout**: Para un look and feel tipo dashboard (como tweakcn), usar una estructura con `<aside>` (sidebar) y `<main>` (contenido), como se muestra en el ejemplo `todo-list.component.html`.
- **Clases de Tailwind**: Usar clases como `bg-background`, `text-foreground`, `bg-card`, `border-border`, etc., para aplicar los estilos definidos.

### 4. Ejemplo de Componente (HTML)

Para mantener consistencia visual, usar esta estructura base:

```html
<div class="min-h-screen bg-background text-foreground flex">
  <!-- Sidebar -->
  <aside class="w-64 bg-sidebar border-r border-sidebar-border p-4 flex flex-col hidden md:flex">
    <!-- Contenido de sidebar -->
  </aside>

  <!-- Main Content -->
  <main class="flex-1 p-6 md:p-8 overflow-y-auto">
    <!-- Header -->
    <div class="flex items-center justify-between mb-8">
      <h1 class="text-3xl font-bold tracking-tight">Dashboard</h1>
      <!-- Actions -->
    </div>

    <!-- Content Grid -->
    <div class="grid gap-6 md:grid-cols-3">
       <!-- Formulario / Lista -->
    </div>
  </main>
</div>
```

---

## Comandos esperados (para agentes)

> Nota: Estos comandos son orientativos para que los agentes sepan qué tipo de tareas ejecutar.  
> Los agentes deben ajustarlos según la estructura final generada (por ejemplo, nombres de paquetes o entornos virtuales).

- **Instalación frontend** (dentro de `frontend/`):
  - `npm install` o `pnpm install` según el gestor elegido.
  - `npm run build` para compilar.
  - `npm run test` para tests de unidad si se implementan.

- **Backend** (dentro de `backend/`):
  - Crear entorno virtual (si procede) y `pip install -r requirements.txt`.
  - Ejecutar servidor de desarrollo:
    - `uvicorn backend.main:app --reload` (ajustar import según estructura final).
  - Tests:
    - `pytest` en `backend/tests/` cuando existan.

- **Base de datos**:
  - La aplicación debe crear automáticamente la tabla de todos si no existe al arrancar el backend.

---

## Testing y validación

- El agente debe:
  - Incluir al menos **algunos tests básicos** en backend (por ejemplo, para crear y listar tareas usando `TestClient` de FastAPI).
  - Preparar la estructura para poder añadir tests en Angular (aunque no es obligatorio escribir muchos tests en este ejemplo inicial).
  - Verificar manualmente o con tests automáticos que:
    - Se puede crear, listar, actualizar y borrar tareas.
    - El estado `completed` se refleja correctamente entre backend y frontend.

---

## Seguridad y buenas prácticas

- No exponer endpoints peligrosos (sin autenticación) distintos de lo necesario para la demo de Todo List.
- No incluir claves, tokens ni credenciales en el código ni en el control de versiones.
- Si se añaden CORS, configurarlos de forma sencilla pero explícita para permitir el frontend local (por ejemplo, `http://localhost:4200`).

---

## Lineamientos de git para este proyecto de ejemplo

- Mantener la rama principal como `main`.
- Mensajes de commit:
  - Idioma flexible, pero **descriptivos** (ej. `feat: add todo creation endpoint`, `chore: scaffold angular app`).
- Para este ejemplo inicial, un solo commit grande con el esqueleto de frontend y backend es aceptable, pero en un proyecto real se prefieren commits más pequeños y enfocados.

---

## Alcance de este ejemplo

- Este repositorio está pensado como **ejemplo educativo** para trabajar con `gentle-ai` y agentes de código.
- No se requiere autenticación, autorización, ni despliegue a producción.
- Se prioriza la **claridad del código** y la estructura por encima de la sofisticación de la UI o de la arquitectura.

