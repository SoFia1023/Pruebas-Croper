# Ejercicio 2 – Frontend React con gestión de productos

Interfaz web desarrollada con React + TypeScript que consume la API REST del ejercicio 1.

## Tecnologías
- React + TypeScript (Vite)
- Zustand (State Management)
- Axios (HTTP client)
- React Router DOM

## Requisitos previos
- Tener el backend (products-api) corriendo en http://localhost:3000

## Instalación

1. Instalar dependencias:
   npm install
2. Iniciar en modo desarrollo:
   npm run dev
3. Abrir http://localhost:5173

## Funcionalidades
- Login y registro de usuarios
- Listado de productos con paginación
- Crear, editar y eliminar productos
- Manejo de errores con mensajes amigables
- Redirección automática si el token expira

## Uso de Inteligencia Artificial

**Herramienta utilizada:** Claude (Anthropic)

**Prompts más relevantes:**
- "Cómo implemento state management con Zustand en React para productos"
- "Cómo creo un interceptor de axios para agregar el token JWT automáticamente"
- "Cómo implemento paginación en una tabla de React"

**Ajustes realizados:**
- Se agregó import type en lugar de import para interfaces TypeScript por compatibilidad con verbatimModuleSyntax
- Se agregó onFocus para seleccionar el contenido de inputs numéricos al hacer clic
- Se habilitó CORS en el backend para permitir la conexión desde localhost:5173

## Autor
Sofia Acosta
sacostap@eafit.edu.co
GitHub: SoFia1023