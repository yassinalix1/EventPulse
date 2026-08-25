const router = require('express').Router();
const requireAuth = require('../middleware/requireAuth');
const requireRole = require('../middleware/requireRole');
const validate = require('../middleware/validate');
const ctrl = require('../controllers/announcements.controller');
const {
  createAnnouncementRules,
  eventIdParamRules,
} = require('../validators/announcementValidators');

router.post(
  '/',
  requireAuth,
  requireRole('admin'),
  createAnnouncementRules,
  validate,
  ctrl.createAnnouncement
);

router.get(
  '/:eventId',
  eventIdParamRules,
  validate,
  ctrl.getAnnouncements
);

module.exports = router;
