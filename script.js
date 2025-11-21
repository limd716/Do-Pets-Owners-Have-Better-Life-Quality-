window.onload = function() {
    const colors = ['#4E79A7', '#76B7B2', '#F28E2B', '#E15759'];

    // ---------- HAPPINESS CHART ----------
    const happinessData = {
        labels: ['Gen Z', 'Millennials', 'Gen X', 'Baby Boomers'],
        datasets: [{
            data: [27, 37, 29, 34],
            backgroundColor: colors,
            borderColor: colors,
            borderWidth: 2
        }]
    };
    if (window.happinessChart) window.happinessChart.destroy();
    window.happinessChart = new Chart(document.getElementById('happinessFlowerChart').getContext('2d'), {
        type: 'polarArea',
        data: happinessData,
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
    });

    // ---------- RADIAL BAR CHART ----------
    const radialData = {
        labels: ['Gen Z', 'Millennials', 'Baby Boomers', 'Gen X'],
        datasets: [
            { label: 'Dog', data: [5, 15, 20, 18], backgroundColor: colors[0] },
            { label: 'Cat', data: [3, 10, 15, 12], backgroundColor: colors[1] },
            { label: 'Hamster/Guinea Pig', data: [2, 5, 6, 5], backgroundColor: colors[2] },
            { label: 'Bird', data: [1, 4, 3, 3], backgroundColor: colors[3] }
        ]
    };
    if (window.radialChart) window.radialChart.destroy();
    window.radialChart = new Chart(document.getElementById('radialChart').getContext('2d'), {
        type: 'bar',
        data: radialData,
        options: { indexAxis: 'y', responsive: true, scales: { x: { stacked: true }, y: { stacked: true } }, plugins: { legend: { position: 'bottom' } } }
    });

    // ---------- DOUGHNUT CHART ----------
    const genData = {
        labels: ['Gen Z', 'Millennials', 'Baby Boomers', 'Gen X'],
        datasets: [{
            data: [2, 16, 24, 25],
            backgroundColor: colors,
            borderColor: '#ffffff',
            borderWidth: 3
        }]
    };
    if (window.genChart) window.genChart.destroy();
    window.genChart = new Chart(document.getElementById('generationChart').getContext('2d'), {
        type: 'doughnut',
        data: genData,
        options: { cutout: '70%', plugins: { legend: { position: 'bottom' } } }
    });

    // ---------- FOUNTAIN CHART ----------
    const fountainData = {
        labels: ['Gen Z', 'Millennials', 'Gen X', 'Baby Boomers'],
        datasets: [
            { label: 'Productivity Increase', data: [25, 45, 30, 20], backgroundColor: colors[0], borderColor: colors[0], borderWidth: 2 },
            { label: 'Health Balance Improvement', data: [22, 38, 28, 18], backgroundColor: colors[1], borderColor: colors[1], borderWidth: 2 },
            { label: 'Overall Impact Score', data: [24, 42, 29, 19], type: 'line', fill: false, tension: 0.4, borderColor: colors[2], backgroundColor: colors[2], pointBackgroundColor: colors[2], pointBorderColor: '#ffffff', pointBorderWidth: 3, pointRadius: 8, pointHoverRadius: 12 }
        ]
    };
    if (window.fountainChart) window.fountainChart.destroy();
    window.fountainChart = new Chart(document.getElementById('fountainChart').getContext('2d'), {
        type: 'bar',
        data: fountainData,
        options: { responsive: true, scales: { x: { stacked: true }, y: { stacked: false } }, plugins: { legend: { position: 'bottom' } } }
    });

    // ---------- SCROLL FADE-IN ----------
    const sections = document.querySelectorAll('.hidden');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.2 });
    sections.forEach(section => observer.observe(section));
};
