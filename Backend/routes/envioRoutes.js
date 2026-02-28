const express = require('express');
const router = express.Router();
const envioController = require('../controllers/envioController');

router.get('/', envioController.getAllEnvios);
router.get('/:id', envioController.getEnvioById);
router.post('/', envioController.createEnvio);
router.put('/:id', envioController.updateEnvio);
router.delete('/:id', envioController.deleteEnvio);

module.exports = router;
