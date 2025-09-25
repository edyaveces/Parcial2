const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");
const DataTypes = require("sequelize");

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  dialectOptions:{
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  },  
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle,
  }
});
const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

const Cliente = require("./client.model.js")(sequelize, DataTypes);
const Vehiculo = require("./vehicle.model.js")(sequelize, DataTypes);
const Alquiler = require("./alquiler.model.js")(sequelize, DataTypes);

db.clientes =  Cliente
db.vehiculos =  Vehiculo
db.alquiler =  Alquiler

//Usuario -> Sube una tarea 
//Tarea tiene la llave foránea de usuario

Usuario.hasMany(Tarea, {foreignKey:'id_usuario'}); //Un usuario puede subir muchas tareas
Tarea.belongsTo(Usuario, {foreignKey:'id_usuario'}); //Una tarea solo es de un usuario


module.exports = db;