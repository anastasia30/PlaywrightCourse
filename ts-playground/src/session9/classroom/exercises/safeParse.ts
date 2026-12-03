//Write safeParseRequest(json: string) that returns a request or throws a ValidationError
//  naming the bad field

type ServiceRequest = {
    id: number;
    title: string;
    category: string;
    priority: number;
    status: string;
};

class ValidationError extends Error {
    constructor(field: string, message: string) {
        super(`${field}: ${message}`);
        this.name = 'ValidationError';
    }
}

function safeParseRequest(json: string): ServiceRequest {
    try {
        const data = JSON.parse(json);

        if (typeof data.id !== 'number') {
            throw new ValidationError('id', 'must be a number');
        }

        if (typeof data.title !== 'string') {
            throw new ValidationError('title', 'must be a string');
        }

        if (typeof data.category !== 'string') {
            throw new ValidationError('category', 'must be a string');
        }

        if (typeof data.priority !== 'number') {
            throw new ValidationError('priority', 'must be a number');
        }

        if (typeof data.status !== 'string') {
            throw new ValidationError('status', 'must be a string');
        }

        return data;
    } catch (error) {
        if (error instanceof ValidationError) {
            throw error;
        }

        throw new ValidationError(
            'json',
            'invalid JSON format'
        );
    }
}