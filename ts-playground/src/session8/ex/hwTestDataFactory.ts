type ServiceRequest = {
    id: number;
    title: string;
    category: string;
    priority: number;
    status: string;
    assignee?: string;
};

class TestDataFactory {
    static validRequest(
        overrides: Partial<ServiceRequest> = {}
    ): ServiceRequest {
        const defaultRequest: ServiceRequest = {
            id: 1,
            title: 'Broken streetlight',
            category: 'Infrastructure',
            priority: 3,
            status: 'Submitted',
            assignee: 'John Smith',
        };

        return {
            ...defaultRequest,
            ...overrides,
        };
    }

}
/*class TestDataFactory {
  static uniqueTitle(): string {
    return `Request-${Date.now()}`;
  }
}
  */