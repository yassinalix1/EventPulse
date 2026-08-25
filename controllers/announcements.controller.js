const Message = require('../models/message.model');
const Event = require('../models/event.model');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

// POST /api/announcements  (admin only)
exports.createAnnouncement = asyncHandler(async (req, res, next) => {
  const { eventId, text } = req.body;

  const event = await Event.findById(eventId);
  if (!event) {
    return next(new AppError('Event not found', 404));
  }

  const message = await Message.create({
    event: eventId,
    sender: req.user.id,
    text,
  });

  const populated = await message.populate('sender', 'name email');

  // The io instance is attached to the app in app.js via app.set('io', io)
  const io = req.app.get('io');
  if (io) {
    io.to(eventId).emit('announcement', populated);
  }

  res.status(201).json({ status: 'success', data: populated });
});

// GET /api/announcements/:eventId  (public)
exports.getAnnouncements = asyncHandler(async (req, res) => {
  const { eventId } = req.params;

  const messages = await Message.find({ event: eventId })
    .sort({ createdAt: 1 })
    .populate('sender', 'name email');

  res.status(200).json({ status: 'success', data: messages });
});
