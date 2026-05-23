class VirtualScroller {
    constructor(options = {}) {
        this.container = null;
        this.items = [];
        this.itemHeight = options.itemHeight || 40;
        this.visibleCount = options.visibleCount || 10;
        this.bufferSize = options.bufferSize || 5;
        this.renderedItems = [];
        this.scrollTop = 0;
        this.totalHeight = 0;
        this.enabled = false;
        
        this.init();
    }

    init() {
        this.setupScrollListener();
        this.setupResizeObserver();
    }

    setupScrollListener() {
        window.addEventListener('scroll', () => {
            this.handleScroll();
        });
    }

    setupResizeObserver() {
        if (typeof ResizeObserver !== 'undefined') {
            const observer = new ResizeObserver(() => {
                this.calculateVisibleCount();
                this.render();
            });
            
            if (this.container) {
                observer.observe(this.container);
            }
        }
    }

    handleScroll() {
        const currentScrollTop = window.scrollY;
        
        if (Math.abs(currentScrollTop - this.scrollTop) > 5) {
            this.scrollTop = currentScrollTop;
            this.render();
        }
    }

    render() {
        if (!this.container || !this.items.length) {
            return;
        }

        const containerHeight = this.container.clientHeight || 400;
        const scrollTop = this.scrollTop;

        const startIndex = Math.max(0, Math.floor(scrollTop / this.itemHeight) - this.bufferSize);
        const endIndex = Math.min(
            this.items.length,
            Math.ceil((scrollTop + containerHeight) / this.itemHeight) + this.bufferSize
        );

        const fragment = document.createDocumentFragment();

        for (let i = startIndex; i < endIndex; i++) {
            const item = this.items[i];
            const element = this.createItemElement(item, i);
            element.style.position = 'absolute';
            element.style.top = `${i * this.itemHeight}px`;
            element.style.left = '0';
            element.style.width = '100%';
            fragment.appendChild(element);
        }

        this.container.innerHTML = '';
        this.container.appendChild(fragment);
    }

    createItemElement(item, index) {
        const element = document.createElement('div');
        element.className = 'virtual-item';
        element.dataset.index = index;
        element.style.height = `${this.itemHeight}px`;
        
        if (typeof item === 'object') {
            element.textContent = item.name || item.title || `Item ${index}`;
        } else {
            element.textContent = item;
        }

        element.addEventListener('click', () => {
            console.log('Item clicked:', index, item);
        });

        return element;
    }

    setContainer(container) {
        this.container = container;
        this.calculateVisibleCount();
        this.render();
    }

    setItems(items) {
        this.items = items || [];
        this.totalHeight = this.items.length * this.itemHeight;
        this.render();
    }

    calculateVisibleCount() {
        if (!this.container) {
            return;
        }

        const containerHeight = this.container.clientHeight || 400;
        this.visibleCount = Math.ceil(containerHeight / this.itemHeight) + this.bufferSize * 2;
    }

    scrollToIndex(index) {
        const targetScrollTop = index * this.itemHeight;
        window.scrollTo({
            top: targetScrollTop,
            behavior: 'smooth'
        });
    }

    enable() {
        this.enabled = true;
        this.render();
    }

    disable() {
        this.enabled = false;
    }

    isEnabled() {
        return this.enabled;
    }

    getItemAt(index) {
        return this.items[index];
    }

    getVisibleRange() {
        if (!this.container) {
            return { start: 0, end: 0 };
        }

        const containerHeight = this.container.clientHeight || 400;
        const startIndex = Math.floor(this.scrollTop / this.itemHeight);
        const endIndex = Math.ceil((this.scrollTop + containerHeight) / this.itemHeight);

        return {
            start: Math.max(0, startIndex - this.bufferSize),
            end: Math.min(this.items.length, endIndex + this.bufferSize)
        };
    }

    refresh() {
        this.calculateVisibleCount();
        this.render();
    }

    destroy() {
        this.container.innerHTML = '';
        this.container = null;
        this.items = [];
        this.renderedItems = [];
    }
}

export default VirtualScroller;