import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import axios from 'axios';
import { useState } from 'react';

const DoughnutChartWithIcon = () => {
  // T I C K E T   S U M M A R Y
  const [ChartExternalProses, setChartExternalProses] = useState([]);
  const [AllProses, setAllProses] = useState([]);
  useEffect(() => {
    const token = sessionStorage.getItem("jwttoken");
     axios.get('https://apipatra.spero-lab.id/api/dashboard/ticket/summary', { headers: {"Authorization" : `Bearer ${token}`} })
      .then((result) => {
        console.log(result.data.data);
        setChartExternalProses(result.data.data.status.forwarding);
        setAllProses(result.data.data.total_ticket);
      })
      .catch((error) => console.log(error));
  }, []);
  const chartRefProses = useRef(null);
  useEffect(() => {
    // Data for the doughnut chart
    const data = {
    //   labels: ['Label 1', 'Label 2', 'Label 3'],
      datasets: [
        {
          // data: [ChartExternalProses.value, AllProses],
          data: [85, 86],
          backgroundColor: ['blue', 'white'],
          borderColor: ['blue'],
          borderWidth:.5,
        },
      ],
    };

    // Configuration options for the chart
    const options = {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '65%', // Adjust the cutout value to control the size of the hole in the center
    };

    // Create the doughnut chart
    const ctx = chartRefProses.current.getContext('2d');
    const myDoughnutChart = new Chart(ctx, {
      type: 'doughnut',
      data: data,
      options: options,
    });

    // Render the icon in the center (You can use any icon library or custom SVG here)
    const icon = document.createElement('i');
    icon.className = 'fas fa-chart-pie'; // Example: using Font Awesome for an icon
    icon.style.fontSize = '40px';
    icon.style.position = 'absolute';
    icon.style.top = '50%';
    icon.style.left = '50%';
    icon.style.transform = 'translate(-50%, -50%)';
    chartRefProses.current.parentElement.appendChild(icon);

    return () => {
      // Clean up when component unmounts
      myDoughnutChart.destroy();
      chartRefProses.current.parentElement.removeChild(icon);
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '75px', height: '75px' }}>
      <canvas ref={chartRefProses} />
    </div>
  );
};

export default DoughnutChartWithIcon;
