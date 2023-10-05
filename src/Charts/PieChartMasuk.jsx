import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import axios, { all } from 'axios';
import { useState } from 'react';


let DoughnutChartWithIcon = () => {
  // T I C K E T   S U M M A R Y
  let [ChartExternal, setChartExternal] = useState([]);
  let [AllOpen, setAllOpen] = useState([]);
  let chartRefOpen = useRef(null);
  useEffect(() => {
    let token = sessionStorage.getItem("jwttoken");
     axios.get('https://apipatra.spero-lab.id/api/ticket/summary', { headers: {"Authorization" : `Bearer ${token}`} })
      .then((result) => {
        // console.log(result.data.data);
        setChartExternal(result.data.data.status.open);
        setAllOpen(result.data.data.total_ticket);
      })
      .catch((error) => console.log(error));

      console.log('ALLLLLLLLL', AllOpen)

      // console.log('')
      // console.log('WOIIIIIIIIIIIIIII', ChartExternal.value)

    // Data for the doughnut chart
    let data = {
    //   labels: ['Label 1', 'Label 2', 'Label 3'],
      datasets: [
        {
          data: [ChartExternal, AllOpen],
          // data: [76, 86],
          backgroundColor: ['blue', 'white'],
          borderColor: ['blue'],
          borderWidth:.5,
          fill: true,
        },
      ],
    };

    // Configuration options for the chart
    let options = {
      responsive: true,
      cutout: '65%', // Adjust the cutout value to control the size of the hole in the center
    };

    // Create the doughnut chart
    let ctx = chartRefOpen.current.getContext('2d');
    let myDoughnutChart = new Chart(ctx, {
      type: 'doughnut',
      data: data,
      options: options,
    });
    return () => {
      // Clean up when component unmounts
      myDoughnutChart.destroy();
      // chartRefOpen.current.parentElement.removeChild(icon);
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '75px', height: '75px' }}>
      <canvas ref={chartRefOpen} />
    </div>
  );
};

export default DoughnutChartWithIcon;
