const router = require('express').Router();
const requireAuth = require('../middleware/requireAuth');
const validate = require('../middleware/validate');
const ctrl = require('../controllers/registrations.controller');
const {
  createRegistrationRules,
  registrationIdRules,
} = require('../validators/registrationValidators');

router.post(
  '/',
  requireAuth,
  createRegistrationRules,
  validate,
  ctrl.registerForEvent
);

router.get('/my', requireAuth, ctrl.getMyRegistrations);

router.delete(
  '/:id',
  requireAuth,
  registrationIdRules,
  validate,
  ctrl.cancelRegistration
);

module.exports = router;
