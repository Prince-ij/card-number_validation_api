# Card Number Validation API

A simple and secure REST API for validating credit card numbers using the Luhn algorithm.

## Features

- Validates card numbers using the Luhn algorithm
- Comprehensive logging with Winston
- Swagger/OpenAPI documentation
- Full test coverage with Node.js test runner
- CORS enabled
- HTTP request logging with Morgan

## Tech Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Validation**: Luhn algorithm implementation
- **Logging**: Winston
- **API Documentation**: Swagger UI & Swagger JSDoc
- **Testing**: Node.js built-in test runner
- **Linting**: ESLint with TypeScript support

## Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/Prince-ij/card-number_validation_api.git
   cd card-number_validation_api
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Create a `.env` file** in the root directory
   ```
   PORT=3001
   ```

## Usage

### Development Mode

```bash
npm run dev
```

The server will start on `http://localhost:3001` and watch for changes.

### Build

```bash
npm run build
```

Compiles TypeScript to JavaScript in the `dist/` directory.

### Production

```bash
npm start
```

### Testing

```bash
# Run all tests
npm test

# Watch mode
npm test:watch
```

### Linting

```bash
npm run lint
```

## API Endpoints

### Health Check

**GET** `/ping`

- Returns: `pong`

### Validate Card Number

**POST** `/api/validate`

#### Request

```json
{
  "cardNumber": "4539 5787 6362 1486"
}
```

#### Success Response (200 OK)

```json
{
  "cardNumber": "4539*******1486",
  "valid": true
}
```

#### Error Response (400 Bad Request)

```json
{
  "cardNumber": "4539*******1486",
  "valid": false,
  "reason": "failed luhn check"
}
```

#### Validation Rules

- Card number must be between 13-19 digits
- Accepts spaces and hyphens as separators
- Must contain only digits, spaces, and hyphens
- Must pass the Luhn checksum validation

## API Documentation

Interactive API documentation is available at:

```
http://localhost:3000/docs
```


## Project Structure

```
.
├── src/
│   ├── index.ts                 # Application entry point
│   ├── config/
│   │   └── swagger.ts          # Swagger/OpenAPI configuration
│   ├── routes/
│   │   └── validator.ts        # Card validation routes
│   ├── services/
│   │   └── validator.ts        # Card validation logic
│   └── utils/
│       ├── logger.ts           # Winston logger setup
│       └── middleware.ts       # Express middleware
├── tests/
│   └── validator.test.ts       # Unit tests
├── requests/
│   └── validate.rest           # REST client examples
├── package.json
├── tsconfig.json
└── .env                        # Environment variables
```

## Example Requests

### Using cURL

```bash
curl -X POST http://localhost:3000/api/validate \
  -H "Content-Type: application/json" \
  -d '{"cardNumber": "4539 5787 6362 1486"}'
```

### Using REST Client (VSCode Extension)

See `requests/validate.rest` for pre-configured examples.

## Valid Test Card Numbers

- **Visa**: `4539578763621486`
- **Mastercard**: `5555555555554444`
- **With spaces**: `4539 5787 6362 1486`
- **With hyphens**: `4539-5787-6362-1486`

## Error Handling

The API returns appropriate HTTP status codes:

- **200**: Valid card number
- **400**: Invalid card number or malformed request
- **500**: Internal server error

All errors are logged and returned in JSON format.

## Logging

Logs are output to the console in both structured JSON and human-readable formats. Log levels: `info`, `warn`, `error`.

## Development

### TypeScript Configuration

- Strict type checking enabled
- ES modules (`.js` file extensions required in imports)
- Source maps enabled for debugging

### Code Quality

- ESLint for code linting
- TypeScript for type safety
- Comprehensive test coverage

## License

ISC

## Author

Prince-ij
