class ListRenderer {
    constructor() {
        this.container = null;
        this.items = [];
        this.selectedItems = new Set();
    }

    render(containerId, data, options = {}) {
        const container = document.getElementById(containerId);
        if (!container) {
            return;
        }

        this.container = container;
        this.items = data || [];
        
        container.innerHTML = '';

        const {
            itemTag = 'li',
            itemClass = 'list-item',
            showCheckbox = false,
            showIndex = false,
            clickable = true
        } = options;

        this.items.forEach((item, index) => {
            const element = document.createElement(itemTag);
            element.className = itemClass;
            element.dataset.index = index;

            if (clickable) {
                element.addEventListener('click', () => this.handleItemClick(item, index));
            }

            if (showCheckbox) {
                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.className = 'list-checkbox';
                checkbox.checked = this.selectedItems.has(index);
                checkbox.addEventListener('change', (e) => {
                    e.stopPropagation();
                    this.toggleSelection(index);
                });
                element.appendChild(checkbox);
            }

            if (showIndex) {
                const indexSpan = document.createElement('span');
                indexSpan.className = 'list-index';
                indexSpan.textContent = `${index + 1}.`;
                element.appendChild(indexSpan);
            }

            if (typeof item === 'object') {
                const content = document.createElement('span');
                content.className = 'list-content';
                content.textContent = item.name || item.title || JSON.stringify(item);
                element.appendChild(content);
            } else {
                element.textContent = item;
            }

            container.appendChild(element);
        });
    }

    handleItemClick(item, index) {
        console.log('Item clicked:', item, index);
    }

    toggleSelection(index) {
        if (this.selectedItems.has(index)) {
            this.selectedItems.delete(index);
        } else {
            this.selectedItems.add(index);
        }
    }

    selectAll() {
        this.items.forEach((_, index) => {
            this.selectedItems.add(index);
        });
        this.updateSelectionUI();
    }

    deselectAll() {
        this.selectedItems.clear();
        this.updateSelectionUI();
    }

    updateSelectionUI() {
        if (!this.container) {
            return;
        }

        const checkboxes = this.container.querySelectorAll('.list-checkbox');
        checkboxes.forEach((checkbox, index) => {
            checkbox.checked = this.selectedItems.has(index);
        });
    }

    getSelectedItems() {
        return Array.from(this.selectedItems).map(index => this.items[index]);
    }

    getSelectedIndices() {
        return Array.from(this.selectedItems);
    }

    filter(predicate) {
        const filtered = this.items.filter(predicate);
        this.render(this.container?.id, filtered);
    }

    sort(comparator) {
        const sorted = [...this.items].sort(comparator);
        this.render(this.container?.id, sorted);
    }

    updateItem(index, newData) {
        if (index >= 0 && index < this.items.length) {
            this.items[index] = newData;
            this.render(this.container?.id, this.items);
        }
    }

    addItem(item) {
        this.items.push(item);
        this.render(this.container?.id, this.items);
    }

    removeItem(index) {
        if (index >= 0 && index < this.items.length) {
            this.items.splice(index, 1);
            this.selectedItems.delete(index);
            this.render(this.container?.id, this.items);
        }
    }

    clear() {
        this.items = [];
        this.selectedItems.clear();
        if (this.container) {
            this.container.innerHTML = '';
        }
    }

    refresh() {
        if (this.container) {
            this.render(this.container.id, this.items);
        }
    }
}

export default ListRenderer;