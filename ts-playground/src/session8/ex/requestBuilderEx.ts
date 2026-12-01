type ServiceRequest = {
    id: number;
    title: string;
    category: string;
    priority: number;
    status: string;
    assignee?: string;
};

class RequestBuilder {
    private request: ServiceRequest = {
        id: 0,
        title: '',
        category: '',
        priority: 0,
        status: 'Submitted',
    };

    withId(id: number): RequestBuilder {
        this.request.id = id;
        return this;
    }

    withTitle(title: string): RequestBuilder {
        this.request.title = title;
        return this;
    }

    withCategory(category: string): RequestBuilder {
        this.request.category = category;
        return this;
    }

    withPriority(priority: number): RequestBuilder {
        this.request.priority = priority;
        return this;
    }

    withStatus(status: string): RequestBuilder {
        this.request.status = status;
        return this;
    }

    withAssignee(assignee: string): RequestBuilder {
        this.request.assignee = assignee;
        return this;
    }

    build(): ServiceRequest {
        return this.request;
    }
}

const request = new RequestBuilder()
    .withId(1)
    .withTitle('Street light broken')
    .withCategory('Infrastructure')
    .withPriority(2)
    .withStatus('In Review')
    .withAssignee('Ivan')
    .build();

console.log(request);