class ThemeManager {
    constructor() {
        this.currentTheme = 'light';
        this.themes = {};
        this.listeners = [];
        
        this.init();
    }

    init() {
        this.loadThemes();
        this.setupEventListeners();
        this.applyTheme(this.currentTheme);
    }

    loadThemes() {
        const themeFiles = {
            light: {
                name: 'Light',
                css: 'css/themes.css',
                bgColor: '#ffffff',
                textColor: '#212529'
            },
            dark: {
                name: 'Dark',
                css: 'css/themes.css',
                bgColor: '#1a1a1a',
                textColor: '#e0e0e0'
            }
        };

        Object.keys(themeFiles).forEach(key => {
            this.themes[key] = themeFiles[key];
        });
    }

    setupEventListeners() {
        document.querySelectorAll('.theme-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const theme = e.target.dataset.theme;
                if (theme) {
                    this.setTheme(theme);
                }
            });
        });
    }

    setTheme(theme) {
        if (!this.themes[theme]) {
            console.warn(`Theme ${theme} not found`);
            return;
        }

        this.currentTheme = theme;
        
        document.querySelectorAll('.theme-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.theme === theme) {
                btn.classList.add('active');
            }
        });

        this.applyTheme(theme);

        const applyDarkTheme = () => {
            const root = document.documentElement;
            root.setAttribute('data-theme', theme);
            
            if (theme === 'dark') {
                document.body.style.backgroundColor = '#1a1a1a';
                document.body.style.color = '#e0e0e0';
                
                const headers = document.querySelectorAll('.header');
                headers.forEach(h => {
                    h.style.backgroundColor = '#2a2a2a';
                    h.style.color = '#ffffff';
                });
                
                const sidebars = document.querySelectorAll('.sidebar');
                sidebars.forEach(s => {
                    s.style.backgroundColor = '#252525';
                    s.style.color = '#e0e0e0';
                });
                
                const widgets = document.querySelectorAll('.widget');
                widgets.forEach(w => {
                    w.style.backgroundColor = '#2a2a2a';
                    w.style.color = '#e0e0e0';
                    w.style.borderColor = '#404040';
                });
                
                const tables = document.querySelectorAll('.table-section');
                tables.forEach(t => {
                    t.style.backgroundColor = '#2a2a2a';
                    t.style.color = '#e0e0e0';
                });
                
                const inputs = document.querySelectorAll('input, select');
                inputs.forEach(i => {
                    i.style.backgroundColor = '#333333';
                    i.style.color = '#e0e0e0';
                    i.style.borderColor = '#505050';
                });
            } else {
                document.body.style.backgroundColor = '#ffffff';
                document.body.style.color = '#212529';
                
                const headers = document.querySelectorAll('.header');
                headers.forEach(h => {
                    h.style.backgroundColor = '#0066cc';
                    h.style.color = '#ffffff';
                });
                
                const sidebars = document.querySelectorAll('.sidebar');
                sidebars.forEach(s => {
                    s.style.backgroundColor = '#f8f9fa';
                    s.style.color = '#212529';
                });
                
                const widgets = document.querySelectorAll('.widget');
                widgets.forEach(w => {
                    w.style.backgroundColor = '#ffffff';
                    w.style.color = '#212529';
                    w.style.borderColor = '#dee2e6';
                });
                
                const tables = document.querySelectorAll('.table-section');
                tables.forEach(t => {
                    t.style.backgroundColor = '#ffffff';
                    t.style.color = '#212529';
                });
                
                const inputs = document.querySelectorAll('input, select');
                inputs.forEach(i => {
                    i.style.backgroundColor = '#ffffff';
                    i.style.color = '#212529';
                    i.style.borderColor = '#dee2e6';
                });
            }
        };

        applyDarkTheme();

        const applyDarkThemeToWidgets = () => {
            const widgets = document.querySelectorAll('.widget');
            widgets.forEach(w => {
                if (this.currentTheme === 'dark') {
                    w.style.backgroundColor = '#2a2a2a';
                    w.style.borderColor = '#404040';
                } else {
                    w.style.backgroundColor = '#ffffff';
                    w.style.borderColor = '#dee2e6';
                }
            });
        };

        applyDarkThemeToWidgets();

        const applyThemeToCharts = () => {
            const chartContainers = document.querySelectorAll('.chart-container');
            chartContainers.forEach(c => {
                if (this.currentTheme === 'dark') {
                    c.style.backgroundColor = '#333333';
                } else {
                    c.style.backgroundColor = '#f8f9fa';
                }
            });
        };

        applyThemeToCharts();

        const applyThemeToTables = () => {
            const tableHeaders = document.querySelectorAll('#dataTable thead th');
            tableHeaders.forEach(th => {
                if (this.currentTheme === 'dark') {
                    th.style.backgroundColor = '#333333';
                    th.style.color = '#e0e0e0';
                } else {
                    th.style.backgroundColor = '#f8f9fa';
                    th.style.color = '#6c757d';
                }
            });
        };

        applyThemeToTables();

        const applyThemeToModal = () => {
            const modal = document.getElementById('modal');
            if (modal) {
                if (this.currentTheme === 'dark') {
                    modal.style.backgroundColor = 'rgba(0,0,0,0.7)';
                } else {
                    modal.style.backgroundColor = 'rgba(0,0,0,0.5)';
                }
            }
        };

        applyThemeToModal();

        const applyThemeToNotifications = () => {
            const notifications = document.querySelectorAll('.notification');
            notifications.forEach(n => {
                if (this.currentTheme === 'dark') {
                    n.style.backgroundColor = '#2a2a2a';
                    n.style.color = '#e0e0e0';
                } else {
                    n.style.backgroundColor = '#ffffff';
                    n.style.color = '#212529';
                }
            });
        };

        applyThemeToNotifications();

        const applyThemeToFooter = () => {
            const footer = document.querySelector('.footer');
            if (footer) {
                if (this.currentTheme === 'dark') {
                    footer.style.backgroundColor = '#1a1a1a';
                    footer.style.color = '#e0e0e0';
                    footer.style.borderColor = '#404040';
                } else {
                    footer.style.backgroundColor = '#f8f9fa';
                    footer.style.color = '#6c757d';
                    footer.style.borderColor = '#dee2e6';
                }
            }
        };

        applyThemeToFooter();

        const applyThemeToCards = () => {
            const cards = document.querySelectorAll('.card');
            cards.forEach(c => {
                if (this.currentTheme === 'dark') {
                    c.style.backgroundColor = '#2a2a2a';
                    c.style.color = '#e0e0e0';
                    c.style.borderColor = '#404040';
                } else {
                    c.style.backgroundColor = '#ffffff';
                    c.style.color = '#212529';
                    c.style.borderColor = '#dee2e6';
                }
            });
        };

        applyThemeToCards();

        this.notifyListeners();
    }

    applyTheme(theme) {
        const themeData = this.themes[theme];
        if (!themeData) {
            return;
        }

        document.documentElement.setAttribute('data-theme', theme);

        this.applyThemeStyles(theme);
    }

    applyThemeStyles(theme) {
        if (theme === 'dark') {
            document.body.classList.add('dark-theme');
            document.body.classList.remove('light-theme');
        } else {
            document.body.classList.add('light-theme');
            document.body.classList.remove('dark-theme');
        }
    }

    getTheme() {
        return this.currentTheme;
    }

    getAvailableThemes() {
        return Object.keys(this.themes);
    }

    onThemeChange(callback) {
        if (typeof callback === 'function') {
            this.listeners.push(callback);
        }
    }

    notifyListeners() {
        this.listeners.forEach(callback => {
            callback(this.currentTheme);
        });
    }

    addCustomTheme(key, config) {
        this.themes[key] = config;
    }

    removeTheme(key) {
        if (this.themes[key]) {
            delete this.themes[key];
        }
    }

    resetToDefault() {
        this.setTheme('light');
    }
}

export default ThemeManager;