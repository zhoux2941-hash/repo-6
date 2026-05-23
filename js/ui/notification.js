class Notification {
    constructor() {
        this.container = null;
        this.notifications = [];
        this.maxVisible = 3;
        
        this.init();
    }

    init() {
        this.container = document.getElementById('notification');
        if (!this.container) {
            this.createContainer();
        }
    }

    createContainer() {
        this.container = document.createElement('div');
        this.container.id = 'notification';
        this.container.className = 'notification';
        document.body.appendChild(this.container);
    }

    show(message, type = 'info', duration = 3000) {
        const notification = document.createElement('div');
        notification.className = `notification-item ${type}`;
        notification.textContent = message;

        this.container.appendChild(notification);
        this.notifications.push(notification);

        setTimeout(() => {
            this.remove(notification);
        }, duration);

        if (this.notifications.length > this.maxVisible) {
            const oldest = this.notifications.shift();
            this.remove(oldest);
        }
    }

    remove(notification) {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
        
        const index = this.notifications.indexOf(notification);
        if (index > -1) {
            this.notifications.splice(index, 1);
        }
    }

    success(message, duration) {
        this.show(message, 'success', duration);
    }

    error(message, duration) {
        this.show(message, 'error', duration);
    }

    warning(message, duration) {
        this.show(message, 'warning', duration);
    }

    info(message, duration) {
        this.show(message, 'info', duration);
    }

    clear() {
        this.notifications.forEach(n => {
            if (n.parentNode) {
                n.parentNode.removeChild(n);
            }
        });
        this.notifications = [];
    }

    getCount() {
        return this.notifications.length;
    }
}

export default Notification;