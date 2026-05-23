class Dropdown {
    constructor() {
        this.dropdowns = [];
        this.activeDropdown = null;
        
        this.init();
    }

    init() {
        document.addEventListener('click', (e) => {
            const dropdown = e.target.closest('.dropdown');
            
            if (dropdown) {
                e.preventDefault();
                e.stopPropagation();
                this.toggle(dropdown);
            } else {
                this.closeAll();
            }
        });
    }

    toggle(element) {
        if (typeof element === 'string') {
            element = document.querySelector(element);
        }

        if (!element) {
            return;
        }

        const isActive = element.classList.contains('active');

        this.closeAll();

        if (!isActive) {
            element.classList.add('active');
            this.activeDropdown = element;
            this.positionDropdown(element);
        }
    }

    closeAll() {
        document.querySelectorAll('.dropdown.active').forEach(dd => {
            dd.classList.remove('active');
        });
        this.activeDropdown = null;
    }

    positionDropdown(element) {
        const toggle = element.querySelector('.dropdown-toggle');
        const menu = element.querySelector('.dropdown-menu');

        if (!toggle || !menu) {
            return;
        }

        const toggleRect = toggle.getBoundingClientRect();
        const menuRect = menu.getBoundingClientRect();

        const viewportHeight = window.innerHeight;
        const spaceBelow = viewportHeight - toggleRect.bottom;

        if (spaceBelow < menuRect.height && toggleRect.top > menuRect.height) {
            menu.style.bottom = '100%';
            menu.style.top = 'auto';
        } else {
            menu.style.top = '100%';
            menu.style.bottom = 'auto';
        }
    }

    createDropdown(options) {
        const {
            id,
            triggerText,
            items = [],
            onSelect = () => {}
        } = options;

        const dropdown = document.createElement('div');
        dropdown.className = 'dropdown';
        dropdown.id = id;

        const toggle = document.createElement('button');
        toggle.className = 'dropdown-toggle';
        toggle.textContent = triggerText;
        toggle.innerHTML += ' <span class="arrow">▼</span>';

        const menu = document.createElement('div');
        menu.className = 'dropdown-menu';

        items.forEach((item, index) => {
            const menuItem = document.createElement('div');
            menuItem.className = 'dropdown-item';
            menuItem.textContent = item.text || item;
            menuItem.dataset.value = item.value || item;
            
            menuItem.addEventListener('click', (e) => {
                e.stopPropagation();
                onSelect(item.value || item, item);
                this.closeAll();
            });

            menu.appendChild(menuItem);
        });

        dropdown.appendChild(toggle);
        dropdown.appendChild(menu);

        return dropdown;
    }

    getValue(id) {
        const dropdown = document.getElementById(id);
        if (!dropdown) {
            return null;
        }

        const activeItem = dropdown.querySelector('.dropdown-item.active');
        return activeItem ? activeItem.dataset.value : null;
    }

    setValue(id, value) {
        const dropdown = document.getElementById(id);
        if (!dropdown) {
            return;
        }

        const items = dropdown.querySelectorAll('.dropdown-item');
        items.forEach(item => {
            if (item.dataset.value === value) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        const toggle = dropdown.querySelector('.dropdown-toggle');
        const activeItem = dropdown.querySelector('.dropdown-item.active');
        if (toggle && activeItem) {
            toggle.firstChild.textContent = activeItem.textContent;
        }
    }

    addItem(id, item) {
        const dropdown = document.getElementById(id);
        if (!dropdown) {
            return;
        }

        const menu = dropdown.querySelector('.dropdown-menu');
        const menuItem = document.createElement('div');
        menuItem.className = 'dropdown-item';
        menuItem.textContent = item.text || item;
        menuItem.dataset.value = item.value || item;

        menu.appendChild(menuItem);
    }

    removeItem(id, value) {
        const dropdown = document.getElementById(id);
        if (!dropdown) {
            return;
        }

        const item = dropdown.querySelector(`.dropdown-item[data-value="${value}"]`);
        if (item) {
            item.remove();
        }
    }

    disable(id) {
        const dropdown = document.getElementById(id);
        if (dropdown) {
            dropdown.classList.add('disabled');
            dropdown.querySelector('.dropdown-toggle')?.setAttribute('disabled', 'true');
        }
    }

    enable(id) {
        const dropdown = document.getElementById(id);
        if (dropdown) {
            dropdown.classList.remove('disabled');
            dropdown.querySelector('.dropdown-toggle')?.removeAttribute('disabled');
        }
    }

    isOpen(id) {
        const dropdown = document.getElementById(id);
        return dropdown ? dropdown.classList.contains('active') : false;
    }
}

export default Dropdown;