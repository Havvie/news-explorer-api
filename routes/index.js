const router = require('express').Router();

const usersRouter = require('./users');
const articlesRouter = require('./articles');
const { createUser, login } = require('../controllers/users');
const auth = require('../middlewares/auth');
const { NotFoundError } = require('../utils/errors');

const {
  validateSignup,
  validateSignin,
} = require('../validations/validation');

router.post('/signup', validateSignup, createUser);
router.post('/signin', validateSignin, login);

router.use(auth);

router.use('/users', usersRouter);
router.use('/articles', articlesRouter);

router.use((req, res, next) => {
  next(new NotFoundError('Requested resource not found'));
});

module.exports = router;
