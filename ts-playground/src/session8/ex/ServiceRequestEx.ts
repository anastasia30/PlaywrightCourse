//Define a ServiceRequest type with id, title, category, 
// priority, status and optional assignee. 
// Create an array of 6 requests

type ServiceRequest = {
    readonly id: number;
    title: string;
    category: string;
    priority: number;
    status: string;
    assignee?: string;
}

const requests: ServiceRequest[] = [
    { id: 1, title: 'Pothole', category: 'Roads', priority: 3, status: "New" },
    { id: 2, title: 'Street light', category: 'Lighting', priority: 1, status: "New" },
    { id: 3, title: 'Graffiti', category: 'Parks', priority: 5, status: "New" },
    { id: 4, title: 'Graffiti', category: 'Parks', priority: 5, status: "New" },
    { id: 5, title: 'Graffiti', category: 'Parks', priority: 5, status: "New" },
    { id: 6, title: 'Graffiti', category: 'Parks', priority: 5, status: "New" },
];

console.log(requests);

//Write assign(request, clerk) that returns a new request with the assignee set; 
// prove the original is unchanged

function assign(request: ServiceRequest, clerk: string): ServiceRequest {
    return { ...request, assignee: clerk }
}

console.log(assign({ id: 1, title: 'Pothole', category: 'Roads', priority: 3, status: "New" }, "Anastasiya"));
console.log({ id: 1, title: 'Pothole', category: 'Roads', priority: 3, status: "New" });

/*function generateRequests(count: number, prefix = 'REQ'): ServiceRequest[] | undefined {
    const requests: ServiceRequest[] = [];
    for (let i = 0; i < count; i++) {
        requests.push({
            id: i + 1,
            title: `${prefix}-${i + 1}}`,
            category: 'Hardware',
            priority: 1,
            status: 'Submitted'
        }
        );
    }
    return requests;
}
console.log(generateRequests(6));
*/

