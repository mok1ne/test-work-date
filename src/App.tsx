import React from 'react';
import HistoricalDates from './components/HistoricalDates';
import { historicalData } from './data/historicalData';
import './styles/App.scss';

const App: React.FC = () => {
  return (
    <div className="app">
      <HistoricalDates periods={historicalData.periods} />
    </div>
  );
};

export default App;
