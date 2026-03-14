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

