# Sistema de Mesa de Ayuda e Inventario Tecnologico TI

Aplicacion web full-stack desarrollada como proyecto academico para la asignatura
**Construccion de Aplicaciones Web II**.

## Tecnologias

| Capa     | Tecnologia          |
|----------|---------------------|
| Frontend | React 18 + React Router DOM + Axios |
| Backend  | Node.js + Express + Sequelize ORM  |
| Base de datos | PostgreSQL            |
| Documentacion API | Swagger / OpenAPI 3.0 |
| Autenticacion | JWT (JSON Web Tokens)  |

---

## Estructura del repositorio

```
helpdesk-inventario-ti/
├── backend/
│   ├── src/
│   │   ├── config/         # Conexion a base de datos
│   │   ├── controllers/    # Logica de negocio
│   │   ├── middleware/     # Auth JWT y roles
│   │   ├── models/         # Modelos Sequelize
│   │   ├── routes/         # Endpoints REST
│   │   └── swagger/        # Configuracion Swagger
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/     # Componentes reutilizables
    │   ├── context/        # Context API (Auth, Tickets)
    │   ├── hooks/          # Hooks personalizados
    │   ├── pages/          # Vistas principales
    │   ├── services/       # Axios + servicios REST
    │   ├── App.jsx         # Rutas y navegacion
    │   └── index.js        # Punto de entrada
    ├── .env.example
    └── package.json
```

---

## Instalacion y ejecucion local

### 1. Clonar el repositorio
```bash
git clone https://github.com/[TU_USUARIO]/helpdesk-inventario-ti.git
cd helpdesk-inventario-ti
```

### 2. Configurar el backend
```bash
cd backend
cp .env.example .env
# Editar .env con tus credenciales de PostgreSQL y JWT_SECRET
npm install
npm run dev        # Inicia en http://localhost:5000
                   # Swagger UI: http://localhost:5000/api-docs
```

### 3. Configurar el frontend
```bash
cd ../frontend
cp .env.example .env
npm install
npm start          # Inicia en http://localhost:3000
```

---

## Usuarios por defecto (crear via Swagger o POST /api/auth/register)

| Rol          | Email                        | Password   |
|--------------|------------------------------|------------|
| admin_ti     | admin@empresa.com            | Admin123!  |
| tecnico      | tecnico@empresa.com          | Tech123!   |
| usuario_final| usuario@empresa.com          | User123!   |

---

## Despliegue en produccion

- **Frontend**: Vercel → conectar repositorio GitHub, rama `main`
- **Backend**: Railway o Render → conectar repositorio, configurar variables de entorno
- **BD**: ElephantSQL (PostgreSQL gratuito) o Supabase

---

## Documentacion de la API

Disponible en `/api-docs` una vez que el backend este corriendo.
