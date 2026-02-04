export interface Event {
  year: number;
  description: string;
}

export interface TimePeriod {
  id: number;
  startYear: number;
  endYear: number;
  category: string;
  events: Event[];
}

export interface HistoricalData {
  periods: TimePeriod[];
}
