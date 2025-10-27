import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database.js";

/**
 * Modelo para calcular la cuota de seguro
 * Ejercicio 8: Compañía de seguros
 */

class Cuota extends Model {
  /**
   * Método para calcular la cuota a pagar según el monto de la fianza
   * Si el monto < $50,000 la cuota será el 3% del monto
   * Si el monto >= $50,000 la cuota será el 2% del monto
   */
  calcularCuota() {
    const monto = this.monto;
    let porcentaje;
    let cuota;

    // Lógica del negocio: determinar el porcentaje según el monto
    if (monto < 50000) {
      porcentaje = 3; // 3%
      cuota = monto * 0.03;
    } else {
      porcentaje = 2; // 2%
      cuota = monto * 0.02;
    }

    // Redondear la cuota a 2 decimales
    cuota = Math.round(cuota * 100) / 100;

    return {
      monto: monto,
      porcentaje: porcentaje,
      cuota: cuota,
      mensaje: `Para un monto de $${monto.toLocaleString()}, la cuota a pagar es del ${porcentaje}%`
    };
  }
}

// Definir el modelo (Estructura de la tabla)

Cuota.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nombreCliente: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    monto: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0.01, // El monto debe ser mayor a 0
      },
    },
  },
  {
    sequelize, // Conexión a la base de datos
    modelName: "Cuota", // Nombre del modelo
    tableName: "cuotas", // Nombre de la tabla en la BD
    timestamps: true, // Para que sequelize maneje createdAt y updatedAt
  }
);

export default Cuota;
