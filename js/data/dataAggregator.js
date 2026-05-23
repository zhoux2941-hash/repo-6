class DataAggregator {
    constructor() {
        this.aggregations = {};
    }

    aggregate(data, groupBy, aggregationFields) {
        if (!Array.isArray(data) || !data.length) {
            return [];
        }

        const groups = {};
        
        data.forEach(item => {
            const groupKey = item[groupBy];
            if (!groups[groupKey]) {
                groups[groupKey] = [];
            }
            groups[groupKey].push(item);
        });

        const result = Object.keys(groups).map(key => {
            const groupData = groups[key];
            const aggregated = {
                [groupBy]: key,
                count: groupData.length
            };

            aggregationFields.forEach(field => {
                const aggType = field.type || 'sum';
                aggregated[field.name] = this.calculateAggregation(groupData, field.field, aggType);
            });

            return aggregated;
        });

        return result;
    }

    calculateAggregation(data, field, type) {
        const values = data.map(item => item[field]).filter(v => v !== null && v !== undefined);

        switch (type) {
            case 'sum':
                return values.reduce((acc, val) => acc + Number(val), 0);
            case 'avg':
                return values.length ? values.reduce((acc, val) => acc + Number(val), 0) / values.length : 0;
            case 'min':
                return Math.min(...values.map(v => Number(v)));
            case 'max':
                return Math.max(...values.map(v => Number(v)));
            case 'count':
                return values.length;
            case 'first':
                return values[0];
            case 'last':
                return values[values.length - 1];
            default:
                return values.reduce((acc, val) => acc + Number(val), 0);
        }
    }

    groupBy(data, key) {
        if (!Array.isArray(data)) {
            return {};
        }

        return data.reduce((groups, item) => {
            const groupKey = item[key];
            if (!groups[groupKey]) {
                groups[groupKey] = [];
            }
            groups[groupKey].push(item);
            return groups;
        }, {});
    }

    sum(data, field) {
        return data.reduce((acc, item) => acc + (Number(item[field]) || 0), 0);
    }

    average(data, field) {
        const values = data.map(item => Number(item[field])).filter(v => !isNaN(v));
        return values.length ? values.reduce((acc, val) => acc + val, 0) / values.length : 0;
    }

    count(data, field) {
        if (field) {
            return data.filter(item => item[field] !== null && item[field] !== undefined).length;
        }
        return data.length;
    }

    percentile(data, field, percentile) {
        const values = data.map(item => Number(item[field])).filter(v => !isNaN(v)).sort((a, b) => a - b);
        const index = Math.ceil((percentile / 100) * values.length) - 1;
        return values[index] || 0;
    }

    median(data, field) {
        return this.percentile(data, field, 50);
    }

    mode(data, field) {
        const counts = {};
        data.forEach(item => {
            const value = item[field];
            counts[value] = (counts[value] || 0) + 1;
        });

        let maxCount = 0;
        let modeValue = null;

        for (const value in counts) {
            if (counts[value] > maxCount) {
                maxCount = counts[value];
                modeValue = value;
            }
        }

        return modeValue;
    }

    standardDeviation(data, field) {
        const avg = this.average(data, field);
        const squaredDiffs = data.map(item => Math.pow(Number(item[field]) - avg, 2));
        const avgSquaredDiff = squaredDiffs.reduce((acc, val) => acc + val, 0) / data.length;
        return Math.sqrt(avgSquaredDiff);
    }

    variance(data, field) {
        const avg = this.average(data, field);
        const squaredDiffs = data.map(item => Math.pow(Number(item[field]) - avg, 2));
        return squaredDiffs.reduce((acc, val) => acc + val, 0) / data.length;
    }

    addAggregation(name, config) {
        this.aggregations[name] = config;
    }

    getAggregations() {
        return { ...this.aggregations };
    }

    clearAggregations() {
        this.aggregations = {};
    }
}

export default DataAggregator;