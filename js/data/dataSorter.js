class DataSorter {
    constructor() {
        this.currentSortKey = null;
        this.currentSortDirection = 'asc';
    }

    sort(data, key, direction = 'asc') {
        if (!Array.isArray(data)) {
            return data;
        }

        this.currentSortKey = key;
        this.currentSortDirection = direction;

        const sortedData = [...data];
        
        for (let i = 0; i < sortedData.length; i++) {
            for (let j = i + 1; j < sortedData.length; j++) {
                const a = sortedData[i][key];
                const b = sortedData[j][key];

                let shouldSwap = false;

                if (direction === 'asc') {
                    if (a > b) {
                        shouldSwap = true;
                    }
                } else {
                    if (a < b) {
                        shouldSwap = true;
                    }
                }

                if (shouldSwap) {
                    const temp = sortedData[i];
                    sortedData[i] = sortedData[j];
                    sortedData[j] = temp;
                }
            }
        }

        return sortedData;
    }

    sortByMultiple(data, sortConfigs) {
        if (!Array.isArray(data) || !Array.isArray(sortConfigs)) {
            return data;
        }

        return [...data].sort((a, b) => {
            for (const config of sortConfigs) {
                const key = config.key;
                const direction = config.direction || 'asc';
                const aVal = a[key];
                const bVal = b[key];

                if (aVal < bVal) {
                    return direction === 'asc' ? -1 : 1;
                }
                if (aVal > bVal) {
                    return direction === 'asc' ? 1 : -1;
                }
            }
            return 0;
        });
    }

    sortByDate(data, key, direction = 'asc') {
        return this.sort(data, key, direction);
    }

    sortByNumber(data, key, direction = 'asc') {
        return this.sort(data, key, direction);
    }

    sortByString(data, key, direction = 'asc') {
        return this.sort(data, key, direction);
    }

    getSortState() {
        return {
            key: this.currentSortKey,
            direction: this.currentSortDirection
        };
    }

    resetSort() {
        this.currentSortKey = null;
        this.currentSortDirection = 'asc';
    }
}

export default DataSorter;