const db = require('./db'); // Conexión a la base de datos

class DetallePedido {
    constructor(id, pedido_id, producto_id, cantidad, precio, subtotal) {
        this.id = id;
        this.pedido_id = pedido_id;
        this.producto_id = producto_id;
        this.cantidad = cantidad;
        this.precio = precio; // Se calcula automáticamente desde la tabla productos
        this.subtotal = subtotal; // Se calcula automáticamente como precio * cantidad
    }

    // Obtener el precio según el producto_id
    static async getPrecioByProductoId(producto_id) {
        const sql = `SELECT precio FROM productos WHERE id = ?`;
        return new Promise((resolve, reject) => {
            db.query(sql, [producto_id], (err, results) => {
                if (err) return reject(err);
                if (results.length === 0) return resolve(null); // Producto no encontrado
                resolve(results[0].precio); // Retorna el precio del producto
            });
        });
    }

    // Crear un nuevo detalle de pedido
    async save() {
        const sql = `INSERT INTO detalle_pedido (pedido_id, producto_id, cantidad, precio, subtotal) 
                     VALUES (?, ?, ?, ?, ?)`;

        return new Promise(async (resolve, reject) => {
            try {
                // Obtener el precio del producto basado en producto_id
                const precio = await DetallePedido.getPrecioByProductoId(this.producto_id);
                if (!precio) return reject(new Error('Producto no encontrado'));

                // Calcula el subtotal
                this.precio = precio;
                this.subtotal = this.precio * this.cantidad;

                db.query(
                    sql,
                    [this.pedido_id, this.producto_id, this.cantidad, this.precio, this.subtotal],
                    (err, result) => {
                        if (err) return reject(err);
                        this.id = result.insertId; // Asignar el ID generado
                        resolve(this);
                    }
                );
            } catch (error) {
                reject(error);
            }
        });
    }

    // Actualizar un detalle de pedido existente
    async update() {
        const sql = `UPDATE detalle_pedido SET cantidad = ?, subtotal = ? WHERE id = ?`;

        return new Promise(async (resolve, reject) => {
            try {
                // Calcular nuevamente el subtotal basado en cantidad
                this.subtotal = this.precio * this.cantidad;

                db.query(
                    sql,
                    [this.cantidad, this.subtotal, this.id],
                    (err) => {
                        if (err) return reject(err);
                        resolve(this);
                    }
                );
            } catch (error) {
                reject(error);
            }
        });
    }

    // Obtener todos los detalles de pedidos
    static async getAll() {
        const sql = `SELECT * FROM detalle_pedido`;
        return new Promise((resolve, reject) => {
            db.query(sql, (err, results) => {
                if (err) return reject(err);
                resolve(results.map(row => new DetallePedido(
                    row.id, row.pedido_id, row.producto_id, row.cantidad, row.precio, row.subtotal
                )));
            });
        });
    }

    // Obtener detalles por ID de pedido
    static async getByPedidoId(pedido_id) {
        const sql = `SELECT * FROM detalle_pedido WHERE pedido_id = ?`;
        return new Promise((resolve, reject) => {
            db.query(sql, [pedido_id], (err, results) => {
                if (err) return reject(err);
                resolve(results.map(row => new DetallePedido(
                    row.id, row.pedido_id, row.producto_id, row.cantidad, row.precio, row.subtotal
                )));
            });
        });
    }

    // Eliminar un detalle de pedido por ID
    static async deleteById(id) {
        const sql = `DELETE FROM detalle_pedido WHERE id = ?`;
        return new Promise((resolve, reject) => {
            db.query(sql, [id], (err) => {
                if (err) return reject(err);
                resolve(true);
            });
        });
    }
}

module.exports = DetallePedido;