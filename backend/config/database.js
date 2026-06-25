const { createPool } = require("mysql2");

const pool = createPool({
    port:process.env.DB_PORT,
    host:"localhost",
    user:"root",
    password:"123456",
    database:"full_stack",
    connectionLimit:10
})

module.exports = pool;