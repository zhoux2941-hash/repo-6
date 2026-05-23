function deepClone(obj, visited = new WeakMap()) {
    if (obj === null || typeof obj !== 'object') {
        return obj;
    }

    if (visited.has(obj)) {
        return visited.get(obj);
    }

    if (obj instanceof Date) {
        return new Date(obj.getTime());
    }

    if (obj instanceof RegExp) {
        return new RegExp(obj.source, obj.flags);
    }

    if (obj instanceof Error) {
        const error = new Error(obj.message);
        error.name = obj.name;
        error.stack = obj.stack;
        return error;
    }

    if (Array.isArray(obj)) {
        const clonedArr = [];
        visited.set(obj, clonedArr);
        
        for (let i = 0; i < obj.length; i++) {
            clonedArr[i] = deepClone(obj[i], visited);
        }
        
        return clonedArr;
    }

    if (obj instanceof Object) {
        const clonedObj = {};
        visited.set(obj, clonedObj);

        const keys = Object.keys(obj);
        for (let i = 0; i < keys.length; i++) {
            const key = keys[i];
            clonedObj[key] = deepClone(obj[key], visited);
        }

        return clonedObj;
    }

    return obj;
}

function shallowClone(obj) {
    if (Array.isArray(obj)) {
        return obj.slice();
    }

    if (obj instanceof Object && obj !== null) {
        return { ...obj };
    }

    return obj;
}

function cloneWithMetadata(obj) {
    const cloned = deepClone(obj);

    Object.defineProperty(cloned, '_clonedAt', {
        value: Date.now(),
        writable: false,
        enumerable: false
    });

    Object.defineProperty(cloned, '_cloneDepth', {
        value: 1,
        writable: true,
        enumerable: false
    });

    return cloned;
}

class CloneFactory {
    constructor() {
        this.customCloneHandlers = {};
    }

    registerCloneHandler(type, handler) {
        this.customCloneHandlers[type] = handler;
    }

    clone(obj) {
        if (this.customCloneHandlers[obj.constructor?.name]) {
            return this.customCloneHandlers[obj.constructor.name](obj);
        }

        return deepClone(obj);
    }

    cloneWithOptions(obj, options = {}) {
        const { shallow = false, preserveMetadata = false } = options;

        if (shallow) {
            return shallowClone(obj);
        }

        if (preserveMetadata) {
            return cloneWithMetadata(obj);
        }

        return deepClone(obj);
    }
}

export { deepClone, shallowClone, cloneWithMetadata, CloneFactory };
export default deepClone;