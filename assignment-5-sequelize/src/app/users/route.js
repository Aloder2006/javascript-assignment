const router = require('express').Router();
const controller = require('./controller');

router.post('/users/signup', controller.signup);
router.put('/users/:id', controller.put);
router.get(['/users/by-email', '/user/by-email'], controller.byEmail);
router.get('/user/:id', controller.byId);

module.exports = router;
