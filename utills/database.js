const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  process.env.DATABASE_NAME,
  process.env.USER_NAME,
  process.env.PASSWORD,
  {
    host: "localhost",
    dialect: "mysql",
  }
);
console.log("process.env.DATABASE_NAME",process.env.DATABASE_NAME);
console.log("process.env.USERNAME",process.env.USER_NAME)
console.log("process.env.PASSWORD",process.env.PASSWORD)

const databaseConnectivityCheck=(async()=>{
try {
  await sequelize.authenticate();
  console.log("Connection has been established successfully.");
} catch (error) {
  console.error("Unable to connect to the database:", error);
}
})
databaseConnectivityCheck()

module.exports= sequelize;
