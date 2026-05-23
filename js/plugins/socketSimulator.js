class SocketSimulator {
    constructor() {
        this.connected = false;
        this.listeners = {};
        this.messageQueue = [];
        this.simulationIntervals = [];
    }

    connect() {
        setTimeout(() => {
            this.connected = true;
            this.emit('connect', {});
            this.startSimulation();
        }, 100);
    }

    disconnect() {
        this.connected = false;
        this.simulationIntervals.forEach(interval => clearInterval(interval));
        this.simulationIntervals = [];
        this.emit('disconnect', {});
    }

    isConnected() {
        return this.connected;
    }

    on(event, callback) {
        if (!this.listeners[event]) {
            this.listeners[event] = [];
        }
        this.listeners[event].push(callback);
    }

    off(event, callback) {
        if (this.listeners[event]) {
            this.listeners[event] = this.listeners[event].filter(cb => cb !== callback);
        }
    }

    emit(event, data) {
        if (this.listeners[event]) {
            this.listeners[event].forEach(callback => {
                callback(data);
            });
        }
    }

    send(event, data) {
        if (!this.connected) {
            this.messageQueue.push({ event, data });
            return;
        }

        setTimeout(() => {
            this.handleMessage(event, data);
        }, Math.random() * 500);
    }

    handleMessage(event, data) {
        console.log(`Simulated message: ${event}`, data);
    }

    startSimulation() {
        const userJoinInterval = setInterval(() => {
            if (this.connected && Math.random() > 0.7) {
                const user = {
                    id: Math.random().toString(36).substring(7),
                    name: `User ${Math.floor(Math.random() * 100)}`
                };
                this.emit('user:join', user);
            }
        }, 10000);

        this.simulationIntervals.push(userJoinInterval);

        const heartbeatInterval = setInterval(() => {
            if (this.connected) {
                this.emit('heartbeat', { timestamp: Date.now() });
            }
        }, 5000);

        this.simulationIntervals.push(heartbeatInterval);
    }

    getQueuedMessages() {
        return [...this.messageQueue];
    }

    clearQueue() {
        this.messageQueue = [];
    }

    flushQueue() {
        const messages = [...this.messageQueue];
        this.messageQueue = [];
        messages.forEach(({ event, data }) => {
            this.send(event, data);
        });
    }
}

export default SocketSimulator;