/*is responsible for loading the costumers into the database*/
import fs from 'fs'; // It is the one that allows me to read files
import path from 'path'; //This shows the current route
import csv from 'csv-parser';
import { pool } from "../conexion_db.js"


export async function uploadCostumersToTheDb() {

    const filePath = path.resolve('server/data/costumers.csv');
    const costumers = [];

    return new Promise((resolve, reject) => {
        fs.createReadStream(filePath)
            .pipe(csv())
            .on("data", (row) => {
                costumers.push([
                    row.id_costumer,
                    row.name_costumer,
                    row.dni,
                    row.adress,
                    row.phone,
                    row.email
                ]);
            })
            .on('end', async () => {
                try {
                    const sql = 'INSERT INTO costumers (id_costumer,name_costumer,dni,adress,phone,email) VALUES ?';
                    const [result] = await pool.query(sql, [costumers]);

                    console.log(`Se insertaron ${result.affectedRows} costumers.`);
                    resolve(); // End ok
                } catch (error) {
                    console.error('Error al insertar costumers:', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                console.error('Error al leer el archivo CSV de costumers:', err.message);
                reject(err);
            });
    });
}
