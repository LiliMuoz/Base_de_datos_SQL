// run the seeders
import { uploadInvoicesToTheDB } from "./load_invoices.js";
import { uploadTransactionsToTheDB } from "./load_transactions.js";
import { uploadCostumersToTheDb } from "./load_costumers.js";

(async () => {
    try {
        console.log('Iniciando seeders...');

        await uploadCostumersToTheDb()
        await uploadInvoicesToTheDB()
        await uploadTransactionsToTheDB()

        console.log('Todos los seeders ejecutados correctamente.');
    } catch (error) {
        console.error('Error ejecutando los seeders:', error.message);
    } finally {
        process.exit();
    }
})()

