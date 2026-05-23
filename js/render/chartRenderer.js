class ChartRenderer {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.chartData = null;
        this.chartType = 'line';
        this.colors = {
            primary: '#0066cc',
            secondary: '#6c757d',
            success: '#28a745',
            warning: '#ffc107',
            danger: '#dc3545',
            info: '#17a2b8'
        };
    }

    render(canvasId, data) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) {
            return;
        }

        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.chartData = data;

        this.clearCanvas();
        this.drawChart();
    }

    clearCanvas() {
        if (this.ctx && this.canvas) {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }

    drawChart() {
        if (!this.chartData || !Array.isArray(this.chartData)) {
            return;
        }

        const width = this.canvas.width || 600;
        const height = this.canvas.height || 300;
        
        const padding = 40;
        const chartWidth = width - 2 * padding;
        const chartHeight = height - 2 * padding;

        const values = this.chartData.slice(0, 50).map(item => item.value);
        const maxValue = Math.max(...values);
        const minValue = Math.min(...values);
        const valueRange = maxValue - minValue || 1;

        this.ctx.strokeStyle = '#dee2e6';
        this.ctx.lineWidth = 1;
        
        for (let i = 0; i <= 5; i++) {
            const y = padding + (chartHeight / 5) * i;
            this.ctx.beginPath();
            this.ctx.moveTo(padding, y);
            this.ctx.lineTo(width - padding, y);
            this.ctx.stroke();

            const label = Math.round(maxValue - (valueRange / 5) * i);
            this.ctx.fillStyle = '#6c757d';
            this.ctx.font = '10px Arial';
            this.ctx.fillText(label, 5, y + 3);
        }

        this.ctx.strokeStyle = this.colors.primary;
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();

        const stepX = chartWidth / (values.length - 1 || 1);
        
        values.forEach((value, index) => {
            const x = padding + index * stepX;
            const normalizedValue = (value - minValue) / valueRange;
            const y = padding + chartHeight - (normalizedValue * chartHeight);

            if (index === 0) {
                this.ctx.moveTo(x, y);
            } else {
                this.ctx.lineTo(x, y);
            }

            this.ctx.fillStyle = this.colors.primary;
            this.ctx.beginPath();
            this.ctx.arc(x, y, 3, 0, 2 * Math.PI);
            this.ctx.fill();
        });

        this.ctx.stroke();

        this.ctx.fillStyle = '#212529';
        this.ctx.font = '12px Arial';
        this.ctx.fillText('Data Points', width / 2, height - 5);
        
        this.ctx.save();
        this.ctx.translate(15, height / 2);
        this.ctx.rotate(-Math.PI / 2);
        this.ctx.fillText('Value', 0, 0);
        this.ctx.restore();
    }

    setChartType(type) {
        this.chartType = type;
    }

    updateColors(colors) {
        this.colors = { ...this.colors, ...colors };
    }

    exportChart() {
        if (this.canvas) {
            return this.canvas.toDataURL('image/png');
        }
        return null;
    }

    resize(width, height) {
        if (this.canvas) {
            this.canvas.width = width;
            this.canvas.height = height;
            if (this.chartData) {
                this.drawChart();
            }
        }
    }
}

export default ChartRenderer;