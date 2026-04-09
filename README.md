# Ejercicio 1 – API REST con NestJS y MongoDB

API REST para gestión de productos desarrollada con NestJS, MongoDB Atlas y JWT.

## Tecnologías
- NestJS
- MongoDB Atlas + Mongoose
- JWT + Passport
- Swagger (OpenAPI)
- class-validator

## Instalación

1. Clonar el repositorio
2. Instalar dependencias:
   npm install
3. Crear archivo .env basado en .env.example y completar las variables
4. Iniciar en modo desarrollo:
   npm run start:dev

## Variables de entorno (.env)

MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/products-api
JWT_SECRET=tu_secreto_aqui
JWT_EXPIRES_IN=3600s
PORT=3000

## Documentación

Una vez corriendo, Swagger disponible en: http://localhost:3000/api

## Endpoints

### Auth
- POST /auth/register – Registrar usuario
- POST /auth/login – Iniciar sesión y obtener token JWT

### Products (requieren Bearer token)
- POST /products – Crear producto
- GET /products – Listar productos
- GET /products/:id – Obtener producto por ID
- PATCH /products/:id – Actualizar producto
- DELETE /products/:id – Eliminar producto

## Uso de Inteligencia Artificial

**Herramienta utilizada:** Claude (Anthropic)

**Prompts más relevantes:**
- "Cómo implemento autenticación JWT en NestJS con JwtModule.registerAsync"
- "Cómo configuro Swagger con autenticación Bearer en NestJS"

**Ajustes realizados:**
- Se corrigió el uso de JwtModule.register() por JwtModule.registerAsync() 
  porque las variables de entorno no estaban disponibles al momento de inicialización
- Se agregó el operador ! en process.env para compatibilidad con TypeScript strict
- Se validó cada endpoint manualmente desde Swagger antes de hacer el commit

## Autor
Sofia Acosta  
sacostap@eafit.edu.co  
GitHub: SoFia1023