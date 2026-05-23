import SocketSimulator from '../plugins/socketSimulator.js';
import CacheManager from '../data/cacheManager.js';

class SyncService {
    constructor() {
        this.socket = new SocketSimulator();
        this.cache = new CacheManager();
        this.pendingSync = [];
        this.syncStatus = 'idle';
        this.lastSyncTime = null;
        this.listeners = [];
        this.syncIntervals = [];
        this.pendingUpdates = [];
        this.updateHandlers = [];
    }

    init() {
        this.setupConnection();
        this.startPeriodicSync();
        this.setupUpdateListeners();
    }

    setupConnection() {
        this.socket.on('connect', () => {
            console.log('Sync service connected');
            this.notifyListeners('connected', {});
            this.processPendingSync();
        });

        this.socket.on('disconnect', () => {
            console.log('Sync service disconnected');
            this.notifyListeners('disconnected', {});
        });

        this.socket.on('sync:complete', (data) => {
            this.handleSyncComplete(data);
        });

        this.socket.on('sync:error', (error) => {
            this.handleSyncError(error);
        });

        this.socket.on('update:received', (data) => {
            this.handleUpdate(data);
        });

        this.socket.connect();
    }

    startPeriodicSync() {
        const syncInterval = setInterval(() => {
            this.performSync();
        }, 30000);

        this.syncIntervals.push(syncInterval);

        const updateInterval = setInterval(() => {
            this.checkForUpdates();
        }, 5000);

        this.syncIntervals.push(updateInterval);
    }

    setupUpdateListeners() {
        document.addEventListener('click', (e) => {
            this.pendingUpdates.push({
                type: 'click',
                target: e.target.tagName,
                timestamp: Date.now()
            });
        });

        document.addEventListener('input', (e) => {
            this.pendingUpdates.push({
                type: 'input',
                target: e.target.tagName,
                timestamp: Date.now()
            });
        });

        document.addEventListener('change', (e) => {
            this.pendingUpdates.push({
                type: 'change',
                target: e.target.tagName,
                timestamp: Date.now()
            });
        });
    }

    checkForUpdates() {
        if (this.pendingUpdates.length > 0) {
            const updates = [...this.pendingUpdates];
            this.pendingUpdates = [];
            
            this.socket.emit('updates:batch', {
                updates: updates,
                timestamp: Date.now()
            });
        }
    }

    performSync() {
        if (this.syncStatus === 'syncing') {
            return;
        }

        this.syncStatus = 'syncing';
        this.notifyListeners('syncStarted', {});

        const syncData = {
            changes: [...this.pendingSync],
            timestamp: Date.now()
        };

        this.socket.emit('sync:request', syncData);
    }

    processPendingSync() {
        if (this.pendingSync.length > 0) {
            this.performSync();
        }
    }

    queueChange(change) {
        this.pendingSync.push({
            ...change,
            queuedAt: Date.now()
        });

        const updateHandler = (data) => {
            this.handleQueuedUpdate(data);
        };

        this.updateHandlers.push(updateHandler);

        if (this.pendingSync.length >= 10) {
            this.performSync();
        }
    }

    handleQueuedUpdate(data) {
        console.log('Handling queued update:', data);
    }

    handleSyncComplete(data) {
        this.syncStatus = 'idle';
        this.lastSyncTime = Date.now();
        this.pendingSync = [];
        
        this.notifyListeners('syncCompleted', data);
    }

    handleSyncError(error) {
        this.syncStatus = 'error';
        this.notifyListeners('syncError', error);
    }

    handleUpdate(data) {
        this.notifyListeners('updateReceived', data);
    }

    on(event, callback) {
        this.listeners.push({ event, callback });
    }

    off(event, callback) {
        this.listeners = this.listeners.filter(l => l.event !== event || l.callback !== callback);
    }

    notifyListeners(event, data) {
        this.listeners.filter(l => l.event === event).forEach(l => {
            l.callback(data);
        });
    }

    getSyncStatus() {
        return {
            status: this.syncStatus,
            pendingCount: this.pendingSync.length,
            lastSyncTime: this.lastSyncTime
        };
    }

    clearPendingSync() {
        this.pendingSync = [];
    }

    pauseSync() {
        this.syncIntervals.forEach(interval => clearInterval(interval));
        this.syncIntervals = [];
    }

    resumeSync() {
        this.startPeriodicSync();
    }

    forceSync() {
        this.pendingSync = [];
        this.performSync();
    }

    disconnect() {
        this.pauseSync();
        this.socket.disconnect();
    }
}

export default SyncService;