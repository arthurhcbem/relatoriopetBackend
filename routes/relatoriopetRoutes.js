const express = require('express');
const router = express.Router();
const relatoriopetController = require('../controllers/relatoriopetController');

router.get('/', relatoriopetController.listEntries);
router.get('/:id', relatoriopetController.getEntryById);
router.post('/', relatoriopetController.createEntry);
router.put('/:id', relatoriopetController.updateEntry);
router.delete('/:id', relatoriopetController.deleteEntry);

module.exports = router;
