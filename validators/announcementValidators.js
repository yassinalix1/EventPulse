const { body, param } = require('express-validator');

exports.createAnnouncementRules = [
  body('eventId').isMongoId().withMessage('eventId must be a valid id'),
  body('text').trim().notEmpty().withMessage('text is required'),
];

exports.eventIdParamRules = [
  param('eventId').isMongoId().withMessage('Invalid event id'),
];
