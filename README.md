# Práctica de Despliegue en Azure: Node.js + Cosmos DB

Este repositorio contiene el código final para una práctica de despliegue de aplicaciones en la nube utilizando **Microsoft Azure**.

La aplicación es un sistema **Full Stack** (Frontend + Backend + Base de Datos) desarrollado en Node.js que registra visitas de usuarios y las persiste en una base de datos NoSQL en la nube.

## 🚀 Funcionalidades

La aplicación implementa una arquitectura monolítica sencilla contenida en `server.js`:

* **Frontend:** Sirve una interfaz web HTML/CSS/JS que permite al usuario interactuar con el sistema.
* **Backend (API):** Gestiona las peticiones REST para guardar y leer datos.
* **Base de Datos:** Conexión persistente con **Azure Cosmos DB** (API MongoDB) usando Mongoose.

## 🛠️ Tecnologías Utilizadas

* **Node.js**: Entorno de ejecución (usando el módulo nativo `http`).
* **Mongoose**: ODM para modelar y conectar con la base de datos.
* **Azure App Service**: PaaS para el alojamiento de la aplicación web.
* **Azure Cosmos DB**: Base de datos NoSQL (modo Serverless).

## 📂 Estructura del Proyecto

* `server.js`: El núcleo de la aplicación. Contiene el servidor web, la lógica de la API, el esquema de Mongoose y el HTML del frontend.
* `package.json`: Gestión de dependencias (necesario para el despliegue automático en Azure).

## ⚙️ Configuración y Variables de Entorno

Para que la aplicación funcione, necesita conectarse a la base de datos. La cadena de conexión no está "quemada" en el código por seguridad, sino que se lee de las variables de entorno.

**Variable necesaria:**
`AZURE_COSMOS_CONNECTIONSTRING`

### Endpoints de la API

* `GET /`: Carga la interfaz de usuario.
* `POST /api/add`: Registra una nueva visita en la base de datos.
* `GET /api/list`: Devuelve las últimas 10 visitas registradas.

## ☁️ Despliegue

El proyecto está diseñado para desplegarse en **Azure App Service** (Linux/Node 20 LTS). Azure detecta automáticamente el archivo `package.json` e instala las dependencias necesarias (`mongoose`) durante el proceso de build.

---
Práctica realizada para la asignatura de *Administración de infraestructuras TIC y sistemas*