// Gráfico perfil Balanceado
const ctx = document.getElementById('graficoPerfil').getContext('2d');

const grafico = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['Segurança', 'Liquidez', 'Risco', 'Retorno', 'Diversificação'],
        datasets: [{
            label: 'Perfil Balanceado',
            data: [60, 70, 55, 70, 75], // valores típicos para perfil balanceado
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
