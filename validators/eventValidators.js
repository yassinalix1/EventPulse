const { body, param } = require('express-validator');

exports.createEventRules = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('category').isMongoId().withMessage('Category must be a valid id'),
  body('date').isISO8601().toDate().withMessage('Date must be a valid date'),
  body('city').trim().notEmpty().withMessage('City is required'),
  body('venue').trim().notEmpty().withMessage('Venue is required'),
  body('capacity')
    .isInt({ min: 1 })
    .withMessage('Capacity must be a positive number'),
];

exports.updateEventRules = [
  param('id').isMongoId().withMessage('Invalid event id'),
  body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
  body('description')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Description cannot be empty'),
  body('category').optional().isMongoId().withMessage('Category must be a valid id'),
  body('date').optional().isISO8601().toDate().withMessage('Date must be a valid date'),
  body('city').optional().trim().notEmpty().withMessage('City cannot be empty'),
  body('venue').optional().trim().notEmpty().withMessage('Venue cannot be empty'),
  body('capacity')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Capacity must be a positive number'),
];

exports.eventIdRules = [param('id').isMongoId().withMessage('Invalid event id')];
