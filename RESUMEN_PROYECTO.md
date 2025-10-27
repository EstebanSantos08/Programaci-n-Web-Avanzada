# ✅ Resumen del Proyecto - Ejercicio 8

**API REST - Sistema de Cuotas de Seguros**  
**Autor:** Esteban Santos  
**Fecha:** 27 de Octubre de 2025

---

## 🎯 Objetivo del Ejercicio

Desarrollar una API REST que calcule la cuota a pagar de una compañía de seguros según el monto de la fianza:

- **Si el monto < $50,000** → Cuota = **3%** del monto
- **Si el monto ≥ $50,000** → Cuota = **2%** del monto

---

## 🏗️ Arquitectura Implementada

### **Patrón MVC (Model-View-Controller)**

```
┌─────────────┐
│   Cliente   │  (Postman, Navegador)
│  (Request)  │
└──────┬──────┘
       │
       ▼
┌─────────────────────────────────────────┐
│         Server.js (Express)              │
│  - Middleware                            │
│  - Rutas                                 │
│  - Manejo de errores                     │
└──────┬──────────────────────────────────┘
       │
       ▼
┌─────────────────────────────────────────┐
│     Routes (cuota.routes.js)            │
│  - Definición de endpoints               │
│  - GET, POST, PUT, DELETE                │
└──────┬──────────────────────────────────┘
       │
       ▼
┌─────────────────────────────────────────┐
│   Controllers (cuota.controller.js)     │
│  - Lógica de negocio                     │
│  - Validaciones                          │
│  - Respuestas HTTP                       │
└──────┬──────────────────────────────────┘
       │
       ▼
┌─────────────────────────────────────────┐
│     Models (cuota.model.js)             │
│  - Definición de tabla (Sequelize)       │
│  - Método calcularCuota()                │
└──────┬──────────────────────────────────┘
       │
       ▼
┌─────────────────────────────────────────┐
│   Database (MySQL via XAMPP)            │
│  - Tabla: cuotas                         │
│  - Campos: id, nombreCliente, monto      │
└─────────────────────────────────────────┘
```

---

## 📦 Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| Node.js | 14+ | Runtime de JavaScript |
| Express.js | 4.18.2 | Framework web |
| Sequelize | 6.35.0 | ORM para MySQL |
| MySQL2 | 3.6.5 | Driver de MySQL |
| XAMPP | - | Servidor local MySQL |
| CORS | 2.8.5 | Manejo de CORS |
| dotenv | 16.3.1 | Variables de entorno |
| Postman | - | Testing de API |

---

## 📁 Estructura de Archivos

```
Leccion 1 Esteban Santos/
│
├── 📁 config/
│   ├── database.js          ← Configuración MySQL/Sequelize
│   └── server.config.js     ← (Legacy)
│
├── 📁 controllers/
│   └── cuota.controller.js  ← Lógica de negocio + CRUD
│
├── 📁 models/
│   └── cuota.model.js       ← Modelo Sequelize + calcularCuota()
│
├── 📁 routes/
│   └── cuota.routes.js      ← Definición de rutas
│
├── 📄 server.js             ← Servidor principal
├── 📄 package.json          ← Dependencias (type: "module")
├── 📄 .env                  ← Variables de entorno (XAMPP)
├── 📄 database.sql          ← Script SQL inicial
│
├── 📄 Postman_Collection.json    ← 14 requests de prueba
├── 📄 Postman_Environment.json   ← Environment de Postman
│
└── 📚 Documentación/
    ├── README.md            ← Documentación principal
    ├── XAMPP_SETUP.md       ← Guía de configuración XAMPP
    ├── POSTMAN_GUIA.md      ← Guía de uso de Postman
    └── API_ENDPOINTS.md     ← Referencia de endpoints
```

---

## 🔌 Endpoints Implementados

### CRUD Completo

| Método | Endpoint | Función |
|--------|----------|---------|
| POST | `/api/cuotas` | Crear cuota |
| GET | `/api/cuotas` | Listar todas |
| GET | `/api/cuotas/:id` | Obtener por ID |
| PUT | `/api/cuotas/:id` | Actualizar |
| DELETE | `/api/cuotas/:id` | Eliminar |

### Endpoint Especial (Ejercicio 8)

| Método | Endpoint | Función |
|--------|----------|---------|
| GET | `/api/cuotas/:id/calcular` | **Calcular cuota** |

---

## 🗄️ Modelo de Base de Datos

### Tabla: `cuotas`

```sql
CREATE TABLE cuotas (
  id            INT PRIMARY KEY AUTO_INCREMENT,
  nombreCliente VARCHAR(100) NOT NULL,
  monto         DECIMAL(10,2) NOT NULL,
  createdAt     DATETIME NOT NULL,
  updatedAt     DATETIME NOT NULL
);
```

### Datos de Ejemplo

```sql
INSERT INTO cuotas (nombreCliente, monto, createdAt, updatedAt) VALUES
('María García', 30000.00, NOW(), NOW()),    -- 3% → $900
('Carlos López', 45000.00, NOW(), NOW()),    -- 3% → $1,350
('Ana Martínez', 55000.00, NOW(), NOW()),    -- 2% → $1,100
('Pedro Rodríguez', 70000.00, NOW(), NOW()), -- 2% → $1,400
('Laura Fernández', 100000.00, NOW(), NOW()) -- 2% → $2,000
```

---

## 🧮 Lógica del Ejercicio 8

### Método: `calcularCuota()`

```javascript
calcularCuota() {
  const monto = this.monto;
  let porcentaje;
  let cuota;

  if (monto < 50000) {
    porcentaje = 3;
    cuota = monto * 0.03;
  } else {
    porcentaje = 2;
    cuota = monto * 0.02;
  }

  cuota = Math.round(cuota * 100) / 100;

  return { monto, porcentaje, cuota, mensaje };
}
```

---

## ✅ Funcionalidades Implementadas

### ✨ Características Principales

- [x] **CRUD Completo** - Crear, Leer, Actualizar, Eliminar
- [x] **Cálculo de Cuotas** - Según reglas del Ejercicio 8
- [x] **Validaciones** - Campos obligatorios, montos positivos
- [x] **Manejo de Errores** - 400, 404, 500
- [x] **Base de Datos** - MySQL con Sequelize ORM
- [x] **Logging** - Registro de peticiones
- [x] **CORS** - Habilitado para todas las peticiones

### 📋 Validaciones

- ✅ Campos obligatorios (`nombreCliente`, `monto`)
- ✅ Monto debe ser mayor a 0
- ✅ Conversión automática de tipos
- ✅ Manejo de registros no encontrados

---

## 🧪 Testing con Postman

### Colección Actualizada - 17 Requests en 4 Carpetas

**Estructura organizada profesionalmente:**

#### 📁 **1. Cuotas** (6 requests)
- Listar todas las cuotas
- Crear nueva cuota
- Obtener cuota por ID
- Actualizar cuota
- Eliminar cuota
- Calcular cuota de seguro

#### 📁 **2. Ejemplos de Cálculo** (5 requests + tests)
- Crear cuota < $50,000 (3%) → Guarda `cuota_id_menor` automáticamente
- Calcular cuota para monto < $50,000 → Valida 3%
- Crear cuota >= $50,000 (2%) → Guarda `cuota_id_mayor` automáticamente
- Calcular cuota para monto >= $50,000 → Valida 2%
- Crear cuota en el límite ($50,000)

#### 📁 **3. Validaciones y Errores** (5 requests + tests)
- Error - Sin nombre de cliente (espera 400)
- Error - Sin monto (espera 400)
- Error - Monto negativo (espera 400)
- Error - Monto en cero (espera 400)
- Error - Cuota no encontrada (espera 404)

#### 📁 **4. Utilidades** (1 request)
- Bienvenida API → Verificar que el servidor está corriendo

### Características Especiales

- ✅ **9 tests automatizados** (validaciones de status, porcentajes y cálculos)
- ✅ **Variables de ambiente dinámicas** (`cuota_id_menor`, `cuota_id_mayor`)
- ✅ **Descripciones detalladas** en cada request
- ✅ **Organización por funcionalidad** (CRUD, Ejemplos, Validaciones, Utilidades)
- ✅ **Base URL configurable** vía variable de ambiente

### Archivos de Postman

1. **Postman_Collection.json** - Colección con 17 requests
2. **Postman_Environment.json** - Ambiente con variables:
   - `base_url` = `http://localhost:3001`
   - `cuota_id_menor` = (se llena automáticamente)
   - `cuota_id_mayor` = (se llena automáticamente)

---

## 🚀 Cómo Ejecutar

### 1. Configurar XAMPP
```bash
# Abrir XAMPP Control Panel
# Click en "Start" en MySQL
# Verificar que esté en estado "Running" (verde)
```

### 2. Crear Base de Datos
```sql
-- Opción 1: Ejecutar en phpMyAdmin (http://localhost/phpmyadmin)
CREATE DATABASE cuotas_seguros;

-- Opción 2: Ejecutar el script completo
-- Abrir database.sql en phpMyAdmin y ejecutar
```

### 3. Instalar Dependencias
```powershell
cd "c:\Users\User\Desktop\Programacion Web Avanzada\Leccion 1 Esteban Santos"
npm install
```

### 4. Iniciar Servidor
```powershell
npm start
# Servidor corriendo en http://localhost:3001
```

### 5. Probar con Postman
```
1. Importar: Postman_Collection.json
2. Importar: Postman_Environment.json
3. Seleccionar ambiente: "Cuotas API - Local"
4. Ejecutar requests en orden
```

**Orden recomendado de prueba:**
1. Utilidades → Bienvenida API
2. Ejemplos de Cálculo → Todos los requests en orden
3. Cuotas → CRUD completo
4. Validaciones y Errores → Verificar manejo de errores

---

## 📊 Ejemplos de Uso

### Ejemplo 1: Crear y Calcular (< $50,000)

**1. POST** `/api/cuotas`
```json
{
  "nombreCliente": "Juan Pérez",
  "monto": 45000
}
```
**Respuesta:**
```json
{
  "id": 1,
  "nombreCliente": "Juan Pérez",
  "monto": 45000,
  "createdAt": "2025-10-27T12:00:00.000Z",
  "updatedAt": "2025-10-27T12:00:00.000Z"
}
```

**2. GET** `/api/cuotas/1/calcular`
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

### Ejemplo 2: Crear y Calcular (≥ $50,000)

**1. POST** `/api/cuotas`
```json
{
  "nombreCliente": "María García",
  "monto": 60000
}
```
**Respuesta:**
```json
{
  "id": 2,
  "nombreCliente": "María García",
  "monto": 60000,
  "createdAt": "2025-10-27T12:00:00.000Z",
  "updatedAt": "2025-10-27T12:00:00.000Z"
}
```

**2. GET** `/api/cuotas/2/calcular`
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

### Ejemplo 3: Caso Límite ($50,000 exacto)

**1. POST** `/api/cuotas`
```json
{
  "nombreCliente": "Ana Martínez",
  "monto": 50000
}
```

**2. GET** `/api/cuotas/3/calcular`
```json
{
  "id": 3,
  "nombreCliente": "Ana Martínez",
  "montoAsegurado": 50000,
  "porcentaje": 2,
  "cuotaMensual": 1000,
  "mensaje": "Para un monto de $50,000.00, la cuota a pagar es del 2%"
}
```
**Nota:** En el límite exacto ($50,000), aplica el 2% porque la condición es >= $50,000

---

## 📚 Documentación Disponible

| Archivo | Descripción |
|---------|-------------|
| `README.md` | Documentación general del proyecto con guías de instalación |
| `RESUMEN_PROYECTO.md` | Este archivo - Resumen completo del proyecto |
| `XAMPP_SETUP.md` | Guía completa de configuración de XAMPP y MySQL |
| `GUIA_POSTMAN.md` | Guía detallada de uso de Postman con la colección |
| `API_ENDPOINTS.md` | Referencia completa de todos los endpoints |
| `CHECKLIST.md` | Checklist de verificación del proyecto |
| `database.sql` | Script SQL para crear la base de datos con datos de ejemplo |
| `Postman_Collection.json` | Colección de Postman con 17 requests organizados |
| `Postman_Environment.json` | Archivo de ambiente con variables configuradas |

---

## 🎓 Conceptos Aplicados

### Del Curso

- ✅ API REST
- ✅ Métodos HTTP (GET, POST, PUT, DELETE)
- ✅ Patrón MVC
- ✅ Express.js y middleware
- ✅ Manejo de errores
- ✅ Validaciones
- ✅ Testing con Postman

### Adicionales

- ✅ ORM (Sequelize)
- ✅ Base de datos relacional (MySQL)
- ✅ ES6 Modules
- ✅ Async/Await
- ✅ Variables de entorno
- ✅ CRUD completo
- ✅ Logging de peticiones

---

## 🏆 Resultados del Proyecto

### Ejercicio 8 - Completado ✅

**Objetivo:** Calcular cuota de seguro según monto de la fianza

**Implementación:**
- ✅ Reglas de negocio correctas (3% < $50k, 2% >= $50k)
- ✅ API REST funcional en puerto 3001
- ✅ Base de datos MySQL persistente (XAMPP)
- ✅ CRUD completo con Sequelize ORM
- ✅ Validaciones robustas implementadas
- ✅ Documentación completa (9 archivos .md)
- ✅ Tests automatizados (17 requests en Postman)
- ✅ Variables de ambiente dinámicas
- ✅ Manejo de errores profesional
- ✅ Arquitectura MVC escalable

### Estadísticas del Proyecto

- **Archivos de código:** 7 (models, controllers, routes, config, server)
- **Endpoints API:** 7 (1 bienvenida + 6 CRUD/cálculo)
- **Tests Postman:** 17 requests organizados en 4 carpetas
- **Tests automatizados:** 9 scripts de validación
- **Documentación:** 9 archivos markdown
- **Líneas de código:** ~500+ líneas
- **Dependencias:** 8 packages npm
- **Base de datos:** 1 tabla con 5 registros de ejemplo

---

## 💡 Ventajas de esta Implementación

1. **Escalable** - Fácil agregar nuevos endpoints
2. **Mantenible** - Código organizado en módulos
3. **Robusto** - Validaciones y manejo de errores
4. **Documentado** - Guías completas incluidas
5. **Testeable** - Colección de Postman lista
6. **Persistente** - Datos guardados en MySQL
7. **Profesional** - Sigue mejores prácticas

---

## 📈 Posibles Mejoras Futuras

- [ ] Autenticación y autorización (JWT)
- [ ] Paginación en listado de cuotas
- [ ] Filtros y búsquedas avanzadas
- [ ] Reportes en PDF
- [ ] Frontend con React/Vue
- [ ] Deploy en la nube (Heroku, AWS)
- [ ] Tests unitarios (Jest)
- [ ] API Documentation (Swagger)

---

**Proyecto completado exitosamente! 🎉**

**Esteban Santos**  
Programación Web Avanzada - Lección 1  
27 de Octubre de 2025
