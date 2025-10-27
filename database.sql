-- ========================================
-- BASE DE DATOS: Cuotas de Seguros
-- Ejercicio 8 - Esteban Santos
-- ========================================

-- Crear la base de datos si no existe
CREATE DATABASE IF NOT EXISTS cuotas_seguros 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_general_ci;

-- Usar la base de datos
USE cuotas_seguros;

-- Crear la tabla de cuotas
-- NOTA: Sequelize creará esta tabla automáticamente,
-- pero este script está disponible si prefieres crearla manualmente

CREATE TABLE IF NOT EXISTS cuotas (
  id INT NOT NULL AUTO_INCREMENT,
  nombreCliente VARCHAR(100) NOT NULL,
  monto DECIMAL(10,2) NOT NULL,
  createdAt DATETIME NOT NULL,
  updatedAt DATETIME NOT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Insertar datos de prueba (opcional)
INSERT INTO cuotas (nombreCliente, monto, createdAt, updatedAt) VALUES
('María García', 30000.00, NOW(), NOW()),
('Carlos López', 45000.00, NOW(), NOW()),
('Ana Martínez', 55000.00, NOW(), NOW()),
('Pedro Rodríguez', 70000.00, NOW(), NOW()),
('Laura Fernández', 100000.00, NOW(), NOW());

-- Verificar los datos
SELECT * FROM cuotas;

-- ========================================
-- REGLAS DE NEGOCIO (Ejercicio 8):
-- ========================================
-- Si monto < $50,000 → Cuota = 3%
-- Si monto >= $50,000 → Cuota = 2%
-- ========================================

-- Ejemplos de cálculos:
-- María García:    $30,000  → 3% → $900
-- Carlos López:    $45,000  → 3% → $1,350
-- Ana Martínez:    $55,000  → 2% → $1,100
-- Pedro Rodríguez: $70,000  → 2% → $1,400
-- Laura Fernández: $100,000 → 2% → $2,000
