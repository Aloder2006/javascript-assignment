const router = require('express').Router();
const controller = require('./controller');

router.post('/', controller.insertBook);
router.post('/batch', controller.insertBatch);
router.patch('/Future', controller.updateFuture);
router.get('/title', controller.findByTitle);
router.get('/year', controller.findByYear);
router.get('/genre', controller.findByGenre);
router.get('/skip-limit', controller.skipLimit);
router.get('/year-integer', controller.findIntegerYears);
router.get('/exclude-genres', controller.excludeGenres);
router.delete('/before-year', controller.deleteBeforeYear);
router.get('/aggregate1', controller.aggregateByYear);
router.get('/aggregate2', controller.aggregateFields);
router.get('/aggregate3', controller.aggregateGenres);
router.get('/aggregate4', controller.aggregateLogs);

module.exports = router;
