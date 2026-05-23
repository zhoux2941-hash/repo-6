class TableRenderer {
    constructor() {
        this.currentPage = 1;
        this.pageSize = 50;
        this.selectedRows = new Set();
    }

    render(containerId, data) {
        const container = document.getElementById(containerId);
        if (!container || !Array.isArray(data)) {
            return;
        }

        container.innerHTML = '';

        data.forEach((row, index) => {
            const tr = this.createRow(row, index);
            container.appendChild(tr);
        });

        this.setupRowSelection();
    }

    createRow(row, index) {
        const tr = document.createElement('tr');
        tr.dataset.rowId = row.id;
        
        if (this.selectedRows.has(row.id)) {
            tr.classList.add('selected');
        }

        const cells = [
            row.id,
            row.name,
            row.category,
            row.value,
            row.status,
            row.date
        ];

        cells.forEach(cellValue => {
            const td = document.createElement('td');
            td.textContent = cellValue;
            td.dataset.column = cells.indexOf(cellValue);
            tr.appendChild(td);
        });

        const actionsTd = document.createElement('td');
        actionsTd.innerHTML = `
            <button class="btn btn-small edit-btn" data-id="${row.id}">Edit</button>
            <button class="btn btn-small delete-btn" data-id="${row.id}">Delete</button>
        `;
        tr.appendChild(actionsTd);

        return tr;
    }

    setupRowSelection() {
        document.querySelectorAll('#dataTable tbody tr').forEach(row => {
            row.addEventListener('click', (e) => {
                if (e.target.tagName === 'BUTTON') {
                    return;
                }
                
                const rowId = row.dataset.rowId;
                if (this.selectedRows.has(rowId)) {
                    this.selectedRows.delete(rowId);
                    row.classList.remove('selected');
                } else {
                    this.selectedRows.add(rowId);
                    row.classList.add('selected');
                }
            });
        });
    }

    clearSelection() {
        this.selectedRows.clear();
        document.querySelectorAll('#dataTable tbody tr.selected').forEach(row => {
            row.classList.remove('selected');
        });
    }

    getSelectedRows() {
        return Array.from(this.selectedRows);
    }

    highlightRow(rowId, highlight = true) {
        const row = document.querySelector(`tr[data-row-id="${rowId}"]`);
        if (row) {
            if (highlight) {
                row.classList.add('highlight');
                setTimeout(() => {
                    row.classList.remove('highlight');
                }, 2000);
            }
        }
    }

    updateCell(rowId, column, value) {
        const row = document.querySelector(`tr[data-row-id="${rowId}"]`);
        if (row) {
            const cells = row.querySelectorAll('td');
            const columnIndex = ['id', 'name', 'category', 'value', 'status', 'date'].indexOf(column);
            if (columnIndex !== -1 && cells[columnIndex]) {
                cells[columnIndex].textContent = value;
            }
        }
    }

    addRow(rowData) {
        const container = document.getElementById('tableBody');
        if (container) {
            const tr = this.createRow(rowData, container.children.length);
            container.appendChild(tr);
        }
    }

    removeRow(rowId) {
        const row = document.querySelector(`tr[data-row-id="${rowId}"]`);
        if (row) {
            row.remove();
            this.selectedRows.delete(rowId);
        }
    }

    updatePageSize(newSize) {
        this.pageSize = newSize;
        this.currentPage = 1;
    }

    getCurrentPage() {
        return this.currentPage;
    }

    setCurrentPage(page) {
        this.currentPage = page;
    }
}

export default TableRenderer;