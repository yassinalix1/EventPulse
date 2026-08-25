const { body, param } = require('express-validator');

exports.createRegistrationRules = [
  body('event').isMongoId().withMessage('event must be a valid id'),
];

exports.registrationIdRules = [
  param('id').isMongoId().withMessage('Invalid registration id'),
];
