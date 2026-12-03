//Write parseRequests.ts: read a JSON file with 10 requests (3 of them broken), 
// parse it, validate every request and print which ones are invalid and why

type ServiceRequest = {
    id: number;
    title: string;
    category: string;
    priority: number;
    status: string;
    hoursOpen: number;
};

class ValidationError extends Error {
    constructor(field: string, message: string) {
        super(`${field}: ${message}`);
        this.name = 'ValidationError';
    }
}

class ParseError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'ParseError';
    }
}

const json = `[
  {
    "id": 101,
    "title": "Broken street light",
    "category": "Lighting",
    "priority": 2,
    "status": "Submitted",
    "hoursOpen": 30
  },
  {
    "id": 102,
    "title": "Pothole near school",
    "category": "Roads",
    "priority": 1,
    "status": "In Review",
    "hoursOpen": 9
  },
  {
    "id": 103,
    "title": "Overflowing bins",
    "category": "Waste",
    "priority": 3,
    "status": "Submitted",
    "hoursOpen": 12
  },
  {
    "id": 104,
    "title": "Graffiti on wall",
    "category": "Parks",
    "priority": 5,
    "status": "Resolved",
    "hoursOpen": 140
  },
  {
    "id": 105,
    "title": "Water leak",
    "category": "Water",
    "priority": 1,
    "status": "Submitted",
    "hoursOpen": 2
  },
  {
    "id": 106,
    "title": "Fallen tree",
    "category": "Parks",
    "priority": 2,
    "status": "In Review",
    "hoursOpen": 50
  },
  {
    "id": 107,
    "title": "Noisy construction",
    "category": "Noise",
    "priority": 4,
    "status": "Submitted",
    "hoursOpen": 80
  },

  {
    "id": "omg",
    "title": "Bad request 1",
    "category": "Lighting",
    "priority": 2,
    "status": "Submitted",
    "hoursOpen": 30
  },
  {
    "id": 109,
    "title": 123,
    "category": "Roads",
    "priority": 1,
    "status": "In Review",
    "hoursOpen": 9
  },
  {
    "id": 110,
    "title": "Bad request 3",
    "category": "Waste",
    "priority": "high",
    "status": "Submitted",
    "hoursOpen": 12
  }
]`;

function validateRequest(request: any): void {
    if (typeof request.id !== 'number') {
        throw new ValidationError('id', 'must be a number');
    }

    if (typeof request.title !== 'string') {
        throw new ValidationError('title', 'must be a string');
    }

    if (typeof request.category !== 'string') {
        throw new ValidationError('category', 'must be a string');
    }

    if (typeof request.priority !== 'number') {
        throw new ValidationError('priority', 'must be a number');
    }

    if (typeof request.status !== 'string') {
        throw new ValidationError('status', 'must be a string');
    }

    if (typeof request.hoursOpen !== 'number') {
        throw new ValidationError('hoursOpen', 'must be a number');
    }
}

function parseRequests(json: string): void {
    const requests = JSON.parse(json);

    for (const request of requests) {
        try {
            validateRequest(request);
        } catch (error) {
            if (error instanceof ValidationError) {
                console.log(
                    `Invalid request: ${JSON.stringify(request)}`
                );
                console.log(`Reason: ${error.message}`);
            }
        }
    }
}

parseRequests(json);

/*function parseRequests(json: string): void {
    let requests: unknown;

    try {
        requests = JSON.parse(json);
    } catch {
        throw new ParseError('Invalid JSON format');
    }
        */

