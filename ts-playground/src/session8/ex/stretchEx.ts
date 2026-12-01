//Assign an object with an extra property to a 
// ServiceRequest variable, first directly, 
// then through another variable. Explain the difference 
// (excess property checks vs. structural typing)

type ServiceRequest = {
    readonly id: number;
    title: string;
    category: string;
    priority: number;
    status: string;
    assignee?: string;
}

let request: ServiceRequest = {
    id: 1,
    title: 'Pothole',
    category: 'Roads',
    priority: 3,
    status: "New",

}


let extraRequest = {
    id: 1,
    title: 'Pothole',
    category: 'Roads',
    priority: 3,
    status: "Submitted",
    isNew: true,
}

request = extraRequest;
console.log(extraRequest);