const router = require('express').Router();
const controller = require('./controller');

router.post('/', controller.insertLog);

module.exports = router;
