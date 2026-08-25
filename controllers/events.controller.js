const Event = require('../models/event.model');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

const ALLOWED_SORT_FIELDS = ['date', 'registrations'];

// GET /api/events
exports.getEvents = asyncHandler(async (req, res) => {
  const { category, city, startDate, endDate, search, page, limit, sortBy, order } =
    req.query;

  // --- Filtering ---
  const filter = {};
  if (category) filter.category = category;
  if (city) filter.city = city;

  if (startDate || endDate) {
    filter.date = {};
    if (startDate) filter.date.$gte = new Date(startDate);
    if (endDate) filter.date.$lte = new Date(endDate);
  }

  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ];
  }

  // --- Pagination ---
  const pageNum = parseInt(page) || 1;
  const limitNum = parseInt(limit) || 10;
  const skip = (pageNum - 1) * limitNum;

  // --- Sorting (safe whitelist) ---
  const sortField = ALLOWED_SORT_FIELDS.includes(sortBy) ? sortBy : 'date';
  const sortDirection = order === 'desc' ? -1 : 1;

  let query;

  if (sortField === 'registrations') {
    // Sort by number of registrations using an aggregation pipeline,
    // since "registrations" is not a stored field on Event.
    const pipeline = [
      { $match: filter },
      {
        $lookup: {
          from: 'registrations',
          localField: '_id',
          foreignField: 'event',
          as: 'registrations',
        },
      },
      { $addFields: { registrationsCount: { $size: '$registrations' } } },
      { $sort: { registrationsCount: sortDirection } },
      { $skip: skip },
      { $limit: limitNum },
      { $project: { registrations: 0 } },
    ];

    const [data, totalResult] = await Promise.all([
      Event.aggregate(pipeline),
      Event.countDocuments(filter),
    ]);

    await Event.populate(data, { path: 'category' });

    const total = totalResult;
    const totalPages = Math.ceil(total / limitNum);

    return res.status(200).json({
      status: 'success',
      total,
      page: pageNum,
      limit: limitNum,
      totalPages,
      data,
    });
  }

  const sort = { [sortField]: sortDirection };

  const [data, total] = await Promise.all([
    Event.find(filter).populate('category').sort(sort).skip(skip).limit(limitNum),
    Event.countDocuments(filter),
  ]);

  const totalPages = Math.ceil(total / limitNum);

  res.status(200).json({
    status: 'success',
    total,
    page: pageNum,
    limit: limitNum,
    totalPages,
    data,
  });
});

// GET /api/events/:id
exports.getEventById = asyncHandler(async (req, res, next) => {
  const event = await Event.findById(req.params.id)
    .populate('category')
    .populate('organizer');

  if (!event) {
    return next(new AppError('Event not found', 404));
  }

  res.status(200).json({ status: 'success', data: event });
});

// POST /api/events
exports.createEvent = asyncHandler(async (req, res) => {
  const { title, description, category, date, city, venue, capacity } = req.body;

  const event = await Event.create({
    title,
    description,
    category,
    date,
    city,
    venue,
    capacity,
    organizer: req.user.id,
  });

  res.status(201).json({ status: 'success', data: event });
});

// PATCH /api/events/:id
exports.updateEvent = asyncHandler(async (req, res, next) => {
  const event = await Event.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!event) {
    return next(new AppError('Event not found', 404));
  }

  res.status(200).json({ status: 'success', data: event });
});

// DELETE /api/events/:id
exports.deleteEvent = asyncHandler(async (req, res, next) => {
  const event = await Event.findByIdAndDelete(req.params.id);

  if (!event) {
    return next(new AppError('Event not found', 404));
  }

  res.status(200).json({ status: 'success', data: null });
});
