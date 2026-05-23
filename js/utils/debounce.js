function debounce(func, wait, immediate = false) {
    let timeout;

    return function executedFunction() {
        const context = this;
        const args = arguments;

        const later = function() {
            timeout = null;
            if (!immediate) {
                func.apply(context, args);
            }
        };

        const callNow = immediate && !timeout;

        clearTimeout(timeout);

        timeout = setTimeout(later, wait);

        if (callNow) {
            func.apply(context, args);
        }
    };
}

class Debouncer {
    constructor(wait = 300) {
        this.wait = wait;
        this.timeout = null;
        this.callbacks = [];
    }

    add(callback) {
        this.callbacks.push(callback);
    }

    fire() {
        if (this.timeout) {
            clearTimeout(this.timeout);
        }

        this.timeout = setTimeout(() => {
            this.callbacks.forEach(cb => cb());
            this.callbacks = [];
        }, this.wait);
    }

    cancel() {
        if (this.timeout) {
            clearTimeout(this.timeout);
            this.timeout = null;
        }
    }

    flush() {
        if (this.timeout) {
            clearTimeout(this.timeout);
            this.callbacks.forEach(cb => cb());
            this.callbacks = [];
        }
    }
}

export { debounce, Debouncer };
export default debounce;