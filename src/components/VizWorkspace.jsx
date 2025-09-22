import React, { useState } from 'react';
import './VizWorkspace.css';
import MapView from './MapView';
import ChartView from './ChartView';
import DataTableView from './DataTableView';

const TABS = { MAP: 'Map', CHARTS: 'Charts', DATA: 'Data' };

function VizWorkspace({ data, isLoading }) {
  const [activeTab, setActiveTab] = useState(TABS.MAP);

  const renderContent = () => {
    if (isLoading) {
      return <div className="loader">Loading Visualizations...</div>;
    }
    if (!data) {
      return <div className="placeholder">Your visualizations will appear here.</div>;
    }
    switch (activeTab) {
      case TABS.MAP:
        return <MapView mapData={data.map} />;
      case TABS.CHARTS:
        return <ChartView chartData={data.chart} />;
      case TABS.DATA:
        return <DataTableView tableData={data.table} />;
      default:
        return null;
    }
  };

  return (
    <section className="viz-workspace">
      <div className="tabs">
        {Object.values(TABS).map(tab => (
          <button
            key={tab}
            className={activeTab === tab ? 'active' : ''}
            onClick={() => setActiveTab(tab)}
            disabled={!data || isLoading}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="content">
        {renderContent()}
      </div>
    </section>
  );
}

export default VizWorkspace;