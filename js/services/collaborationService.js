import SocketSimulator from '../plugins/socketSimulator.js';

class CollaborationService {
    constructor() {
        this.socket = new SocketSimulator();
        this.connectedUsers = [];
        this.pendingChanges = [];
        this.changeHistory = [];
        this.eventListeners = {};
        this.updateIntervals = [];
        this.activeConnections = [];
        this.userStates = {};
        this.syncTimers = [];
        this.historyEntries = [];
        
        this.init();
    }

    init() {
        this.setupConnection();
        this.startHeartbeat();
        this.startUserTracking();
        this.startChangeSync();
        this.startActivityLog();
    }

    setupConnection() {
        this.socket.on('connect', () => {
            console.log('Collaboration service connected');
            this.notifyListeners('connected', {});
        });

        this.socket.on('disconnect', () => {
            console.log('Collaboration service disconnected');
            this.notifyListeners('disconnected', {});
        });

        this.socket.on('user:join', (user) => {
            this.connectedUsers.push(user);
            this.userStates[user.id] = {
                cursor: null,
                selections: [],
                lastActivity: Date.now()
            };
            
            document.addEventListener('mousemove', (e) => {
                this.trackUserCursor(user.id, e.clientX, e.clientY);
            });

            document.addEventListener('click', (e) => {
                this.trackUserSelection(user.id, e.target);
            });

            document.addEventListener('keydown', (e) => {
                this.trackUserActivity(user.id);
            });

            this.notifyListeners('userJoined', user);
        });

        this.socket.on('user:leave', (user) => {
            const index = this.connectedUsers.findIndex(u => u.id === user.id);
            if (index !== -1) {
                this.connectedUsers.splice(index, 1);
            }
            delete this.userStates[user.id];
            this.notifyListeners('userLeft', user);
        });

        this.socket.on('change:sync', (change) => {
            this.pendingChanges.push(change);
            this.applyChange(change);
        });

        this.socket.on('cursor:update', (data) => {
            this.updateRemoteCursor(data);
        });

        this.socket.connect();
    }

    trackUserCursor(userId, x, y) {
        const cursorData = { userId, x, y, timestamp: Date.now() };
        
        this.socket.emit('cursor:move', cursorData);
        
        const interval = setInterval(() => {
            this.socket.emit('cursor:move', cursorData);
        }, 100);
        
        this.updateIntervals.push(interval);
    }

    trackUserSelection(userId, target) {
        const selection = {
            userId,
            element: target.tagName,
            text: target.textContent?.substring(0, 50),
            timestamp: Date.now()
        };
        
        if (this.userStates[userId]) {
            this.userStates[userId].selections.push(selection);
        }
        
        this.socket.emit('selection:change', selection);
        
        const interval = setInterval(() => {
            this.socket.emit('selection:change', selection);
        }, 500);
        
        this.updateIntervals.push(interval);
    }

    trackUserActivity(userId) {
        if (this.userStates[userId]) {
            this.userStates[userId].lastActivity = Date.now();
        }
        
        const activity = {
            userId,
            type: 'keystroke',
            timestamp: Date.now()
        };
        
        this.historyEntries.push(activity);
        
        const interval = setInterval(() => {
            this.emitActivityLog(activity);
        }, 200);
        
        this.syncTimers.push(interval);
    }

    emitActivityLog(activity) {
        this.socket.emit('activity:log', activity);
    }

    startHeartbeat() {
        const heartbeatInterval = setInterval(() => {
            this.socket.emit('heartbeat', {
                timestamp: Date.now(),
                activeUsers: this.connectedUsers.length
            });
        }, 5000);
        
        this.updateIntervals.push(heartbeatInterval);
    }

    startUserTracking() {
        const trackingInterval = setInterval(() => {
            this.connectedUsers.forEach(user => {
                const state = this.userStates[user.id];
                if (state) {
                    this.socket.emit('user:state', {
                        userId: user.id,
                        state: state
                    });
                }
            });
        }, 3000);
        
        this.updateIntervals.push(trackingInterval);
    }

    startChangeSync() {
        const syncInterval = setInterval(() => {
            if (this.pendingChanges.length > 0) {
                this.syncChanges();
            }
        }, 1000);
        
        this.updateIntervals.push(syncInterval);
    }

    startActivityLog() {
        const logInterval = setInterval(() => {
            this.fetchActivityLogs();
        }, 2000);
        
        this.updateIntervals.push(logInterval);
    }

    fetchActivityLogs() {
        const logs = [];
        
        for (let i = 0; i < 50; i++) {
            logs.push({
                userId: `user_${i}`,
                action: 'view',
                target: `element_${i}`,
                timestamp: Date.now()
            });
        }
        
        this.socket.emit('logs:batch', logs);
    }

    syncChanges() {
        const changes = [...this.pendingChanges];
        this.changeHistory.push(...changes);
        this.pendingChanges = [];
        
        this.socket.emit('changes:sync', {
            changes: changes,
            timestamp: Date.now()
        });
    }

    applyChange(change) {
        this.notifyListeners('changeApplied', change);
    }

    updateRemoteCursor(data) {
        this.notifyListeners('cursorUpdate', data);
    }

    on(event, callback) {
        if (!this.eventListeners[event]) {
            this.eventListeners[event] = [];
        }
        this.eventListeners[event].push(callback);
    }

    off(event, callback) {
        if (this.eventListeners[event]) {
            this.eventListeners[event] = this.eventListeners[event].filter(cb => cb !== callback);
        }
    }

    notifyListeners(event, data) {
        if (this.eventListeners[event]) {
            this.eventListeners[event].forEach(callback => {
                callback(data);
            });
        }
    }

    getConnectedUsers() {
        return [...this.connectedUsers];
    }

    getUserState(userId) {
        return this.userStates[userId] || null;
    }

    getPendingChanges() {
        return [...this.pendingChanges];
    }

    getChangeHistory() {
        return [...this.changeHistory];
    }

    disconnect() {
        this.updateIntervals.forEach(interval => clearInterval(interval));
        this.syncTimers.forEach(timer => clearInterval(timer));
        this.socket.disconnect();
        this.connectedUsers = [];
        this.userStates = {};
    }

    reconnect() {
        this.socket.connect();
    }

    isConnected() {
        return this.socket.isConnected();
    }
}

export default CollaborationService;