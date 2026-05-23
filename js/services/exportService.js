import DataParser from '../data/dataParser.js';

class ExportService {
    constructor() {
        this.parser = new DataParser();
        this.exportFormats = ['csv', 'json', 'xml', 'txt'];
        this.filters = {};
    }

    setFilters(filters) {
        this.filters = filters;
    }

    async export(data, format = 'csv', options = {}) {
        const filteredData = this.applyFilters(data);

        switch (format) {
            case 'csv':
                return this.exportToCSV(filteredData, options);
            case 'json':
                return this.exportToJSON(filteredData, options);
            case 'xml':
                return this.exportToXML(filteredData, options);
            case 'txt':
                return this.exportToTXT(filteredData, options);
            default:
                throw new Error(`Unsupported format: ${format}`);
        }
    }

    applyFilters(data) {
        if (!data || !Array.isArray(data)) {
            return data;
        }

        return data.filter(item => {
            for (const key in this.filters) {
                if (this.filters[key] && item[key] !== this.filters[key]) {
                    return false;
                }
            }
            return true;
        });
    }

    exportToCSV(data, options = {}) {
        const { delimiter = ',', includeHeaders = true } = options;

        if (!data || !Array.isArray(data) || data.length === 0) {
            return '';
        }

        const headers = Object.keys(data[0]);
        const rows = [];

        if (includeHeaders) {
            rows.push(headers.join(delimiter));
        }

        data.forEach(item => {
            const values = headers.map(header => {
                let value = item[header];
                if (value === null || value === undefined) {
                    value = '';
                }
                if (typeof value === 'string' && (value.includes(delimiter) || value.includes('"'))) {
                    value = `"${value.replace(/"/g, '""')}"`;
                }
                return value;
            });
            rows.push(values.join(delimiter));
        });

        return rows.join('\n');
    }

    exportToJSON(data, options = {}) {
        const { pretty = true, indent = 2 } = options;

        if (!data) {
            return '[]';
        }

        if (pretty) {
            return JSON.stringify(data, null, indent);
        }

        return JSON.stringify(data);
    }

    exportToXML(data, options = {}) {
        const { rootTag = 'items', itemTag = 'item' } = options;

        if (!data || !Array.isArray(data) || data.length === 0) {
            return `<?xml version="1.0" encoding="UTF-8"?><${rootTag}></${rootTag}>`;
        }

        let xml = '<?xml version="1.0" encoding="UTF-8"?>';
        xml += `<${rootTag}>`;

        data.forEach(item => {
            xml += `<${itemTag}>`;
            for (const key in item) {
                const value = item[key] !== null && item[key] !== undefined ? String(item[key]) : '';
                xml += `<${key}><![CDATA[${value}]]></${key}>`;
            }
            xml += `</${itemTag}>`;
        });

        xml += `</${rootTag}>`;

        return xml;
    }

    exportToTXT(data, options = {}) {
        const { separator = '\t', includeHeaders = true } = options;

        if (!data || !Array.isArray(data) || data.length === 0) {
            return '';
        }

        const headers = Object.keys(data[0]);
        const rows = [];

        if (includeHeaders) {
            rows.push(headers.join(separator));
        }

        data.forEach(item => {
            const values = headers.map(header => {
                let value = item[header];
                if (value === null || value === undefined) {
                    value = '';
                }
                return String(value);
            });
            rows.push(values.join(separator));
        });

        return rows.join('\n');
    }

    download(content, filename, mimeType) {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }

    async exportAndDownload(data, format = 'csv', options = {}) {
        const content = await this.export(data, format, options);

        const mimeTypes = {
            csv: 'text/csv',
            json: 'application/json',
            xml: 'application/xml',
            txt: 'text/plain'
        };

        const mimeType = mimeTypes[format] || 'text/plain';
        const extension = format;
        const timestamp = new Date().toISOString().split('T')[0];
        const filename = `export_${timestamp}.${extension}`;

        this.download(content, filename, mimeType);

        return {
            success: true,
            filename,
            size: content.length
        };
    }

    getSupportedFormats() {
        return [...this.exportFormats];
    }

    validateData(data) {
        if (!data || !Array.isArray(data)) {
            return {
                valid: false,
                message: 'Data must be an array'
            };
        }

        if (data.length === 0) {
            return {
                valid: false,
                message: 'Data array is empty'
            };
        }

        return {
            valid: true,
            recordCount: data.length
        };
    }
}

export default ExportService;