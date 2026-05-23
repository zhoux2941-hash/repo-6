import DataParser from './dataParser.js';
import CacheManager from './cacheManager.js';

class DataSource {
    constructor() {
        this.parser = new DataParser();
        this.cache = new CacheManager();
        this.data = null;
    }

    async loadData() {
        const cachedData = this.cache.get('mainData');
        if (cachedData) {
            return cachedData;
        }

        const mockData = this.generateMockData(10000);
        this.cache.set('mainData', mockData, 300000);
        this.data = mockData;
        return mockData;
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

    async fetchById(id) {
        if (!this.data) {
            await this.loadData();
        }
        return this.data.find(item => item.id === id);
    }

    async fetchByFilter(filter) {
        if (!this.data) {
            await this.loadData();
        }
        return this.parser.filter(this.data, filter);
    }

    updateData(newData) {
        this.data = newData;
        this.cache.set('mainData', newData, 300000);
    }

    clearCache() {
        this.cache.clear();
        this.data = null;
    }
}

export default DataSource;