export default {
    data: {
        lineData: [
            {
                strokeColor: '#ff05ecb6',
                fillColor: '#ff64f309',
                data: [20, 50, 30, 70, 10],
                gradient: false,
            }
        ],
        lineOps: {
            xAxis: {
                min: 0,
                max: 20,
                display: false,
            },
            yAxis: {
                min: 0,
                max: 100,
                display: false,
            },
            series: {
                lineStyle: {
                    width: "5px",
                    smooth: true,
                },
                headPoint: {
                    shape: "circle",
                    size: 10,
                    strokeWidth: 5,
                    fillColor: '#ff64f309',
                    strokeColor: '#ffff0000',
                    display: true,
                },
                loop: {
                    margin: 2,
                    gradient: true,
                }
            }
        },
        barData: [
            {
                fillColor: '#ffff0039',
                data: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
            },
            {
                fillColor: '#ff46ff00',
                data: [15, 25, 35, 45, 55, 55, 45, 35, 25, 15]
            },
            {
                fillColor: '#ff009bff',
                data: [100, 90, 80, 70, 60, 50, 40, 30, 20, 10],
            },
        ],
        barOps: {
            xAxis: {
                min: 0,
                max: 20,
                display: false,
                axisTick: 10
            },
            yAxis: {
                min: 0,
                max: 100,
                display: false,
            },
        },
    },
    addLineData() {
        this.$refs.linechart.append({
            serial: 0,
            data: [Math.floor(Math.random() * 100)]
        })
    },
};
