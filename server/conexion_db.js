// conexion to database
import dotenv from "dotenv";
import mysql from "mysql2/promise"


dotenv.config();  


export const pool = mysql.createPool({
    host: "localhost",
    database: "paydb",
    port: "3306",
    user: "lml",
    password: "Liliml*123",
    connectionLimit: 10,        
    waitForConnections: true,   
    queueLimit: 0               
})


async function testConnectionToTheDataBase() {
    try {
        const connection = await pool.getConnection();
        console.log('Conexión exitosa a la base de datos.');
        connection.release();
    } catch (error) {
        console.error('Error al conectar con la base de datos:', error.message);
    }
}

