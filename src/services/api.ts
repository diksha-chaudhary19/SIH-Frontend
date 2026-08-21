import axios from 'axios';
import { AnalysisResponse, AiResponse, RegionInfo } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Mock fallback data matching Section 17 of Frontend Development Plan
const getMockAnalysis = (region: RegionInfo, dateA: string, dateB: string, dataset: string): AnalysisResponse => {
  return {
    region: {
      name: region.name || 'Delhi NCR Region',
      bbox: region.bbox || [76.8, 28.4, 77.3, 28.9],
    },
    dates: {
      dateA: dateA || '2025-06-15',
      dateB: dateB || '2025-07-15',
    },
    metrics: {
      metricName: dataset.includes('liss') ? 'Vegetation Index (NDVI)' : 'Surface Reflectance Index',
      valueA: 0.62,
      valueB: 0.51,
      change: -0.11,
      percentageChange: -17.74,
    },
    layers: [
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    ],
    evidence: [
      'Chlorophyll absorption decreased by 17.74% across agricultural zones.',
      'Surface moisture reduction observed across eastern sector.',
      'Spectral change detected in Band 4 (NIR) and Band 3 (Red).',
    ],
    source: 'ISRO Resourcesat-2A (LISS-4) / Sentinel-2 L2A',
  };
};

const getMockAiResponse = (question: string, context?: any): AiResponse => {
  return {
    answer: `Regarding your query: "${question}"

Based on ISRO Earth Observation multi-temporal analysis between ${context?.dateA || 'Date A'} and ${context?.dateB || 'Date B'} for ${context?.region?.name || 'the selected region'}:

The spectral signature reveals an NDVI drop of -17.74% (from 0.62 to 0.51). This pattern indicates post-harvest ground clearance combined with seasonal dry soil conditions. No abnormal industrial anomalies were detected in the designated ROI bounding box.`,
    evidence: [
      'NDVI reduction of -17.74% in agricultural sectors',
      'NIR reflectance drop of -0.11 absolute index points',
      'Consistent multi-spectral variance across 5.8m resolution tiles',
    ],
    sources: ['ISRO Resourcesat-2A LISS-4', 'Sentinel-2 Multispectral Instrument'],
    limitations: [
      'Atmospheric haze was 2.4% during Date B pass',
      'Resolution capped at 5.8m per pixel',
    ],
  };
};

export const apiService = {
  // GET /health
  async getHealth(): Promise<{ status: string }> {
    try {
      const response = await client.get('/health');
      return response.data;
    } catch {
      return { status: 'mock_active' };
    }
  },

  // POST /analyze
  async postAnalyze(payload: { region: RegionInfo; dataset: string; date: string }): Promise<AnalysisResponse> {
    try {
      const response = await client.post('/analyze', payload);
      return response.data;
    } catch {
      // Return realistic mock response
      return getMockAnalysis(payload.region, payload.date, payload.date, payload.dataset);
    }
  },

  // POST /compare
  async postCompare(payload: { region: RegionInfo; dataset: string; dateA: string; dateB: string }): Promise<AnalysisResponse> {
    try {
      const response = await client.post('/compare', payload);
      return response.data;
    } catch {
      // Simulate 500ms network delay for realistic UI loading states
      await new Promise((res) => setTimeout(res, 600));
      return getMockAnalysis(payload.region, payload.dateA, payload.dateB, payload.dataset);
    }
  },

  // POST /ask
  async postAsk(payload: { question: string; context?: any }): Promise<AiResponse> {
    try {
      const response = await client.post('/ask', payload);
      return response.data;
    } catch {
      // Simulate 700ms AI inference delay for realistic chat feel
      await new Promise((res) => setTimeout(res, 800));
      return getMockAiResponse(payload.question, payload.context);
    }
  },
};
