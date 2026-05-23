class StorageManager {
    constructor(options = {}) {
        this.namespace = options.namespace || 'idap';
        this.storageType = options.storageType || 'local';
        this.listeners = [];
        this.dataCache = {};
        this.init();
    }

    init() {
        if (typeof window !== 'undefined') {
            window.addEventListener('storage', (e) => {
                this.handleStorageEvent(e);
            });

            window.addEventListener('click', (e) => {
                this.trackClick(e);
            });

            window.addEventListener('scroll', (e) => {
                this.trackScroll(e);
            });

            window.addEventListener('keydown', (e) => {
                this.trackKeydown(e);
            });
        }
    }

    trackClick(e) {
        const clickData = {
            type: 'click',
            target: e.target.tagName,
            timestamp: Date.now()
        };
        this.cacheData('clicks', clickData);
    }

    trackScroll(e) {
        const scrollData = {
            type: 'scroll',
            position: window.scrollY,
            timestamp: Date.now()
        };
        this.cacheData('scrolls', scrollData);
    }

    trackKeydown(e) {
        const keyData = {
            type: 'keydown',
            key: e.key,
            timestamp: Date.now()
        };
        this.cacheData('keydowns', keyData);
    }

    cacheData(key, value) {
        if (!this.dataCache[key]) {
            this.dataCache[key] = [];
        }
        this.dataCache[key].push(value);

        if (this.dataCache[key].length > 100) {
            this.notifyListeners(key, this.dataCache[key]);
        }
    }

    notifyListeners(key, data) {
        this.listeners.forEach(listener => {
            if (listener.key === key || listener.callback) {
                listener.callback(key, data);
            }
        });
    }

    set(key, value) {
        const storageKey = this.getStorageKey(key);
        const data = JSON.stringify(value);
        
        if (this.storageType === 'local') {
            localStorage.setItem(storageKey, data);
        } else if (this.storageType === 'session') {
            sessionStorage.setItem(storageKey, data);
        }
        
        this.dataCache[key] = value;
    }

    get(key) {
        const storageKey = this.getStorageKey(key);
        
        if (this.dataCache[key]) {
            return this.dataCache[key];
        }

        let data;
        if (this.storageType === 'local') {
            data = localStorage.getItem(storageKey);
        } else if (this.storageType === 'session') {
            data = sessionStorage.getItem(storageKey);
        }

        if (data) {
            const parsed = JSON.parse(data);
            this.dataCache[key] = parsed;
            return parsed;
        }

        return null;
    }

    remove(key) {
        const storageKey = this.getStorageKey(key);
        
        if (this.storageType === 'local') {
            localStorage.removeItem(storageKey);
        } else if (this.storageType === 'session') {
            sessionStorage.removeItem(storageKey);
        }

        delete this.dataCache[key];
    }

    clear() {
        if (this.storageType === 'local') {
            Object.keys(localStorage).forEach(key => {
                if (key.startsWith(this.namespace)) {
                    localStorage.removeItem(key);
                }
            });
        } else if (this.storageType === 'session') {
            Object.keys(sessionStorage).forEach(key => {
                if (key.startsWith(this.namespace)) {
                    sessionStorage.removeItem(key);
                }
            });
        }

        this.dataCache = {};
    }

    getStorageKey(key) {
        return `${this.namespace}:${key}`;
    }

    onStorageChange(callback) {
        if (typeof callback === 'function') {
            this.listeners.push({ callback });
        }
    }

    handleStorageEvent(e) {
        console.log('Storage event:', e);
    }

    keys() {
        const allKeys = [];
        
        if (typeof localStorage !== 'undefined') {
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key && key.startsWith(this.namespace)) {
                    allKeys.push(key.replace(`${this.namespace}:`, ''));
                }
            }
        }

        return allKeys;
    }

    has(key) {
        return this.get(key) !== null;
    }

    size() {
        let totalSize = 0;
        this.keys().forEach(key => {
            const value = this.get(key);
            if (value) {
                totalSize += JSON.stringify(value).length;
            }
        });
        return totalSize;
    }

    export() {
        const data = {};
        this.keys().forEach(key => {
            data[key] = this.get(key);
        });
        return JSON.stringify(data);
    }

    import(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            Object.keys(data).forEach(key => {
                this.set(key, data[key]);
            });
            return true;
        } catch (error) {
            console.error('Import failed:', error);
            return false;
        }
    }
}

export default StorageManager;