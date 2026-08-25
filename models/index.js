// Requiring every model here guarantees each schema is registered with
// Mongoose exactly once when the app starts — even models that no
// controller imports directly (e.g. Category, which is only ever
// referenced indirectly through Event.populate('category')).
require('./user.model');
require('./category.model');
require('./event.model');
require('./registration.model');
require('./message.model');
