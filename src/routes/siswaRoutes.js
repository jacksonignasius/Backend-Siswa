const express = require('express');
const c = require('../controllers/siswaController');

const router = express.Router();

router.get('/', c.getAllSiswa);
router.get('/:id', c.getSiswaById);
router.post('/', c.createSiswa);
router.put('/:id', c.updateSiswa);
router.delete('/:id', c.deleteSiswa);

module.exports = router;
