const timestamp = { type: 'string', example: '2026-12-02 13:45:10' }
const requestPath = { type: 'string', example: '/v1/hospital/m-biodata' }

const okData = (data) => ({
  type: 'object',
  required: ['path', 'timestamp', 'status', 'message', 'data'],
  properties: {
    path: requestPath,
    timestamp,
    status: { type: 'integer', example: 200 },
    message: { type: 'string', example: 'success' },
    data
  }
})

const okNoData = (description) => ({
  description,
  content: {
    'application/json': {
      schema: {
        type: 'object',
        required: ['path', 'timestamp', 'status', 'message'],
        properties: {
          path: requestPath,
          timestamp,
          status: { type: 'integer', example: 200 },
          message: { type: 'string', example: 'success' }
        }
      }
    }
  }
})

const errorPayload = (description) => ({
  description,
  content: {
    'application/json': {
      schema: { $ref: '#/components/schemas/ErrorResponse' }
    }
  }
})

const okResponse = (description, data) => ({
  description,
  content: {
    'application/json': {
      schema: okData(data)
    }
  }
})

const biodataFields = {
  id: { type: 'integer', example: 1 },
  fullname: { type: 'string', nullable: true, maxLength: 255, example: 'John Doe' },
  mobilePhone: { type: 'string', nullable: true, maxLength: 15, example: '081234567890' },
  image: { type: 'string', format: 'byte', nullable: true, description: 'Image stored as a BLOB and returned as a base64 string.' },
  imagePath: { type: 'string', nullable: true, maxLength: 255, example: '/images/1.png' },
  createdBy: { type: 'integer', example: 0 },
  createdOn: { type: 'string', example: '2026-12-02 13:45:10' },
  modifiedBy: { type: 'integer', nullable: true },
  modifiedOn: { type: 'string', nullable: true, example: '2026-12-02 13:45:10' },
  deletedBy: { type: 'integer', nullable: true },
  deletedOn: { type: 'string', nullable: true, example: '2026-12-02 13:45:10' },
  isDelete: { type: 'boolean', example: false }
}

const biodataItemFields = {
  id: biodataFields.id,
  fullname: biodataFields.fullname,
  mobilePhone: biodataFields.mobilePhone,
  image: biodataFields.image,
  imagePath: biodataFields.imagePath,
  isDelete: biodataFields.isDelete
}

const biodataSchema = {
  type: 'object',
  required: ['id', 'isDelete'],
  properties: biodataFields
}

const biodataItemSchema = {
  type: 'object',
  required: ['id', 'isDelete'],
  properties: biodataItemFields
}

const biodataBodyProperties = {
  id: { type: 'integer', description: 'When supplied on create, the record is inserted with this id.', example: 1 },
  fullname: { type: 'string', maxLength: 255, nullable: true, example: 'John Doe' },
  mobilePhone: { type: 'string', maxLength: 15, nullable: true, example: '081234567890' },
  image: { type: 'string', format: 'binary', description: 'Image file (field name: image).' },
  imagePath: { type: 'string', maxLength: 255, nullable: true, example: '/images/1.png' },
  isDelete: { type: 'boolean', nullable: true, example: false }
}

const sortState = {
  type: 'object',
  properties: {
    empty: { type: 'boolean', example: true },
    sorted: { type: 'boolean', example: true },
    unsorted: { type: 'boolean', example: false }
  }
}

const idParameter = {
  name: 'id',
  in: 'path',
  required: true,
  description: 'Numeric biodata id.',
  schema: { type: 'string', pattern: '^\\d+$' },
  example: '1'
}

const listParameters = [
  {
    name: 'search',
    in: 'query',
    description: 'Global search over fullname, mobilePhone and imagePath. Only letters, digits and whitespace are allowed.',
    schema: { type: 'string', maxLength: 100 },
    example: 'John'
  },
  {
    name: 'page',
    in: 'query',
    description: 'Zero-based page number.',
    schema: { type: 'string', default: '0' },
    example: '0'
  },
  {
    name: 'size',
    in: 'query',
    description: 'Number of rows per page.',
    schema: { type: 'string', default: '5' },
    example: '5'
  },
  {
    name: 'sort',
    in: 'query',
    description: 'JSON array of sort rules. Defaults to id ascending.',
    schema: { type: 'string', default: '[]' },
    example: '[{"id":"fullname","desc":false}]'
  },
  {
    name: 'filter',
    in: 'query',
    description: 'JSON array of filter rules. EQUALS performs an exact match; any other matchMode behaves as LIKE.',
    schema: { type: 'string', default: '[]' },
    example: '[{"id":"fullname","value":"John","matchMode":"EQUALS"}]'
  }
]

const spec = {
  openapi: '3.0.3',
  info: {
    title: 'Express CRUD Demo API',
    version: '1.0.0',
    description: 'REST API for the hospital m-biodata module, plus hello-world demo routes. Biodata images are uploaded as multipart files, stored as BLOBs and returned as base64 strings. No authentication is required.'
  },
  servers: [
    { url: '/', description: 'Current server' },
    { url: 'https://localhost:7000', description: 'Local development (HTTPS)' }
  ],
  tags: [
    { name: 'Health', description: 'Liveness and database connectivity check.' },
    { name: 'Hello World', description: 'Demo routes for paths, queries, payloads and simulated errors.' },
    { name: 'Biodata', description: 'CRUD operations for hospital biodata.' }
  ],
  paths: {
    '/health': {
      get: {
        tags: ['Health'],
        summary: 'Check service and database health',
        operationId: 'getHealth',
        responses: {
          200: okResponse('Service and database are reachable.', {
            type: 'object',
            required: ['status', 'database'],
            properties: {
              status: { type: 'string', example: 'ok' },
              database: { type: 'string', example: 'connected' }
            }
          }),
          503: errorPayload('Database is unavailable.')
        }
      }
    },
    '/v1/hello-world': {
      get: {
        tags: ['Hello World'],
        summary: 'Return a greeting',
        operationId: 'helloWorld',
        responses: {
          200: okResponse('Greeting returned.', { type: 'string', example: 'hello world!' })
        }
      }
    },
    '/v1/hello-world/path/{message}': {
      get: {
        tags: ['Hello World'],
        summary: 'Echo a path parameter',
        operationId: 'helloWorldPath',
        parameters: [
          { name: 'message', in: 'path', required: true, schema: { type: 'string' }, example: 'hello' }
        ],
        responses: {
          200: okResponse('Path parameter echoed.', { type: 'string', example: 'hello' })
        }
      }
    },
    '/v1/hello-world/query': {
      get: {
        tags: ['Hello World'],
        summary: 'Echo an optional query parameter',
        operationId: 'helloWorldQuery',
        parameters: [
          { name: 'message', in: 'query', required: false, schema: { type: 'string' }, example: 'hello' }
        ],
        responses: {
          200: okResponse('Query parameter echoed, or null when omitted.', {
            type: 'string',
            nullable: true,
            example: 'hello'
          })
        }
      }
    },
    '/v1/hello-world/payload': {
      post: {
        tags: ['Hello World'],
        summary: 'Echo a validated message payload',
        operationId: 'helloWorldPayload',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['message'],
                properties: {
                  message: { type: 'string', minLength: 5, maxLength: 20, example: 'hello world!' }
                }
              }
            }
          }
        },
        responses: {
          200: okResponse('Validated message echoed.', {
            type: 'object',
            properties: { message: { type: 'string', example: 'hello world!' } }
          }),
          400: {
            description: 'Message is missing, empty or outside the 5-20 character range.',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/DirectErrorResponse' }
              }
            }
          }
        }
      }
    },
    '/v1/hello-world/error/{type}': {
      get: {
        tags: ['Hello World'],
        summary: 'Simulate an error response',
        operationId: 'helloWorldError',
        description: 'Returns HTTP 503 when type is "503", HTTP 500 when type is "500", and success for any other value.',
        parameters: [
          {
            name: 'type',
            in: 'path',
            required: true,
            schema: { type: 'string', enum: ['500', '503'] },
            example: '503'
          }
        ],
        responses: {
          200: okResponse('No simulated error for this type.', { nullable: true, example: null }),
          500: {
            description: 'Simulated internal server error.',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/DirectErrorResponse' }
              }
            }
          },
          503: {
            description: 'Simulated service unavailable error.',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/DirectErrorResponse' }
              }
            }
          }
        }
      }
    },
    '/v1/hospital/m-biodata': {
      post: {
        tags: ['Biodata'],
        summary: 'Create a biodata record',
        operationId: 'createBiodata',
        description: 'Accepts multipart/form-data so the image file can be uploaded in the image field. JSON bodies without an image are also accepted.',
        requestBody: {
          required: true,
          content: {
            'multipart/form-data': {
              schema: { $ref: '#/components/schemas/CreateBiodataRequest' }
            },
            'application/json': {
              schema: { $ref: '#/components/schemas/CreateBiodataRequest' }
            }
          }
        },
        responses: {
          200: okNoData('Biodata created.'),
          400: errorPayload('Invalid request body, field too long or id already exists.'),
          413: errorPayload('Uploaded file is too large.'),
          503: errorPayload('Database is unavailable.')
        }
      },
      get: {
        tags: ['Biodata'],
        summary: 'List biodata records with paging, sorting and filtering',
        operationId: 'listBiodata',
        parameters: listParameters,
        responses: {
          200: okResponse('Page of biodata records.', { $ref: '#/components/schemas/PagedBiodata' }),
          400: errorPayload('Invalid paging, search, sort or filter parameter.'),
          503: errorPayload('Database is unavailable.')
        }
      },
      put: {
        tags: ['Biodata'],
        summary: 'Replace a biodata record',
        operationId: 'updateBiodata',
        description: 'The id is supplied in the body. Accepts multipart/form-data to replace the image file. Sending isDelete=true marks the record as deleted.',
        requestBody: {
          required: true,
          content: {
            'multipart/form-data': {
              schema: { $ref: '#/components/schemas/UpdateBiodataRequest' }
            },
            'application/json': {
              schema: { $ref: '#/components/schemas/UpdateBiodataRequest' }
            }
          }
        },
        responses: {
          200: okNoData('Biodata updated.'),
          400: errorPayload('Invalid request body, field too long or record not found.'),
          413: errorPayload('Uploaded file is too large.'),
          503: errorPayload('Database is unavailable.')
        }
      }
    },
    '/v1/hospital/m-biodata/{id}': {
      parameters: [idParameter],
      get: {
        tags: ['Biodata'],
        summary: 'Get one biodata record',
        operationId: 'getBiodataById',
        responses: {
          200: okResponse('Biodata record.', biodataSchema),
          400: errorPayload('Invalid id or record not found.'),
          503: errorPayload('Database is unavailable.')
        }
      },
      delete: {
        tags: ['Biodata'],
        summary: 'Delete a biodata record',
        operationId: 'deleteBiodata',
        description: 'Permanently removes the record from the table.',
        responses: {
          200: okNoData('Biodata deleted.'),
          400: errorPayload('Invalid id or record not found.'),
          503: errorPayload('Database is unavailable.')
        }
      }
    }
  },
  components: {
    schemas: {
      Biodata: biodataSchema,
      BiodataItem: biodataItemSchema,
      CreateBiodataRequest: {
        type: 'object',
        properties: biodataBodyProperties
      },
      UpdateBiodataRequest: {
        type: 'object',
        required: ['id'],
        properties: biodataBodyProperties
      },
      SortRule: {
        type: 'object',
        required: ['id', 'desc'],
        properties: {
          id: { type: 'string', example: 'fullname' },
          desc: { type: 'boolean', example: false }
        }
      },
      FilterRule: {
        type: 'object',
        required: ['id', 'value', 'matchMode'],
        properties: {
          id: { type: 'string', example: 'fullname' },
          value: { oneOf: [{ type: 'string' }, { type: 'number' }, { type: 'array', items: {} }], example: 'John' },
          matchMode: {
            type: 'string',
            enum: ['CONTAINS', 'EQUALS', 'NOT', 'LESS_THAN', 'GREATER_THAN', 'BETWEEN'],
            example: 'EQUALS'
          }
        }
      },
      PagedBiodata: {
        type: 'object',
        required: ['content', 'pageable', 'sort', 'totalPages', 'totalElements', 'size', 'number', 'numberOfElements', 'last', 'first', 'empty'],
        properties: {
          content: { type: 'array', items: biodataItemSchema },
          pageable: {
            type: 'object',
            properties: {
              offset: { type: 'integer', example: 0 },
              pageNumber: { type: 'integer', example: 0 },
              pageSize: { type: 'integer', example: 5 },
              paged: { type: 'boolean', example: true },
              unPaged: { type: 'boolean', example: false },
              sort: sortState
            }
          },
          sort: sortState,
          totalPages: { type: 'integer', example: 1 },
          totalElements: { type: 'integer', example: 1 },
          size: { type: 'integer', example: 5 },
          number: { type: 'integer', example: 0 },
          numberOfElements: { type: 'integer', example: 1 },
          last: { type: 'boolean', example: true },
          first: { type: 'boolean', example: true },
          empty: { type: 'boolean', example: false }
        }
      },
      ErrorResponse: {
        type: 'object',
        required: ['path', 'timestamp', 'status', 'message'],
        properties: {
          path: requestPath,
          timestamp,
          status: { type: 'integer', example: 400 },
          message: { type: 'string', example: 'data not found' },
          code: { type: 'string', example: 'BAD_REQUEST' },
          details: { type: 'string' },
          error: { type: 'string' }
        }
      },
      DirectErrorResponse: {
        type: 'object',
        required: ['path', 'timestamp', 'status', 'message'],
        properties: {
          path: requestPath,
          timestamp,
          status: { type: 'integer', example: 400 },
          message: { type: 'string', example: 'invalid payload' },
          error: { example: { message: 'minimum 5 character(s)' } }
        }
      }
    }
  }
}

export default spec
