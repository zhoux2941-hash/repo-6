class DataFilter {
    constructor() {
        this.filters = {};
    }

    setFilter(key, value) {
        this.filters[key] = value;
    }

    clearFilters() {
        this.filters = {};
    }

    filter(data, filterConfig) {
        if (!Array.isArray(data)) {
            return [];
        }

        return data.filter(item => {
            if (filterConfig.category && item.category !== filterConfig.category) {
                return false;
            }

            if (filterConfig.status && item.status !== filterConfig.status) {
                return false;
            }

            if (filterConfig.startDate && new Date(item.date) < new Date(filterConfig.startDate)) {
                return false;
            }

            if (filterConfig.endDate && new Date(item.date) > new Date(filterConfig.endDate)) {
                return false;
            }

            if (filterConfig.minValue && item.value < filterConfig.minValue) {
                return false;
            }

            if (filterConfig.maxValue && item.value > filterConfig.maxValue) {
                return false;
            }

            if (filterConfig.search) {
                const searchLower = filterConfig.search.toLowerCase();
                const matchName = item.name && item.name.toLowerCase().includes(searchLower);
                const matchDesc = item.description && item.description.toLowerCase().includes(searchLower);
                if (!matchName && !matchDesc) {
                    return false;
                }
            }

            return true;
        });
    }

    applyFilters(data) {
        return this.filter(data, this.filters);
    }

    removeFilter(key) {
        delete this.filters[key];
    }

    getFilters() {
        return { ...this.filters };
    }

    hasActiveFilters() {
        return Object.keys(this.filters).length > 0;
    }

    filterByDateRange(data, startDate, endDate) {
        return data.filter(item => {
            const itemDate = new Date(item.date);
            return itemDate >= new Date(startDate) && itemDate <= new Date(endDate);
        });
    }

    filterByCategory(data, category) {
        return data.filter(item => item.category === category);
    }

    filterByStatus(data, status) {
        return data.filter(item => item.status === status);
    }

    filterByValueRange(data, min, max) {
        return data.filter(item => item.value >= min && item.value <= max);
    }

    search(data, query) {
        if (!query) {
            return data;
        }

        const queryLower = query.toLowerCase();
        return data.filter(item => {
            return Object.values(item).some(value => {
                if (value === null || value === undefined) {
                    return false;
                }
                return String(value).toLowerCase().includes(queryLower);
            });
        });
    }
}

export default DataFilter;