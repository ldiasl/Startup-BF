// Gráfico perfil Arrojado
const ctx = document.getElementById('graficoPerfil').getContext('2d');

const grafico = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['Segurança', 'Liquidez', 'Risco', 'Retorno', 'Diversificação'],
        datasets: [{
            label: 'Perfil Arrojado',
            data: [40, 60, 70, 85, 70], // valores típicos para perfil arrojado
            backgroundColor: 'rgba(0, 255, 136, 0.6)',
            borderColor: '#00ff88',
            borderWidth: 2
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true,
                max: 100
            }
        },
        plugins: {
            legend: { display: false }
        }
    }
});
