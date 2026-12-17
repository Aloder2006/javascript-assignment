const router = require('express').Router();
const controller = require('./controller');

router.post('/', controller.create);
router.delete('/:postId', controller.remove);
router.get('/details', controller.details);
router.get('/comment-count', controller.commentCount);

module.exports = router;
