const router = require('express').Router();
const controller = require('./controller');
const currentUser = require('../../common/current-user');

router.use(currentUser);
router.post('/', controller.create);
router.patch('/all', controller.updateAll);
router.patch('/:noteId', controller.update);
router.put('/replace/:noteId', controller.replace);
router.delete('/:noteId', controller.remove);
router.get('/paginate-sort', controller.list);
router.get('/note-by-content', controller.byContent);
router.get('/note-with-user', controller.withUser);
router.get('/aggregate', controller.aggregate);
router.get('/:id', controller.get);
router.delete('/', controller.removeAll);

module.exports = router;
