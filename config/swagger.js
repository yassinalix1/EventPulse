const swaggerJSDoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'EventPulse API',
      version: '1.0.0',
      description: 'Backend API for the EventPulse Event Management Platform',
    },
    servers: [{ url: '/' }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    paths: {
      '/api/auth/register': {
        post: {
          tags: ['Auth'],
          summary: 'Register a new user',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['name', 'email', 'password'],
                  properties: {
                    name: { type: 'string' },
                    email: { type: 'string' },
                    password: { type: 'string' },
                  },
                },
              },
            },
          },
          responses: {
            201: { description: 'User registered successfully' },
            400: { description: 'Email already registered' },
            422: { description: 'Validation error' },
          },
        },
      },
      '/api/auth/login': {
        post: {
          tags: ['Auth'],
          summary: 'Log in and receive a JWT',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['email', 'password'],
                  properties: {
                    email: { type: 'string' },
                    password: { type: 'string' },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: 'Login successful, returns JWT' },
            401: { description: 'Invalid credentials' },
          },
        },
      },
      '/api/events': {
        get: {
          tags: ['Events'],
          summary: 'List events with filtering, pagination, sorting, search',
          parameters: [
            { name: 'category', in: 'query', schema: { type: 'string' } },
            { name: 'city', in: 'query', schema: { type: 'string' } },
            { name: 'startDate', in: 'query', schema: { type: 'string' } },
            { name: 'endDate', in: 'query', schema: { type: 'string' } },
            { name: 'search', in: 'query', schema: { type: 'string' } },
            { name: 'page', in: 'query', schema: { type: 'integer' } },
            { name: 'limit', in: 'query', schema: { type: 'integer' } },
            { name: 'sortBy', in: 'query', schema: { type: 'string' } },
            { name: 'order', in: 'query', schema: { type: 'string' } },
          ],
          responses: { 200: { description: 'A paginated list of events' } },
        },
        post: {
          tags: ['Events'],
          summary: 'Create a new event (admin only)',
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: [
                    'title',
                    'description',
                    'category',
                    'date',
                    'city',
                    'venue',
                    'capacity',
                  ],
                  properties: {
                    title: { type: 'string' },
                    description: { type: 'string' },
                    category: { type: 'string' },
                    date: { type: 'string', format: 'date' },
                    city: { type: 'string' },
                    venue: { type: 'string' },
                    capacity: { type: 'integer' },
                  },
                },
              },
            },
          },
          responses: {
            201: { description: 'Event created' },
            401: { description: 'Not authenticated' },
            403: { description: 'Not authorized' },
            422: { description: 'Validation error' },
          },
        },
      },
      '/api/events/{id}': {
        get: {
          tags: ['Events'],
          summary: 'Get a single event by id',
          parameters: [
            { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
          ],
          responses: {
            200: { description: 'Event found' },
            404: { description: 'Event not found' },
          },
        },
        patch: {
          tags: ['Events'],
          summary: 'Update an event (admin only)',
          security: [{ bearerAuth: [] }],
          parameters: [
            { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
          ],
          responses: {
            200: { description: 'Event updated' },
            403: { description: 'Not authorized' },
            404: { description: 'Event not found' },
          },
        },
        delete: {
          tags: ['Events'],
          summary: 'Delete an event (admin only)',
          security: [{ bearerAuth: [] }],
          parameters: [
            { name: 'id', in: 'path', required: true, schema: { type: 'string' } },
          ],
          responses: {
            200: { description: 'Event deleted' },
            403: { description: 'Not authorized' },
            404: { description: 'Event not found' },
          },
        },
      },
    },
  },
  apis: [],
};

module.exports = swaggerJSDoc(options);
