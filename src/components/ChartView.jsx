import React from 'react';
import Plot from 'react-plotly.js';

function ChartView({ chartData }) {
  if (!chartData) return null;

  return (
    <Plot
      data={chartData.data}
      layout={chartData.layout}
      style={{ width: '100%', height: '100%' }}
      useResizeHandler
    />
  );
}

export default ChartView;