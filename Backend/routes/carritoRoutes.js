const express = require("express");
const router = express.Router();
const { getCarrito, addProducto, removeProducto } = require("../controllers/carritoController");

router.get("/:usuario_id", getCarrito);
router.post("/", addProducto);
router.delete("/:id", removeProducto);


module.exports = router;