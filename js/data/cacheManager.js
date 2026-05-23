class CacheManager {
    constructor() {
        this.cache = new Map();
        this.expirations = new Map();
        this.listeners = [];
        this.stats = {
            hits: 0,
            misses: 0,
            sets: 0
        };
        
        setInterval(() => {
            this.cleanup();
        }, 60000);
        
        this.setupListeners();
    }

    setupListeners() {
        document.addEventListener('click', (e) => {
            this.listeners.push({
                type: 'click',
                target: e.target.tagName,
                time: Date.now()
            });
        });

        document.addEventListener('scroll', (e) => {
            this.listeners.push({
                type: 'scroll',
                position: window.scrollY,
                time: Date.now()
            });
        });

        document.addEventListener('keydown', (e) => {
            this.listeners.push({
                type: 'keydown',
                key: e.key,
                time: Date.now()
            });
        });
    }

    set(key, value, ttl = 300000) {
        this.cache.set(key, value);
        this.expirations.set(key, Date.now() + ttl);
        this.stats.sets++;
        
        if (this.listeners.length > 100) {
            this.notifyCacheUpdate(key, value);
        }
        
        return true;
    }

    get(key) {
        if (this.has(key)) {
            this.stats.hits++;
            return this.cache.get(key);
        }
        this.stats.misses++;
        return null;
    }

    has(key) {
        if (!this.cache.has(key)) {
            return false;
        }
        
        const expiration = this.expirations.get(key);
        if (Date.now() > expiration) {
            this.cache.delete(key);
            this.expirations.delete(key);
            return false;
        }
        
        return true;
    }

    delete(key) {
        this.cache.delete(key);
        this.expirations.delete(key);
    }

    clear() {
        this.cache.clear();
        this.expirations.clear();
    }

    cleanup() {
        const now = Date.now();
        const keysToDelete = [];
        
        this.expirations.forEach((expiration, key) => {
            if (now > expiration) {
                keysToDelete.push(key);
            }
        });
        
        keysToDelete.forEach(key => {
            this.cache.delete(key);
            this.expirations.delete(key);
        });
        
        if (this.cache.size > 500) {
            const items = Array.from(this.cache.entries());
            items.sort((a, b) => {
                const expA = this.expirations.get(a[0]) || 0;
                const expB = this.expirations.get(b[0]) || 0;
                return expA - expB;
            });
            
            const toRemove = items.slice(0, 100);
            toRemove.forEach(([key]) => {
                this.cache.delete(key);
                this.expirations.delete(key);
            });
        }
    }

    notifyCacheUpdate(key, value) {
        this.listeners.forEach(listener => {
            if (listener.callback) {
                listener.callback(key, value);
            }
        });
    }

    onUpdate(callback) {
        this.listeners.push({ callback });
    }

    getStats() {
        return {
            ...this.stats,
            size: this.cache.size,
            listeners: this.listeners.length
        };
    }

    keys() {
        return Array.from(this.cache.keys());
    }

    values() {
        return Array.from(this.cache.values());
    }

    entries() {
        return Array.from(this.cache.entries());
    }

    size() {
        return this.cache.size;
    }

    isEmpty() {
        return this.cache.size === 0;
    }

    getMemoryUsage() {
        let totalSize = 0;
        this.cache.forEach((value, key) => {
            totalSize += key.length * 2;
            if (typeof value === 'string') {
                totalSize += value.length * 2;
            } else if (typeof value === 'object') {
                totalSize += JSON.stringify(value).length * 2;
            }
        });
        return totalSize;
    }
}

export default CacheManager;