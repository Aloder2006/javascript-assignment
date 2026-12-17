const router = require('express').Router();
const controller = require('./controller');

router.post('/books', controller.createBooks);
router.post('/authors', controller.insertAuthor);
router.post('/logs/capped', controller.createCappedLogs);
router.post('/books/index', controller.createTitleIndex);

module.exports = router;
