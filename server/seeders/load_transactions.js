import fs from 'fs'; 
import path from 'path'; 
import csv from 'csv-parser';
import { pool } from "../conexion_db.js"


//function to load database
export async function uploadTransactionsToTheDB() {

    const filePath = path.resolve('server/data/transactions.csv');
    const transactions = [];

    return new Promise((resolve, reject) => {
        fs.createReadStream(filePath)
            .pipe(csv())
            .on("data", (row) => {
                transactions.push([
                    row.id_transaction,
                    row.date_time,
                    row.transaction_amount,
                    row.state,
                    row.transaction_type,
                    row.platform,
                    row.invoice
                ]);
            })
            .on('end', async () => {
                try {
                    const sql = 'INSERT INTO transactions (id_transaction,date_time,transaction_amount,state,transaction_type,platform,invoice) VALUES ?';
                    const [result] = await pool.query(sql, [transactions]);

                    console.log(`Se insertaron ${result.affectedRows} transactions.`);
                    resolve(); 
                } catch (error) {
                    console.error('Error al insertar transactions:', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                console.error('Error al leer el archivo CSV de transactions:', err.message);
                reject(err);
            });
    });
}