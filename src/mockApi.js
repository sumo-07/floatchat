// This file simulates a response from your AI backend.
export const mockApiResponse = (query) => {
  // A real backend would parse the query and generate this dynamically.
  return {
    summary: `Query received: "${query}". Here is the sea temperature data for the Arabian Sea in August 2023. I've plotted the locations on the map and created a chart showing temperature change with depth.`,
    visualizations: {
      map: {
        center: [15.5, 65.5],
        zoom: 5,
        points: [
          { pos: [16.2, 65.1], tooltip: "Temp: 28.5°C" },
          { pos: [15.8, 66.3], tooltip: "Temp: 29.1°C" },
          { pos: [14.9, 64.9], tooltip: "Temp: 28.8°C" },
          { pos: [16.5, 67.0], tooltip: "Temp: 29.5°C" },
        ],
      },
      chart: {
        data: [{
          x: [28.5, 28.2, 27.5, 25.1, 22.3, 18.9, 15.4],
          y: [0, -50, -100, -200, -300, -400, -500],
          type: 'scatter',
          mode: 'lines+markers',
          name: 'Temperature Profile'
        }],
        layout: {
          title: 'Temperature vs. Depth',
          xaxis: { title: 'Temperature (°C)' },
          yaxis: { title: 'Depth (m)' }
        }
      },
      table: {
        headers: ['Latitude', 'Longitude', 'Temperature', 'Depth'],
        rows: [
          [16.2, 65.1, 28.5, 0],
          [15.8, 66.3, 29.1, 0],
          [14.9, 64.9, 28.8, 0],
          [16.5, 67.0, 29.5, 0],
        ]
      }
    }
  };
};