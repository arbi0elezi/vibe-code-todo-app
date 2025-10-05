const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Calendaric Todo API',
      version: '1.0.0',
      description: 'A comprehensive REST API for managing calendar-based todos with rich text support, priority levels, and status tracking.',
      contact: {
        name: 'API Support',
        email: 'support@todoapp.com'
      },
      license: {
        name: 'ISC',
        url: 'https://opensource.org/licenses/ISC'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server'
      },
      {
        url: 'https://api.yourdomain.com',
        description: 'Production server'
      }
    ],
    tags: [
      {
        name: 'Todos',
        description: 'Todo management endpoints'
      },
      {
        name: 'Health',
        description: 'Health check endpoint'
      }
    ],
    components: {
      schemas: {
        Todo: {
          type: 'object',
          required: ['id', 'title', 'date', 'priority', 'status', 'createdAt', 'updatedAt'],
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
              description: 'Unique identifier for the todo',
              example: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'
            },
            title: {
              type: 'string',
              minLength: 1,
              maxLength: 200,
              description: 'Todo title',
              example: 'Complete project documentation'
            },
            description: {
              type: 'string',
              maxLength: 5000,
              description: 'Rich text description in HTML format',
              example: '<p>Review the <strong>API specifications</strong></p>',
              nullable: true
            },
            datetime: {
              type: 'string',
              format: 'date-time',
              description: 'Date and time for the todo',
              example: '2025-10-06T14:00:00.000Z',
              nullable: true
            },
            date: {
              type: 'string',
              format: 'date',
              description: 'Date for the todo (YYYY-MM-DD)',
              example: '2025-10-06'
            },
            priority: {
              type: 'string',
              enum: ['low', 'medium', 'high'],
              description: 'Priority level of the todo',
              example: 'high'
            },
            status: {
              type: 'string',
              enum: ['pending', 'in-progress', 'completed'],
              description: 'Current status of the todo',
              example: 'pending'
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Timestamp when the todo was created',
              example: '2025-10-06T10:00:00.000Z'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Timestamp when the todo was last updated',
              example: '2025-10-06T10:00:00.000Z'
            }
          }
        },
        TodoInput: {
          type: 'object',
          required: ['title'],
          properties: {
            title: {
              type: 'string',
              minLength: 1,
              maxLength: 200,
              description: 'Todo title',
              example: 'Complete project documentation'
            },
            description: {
              type: 'string',
              maxLength: 5000,
              description: 'Rich text description in HTML format',
              example: '<p>Review the <strong>API specifications</strong></p>'
            },
            datetime: {
              type: 'string',
              format: 'date-time',
              description: 'Date and time for the todo',
              example: '2025-10-06T14:00:00.000Z'
            },
            date: {
              type: 'string',
              format: 'date',
              description: 'Date for the todo (YYYY-MM-DD). Required if datetime is not provided.',
              example: '2025-10-06'
            },
            priority: {
              type: 'string',
              enum: ['low', 'medium', 'high'],
              description: 'Priority level of the todo',
              example: 'high',
              default: 'medium'
            },
            status: {
              type: 'string',
              enum: ['pending', 'in-progress', 'completed'],
              description: 'Current status of the todo',
              example: 'pending',
              default: 'pending'
            }
          }
        },
        TodoUpdate: {
          type: 'object',
          properties: {
            title: {
              type: 'string',
              minLength: 1,
              maxLength: 200,
              description: 'Todo title',
              example: 'Updated project documentation'
            },
            description: {
              type: 'string',
              maxLength: 5000,
              description: 'Rich text description in HTML format',
              example: '<p>Updated description</p>'
            },
            datetime: {
              type: 'string',
              format: 'date-time',
              description: 'Date and time for the todo',
              example: '2025-10-06T15:00:00.000Z'
            },
            date: {
              type: 'string',
              format: 'date',
              description: 'Date for the todo (YYYY-MM-DD)',
              example: '2025-10-07'
            },
            priority: {
              type: 'string',
              enum: ['low', 'medium', 'high'],
              description: 'Priority level of the todo',
              example: 'medium'
            },
            status: {
              type: 'string',
              enum: ['pending', 'in-progress', 'completed'],
              description: 'Current status of the todo',
              example: 'completed'
            }
          }
        },
        TodoList: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true
            },
            data: {
              type: 'object',
              properties: {
                todos: {
                  type: 'array',
                  items: {
                    $ref: '#/components/schemas/Todo'
                  }
                },
                pagination: {
                  type: 'object',
                  properties: {
                    total: {
                      type: 'integer',
                      description: 'Total number of todos',
                      example: 45
                    },
                    limit: {
                      type: 'integer',
                      description: 'Number of items per page',
                      example: 100
                    },
                    offset: {
                      type: 'integer',
                      description: 'Number of items skipped',
                      example: 0
                    },
                    hasMore: {
                      type: 'boolean',
                      description: 'Whether there are more items',
                      example: false
                    }
                  }
                }
              }
            }
          }
        },
        Statistics: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true
            },
            data: {
              type: 'object',
              properties: {
                total: {
                  type: 'integer',
                  description: 'Total number of todos',
                  example: 150
                },
                byStatus: {
                  type: 'object',
                  properties: {
                    pending: {
                      type: 'integer',
                      example: 45
                    },
                    'in-progress': {
                      type: 'integer',
                      example: 30
                    },
                    completed: {
                      type: 'integer',
                      example: 75
                    }
                  }
                },
                byPriority: {
                  type: 'object',
                  properties: {
                    low: {
                      type: 'integer',
                      example: 50
                    },
                    medium: {
                      type: 'integer',
                      example: 60
                    },
                    high: {
                      type: 'integer',
                      example: 40
                    }
                  }
                }
              }
            }
          }
        },
        Error: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false
            },
            error: {
              type: 'object',
              properties: {
                message: {
                  type: 'string',
                  description: 'Error message',
                  example: 'Todo not found'
                },
                code: {
                  type: 'string',
                  description: 'Error code',
                  example: 'TODO_NOT_FOUND'
                },
                details: {
                  type: 'array',
                  description: 'Detailed error information',
                  items: {
                    type: 'object',
                    properties: {
                      field: {
                        type: 'string',
                        example: 'title'
                      },
                      message: {
                        type: 'string',
                        example: 'Title is required'
                      }
                    }
                  }
                }
              }
            }
          }
        }
      },
      responses: {
        NotFound: {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Error'
              }
            }
          }
        },
        ValidationError: {
          description: 'Validation error',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Error'
              }
            }
          }
        },
        ServerError: {
          description: 'Internal server error',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Error'
              }
            }
          }
        }
      },
      parameters: {
        todoId: {
          name: 'id',
          in: 'path',
          required: true,
          description: 'Todo ID (UUID)',
          schema: {
            type: 'string',
            format: 'uuid'
          }
        },
        dateFilter: {
          name: 'date',
          in: 'query',
          description: 'Filter by specific date (YYYY-MM-DD)',
          schema: {
            type: 'string',
            format: 'date'
          }
        },
        startDateFilter: {
          name: 'startDate',
          in: 'query',
          description: 'Filter from this date (YYYY-MM-DD)',
          schema: {
            type: 'string',
            format: 'date'
          }
        },
        endDateFilter: {
          name: 'endDate',
          in: 'query',
          description: 'Filter until this date (YYYY-MM-DD)',
          schema: {
            type: 'string',
            format: 'date'
          }
        },
        statusFilter: {
          name: 'status',
          in: 'query',
          description: 'Filter by status',
          schema: {
            type: 'string',
            enum: ['pending', 'in-progress', 'completed']
          }
        },
        priorityFilter: {
          name: 'priority',
          in: 'query',
          description: 'Filter by priority',
          schema: {
            type: 'string',
            enum: ['low', 'medium', 'high']
          }
        },
        limitParam: {
          name: 'limit',
          in: 'query',
          description: 'Number of items to return',
          schema: {
            type: 'integer',
            minimum: 1,
            maximum: 100,
            default: 100
          }
        },
        offsetParam: {
          name: 'offset',
          in: 'query',
          description: 'Number of items to skip',
          schema: {
            type: 'integer',
            minimum: 0,
            default: 0
          }
        },
        sortParam: {
          name: 'sort',
          in: 'query',
          description: 'Field to sort by',
          schema: {
            type: 'string',
            enum: ['date', 'priority', 'createdAt', 'updatedAt', 'title'],
            default: 'date'
          }
        },
        orderParam: {
          name: 'order',
          in: 'query',
          description: 'Sort order',
          schema: {
            type: 'string',
            enum: ['ASC', 'DESC'],
            default: 'ASC'
          }
        }
      }
    }
  },
  apis: ['./src/routes/*.js', './server.js']
};

const specs = swaggerJsdoc(options);

module.exports = specs;
