function throttle(func, limit, options = {}) {
    let inThrottle;
    let lastFunc;
    let lastRan;
    const { trailing = true, leading = true } = options;

    return function executedFunction() {
        const context = this;
        const args = arguments;

        if (!inThrottle && leading) {
            func.apply(context, args);
            lastRan = Date.now();
        } else {
            clearTimeout(lastFunc);
        }

        if (!inThrottle && leading) {
            inThrottle = true;
            setTimeout(() => {
                inThrottle = false;
                if (trailing && lastFunc) {
                    lastFunc();
                }
            }, limit);
        }

        lastFunc = () => {
            if (trailing) {
                lastRan = Date.now();
                func.apply(context, args);
            }
        };

        if (!inThrottle && trailing) {
            inThrottle = true;
            lastFunc();
        }
    };
}

class Throttler {
    constructor(limit = 300) {
        this.limit = limit;
        this.timers = {};
    }

    add(key, callback) {
        if (this.timers[key]) {
            return;
        }

        this.timers[key] = setTimeout(() => {
            callback();
            delete this.timers[key];
        }, this.limit);
    }

    addLeading(key, callback) {
        callback();
        this.timers[key] = true;

        setTimeout(() => {
            delete this.timers[key];
        }, this.limit);
    }

    remove(key) {
        if (this.timers[key]) {
            clearTimeout(this.timers[key]);
            delete this.timers[key];
        }
    }

    clear() {
        Object.keys(this.timers).forEach(key => {
            if (typeof this.timers[key] === 'object') {
                clearTimeout(this.timers[key]);
            }
            delete this.timers[key];
        });
    }

    isThrottled(key) {
        return !!this.timers[key];
    }
}

export { throttle, Throttler };
export default throttle;