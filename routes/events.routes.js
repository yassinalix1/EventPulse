const router = require('express').Router();
const requireAuth = require('../middleware/requireAuth');
const requireRole = require('../middleware/requireRole');
const validate = require('../middleware/validate');
const ctrl = require('../controllers/events.controller');
const {
  createEventRules,
  updateEventRules,
  eventIdRules,
} = require('../validators/eventValidators');

router.get('/', ctrl.getEvents);
router.get('/:id', eventIdRules, validate, ctrl.getEventById);

router.post(
  '/',
  requireAuth,
  requireRole('admin'),
  createEventRules,
  validate,
  ctrl.createEvent
);

router.patch(
  '/:id',
  requireAuth,
  requireRole('admin'),
  updateEventRules,
  validate,
  ctrl.updateEvent
);

router.delete(
  '/:id',
  requireAuth,
  requireRole('admin'),
  eventIdRules,
  validate,
  ctrl.deleteEvent
);

module.exports = router;
