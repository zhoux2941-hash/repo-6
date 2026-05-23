const CONSTANTS = {
    APP_NAME: 'IDAP',
    APP_VERSION: '1.0.0',

    HTTP_CODES: {
        OK: 200,
        CREATED: 201,
        NO_CONTENT: 204,
        BAD_REQUEST: 400,
        UNAUTHORIZED: 401,
        FORBIDDEN: 403,
        NOT_FOUND: 404,
        INTERNAL_ERROR: 500
    },

    USER_ROLES: {
        ADMIN: 'admin',
        USER: 'user',
        GUEST: 'guest'
    },

    USER_PERMISSIONS: {
        READ: 'read',
        WRITE: 'write',
        DELETE: 'delete',
        ADMIN: 'admin'
    },

    PAGE_NAMES: {
        DASHBOARD: 'dashboard',
        REPORTS: 'reports',
        SETTINGS: 'settings'
    },

    FILTER_TYPES: {
        DATE: 'date',
        CATEGORY: 'category',
        STATUS: 'status',
        SEARCH: 'search'
    },

    SORT_DIRECTIONS: {
        ASC: 'asc',
        DESC: 'desc'
    },

    CHART_TYPES: {
        LINE: 'line',
        BAR: 'bar',
        PIE: 'pie',
        DOUGHNUT: 'doughnut',
        SCATTER: 'scatter'
    },

    EXPORT_FORMATS: {
        CSV: 'csv',
        JSON: 'json',
        XML: 'xml',
        TXT: 'txt'
    },

    THEMES: {
        LIGHT: 'light',
        DARK: 'dark',
        AUTO: 'auto'
    },

    STATUS_VALUES: {
        ACTIVE: 'active',
        INACTIVE: 'inactive',
        PENDING: 'pending',
        ARCHIVED: 'archived'
    },

    CATEGORIES: {
        ELECTRONICS: 'electronics',
        CLOTHING: 'clothing',
        FOOD: 'food',
        BOOKS: 'books',
        HOME: 'home',
        SPORTS: 'sports'
    },

    REGIONS: {
        NORTH: 'North',
        SOUTH: 'South',
        EAST: 'East',
        WEST: 'West'
    },

    DATE_FORMATS: {
        SHORT: 'MM/DD/YYYY',
        LONG: 'MMMM DD, YYYY',
        ISO: 'YYYY-MM-DD'
    },

    TIME_INTERVALS: {
        SECOND: 1000,
        MINUTE: 60000,
        HOUR: 3600000,
        DAY: 86400000
    },

    PAGINATION_DEFAULTS: {
        PAGE_SIZE: 50,
        MAX_PAGE_SIZE: 1000,
        MAX_PAGES_TO_SHOW: 10
    },

    VALIDATION_RULES: {
        EMAIL_PATTERN: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        PHONE_PATTERN: /^\+?[\d\s-]+$/,
        URL_PATTERN: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/
    },

    DEBOUNCE_DELAY: 300,
    THROTTLE_DELAY: 100,

    CACHE_TTL: 300000,
    CACHE_MAX_SIZE: 500,

    NOTIFICATION_DURATION: 3000,
    NOTIFICATION_MAX_VISIBLE: 3,

    VIRTUAL_SCROLL: {
        ITEM_HEIGHT: 40,
        BUFFER_SIZE: 5,
        VISIBLE_COUNT: 10
    },

    TABLE_COLUMNS: {
        ID: 'id',
        NAME: 'name',
        CATEGORY: 'category',
        VALUE: 'value',
        STATUS: 'status',
        DATE: 'date'
    },

    ERROR_MESSAGES: {
        NETWORK_ERROR: 'Network error occurred',
        VALIDATION_ERROR: 'Validation failed',
        NOT_FOUND: 'Resource not found',
        UNAUTHORIZED: 'Unauthorized access',
        SERVER_ERROR: 'Internal server error'
    },

    SUCCESS_MESSAGES: {
        SAVED: 'Saved successfully',
        DELETED: 'Deleted successfully',
        EXPORTED: 'Exported successfully',
        SYNCED: 'Synced successfully'
    }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONSTANTS;
}