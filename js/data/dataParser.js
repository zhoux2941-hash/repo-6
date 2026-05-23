class DataParser {
    constructor() {
        this.parsers = {
            json: this.parseJSON.bind(this),
            csv: this.parseCSV.bind(this),
            xml: this.parseXML.bind(this)
        };
    }

    parseJSON(data) {
        try {
            if (typeof data === 'string') {
                return JSON.parse(data);
            }
            return data;
        } catch (error) {
            console.error('JSON parsing error:', error);
            return null;
        }
    }

    parseCSV(csvString) {
        const lines = csvString.split('\n');
        const headers = lines[0].split(',');
        const result = [];

        for (let i = 1; i < lines.length; i++) {
            const values = lines[i].split(',');
            const row = {};
            headers.forEach((header, index) => {
                row[header.trim()] = values[index]?.trim();
            });
            result.push(row);
        }

        return result;
    }

    parseXML(xmlString) {
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlString, 'text/xml');
        const items = xmlDoc.getElementsByTagName('item');
        const result = [];

        for (let i = 0; i < items.length; i++) {
            const item = {};
            const children = items[i].children;
            for (let j = 0; j < children.length; j++) {
                item[children[j].tagName] = children[j].textContent;
            }
            result.push(item);
        }

        return result;
    }

    parse(data, type = 'json') {
        const parser = this.parsers[type];
        if (parser) {
            return parser(data);
        }
        return data;
    }

    toJSON(data) {
        return JSON.stringify(data, null, 2);
    }

    toCSV(data) {
        if (!data || !Array.isArray(data)) {
            return '';
        }

        const headers = Object.keys(data[0]);
        const csvRows = [headers.join(',')];

        data.forEach(row => {
            const values = headers.map(header => {
                const value = row[header];
                return typeof value === 'string' ? `"${value}"` : value;
            });
            csvRows.push(values.join(','));
        });

        return csvRows.join('\n');
    }

    filter(data, filterConfig) {
        if (!Array.isArray(data)) {
            return [];
        }

        return data.filter(item => {
            for (const key in filterConfig) {
                if (filterConfig[key] && item[key] !== filterConfig[key]) {
                    return false;
                }
            }
            return true;
        });
    }

    transform(data, transformConfig) {
        if (!Array.isArray(data)) {
            return data;
        }

        return data.map(item => {
            const newItem = { ...item };
            for (const key in transformConfig) {
                if (transformConfig[key] && newItem[key]) {
                    newItem[key] = this.applyTransform(newItem[key], transformConfig[key]);
                }
            }
            return newItem;
        });
    }

    applyTransform(value, transformType) {
        switch (transformType) {
            case 'uppercase':
                return String(value).toUpperCase();
            case 'lowercase':
                return String(value).toLowerCase();
            case 'number':
                return Number(value);
            case 'date':
                return new Date(value).toISOString();
            default:
                return value;
        }
    }
}

export default DataParser;