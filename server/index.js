
import cors from "cors"
import express from "express"
import { pool } from "./conexion_db.js"

const app = express()
app.use(cors()) 
app.use(express.json()) 

// star the APIS

// API to get all customers
app.get('/costumers', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT 
                id_costumer,
                name_costumer,
                dni,
                adress,
                phone,
                email,
                created_at,
                updated_at
            FROM costumers
            ORDER BY name_costumer ASC
        `);

        res.json(rows);

    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});

// API to get a specific customer by ID
app.get('/costumers/:id_costumer', async (req, res) => {
    try {
        const { id_costumer } = req.params;

        const [rows] = await pool.query(`
            SELECT 
                id_costumer,
                name_costumer,
                dni,
                adress,
                phone,
                email,
                created_at,
                updated_at
            FROM costumers 
            WHERE id_costumer = ?
        `, [id_costumer]);

        if (rows.length === 0) {
            return res.status(404).json({
                status: 'error',
                message: 'Customer no encontrado'
            });
        }

        res.json(rows[0]);

    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});

// API to search for customers by ID
app.get('/costumers/dni/:dni', async (req, res) => {
    try {
        const { dni } = req.params;

        const [rows] = await pool.query(`
            SELECT 
                id_costumer,
                name_costumer,
                dni,
                adress,
                phone,
                email,
                created_at,
                updated_at
            FROM costumers 
            WHERE dni = ?
        `, [dni]);

        if (rows.length === 0) {
            return res.status(404).json({
                status: 'error',
                message: 'Customer con ese DNI no encontrado'
            });
        }

        res.json(rows[0]);

    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});

// API to search for customers by email
app.get('/costumers/email/:email', async (req, res) => {
    try {
        const { email } = req.params;

        const [rows] = await pool.query(`
            SELECT 
                id_costumer,
                name_costumer,
                dni,
                adress,
                phone,
                email,
                created_at,
                updated_at
            FROM costumers 
            WHERE email = ?
        `, [email]);

        if (rows.length === 0) {
            return res.status(404).json({
                status: 'error',
                message: 'Customer con ese email no encontrado'
            });
        }

        res.json(rows[0]);

    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});


// POST
app.post('/costumers', async (req, res) => {
    try {
        const { name_costumer, dni, adress, phone, email } = req.body;

        if (!name_costumer || !dni || !phone || !email) {
            return res.status(400).json({
                status: 'error',
                message: 'Los campos name_costumer, dni, phone y email son requeridos'
            });
        }

        const [existingDni] = await pool.query(
            'SELECT id_costumer FROM costumers WHERE dni = ?',
            [dni]
        );

        if (existingDni.length > 0) {
            return res.status(400).json({
                status: 'error',
                message: 'Ya existe un customer con ese DNI'
            });
        }

        const [existingEmail] = await pool.query(
            'SELECT id_costumer FROM costumers WHERE email = ?',
            [email]
        );

        if (existingEmail.length > 0) {
            return res.status(400).json({
                status: 'error',
                message: 'Ya existe un customer con ese email'
            });
        }

        const [result] = await pool.query(`
            INSERT INTO costumers (name_costumer, dni, adress, phone, email)
            VALUES (?, ?, ?, ?, ?)
        `, [name_costumer, dni, adress || null, phone, email]);


        const [newCustomer] = await pool.query(
            'SELECT * FROM costumers WHERE id_costumer = ?',
            [result.insertId]
        );

        res.status(201).json({
            status: 'success',
            message: 'Customer creado exitosamente',
            data: newCustomer[0]
        });

    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});


// PUT

app.put('/costumers/:id_costumer', async (req, res) => {
    try {
        const { id_costumer } = req.params;
        const { name_costumer, dni, adress, phone, email } = req.body;

        // Validar campos requeridos
        if (!name_costumer || !dni || !phone || !email) {
            return res.status(400).json({
                status: 'error',
                message: 'Los campos name_costumer, dni, phone y email son requeridos'
            });
        }

  
        const [existingCustomer] = await pool.query(
            'SELECT id_costumer FROM costumers WHERE id_costumer = ?',
            [id_costumer]
        );

        if (existingCustomer.length === 0) {
            return res.status(404).json({
                status: 'error',
                message: 'Customer no encontrado'
            });
        }

        const [existingDni] = await pool.query(
            'SELECT id_costumer FROM costumers WHERE dni = ? AND id_costumer != ?',
            [dni, id_costumer]
        );

        if (existingDni.length > 0) {
            return res.status(400).json({
                status: 'error',
                message: 'Ya existe otro customer con ese DNI'
            });
        }


        const [existingEmail] = await pool.query(
            'SELECT id_costumer FROM costumers WHERE email = ? AND id_costumer != ?',
            [email, id_costumer]
        );

        if (existingEmail.length > 0) {
            return res.status(400).json({
                status: 'error',
                message: 'Ya existe otro customer con ese email'
            });
        }

        const [result] = await pool.query(`
            UPDATE costumers 
            SET name_costumer = ?, dni = ?, adress = ?, phone = ?, email = ?
            WHERE id_costumer = ?
        `, [name_costumer, dni, adress || null, phone, email, id_costumer]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                status: 'error',
                message: 'No se pudo actualizar el customer'
            });
        }

 
        const [updatedCustomer] = await pool.query(
            'SELECT * FROM costumers WHERE id_costumer = ?',
            [id_costumer]
        );

        res.json({
            status: 'success',
            message: 'Customer actualizado exitosamente',
            data: updatedCustomer[0]
        });

    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});


// DELETE

app.delete('/costumers/:id_costumer', async (req, res) => {
    try {
        const { id_costumer } = req.params;

    
        const [existingCustomer] = await pool.query(
            'SELECT id_costumer FROM costumers WHERE id_costumer = ?',
            [id_costumer]
        );

        if (existingCustomer.length === 0) {
            return res.status(404).json({
                status: 'error',
                message: 'Customer no encontrado'
            });
        }

    
        const [result] = await pool.query(
            'DELETE FROM costumers WHERE id_costumer = ?',
            [id_costumer]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                status: 'error',
                message: 'No se pudo eliminar el customer'
            });
        }

        res.json({
            status: 'success',
            message: 'Customer eliminado exitosamente'
        });

    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});




// CONSULTAS AVANZADAS


// 1. Total 
app.get('/reports/total-pagado-por-cliente', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT 
                c.id_costumer,
                c.name_costumer,
                c.dni,
                c.email,
                COALESCE(SUM(t.transaction_amount), 0) as total_pagado,
                COUNT(t.id_transaction) as total_transacciones
            FROM costumers c
            LEFT JOIN invoices i ON c.id_costumer = i.id_costumer
            LEFT JOIN transactions t ON i.invoice = t.invoice AND t.state = 'completada'
            GROUP BY c.id_costumer, c.name_costumer, c.dni, c.email
            ORDER BY total_pagado DESC
        `);

        res.json({
            status: 'success',
            message: 'Reporte de total pagado por cliente',
            data: rows
        });

    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});

// 2. customer and transactions
app.get('/reports/facturas-pendientes', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT 
                i.invoice,
                c.name_costumer,
                c.dni,
                c.email,
                i.period_billing,
                i.invoiced_amount,
                i.amount_paid,
                ROUND((i.invoiced_amount - i.amount_paid), 2) as saldo_pendiente,
                t.id_transaction,
                t.transaction_amount,
                t.state as estado_transaccion,
                t.platform,
                t.date_time
            FROM invoices i
            JOIN costumers c ON i.id_costumer = c.id_costumer
            LEFT JOIN transactions t ON i.invoice = t.invoice
            WHERE i.invoiced_amount > i.amount_paid
            ORDER BY saldo_pendiente DESC
        `);

        res.json({
            status: 'success',
            message: 'Reporte de facturas pendientes',
            data: rows
        });

    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});

// 3. List transactions
app.get('/reports/transacciones-por-plataforma/:platform', async (req, res) => {
    try {
        const { platform } = req.params;

        const [rows] = await pool.query(`
            SELECT 
                t.id_transaction,
                t.date_time,
                t.transaction_amount,
                t.state,
                t.transaction_type,
                t.platform,
                c.name_costumer,
                c.dni,
                c.email,
                i.invoice,
                i.period_billing,
                i.invoiced_amount,
                i.amount_paid
            FROM transactions t
            JOIN invoices i ON t.invoice = i.invoice
            JOIN costumers c ON i.id_costumer = c.id_costumer
            WHERE t.platform = ?
            ORDER BY t.date_time DESC
        `, [platform]);

        if (rows.length === 0) {
            return res.status(404).json({
                status: 'error',
                message: `No se encontraron transacciones para la plataforma: ${platform}`
            });
        }

        res.json({
            status: 'success',
            message: `Transacciones de la plataforma: ${platform}`,
            data: rows
        });

    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});

// 4. GET general 
app.get('/reports/resumen-general', async (req, res) => {
    try {
        // Total customers
        const [totalCustomers] = await pool.query('SELECT COUNT(*) as total FROM costumers');
        
        // Toatl
        const [totalInvoices] = await pool.query('SELECT COUNT(*) as total FROM invoices');
        
        // Total transactions
        const [totalTransactions] = await pool.query('SELECT COUNT(*) as total FROM transactions');
        
        const [totales] = await pool.query(`
            SELECT 
                SUM(invoiced_amount) as total_facturado,
                SUM(amount_paid) as total_pagado,
                SUM(invoiced_amount - amount_paid) as total_pendiente
            FROM invoices
        `);
        
        // Transactions fos status
        const [transaccionesPorEstado] = await pool.query(`
            SELECT 
                state,
                COUNT(*) as cantidad,
                SUM(transaction_amount) as monto_total
            FROM transactions
            GROUP BY state
        `);

        res.json({
            status: 'success',
            message: 'Resumen general del sistema',
            data: {
                customers: totalCustomers[0].total,
                invoices: totalInvoices[0].total,
                transactions: totalTransactions[0].total,
                finanzas: {
                    total_facturado: totales[0].total_facturado || 0,
                    total_pagado: totales[0].total_pagado || 0,
                    total_pendiente: totales[0].total_pendiente || 0
                },
                transacciones_por_estado: transaccionesPorEstado
            }
        });

    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});

// 5. Top 10 costumers
app.get('/reports/top-clientes-facturacion', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT 
                c.id_costumer,
                c.name_costumer,
                c.dni,
                c.email,
                COUNT(i.invoice) as total_facturas,
                SUM(i.invoiced_amount) as total_facturado,
                SUM(i.amount_paid) as total_pagado,
                ROUND((SUM(i.amount_paid) / SUM(i.invoiced_amount)) * 100, 2) as porcentaje_pagado
            FROM costumers c
            LEFT JOIN invoices i ON c.id_costumer = i.id_costumer
            GROUP BY c.id_costumer, c.name_costumer, c.dni, c.email
            HAVING total_facturado > 0
            ORDER BY total_facturado DESC
            LIMIT 10
        `);

        res.json({
            status: 'success',
            message: 'Top 10 clientes con mayor facturación',
            data: rows
        });

    } catch (error) {
        res.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});

//Start the server when everything is ready
app.listen(3000, () => {
    console.log("servidor prepado correctamente en http://localhost:3000");
})