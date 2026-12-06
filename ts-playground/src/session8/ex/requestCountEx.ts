//Count the requests per status into an object { Submitted: n, ... } and print it with
//  Object.entries

type ServiceRequest = {
    readonly id: number;
    title: string;
    category: string;
    priority: number;
    status: string;
    assignee?: string;
}

const requests: ServiceRequest[] = [
    { id: 1, title: 'Pothole', category: 'Roads', priority: 3, status: "Submitted" },
    { id: 2, title: 'Street light', category: 'Lighting', priority: 1, status: "In Review" },
    { id: 3, title: 'Graffiti', category: 'Parks', priority: 5, status: "Resolved" },
    { id: 4, title: 'Graffiti', category: 'Parks', priority: 5, status: "Submitted" },
    { id: 5, title: 'Graffiti', category: 'Parks', priority: 5, status: "In Review" },
    { id: 6, title: 'Graffiti', category: 'Parks', priority: 5, status: "In Review" },
];

//const statusCounts: { [key: string]: number } = {};
//console.log(statusCounts.entries);


const countSubmitted = [];
const countResolved = [];
const countInReview = [];



//const counts = { Submitted: 2, 'In Review': 3, Resolved: 1 };

//Object.keys(counts);     // ['Submitted', 'In Review', 'Resolved']
//Object.values(counts);   // [2, 3, 1]




for (let r of requests)
    if (r.status === "Submitted") {
        countSubmitted.push(r);

    } else if (r.status === "Resolved") {
        countResolved.push(r);
    } else if (r.status === "In Review") {
        countInReview.push(r);
    }


console.log(`Submitted: ${countSubmitted.length}`);
console.log(`Resolved: ${countResolved.length}`);
console.log(`InReview: ${countInReview.length}`);

const counts = {
    Submitted: countSubmitted.length,
    Resolved: countResolved.length,
    "In Review": countInReview.length,
};

console.log(counts);
console.log(Object.entries(counts));




