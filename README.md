#  GeoDistritos - Sistema CRUD Full-Stack

Sistema de gestión y mantenimiento de distritos desarrollado con una arquitectura desacoplada y el patrón de diseño MVC (Modelo-Vista-Controlador).

##  Tecnologías Utilizadas

- **Backend:** Node.js, Express.js.
- **Frontend:** Vite, JavaScript Vanilla (ES6+).
- **Base de Datos:** MySQL.
- **Estilos:** CSS3 (Diseño corporativo profesional).

##  Estructura del Proyecto

```text
tarea06/
├── backend/                # API RESTful (Node.js/Express)
│   ├── src/
│   │   ├── config/         # Conexión a Base de Datos
│   │   ├── controllers/    # Lógica de negocio
│   │   ├── models/         # Consultas SQL
│   │   └── routes/         # Endpoints de la API
│   ├── app.js              # Configuración de Express
│   └── server.js           # Punto de entrada del servidor
├── frontend/               # Interfaz de Usuario (Vite/Vanilla JS)
│   ├── src/
│   │   ├── api/            # Funciones fetch centralizadas
│   │   ├── pages/          # Lógica de las vistas
│   │   └── styles/         # Hojas de estilo CSS
│   ├── index.html          # Vista principal (Tabla)
│   └── nuevo.html          # Vista de formulario (Crear/Editar)
└── database/               # Scripts SQL
    └── ventas_db.sql
```

##  Instalación y Ejecución

### Requisitos Previos
- Node.js instalado.
- MySQL (XAMPP recomendado).

### Pasos
1. **Base de Datos:**
   Importa el archivo `database/ventas_db.sql` en tu servidor MySQL (phpMyAdmin).

2. **Backend:**
   ```bash
   cd backend
   npm install
   # Configura el archivo .env con tus credenciales de MySQL
   npm run dev
   ```

3. **Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

##  Funcionalidades
- CRUD completo de distritos.
- Buscador multicriterio (ID, Nombre, Código Postal).
- Paginación técnica desde el servidor.
- Diseño responsivo y profesional.
