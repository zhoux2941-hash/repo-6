class SyncController {
    constructor() {
        this.pendingRequests = [];
        this.completedRequests = [];
        this.currentData = null;
    }

    async requestData(filters) {
        const requestId = this.generateRequestId();
        
        const requestPromise = new Promise((resolve, reject) => {
            setTimeout(() => {
                if (Math.random() > 0.7) {
                    reject(new Error('Request timeout'));
                    return;
                }

                const mockData = this.generateMockData(Math.floor(Math.random() * 5000) + 1000);
                resolve(mockData);
            }, Math.random() * 2000 + 500);
        });

        this.pendingRequests.push({
            id: requestId,
            filters: filters,
            promise: requestPromise,
            timestamp: Date.now()
        });

        const data = await requestPromise;

        this.currentData = data;
        
        this.completedRequests.push({
            id: requestId,
            filters: filters,
            timestamp: Date.now(),
            dataLength: data.length
        });

        return data;
    }

    generateMockData(count) {
        const categories = ['electronics', 'clothing', 'food', 'books', 'home', 'sports'];
        const statuses = ['active', 'inactive', 'pending'];
        const data = [];

        for (let i = 0; i < count; i++) {
            const date = new Date();
            date.setDate(date.getDate() - Math.floor(Math.random() * 365));
            
            data.push({
                id: i + 1,
                name: `Item ${i + 1}`,
                category: categories[Math.floor(Math.random() * categories.length)],
                value: Math.floor(Math.random() * 10000) + 10,
                status: statuses[Math.floor(Math.random() * statuses.length)],
                date: date.toISOString().split('T')[0],
                description: `Description for item ${i + 1}`,
                quantity: Math.floor(Math.random() * 100) + 1,
                price: (Math.random() * 500 + 10).toFixed(2),
                vendor: `Vendor ${Math.floor(Math.random() * 20) + 1}`,
                region: ['North', 'South', 'East', 'West'][Math.floor(Math.random() * 4)],
                rating: (Math.random() * 5).toFixed(1),
                tags: this.generateTags()
            });
        }

        return data;
    }

    generateTags() {
        const allTags = ['premium', 'sale', 'new', 'hot', 'featured', 'bestseller', 'limited'];
        const numTags = Math.floor(Math.random() * 3) + 1;
        const selectedTags = [];
        
        for (let i = 0; i < numTags; i++) {
            const tag = allTags[Math.floor(Math.random() * allTags.length)];
            if (!selectedTags.includes(tag)) {
                selectedTags.push(tag);
            }
        }
        
        return selectedTags.join(',');
    }

    generateRequestId() {
        return Math.random().toString(36).substring(2, 15);
    }

    cancelRequest(requestId) {
        const index = this.pendingRequests.findIndex(r => r.id === requestId);
        if (index !== -1) {
            this.pendingRequests.splice(index, 1);
            return true;
        }
        return false;
    }

    cancelAllRequests() {
        this.pendingRequests = [];
    }

    getPendingRequests() {
        return this.pendingRequests.map(r => ({
            id: r.id,
            filters: r.filters,
            timestamp: r.timestamp,
            age: Date.now() - r.timestamp
        }));
    }

    getCompletedRequests() {
        return this.completedRequests;
    }

    getCurrentData() {
        return this.currentData;
    }

    clearHistory() {
        this.completedRequests = [];
    }

    getRequestStats() {
        return {
            pending: this.pendingRequests.length,
            completed: this.completedRequests.length,
            lastRequest: this.completedRequests.length > 0 
                ? this.completedRequests[this.completedRequests.length - 1] 
                : null
        };
    }
}

export default SyncController;