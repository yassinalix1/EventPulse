require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('./models/user.model');
const Category = require('./models/category.model');
const Event = require('./models/event.model');
const Registration = require('./models/registration.model');
const Message = require('./models/message.model');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB connected for seeding');

  // Delete old data in an order that respects references:
  // Messages/Registrations point to Events/Users, so clear them first,
  // then Events (which reference Category/User), then Category and User.
  await Message.deleteMany({});
  await Registration.deleteMany({});
  await Event.deleteMany({});
  await Category.deleteMany({});
  await User.deleteMany({});
  console.log('Old data cleared');

  // Admin + sample attendee
  const hashedAdminPassword = await bcrypt.hash('admin1234', 12);
  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@eventpulse.com',
    password: hashedAdminPassword,
    role: 'admin',
  });

  const hashedAttendeePassword = await bcrypt.hash('attendee1234', 12);
  const attendee = await User.create({
    name: 'Sara Ahmed',
    email: 'sara@eventpulse.com',
    password: hashedAttendeePassword,
    role: 'attendee',
  });

  console.log('Users created');

  // Categories
  const categories = await Category.insertMany([
    { name: 'Music', description: 'Concerts, festivals and live shows' },
    { name: 'Tech', description: 'Conferences, workshops and hackathons' },
    { name: 'Sports', description: 'Tournaments and sporting events' },
  ]);
  console.log('Categories created');

  const [music, tech, sports] = categories;

  // Events
  const events = await Event.insertMany([
    {
      title: 'Summer Music Festival',
      description: 'A weekend of live music from local and international bands',
      category: music._id,
      date: new Date('2026-09-15'),
      city: 'Cairo',
      venue: 'Cairo Festival City Arena',
      capacity: 500,
      organizer: admin._id,
    },
    {
      title: 'Frontend Workshop',
      description: 'Hands-on workshop covering modern frontend development',
      category: tech._id,
      date: new Date('2026-10-01'),
      city: 'Cairo',
      venue: 'GrEEK Campus',
      capacity: 50,
      organizer: admin._id,
    },
    {
      title: 'National Hackathon',
      description: 'A 48-hour hackathon for developers and designers',
      category: tech._id,
      date: new Date('2026-11-05'),
      city: 'Alexandria',
      venue: 'Bibliotheca Alexandrina',
      capacity: 200,
      organizer: admin._id,
    },
    {
      title: 'City Football Cup',
      description: 'An amateur football tournament open to the public',
      category: sports._id,
      date: new Date('2026-12-20'),
      city: 'Giza',
      venue: 'Cairo Stadium',
      capacity: 1000,
      organizer: admin._id,
    },
  ]);
  console.log('Events created');

  // Sample registration + announcement
  await Registration.create({
    event: events[1]._id,
    attendee: attendee._id,
  });

  await Message.create({
    event: events[1]._id,
    sender: admin._id,
    text: 'Welcome to the Frontend Workshop! Doors open at 9 AM.',
  });

  console.log('Sample registration and announcement created');

  console.log('Seeding complete.');
  console.log(`Admin login -> email: admin@eventpulse.com, password: admin1234`);
  console.log(
    `Attendee login -> email: sara@eventpulse.com, password: attendee1234`
  );

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seeding failed:', err);
  process.exit(1);
});
