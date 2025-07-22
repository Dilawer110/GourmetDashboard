// Data based on your analysis matrix
const regionData = [
    { region: 'BWP', zones: 5, customers: 54, territories: 50 },
    { region: 'FSD', zones: 5, customers: 43, territories: 41 },
    { region: 'GUJ', zones: 7, customers: 88, territories: 84 },
    { region: 'KHI', zones: 4, customers: 28, territories: 26 },
    { region: 'KSR', zones: 3, customers: 27, territories: 26 },
    { region: 'LHR', zones: 4, customers: 709, territories: 42 },
    { region: 'MTN', zones: 7, customers: 152, territories: 59 },
    { region: 'PSW', zones: 6, customers: 60, territories: 58 },
    { region: 'RWP', zones: 9, customers: 80, territories: 78 },
    { region: 'SGD', zones: 5, customers: 48, territories: 46 },
    { region: 'SND', zones: 4, customers: 23, territories: 22 },
    { region: 'SWL', zones: 4, customers: 33, territories: 33 }
];

// Gourmet color palette
const gourmetColors = {
    primary: ['#f36621', '#ed9a57', '#d3d0cb', '#4d4847', '#e5ece9'],
    gradient: ['#f36621', '#ed9a57', '#d99c47', '#c69f37', '#b3a327'],
    background: 'rgba(243, 102, 33, 0.1)',
    border: '#f36621'
};

// Calculate totals
const totals = {
    zones: regionData.reduce((sum, r) => sum + r.zones, 0),
    territories: regionData.reduce((sum, r) => sum + r.territories, 0),
    customers: regionData.reduce((sum, r) => sum + r.customers, 0),
    distributors: Math.round(1345 * 0.4216), // 42.16% of total
    keyAccounts: Math.round(1345 * 0.5784), // 57.84% of total
    gold: Math.round(1345 * 0.1807), // 18.07% of total
    silver: Math.round(1345 * 0.2409) // 24.09% of total
};

// Populate metrics
const metricsData = [
    { label: 'Total Zones', value: totals.zones },
    { label: 'Total Territories', value: totals.territories },
    { label: 'Total Customers', value: totals.customers },
    { label: 'Distributors', value: totals.distributors },
    { label: 'Key Accounts', value: totals.keyAccounts },
    { label: 'Gold Distributors', value: totals.gold },
    { label: 'Silver Distributors', value: totals.silver }
];

const metricsGrid = document.getElementById('metricsGrid');
metricsData.forEach((metric, index) => {
    const card = document.createElement('div');
    card.className = 'metric-card';
    card.innerHTML = `
        <div class="metric-value">${metric.value.toLocaleString()}</div>
        <div class="metric-label">${metric.label}</div>
    `;
    metricsGrid.appendChild(card);
});

// Create heatmap
const maxCustomers = Math.max(...regionData.map(r => r.customers));
const heatmapGrid = document.getElementById('heatmapGrid');

regionData.forEach(region => {
    const intensity = region.customers / maxCustomers;
    const cell = document.createElement('div');
    cell.className = `heatmap-cell ${intensity > 0.7 ? 'high' : intensity > 0.3 ? 'medium' : 'low'}`;
    cell.innerHTML = `
        <div class="heatmap-value">${region.customers}</div>
        <div class="heatmap-label">${region.region}</div>
    `;
    heatmapGrid.appendChild(cell);
});

// Chart configurations
Chart.defaults.font.family = '-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif';
Chart.defaults.color = '#4d4847';

// Zones by Region - Horizontal Bar Chart
new Chart(document.getElementById('zonesChart'), {
    type: 'bar',
    data: {
        labels: regionData.map(r => r.region),
        datasets: [{
            label: 'Zones',
            data: regionData.map(r => r.zones),
            backgroundColor: gourmetColors.primary[0],
            borderColor: gourmetColors.primary[0],
            borderWidth: 2,
            borderRadius: 8,
            borderSkipped: false
        }]
    },
    options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: gourmetColors.primary[3],
                titleColor: '#fff',
                bodyColor: '#fff'
            }
        },
        scales: {
            x: {
                beginAtZero: true,
                grid: { color: 'rgba(77, 72, 71, 0.1)' },
                ticks: { color: gourmetColors.primary[3] }
            },
            y: {
                grid: { display: false },
                ticks: { color: gourmetColors.primary[3] }
            }
        }
    }
});

// Customers by Region - Bar Chart
new Chart(document.getElementById('customersChart'), {
    type: 'bar',
    data: {
        labels: regionData.map(r => r.region),
        datasets: [{
            label: 'Customers',
            data: regionData.map(r => r.customers),
            backgroundColor: gourmetColors.primary[1],
            borderColor: gourmetColors.primary[1],
            borderWidth: 2,
            borderRadius: 8,
            borderSkipped: false
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false }
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: { color: gourmetColors.primary[3] }
            },
            y: {
                beginAtZero: true,
                grid: { color: 'rgba(77, 72, 71, 0.1)' },
                ticks: { color: gourmetColors.primary[3] }
            }
        }
    }
});
