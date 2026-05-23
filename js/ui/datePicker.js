class DatePicker {
    constructor(inputElement, options = {}) {
        this.input = inputElement;
        this.options = {
            format: 'YYYY-MM-DD',
            startDate: options.startDate || null,
            endDate: options.endDate || null,
            disablePast: options.disablePast || false,
            disableFuture: options.disableFuture || false,
            onSelect: options.onSelect || null
        };
        
        this.selectedDate = null;
        this.currentMonth = new Date();
        this.isOpen = false;
        
        this.init();
    }

    init() {
        this.createCalendarElement();
        this.setupEventListeners();
    }

    createCalendarElement() {
        this.calendar = document.createElement('div');
        this.calendar.className = 'date-picker-calendar';
        this.calendar.style.display = 'none';
        
        this.calendar.innerHTML = `
            <div class="calendar-header">
                <button class="prev-month">&lt;</button>
                <span class="current-month"></span>
                <button class="next-month">&gt;</button>
            </div>
            <div class="calendar-weekdays">
                <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
            </div>
            <div class="calendar-days"></div>
        `;
        
        this.input.parentElement.appendChild(this.calendar);
    }

    setupEventListeners() {
        this.input.addEventListener('focus', () => {
            this.open();
        });

        this.input.addEventListener('click', () => {
            this.open();
        });

        this.input.addEventListener('input', (e) => {
            this.parseInputDate(e.target.value);
        });

        document.addEventListener('click', (e) => {
            if (!this.calendar.contains(e.target) && e.target !== this.input) {
                this.close();
            }
        });

        const prevBtn = this.calendar.querySelector('.prev-month');
        const nextBtn = this.calendar.querySelector('.next-month');

        prevBtn?.addEventListener('click', () => this.changeMonth(-1));
        nextBtn?.addEventListener('click', () => this.changeMonth(1));
    }

    open() {
        this.calendar.style.display = 'block';
        this.isOpen = true;
        this.renderCalendar();
    }

    close() {
        this.calendar.style.display = 'none';
        this.isOpen = false;
    }

    toggle() {
        if (this.isOpen) {
            this.close();
        } else {
            this.open();
        }
    }

    renderCalendar() {
        const year = this.currentMonth.getFullYear();
        const month = this.currentMonth.getMonth();

        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                          'July', 'August', 'September', 'October', 'November', 'December'];
        
        const header = this.calendar.querySelector('.current-month');
        if (header) {
            header.textContent = `${monthNames[month]} ${year}`;
        }

        const daysContainer = this.calendar.querySelector('.calendar-days');
        if (!daysContainer) {
            return;
        }

        daysContainer.innerHTML = '';

        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const startingDay = firstDay.getDay();
        const totalDays = lastDay.getDate();

        for (let i = 0; i < startingDay; i++) {
            const emptyCell = document.createElement('span');
            emptyCell.className = 'calendar-day empty';
            daysContainer.appendChild(emptyCell);
        }

        for (let day = 1; day <= totalDays; day++) {
            const dayElement = document.createElement('span');
            dayElement.className = 'calendar-day';
            dayElement.textContent = day;

            const date = new Date(year, month, day);
            dayElement.dataset.date = date.toISOString();

            if (this.shouldDisableDate(date)) {
                dayElement.classList.add('disabled');
            } else {
                dayElement.addEventListener('click', () => this.selectDate(date));
            }

            if (this.selectedDate && this.isSameDay(date, this.selectedDate)) {
                dayElement.classList.add('selected');
            }

            daysContainer.appendChild(dayElement);
        }
    }

    changeMonth(delta) {
        this.currentMonth.setMonth(this.currentMonth.getMonth() + delta);
        this.renderCalendar();
    }

    selectDate(date) {
        this.selectedDate = date;
        const formatted = this.formatDate(date);
        this.input.value = formatted;
        
        if (this.options.onSelect) {
            this.options.onSelect(date);
        }
        
        this.close();
    }

    parseInputDate(value) {
        const parts = value.split('-');
        if (parts.length === 3) {
            const date = new Date(parts[0], parts[1] - 1, parts[2]);
            if (!isNaN(date.getTime())) {
                this.selectedDate = date;
                this.currentMonth = new Date(date);
            }
        }
    }

    formatDate(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    isSameDay(date1, date2) {
        return date1.getFullYear() === date2.getFullYear() &&
               date1.getMonth() === date2.getMonth() &&
               date1.getDate() === date2.getDate();
    }

    shouldDisableDate(date) {
        if (this.options.disablePast && date < new Date()) {
            return true;
        }
        if (this.options.disableFuture && date > new Date()) {
            return true;
        }
        if (this.options.startDate && date < this.options.startDate) {
            return true;
        }
        if (this.options.endDate && date > this.options.endDate) {
            return true;
        }
        return false;
    }

    getValue() {
        return this.selectedDate ? this.formatDate(this.selectedDate) : null;
    }

    setValue(dateString) {
        const date = new Date(dateString);
        if (!isNaN(date.getTime())) {
            this.selectedDate = date;
            this.input.value = this.formatDate(date);
        }
    }

    clear() {
        this.selectedDate = null;
        this.input.value = '';
    }
}

export default DatePicker;