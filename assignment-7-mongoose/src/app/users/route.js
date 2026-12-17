const router = require('express').Router();
const controller = require('./controller');
const currentUser = require('../../common/current-user');

router.post('/signup', controller.signup);
router.post('/login', controller.login);
router.use(currentUser);
router.patch('/:id', controller.update);
router.delete('/', controller.remove);
router.get('/', controller.get);

module.exports = router;
