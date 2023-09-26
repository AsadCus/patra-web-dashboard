import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import axios from 'axios';
import { useState } from 'react';


const DoughnutChartWithIcon = () => {
  // T I C K E T   S U M M A R Y
  const [ChartExternal, setChartExternal] = useState([]);
  const [Allforwarding, setAllforwarding] = useState([]);
  const chartRefforwarding = useRef(null);
  useEffect(() => {
    const token = sessionStorage.getItem("jwttoken");
     axios.get('https://apipatra.spero-lab.id/api/ticket/summary', { headers: {"Authorization" : `Bearer ${token}`} })
      .then((result) => {
        // console.log(result.data.data);
        setChartExternal(result.data.data.status.forwarding);
        setAllforwarding(result.data.data.total_ticket);
      })
      .catch((error) => console.log(error));


    // Data for the doughnut chart
    const data = {
    //   labels: ['Label 1', 'Label 2', 'Label 3'],
      datasets: [
        {
          data: [ChartExternal.value, Allforwarding],
          // data: [76, 86],
          backgroundColor: ['blue', 'white'],
          borderColor: ['blue'],
          borderWidth:.5,
        },
      ],
    };

    // Configuration options for the chart
    const options = {
      responsive: true,
      cutout: '65%', // Adjust the cutout value to control the size of the hole in the center
    };

    // Create the doughnut chart
    const ctx = chartRefforwarding.current.getContext('2d');
    const myDoughnutChart = new Chart(ctx, {
      type: 'doughnut',
      data: data,
      options: options,
    });
    return () => {
      // Clean up when component unmounts
      myDoughnutChart.destroy();
      // chartRefforwarding.current.parentElement.removeChild(icon);
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '75px', height: '75px' }}>
      <canvas ref={chartRefforwarding} />
    </div>
  );
};

export default DoughnutChartWithIcon;
