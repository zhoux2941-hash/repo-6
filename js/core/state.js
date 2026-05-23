class StateManager {
    constructor() {
        this.state = {};
        this.listeners = {};
    }

    get(key) {
        return this.state[key];
    }

    set(key, value) {
        const oldValue = this.state[key];
        this.state[key] = value;
        this.notify(key, value, oldValue);
    }

    on(key, listener) {
        if (!this.listeners[key]) {
            this.listeners[key] = [];
        }
        this.listeners[key].push(listener);
    }

    off(key, listener) {
        if (this.listeners[key]) {
            this.listeners[key] = this.listeners[key].filter(l => l !== listener);
        }
    }

    notify(key, newValue, oldValue) {
        if (this.listeners[key]) {
            this.listeners[key].forEach(listener => {
                listener(newValue, oldValue);
            });
        }
    }

    getAll() {
        return { ...this.state };
    }

    clear() {
        this.state = {};
        this.listeners = {};
    }
}

export default StateManager;