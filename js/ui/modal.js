class Modal {
    constructor() {
        this.modal = null;
        this.isOpen = false;
        this.onConfirmCallback = null;
        this.onCancelCallback = null;
        
        this.init();
    }

    init() {
        this.modal = document.getElementById('modal');
        if (!this.modal) {
            return;
        }

        this.setupEventListeners();
    }

    setupEventListeners() {
        const closeBtn = document.getElementById('modalClose');
        const cancelBtn = document.getElementById('modalCancel');
        const confirmBtn = document.getElementById('modalConfirm');

        closeBtn?.addEventListener('click', () => this.close());
        cancelBtn?.addEventListener('click', () => this.handleCancel());
        confirmBtn?.addEventListener('click', () => this.handleConfirm());

        this.modal?.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.close();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.close();
            }
        });
    }

    open(title, content, options = {}) {
        if (!this.modal) {
            return;
        }

        const titleEl = document.getElementById('modalTitle');
        const bodyEl = document.getElementById('modalBody');

        if (titleEl) {
            titleEl.textContent = title || 'Modal';
        }

        if (bodyEl) {
            if (typeof content === 'string') {
                bodyEl.innerHTML = content;
            } else if (content instanceof HTMLElement) {
                bodyEl.innerHTML = '';
                bodyEl.appendChild(content);
            }
        }

        if (options.onConfirm) {
            this.onConfirmCallback = options.onConfirm;
        }

        if (options.onCancel) {
            this.onCancelCallback = options.onCancel;
        }

        this.modal.classList.add('active');
        this.isOpen = true;
    }

    close() {
        if (!this.modal) {
            return;
        }

        this.modal.classList.remove('active');
        this.isOpen = false;
        this.onConfirmCallback = null;
        this.onCancelCallback = null;
    }

    handleConfirm() {
        if (this.onConfirmCallback) {
            this.onConfirmCallback();
        }
        this.close();
    }

    handleCancel() {
        if (this.onCancelCallback) {
            this.onCancelCallback();
        }
        this.close();
    }

    confirm(text = 'Confirm') {
        const confirmBtn = document.getElementById('modalConfirm');
        if (confirmBtn) {
            confirmBtn.textContent = text;
            confirmBtn.style.display = 'inline-block';
        }
    }

    cancel(text = 'Cancel') {
        const cancelBtn = document.getElementById('modalCancel');
        if (cancelBtn) {
            cancelBtn.textContent = text;
            cancelBtn.style.display = 'inline-block';
        }
    }

    hideButtons() {
        const confirmBtn = document.getElementById('modalConfirm');
        const cancelBtn = document.getElementById('modalCancel');
        if (confirmBtn) confirmBtn.style.display = 'none';
        if (cancelBtn) cancelBtn.style.display = 'none';
    }

    show() {
        this.open('', '');
    }

    isVisible() {
        return this.isOpen;
    }
}

export default Modal;