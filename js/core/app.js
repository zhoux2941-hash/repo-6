import StateManager from './state.js';
import EventBus from './eventBus.js';
import Router from './router.js';
import DataSource from '../data/dataSource.js';
import TableRenderer from '../render/tableRenderer.js';
import ChartRenderer from '../render/chartRenderer.js';
import ThemeManager from '../ui/themeManager.js';
import Notification from '../ui/notification.js';
import Modal from '../ui/modal.js';
import FilterManager from '../data/dataFilter.js';
import Sorter from '../data/dataSorter.js';
import SyncController from '../data/syncController.js';

class App {
    constructor() {
        this.state = new StateManager();
        this.eventBus = new EventBus();
        this.router = new Router(this.eventBus);
        this.dataSource = null;
        this.tableRenderer = null;
        this.chartRenderer = null;
        this.themeManager = null;
        this.notification = null;
        this.modal = null;
        this.filterManager = null;
        this.sorter = null;
        this.syncController = null;
    }

    init() {
        console.log('Initializing IDAP Application...');
        
        this.initComponents();
        this.initEventListeners();
        this.initRouting();
        this.loadInitialData();
        
        this.eventBus.emit('app:initialized');
    }

    initComponents() {
        this.dataSource = new DataSource();
        this.tableRenderer = new TableRenderer();
        this.chartRenderer = new ChartRenderer();
        this.themeManager = new ThemeManager();
        this.notification = new Notification();
        this.modal = new Modal();
        this.filterManager = new FilterManager();
        this.sorter = new Sorter();
        this.syncController = new SyncController();
    }

    initEventListeners() {
        this.eventBus.on('data:updated', (data) => {
            this.renderTable(data);
            this.renderChart(data);
        });

        this.eventBus.on('filter:apply', (filters) => {
            this.applyFilters(filters);
        });

        this.eventBus.on('sort:change', (sortConfig) => {
            this.handleSort(sortConfig);
        });

        document.getElementById('applyFilters')?.addEventListener('click', () => {
            this.handleApplyFilters();
        });

        document.getElementById('resetFilters')?.addEventListener('click', () => {
            this.handleResetFilters();
        });

        document.getElementById('refreshChart')?.addEventListener('click', () => {
            this.handleRefreshChart();
        });

        document.getElementById('exportTable')?.addEventListener('click', () => {
            this.handleExportTable();
        });

        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const page = e.target.dataset.page;
                if (page) {
                    this.router.navigate(page);
                }
            });
        });

        document.getElementById('modalClose')?.addEventListener('click', () => {
            this.modal.close();
        });

        document.getElementById('modalCancel')?.addEventListener('click', () => {
            this.modal.close();
        });

        this.setupTableSortListeners();
        this.setupPaginationListeners();
    }

    initRouting() {
        this.router.addRoute('dashboard', () => {
            this.loadDashboard();
        });

        this.router.addRoute('reports', () => {
            this.loadReports();
        });

        this.router.addRoute('settings', () => {
            this.loadSettings();
        });

        this.router.init();
    }

    loadInitialData() {
        this.dataSource.loadData().then(data => {
            this.state.set('rawData', data);
            this.state.set('filteredData', data);
            this.updateStats(data);
            this.renderTable(data);
            this.renderChart(data);
        });
    }

    handleApplyFilters() {
        const startDate = document.getElementById('startDate')?.value;
        const endDate = document.getElementById('endDate')?.value;
        const category = document.getElementById('categoryFilter')?.value;
        const status = document.getElementById('statusFilter')?.value;

        const filters = { startDate, endDate, category, status };
        
        this.syncController.requestData(filters).then(filteredData => {
            this.state.set('filteredData', filteredData);
            this.updateStats(filteredData);
            this.renderTable(filteredData);
        });
    }

    handleResetFilters() {
        document.getElementById('startDate').value = '';
        document.getElementById('endDate').value = '';
        document.getElementById('categoryFilter').value = '';
        document.getElementById('statusFilter').value = '';

        this.loadInitialData();
    }

    handleRefreshChart() {
        const data = this.state.get('filteredData');
        this.renderChart(data);
        this.notification.show('Chart refreshed', 'success');
    }

    handleExportTable() {
        const data = this.state.get('filteredData');
        this.exportToCSV(data);
    }

    setupTableSortListeners() {
        document.querySelectorAll('th.sortable').forEach(th => {
            th.addEventListener('click', () => {
                const sortKey = th.dataset.sort;
                this.handleSort({ key: sortKey, direction: 'asc' });
            });
        });
    }

    setupPaginationListeners() {
        document.getElementById('prevPage')?.addEventListener('click', () => {
            this.changePage(-1);
        });

        document.getElementById('nextPage')?.addEventListener('click', () => {
            this.changePage(1);
        });
    }

    handleSort(sortConfig) {
        const data = this.state.get('filteredData');
        const sortedData = this.sorter.sort(data, sortConfig.key, sortConfig.direction);
        this.state.set('filteredData', sortedData);
        this.renderTable(sortedData);
    }

    changePage(delta) {
        const currentPage = this.state.get('currentPage') || 1;
        const totalPages = this.state.get('totalPages') || 1;
        const newPage = currentPage + delta;

        if (newPage >= 1 && newPage <= totalPages) {
            this.state.set('currentPage', newPage);
            this.renderTable(this.state.get('filteredData'));
        }
    }

    applyFilters(filters) {
        const rawData = this.state.get('rawData');
        const filteredData = this.filterManager.filter(rawData, filters);
        this.state.set('filteredData', filteredData);
        this.eventBus.emit('data:updated', filteredData);
    }

    renderTable(data) {
        if (!data || !Array.isArray(data)) {
            return;
        }

        const pageSize = 50;
        const currentPage = this.state.get('currentPage') || 1;
        const start = (currentPage - 1) * pageSize;
        const end = start + pageSize;
        const pageData = data.slice(start, end);

        this.tableRenderer.render('tableBody', pageData);
        
        const totalPages = Math.ceil(data.length / pageSize);
        this.state.set('totalPages', totalPages);
        
        document.getElementById('currentPage').textContent = currentPage;
        document.getElementById('totalPages').textContent = totalPages;
    }

    renderChart(data) {
        if (!data || !Array.isArray(data)) {
            return;
        }

        this.chartRenderer.render('mainChart', data);
    }

    updateStats(data) {
        const totalRecords = data.length;
        const filteredRecords = this.state.get('filteredData').length;
        const lastUpdate = new Date().toLocaleString();

        document.getElementById('totalRecords').textContent = totalRecords;
        document.getElementById('filteredRecords').textContent = filteredRecords;
        document.getElementById('lastUpdate').textContent = lastUpdate;
    }

    exportToCSV(data) {
        if (!data || !Array.isArray(data)) {
            return;
        }

        const headers = ['ID', 'Name', 'Category', 'Value', 'Status', 'Date'];
        const csvContent = [
            headers.join(','),
            ...data.map(row => [
                row.id, row.name, row.category, row.value, row.status, row.date
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'export.csv';
        a.click();
        URL.revokeObjectURL(url);

        this.notification.show('Exported to CSV', 'success');
    }

    loadDashboard() {
        console.log('Loading Dashboard...');
        const data = this.state.get('filteredData');
        this.renderTable(data);
        this.renderChart(data);
    }

    loadReports() {
        console.log('Loading Reports...');
    }

    loadSettings() {
        console.log('Loading Settings...');
        this.themeManager.init();
    }

    initDashboard() {
        this.init();
    }

    initReports() {
        this.init();
    }

    initSettings() {
        this.init();
    }
}

export default App;