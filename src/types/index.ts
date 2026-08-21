export type ActiveTab = 'timeline' | 'ai' | 'metrics';

export interface DatasetOption {
  id: string;
  name: string;
  satellite: string;
  description: string;
  resolution: string;
}

export interface LayerState {
  id: string;
  name: string;
  visible: boolean;
  opacity: number;
}

export interface RegionInfo {
  name: string;
  bbox: [number, number, number, number]; // [minLng, minLat, maxLng, maxLat]
  lat: number;
  lng: number;
}

export interface AnalysisMetrics {
  metricName: string;
  valueA: number;
  valueB: number;
  change: number;
  percentageChange: number;
}

export interface AnalysisResponse {
  region: {
    name: string;
    bbox: number[];
  };
  dates: {
    dateA: string;
    dateB: string;
  };
  metrics: AnalysisMetrics;
  layers: string[];
  evidence: string[];
  source: string;
}

export interface AiResponse {
  answer: string;
  evidence: string[];
  sources: string[];
  limitations: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  evidence?: string[];
  sources?: string[];
  limitations?: string[];
}
