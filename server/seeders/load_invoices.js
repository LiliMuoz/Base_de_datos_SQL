import fs from 'fs'; 
import path from 'path'; 
import csv from 'csv-parser';
import { pool } from "../conexion_db.js"

// function to load database
export async function uploadInvoicesToTheDB() {

    const filePath = path.resolve('server/data/invoices.csv');
    const invoices = [];

    return new Promise((resolve, reject) => {
        fs.createReadStream(filePath)
            .pipe(csv())
            .on("data", (row) => {
                invoices.push([
                    row.invoice,
                    row.id_costumer,
                    row.period_billing,
                    row.invoiced_amount,
                    row.amount_paid
                ]);
            })
            .on('end', async () => {
                try {
                    const sql = 'INSERT INTO invoices (invoice,id_costumer,period_billing,invoiced_amount,amount_paid) VALUES ?';
                    const [result] = await pool.query(sql, [invoices]);

                    console.log(`Se insertaron ${result.affectedRows} invoices.`);
                    resolve(); // End ok
                } catch (error) {
                    console.error('Error al insertar invoices:', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                console.error('Error al leer el archivo CSV de invoices:', err.message);
                reject(err);
            });
    });
}