const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  // Define el modelo de Usuario
  sequelize.define('User', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4, // Genera un UUIDv4 por defecto
      primaryKey: true, // Establece el ID como clave primaria
    },
    userName: {
      type: DataTypes.STRING,
      allowNull: false, // El campo 'nombre' es obligatorio
    },
   
    password: {
      type: DataTypes.STRING,
      allowNull: true, // El campo 'password' es opcional si el usuario usa Google
    },
    
  }, {
    timestamps: true,
  });
};

  