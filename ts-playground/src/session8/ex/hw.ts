//Model the New Request wizard data as types: 
// ContactDetails, Location, RequestDetails, Attachment, 
// and one NewRequest that combines them

type ContactDetails = {
    email: string;
    phone: string;
    mailingAddress: string;
}

type LocationDetails = {
    streetAddress: string;
    city: string;
    postalCode: number;
    locationDescription: string;
}

type RequestDetails = {
    requestTitle: string;
    description: string;
    category: string;
}

type Attachment = {
    name: string;
    size: string;
}

type NewRequest = {
    contact: ContactDetails;
    location: LocationDetails;
    details: RequestDetails;
    attachment: Attachment[];

}

const newRequest1: NewRequest = {
    contact: {
        email: 'ivan@example.com',
        phone: '0888123456',
        mailingAddress: 'Ivan Petrov HOME',
    },
    location: {
        streetAddress: '15 Vitosha Blvd',
        city: 'Sofia',
        postalCode: 1000,
        locationDescription: 'lala',
    },
    details: {
        requestTitle: 'Broken street light',
        description: 'durabura',
        category: 'first',
    },
    attachment: [
        {
            name: 'photo.jpg',
            size: '2048',
        },
    ],
};

const newRequest2: NewRequest = {
    contact: {
        email: 'ivan@example.com',
        phone: '0888123456',
        mailingAddress: 'Ivan Petrov HOME',
    },
    location: {
        streetAddress: '15 Vitosha Blvd',
        city: 'Sofia',
        postalCode: 1000,
        locationDescription: 'lala',
    },
    details: {
        requestTitle: 'Broken street light',
        description: 'durabura',
        category: 'first',
    },
    attachment: [
        {
            name: 'photo.jpg',
            size: '2048',
        },
    ],
};