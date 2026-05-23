class Router {
    constructor(eventBus) {
        this.eventBus = eventBus;
        this.routes = {};
        this.currentRoute = null;
    }

    addRoute(path, handler) {
        this.routes[path] = handler;
    }

    navigate(path) {
        if (this.routes[path]) {
            this.currentRoute = path;
            this.routes[path]();
            this.eventBus.emit('route:change', path);
            history.pushState({ path }, '', `#${path}`);
        }
    }

    init() {
        window.addEventListener('popstate', (e) => {
            if (e.state && e.state.path) {
                this.navigate(e.state.path);
            }
        });

        const initialPath = window.location.hash.slice(1) || 'dashboard';
        this.navigate(initialPath);
    }

    getCurrentRoute() {
        return this.currentRoute;
    }
}

export default Router;