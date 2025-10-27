# API REST - Sistema de Cuotas de Seguros

**Autor:** Esteban Santos  
**Materia:** Programación Web Avanzada  
**Lección:** 1

## 📋 Descripción

API REST desarrollada con Node.js y Express que implementa el cálculo de cuotas de seguros según el monto de la fianza.

**Ejercicio 8 - Cálculo de Cuotas de Seguros**: Determina la cuota a pagar según el monto de la fianza

## 🚀 Instalación

### Prerrequisitos
- Node.js (versión 14 o superior)
- npm (Node Package Manager)
- **XAMPP** con MySQL
- Postman (para pruebas)

### Pasos de instalación

1. **Iniciar MySQL en XAMPP:**
   - Abre XAMPP Control Panel
   - Click en "Start" en MySQL
   - Espera a que esté corriendo (verde)

2. **Crear la base de datos:**
   - Abre phpMyAdmin: `http://localhost/phpmyadmin`
   - Ejecuta el script `database.sql` 
   - O crea manualmente la base de datos `cuotas_seguros`
   
   📖 **Ver guía completa:** [XAMPP_SETUP.md](./XAMPP_SETUP.md)

3. **Navega al directorio del proyecto:**
```powershell
cd "c:\Users\User\Desktop\Programacion Web Avanzada\Leccion 1 Esteban Santos"
```

4. **Instala las dependencias:**
```powershell
npm install
```

5. **Configura las variables de entorno:**
   - Verifica el archivo `.env` (ya está configurado para XAMPP)

6. **Inicia el servidor:**
```powershell
npm start
```

Para desarrollo con auto-recarga:
```powershell
npm run dev
```

## 📂 Estructura del Proyecto

```
Leccion 1 Esteban Santos/
├── config/
│   ├── database.js           # Configuración de Sequelize/MySQL
│   └── server.config.js      # Configuración del servidor
├── controllers/
│   └── cuota.controller.js   # Controlador de cuotas
├── models/
│   └── cuota.model.js        # Modelo de cuotas (Sequelize)
├── routes/
│   └── cuota.routes.js       # Rutas de cuotas
├── .env                      # Variables de entorno (XAMPP/MySQL)
├── .gitignore                # Archivos ignorados por git
├── database.sql              # Script SQL para crear la BD
├── package.json              # Dependencias y scripts
├── server.js                 # Punto de entrada del servidor
├── Postman_Collection.json   # Colección de Postman
├── Postman_Environment.json  # Environment de Postman
├── POSTMAN_GUIA.md           # Guía de uso de Postman
├── XAMPP_SETUP.md            # Guía de configuración de XAMPP
└── README.md                 # Este archivo
```

## 🔌 Endpoints de la API

**Base URL:** `http://localhost:3001`

### 1. Información General
**GET** `/`
- Descripción: Mensaje de bienvenida de la API
- Respuesta de ejemplo:
```json
{
  "mensaje": "Bienvenido a la API REST de Cuotas de Seguros",
  "version": "1.0.0",
  "autor": "Esteban Santos",
  "ejercicio": "Ejercicio 8 - Cálculo de Cuotas",
  "endpoints": {
    "cuotas": "/api/cuotas",
    "calcular": "/api/cuotas/:id/calcular"
  }
}
```

### 2. Gestión de Cuotas (CRUD Completo)

#### Crear cuota
**POST** `/api/cuotas`
- Content-Type: `application/json`
- Body:
```json
{
  "nombreCliente": "Juan Pérez",
  "monto": 45000
}
```
- Respuesta (201):
```json
{
  "id": 1,
  "nombreCliente": "Juan Pérez",
  "monto": 45000,
  "createdAt": "2025-10-27T12:00:00.000Z",
  "updatedAt": "2025-10-27T12:00:00.000Z"
}
```

#### Listar todas las cuotas
**GET** `/api/cuotas`
- Respuesta (200): Array con todas las cuotas

#### Obtener cuota por ID
**GET** `/api/cuotas/:id`
- Respuesta (200): Objeto con la cuota
- Error (404): Si no existe

#### Actualizar cuota
**PUT** `/api/cuotas/:id`
- Body: Campos a actualizar
- Respuesta (200): Cuota actualizada

#### Eliminar cuota
**DELETE** `/api/cuotas/:id`
- Respuesta (200): Mensaje de confirmación

### 3. Cálculo de Cuota de Seguro (Ejercicio 8)

#### Calcular cuota
**GET** `/api/cuotas/:id/calcular`
- Descripción: Calcula la cuota a pagar según el monto de la fianza
- Parámetro: `id` de la cuota en la URL

**Reglas de negocio:**
- Si monto < $50,000 → Cuota = 3% del monto
- Si monto ≥ $50,000 → Cuota = 2% del monto

**Respuesta exitosa (200):**
```json
{
  "id": 1,
  "nombreCliente": "Juan Pérez",
  "montoAsegurado": 45000,
  "porcentaje": 3,
  "cuotaMensual": 1350,
  "mensaje": "Para un monto de $45,000.00, la cuota a pagar es del 3%"
}
```

**Ejemplo con monto >= $50,000:**
```json
{
  "id": 2,
  "nombreCliente": "María García",
  "montoAsegurado": 60000,
  "porcentaje": 2,
  "cuotaMensual": 1200,
  "mensaje": "Para un monto de $60,000.00, la cuota a pagar es del 2%"
}
```

## 🧪 Pruebas con Postman

### 📥 Importar Colección y Ambiente (Recomendado)

El proyecto incluye una **colección completa de Postman** con 17 requests organizados en 4 carpetas:

**Paso 1: Importar la colección**
1. Abre Postman
2. Click en **"Import"**
3. Selecciona el archivo **`Postman_Collection.json`**
4. Click en "Import"

**Paso 2: Importar el ambiente** (IMPORTANTE)
1. Click en **"Import"** nuevamente
2. Selecciona el archivo **`Postman_Environment.json`**
3. En la esquina superior derecha, selecciona **"Cuotas API - Local"** del dropdown

**La colección incluye 4 carpetas organizadas:**

#### 📁 **1. Cuotas** (6 requests)
- Listar todas las cuotas
- Crear nueva cuota
- Obtener cuota por ID
- Actualizar cuota
- Eliminar cuota
- Calcular cuota de seguro

#### 📁 **2. Ejemplos de Cálculo** (5 requests + tests automáticos)
- Crear cuota < $50,000 (3%) + guardar ID automático
- Calcular cuota para monto < $50,000 + validar 3%
- Crear cuota >= $50,000 (2%) + guardar ID automático
- Calcular cuota para monto >= $50,000 + validar 2%
- Crear cuota en el límite exacto ($50,000)

#### 📁 **3. Validaciones y Errores** (5 requests + tests)
- Error - Sin nombre de cliente (400)
- Error - Sin monto (400)
- Error - Monto negativo (400)
- Error - Monto en cero (400)
- Error - Cuota no encontrada (404)

#### 📁 **4. Utilidades** (1 request)
- Bienvenida API (verificación del servidor)

**Características especiales:**
- ✅ **Variables de ambiente automáticas**: `cuota_id_menor` y `cuota_id_mayor` se guardan automáticamente
- ✅ **9 tests automatizados** que validan status codes, porcentajes y cálculos
- ✅ **Descripciones detalladas** en cada request
- ✅ **Orden lógico** para ejecutar los tests en secuencia

📖 **Ver guía completa:** [GUIA_POSTMAN.md](./GUIA_POSTMAN.md)

### Configuración manual (alternativa)
Si prefieres crear los requests manualmente:

1. Abre Postman
2. Crea una nueva colección llamada "API Cuotas de Seguros"
3. Configura la URL base: `http://localhost:3001`

### Prueba 1: Crear una cuota
- **Método:** POST
- **URL:** `http://localhost:3001/api/cuotas`
- **Headers:** 
  - `Content-Type: application/json`
- **Body (raw JSON):**
```json
{
  "nombreCliente": "Juan Pérez",
  "monto": 45000
}
```
- **Resultado esperado:** Status 201, retorna la cuota creada con su ID

### Prueba 2: Calcular cuota (monto < 50000)
- **Método:** GET
- **URL:** `http://localhost:3001/api/cuotas/1/calcular`
- **Resultado esperado:** Cuota del 3% = $1,350

### Prueba 3: Calcular cuota (monto ≥ 50000)
Primero crea una cuota con monto >= $50,000, luego:
- **Método:** GET
- **URL:** `http://localhost:3001/api/cuotas/2/calcular`
- **Resultado esperado:** Cuota del 2%

### Prueba 4: Validación de errores
- **Método:** POST
- **URL:** `http://localhost:3001/api/cuotas`
- **Body (raw JSON):**
```json
{
  "monto": -5000
}
```
- **Resultado esperado:** Error 400 - "nombreCliente y monto son obligatorios"

## ⚠️ Validaciones y Manejo de Errores

La API incluye validaciones completas:

### Validaciones de entrada
- ✅ Campos requeridos presentes
- ✅ Valores numéricos válidos
- ✅ Valores positivos (mayores a 0)
- ✅ Conversión automática de strings a números

### Respuestas de error
```json
{
  "success": false,
  "error": "Descripción del error"
}
```

**Códigos de estado HTTP:**
- `200` - Operación exitosa
- `400` - Error de validación o parámetros incorrectos
- `404` - Ruta no encontrada
- `500` - Error interno del servidor

## 🛠️ Tecnologías Utilizadas

- **Node.js** - Entorno de ejecución
- **Express.js** - Framework web
- **Sequelize** - ORM para MySQL
- **MySQL2** - Driver de MySQL para Node.js
- **XAMPP** - Servidor local con MySQL
- **CORS** - Manejo de peticiones entre dominios
- **dotenv** - Gestión de variables de entorno
- **nodemon** - Auto-recarga en desarrollo

## 📝 Variables de Entorno

El archivo `.env` contiene la configuración para XAMPP:
```
PORT=3001
NODE_ENV=development

# Configuración de MySQL (XAMPP)
DB_HOST=localhost
DB_PORT=3306
DB_NAME=cuotas_seguros
DB_USER=root
DB_PASSWORD=
```

**Nota:** El puerto del servidor es **3001** (no 3000)

## 🔄 Desarrollo según los 10 Pasos

### ✅ Paso 1: Definir el objetivo
- Ejercicio 8: Calcular cuota según monto de fianza

### ✅ Paso 2: Diseñar endpoints
- `/api/cuota` - Cálculo de cuotas

### ✅ Paso 3: Definir métodos HTTP
- POST para enviar datos y obtener resultados
- GET para información de endpoints

### ✅ Paso 4: Estructurar el proyecto
- `models/` - Lógica de negocio
- `controllers/` - Controladores
- `routes/` - Definición de rutas
- `config/` - Configuración

### ✅ Paso 5: Configurar el servidor
- Express configurado
- Puerto 3000
- Middleware configurado

### ✅ Paso 6: Implementar lógica de negocio
- Cuotas: 3% si < $50k, 2% si ≥ $50k

### ✅ Paso 7: Probar con Postman
- Instrucciones detalladas incluidas
- Ejemplos de peticiones

### ✅ Paso 8: Validar entradas y errores
- Validaciones completas implementadas
- Manejo de errores robusto

### ✅ Paso 9: Respuestas en JSON
- Todas las respuestas en formato JSON
- Estructura consistente

### ✅ Paso 10: Documentar la API
- README completo
- Comentarios en código
- Ejemplos de uso

## 👨‍💻 Autor

**Esteban Santos**  
Programación Web Avanzada - Lección 1

## 📄 Licencia

ISC
