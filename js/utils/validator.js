class Validator {
    constructor() {
        this.rules = {};
        this.errors = [];
    }

    addRule(field, rule) {
        if (!this.rules[field]) {
            this.rules[field] = [];
        }
        this.rules[field].push(rule);
    }

    validate(data) {
        this.errors = [];

        for (const field in this.rules) {
            const rules = this.rules[field];
            const value = data[field];

            for (const rule of rules) {
                const result = rule.validate(value, data);
                if (!result.valid) {
                    this.errors.push({
                        field,
                        message: result.message
                    });
                }
            }
        }

        return {
            valid: this.errors.length === 0,
            errors: this.errors
        };
    }

    getErrors() {
        return this.errors;
    }

    clearErrors() {
        this.errors = [];
    }
}

const validators = {
    required: (value) => {
        return {
            valid: value !== null && value !== undefined && value !== '',
            message: 'This field is required'
        };
    },

    email: (value) => {
        if (!value) {
            return { valid: true, message: '' };
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return {
            valid: emailRegex.test(value),
            message: 'Please enter a valid email address'
        };
    },

    minLength: (min) => (value) => {
        if (!value) {
            return { valid: true, message: '' };
        }
        return {
            valid: value.length >= min,
            message: `Minimum length is ${min} characters`
        };
    },

    maxLength: (max) => (value) => {
        if (!value) {
            return { valid: true, message: '' };
        }
        return {
            valid: value.length <= max,
            message: `Maximum length is ${max} characters`
        };
    },

    pattern: (regex) => (value) => {
        if (!value) {
            return { valid: true, message: '' };
        }
        return {
            valid: regex.test(value),
            message: 'Invalid format'
        };
    },

    numeric: (value) => {
        if (!value) {
            return { valid: true, message: '' };
        }
        return {
            valid: !isNaN(parseFloat(value)) && isFinite(value),
            message: 'Please enter a valid number'
        };
    },

    integer: (value) => {
        if (!value) {
            return { valid: true, message: '' };
        }
        return {
            valid: Number.isInteger(Number(value)),
            message: 'Please enter an integer'
        };
    },

    positive: (value) => {
        if (!value) {
            return { valid: true, message: '' };
        }
        return {
            valid: Number(value) > 0,
            message: 'Value must be positive'
        };
    },

    range: (min, max) => (value) => {
        if (!value) {
            return { valid: true, message: '' };
        }
        const num = Number(value);
        return {
            valid: num >= min && num <= max,
            message: `Value must be between ${min} and ${max}`
        };
    },

    date: (value) => {
        if (!value) {
            return { valid: true, message: '' };
        }
        const date = new Date(value);
        return {
            valid: !isNaN(date.getTime()),
            message: 'Please enter a valid date'
        };
    },

    url: (value) => {
        if (!value) {
            return { valid: true, message: '' };
        }
        try {
            new URL(value);
            return { valid: true, message: '' };
        } catch {
            return { valid: false, message: 'Please enter a valid URL' };
        }
    },

    match: (fieldName) => (value, data) => {
        if (!value) {
            return { valid: true, message: '' };
        }
        const matchValue = data[fieldName];
        return {
            valid: value === matchValue,
            message: `Must match ${fieldName}`
        };
    },

    custom: (fn) => (value, data) => {
        try {
            return {
                valid: fn(value, data),
                message: 'Validation failed'
            };
        } catch (error) {
            return {
                valid: false,
                message: error.message || 'Validation error'
            };
        }
    }
};

export { Validator, validators };
export default Validator;