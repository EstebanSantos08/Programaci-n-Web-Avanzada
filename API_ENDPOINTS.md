# 📡 API Endpoints - Ejercicio 8

**Base URL:** `http://localhost:3001`

---

## 🏠 Información General

### GET `/`
Obtiene información de bienvenida de la API

**Respuesta:**
```json
{
  "success": true,
  "message": "API REST - Sistema de Cuotas de Seguros",
  "autor": "Esteban Santos",
  "ejercicio": "Ejercicio 8",
  "reglas": {
    "monto < $50,000": "Cuota = 3% del monto",
    "monto >= $50,000": "Cuota = 2% del monto"
  }
}
```

---

## 📝 CRUD de Cuotas

### 1. Crear Cuota
**POST** `/api/cuotas`

**Body:**
```json
{
  "nombreCliente": "Juan Pérez",
  "monto": 45000
}
```

**Respuesta (201):**
```json
{
  "id": 1,
  "nombreCliente": "Juan Pérez",
  "monto": 45000,
  "createdAt": "2025-10-27T...",
  "updatedAt": "2025-10-27T..."
}
```

---

### 2. Listar Todas las Cuotas
**GET** `/api/cuotas`

**Respuesta (200):**
```json
[
  {
    "id": 1,
    "nombreCliente": "Juan Pérez",
    "monto": 45000,
    "createdAt": "2025-10-27T...",
    "updatedAt": "2025-10-27T..."
  },
  {
    "id": 2,
    "nombreCliente": "María García",
    "monto": 60000,
    "createdAt": "2025-10-27T...",
    "updatedAt": "2025-10-27T..."
  }
]
```

---

### 3. Obtener Cuota por ID
**GET** `/api/cuotas/:id`

**Ejemplo:** `/api/cuotas/1`

**Respuesta (200):**
```json
{
  "id": 1,
  "nombreCliente": "Juan Pérez",
  "monto": 45000,
  "createdAt": "2025-10-27T...",
  "updatedAt": "2025-10-27T..."
}
```

---

### 4. Actualizar Cuota
**PUT** `/api/cuotas/:id`

**Body:**
```json
{
  "nombreCliente": "Juan Pérez García",
  "monto": 55000
}
```

**Respuesta (200):**
```json
{
  "id": 1,
  "nombreCliente": "Juan Pérez García",
  "monto": 55000,
  "createdAt": "2025-10-27T...",
  "updatedAt": "2025-10-27T..."
}
```

---

### 5. Eliminar Cuota
**DELETE** `/api/cuotas/:id`

**Respuesta (200):**
```json
{
  "mensaje": "Cuota eliminada correctamente"
}
```

---

## 🧮 Cálculo de Cuota (Ejercicio 8)

### Calcular Cuota de Seguro
**GET** `/api/cuotas/:id/calcular`

**Ejemplo:** `/api/cuotas/1/calcular`

**Respuesta (200) - Monto < $50,000:**
```json
{
  "id": 1,
  "nombreCliente": "Juan Pérez",
  "monto": 45000,
  "porcentaje": 3,
  "cuota": 1350,
  "mensaje": "Para un monto de $45,000, la cuota a pagar es del 3%"
}
```

**Respuesta (200) - Monto ≥ $50,000:**
```json
{
  "id": 2,
  "nombreCliente": "María García",
  "monto": 60000,
  "porcentaje": 2,
  "cuota": 1200,
  "mensaje": "Para un monto de $60,000, la cuota a pagar es del 2%"
}
```

---

## ⚠️ Respuestas de Error

### 400 - Bad Request
```json
{
  "error": "Faltan datos obligatorios (nombreCliente y monto)"
}
```

### 404 - Not Found
```json
{
  "mensaje": "Cuota no encontrada"
}
```

### 500 - Internal Server Error
```json
{
  "mensaje": "Error al crear la cuota",
  "error": "Descripción del error"
}
```

---

## 📊 Tabla de Reglas de Negocio

| Monto | Porcentaje | Ejemplo |
|-------|------------|---------|
| < $50,000 | 3% | $40,000 → $1,200 |
| ≥ $50,000 | 2% | $60,000 → $1,200 |
| $50,000 | 2% | $50,000 → $1,000 |
| $100,000 | 2% | $100,000 → $2,000 |

---

## 🔗 Endpoints Resumidos

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/` | Información de la API |
| GET | `/api/cuotas` | Listar todas las cuotas |
| POST | `/api/cuotas` | Crear nueva cuota |
| GET | `/api/cuotas/:id` | Obtener cuota por ID |
| PUT | `/api/cuotas/:id` | Actualizar cuota |
| DELETE | `/api/cuotas/:id` | Eliminar cuota |
| GET | `/api/cuotas/:id/calcular` | **Calcular cuota de seguro** |

---

**💡 Tip:** Usa la colección de Postman (`Postman_Collection.json`) para probar todos estos endpoints automáticamente.
