import { create } from 'zustand';
import {
  RegionInfo,
  LayerState,
  AnalysisResponse,
  ChatMessage,
  ActiveTab,
} from '../types';
import { apiService } from '../services/api';

const DEFAULT_REGION: RegionInfo = {
  name: 'Delhi NCR Sector-4',
  bbox: [76.8, 28.4, 77.3, 28.9],
  lat: 28.6139,
  lng: 77.2090,
};

const DEFAULT_LAYERS: LayerState[] = [
  { id: 'satellite', name: 'Satellite Base Imagery', visible: true, opacity: 100 },
  { id: 'eo_analysis', name: 'EO Analysis Overlay', visible: true, opacity: 80 },
  { id: 'terrain', name: '3D Terrain Elevation', visible: true, opacity: 100 },
  { id: 'boundaries', name: 'Administrative Boundaries', visible: false, opacity: 70 },
];

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'user',
    text: 'What caused the NDVI drop between Date A and Date B?',
    timestamp: '10:42 AM',
  },
  {
    id: 'msg-2',
    sender: 'ai',
    text: 'Based on ISRO EO evidence, spectral signature analysis indicates a 17.74% reduction in chlorophyll absorption, consistent with seasonal crop harvesting across agricultural parcels.',
    timestamp: '10:42 AM',
    evidence: [
      'NDVI dropped from 0.62 to 0.51 (-17.74%)',
      'Surface moisture reduction detected in eastern sector',
    ],
    sources: ['ISRO Resourcesat-2A LISS-4', 'Sentinel-2 L2A'],
  },
];

interface AppState {
  // Inputs
  region: RegionInfo;
  selectedDataset: string;
  dateA: string;
  dateB: string;
  layers: LayerState[];

  // Analysis State
  analysisResult: AnalysisResponse | null;
  isAnalyzing: boolean;
  analysisError: string | null;

  // AI Chat State
  chatMessages: ChatMessage[];
  isAsking: boolean;
  chatError: string | null;

  // UI Dock Tab
  activeTab: ActiveTab;

  // Actions
  setRegion: (region: Partial<RegionInfo>) => void;
  setSelectedDataset: (dataset: string) => void;
  setDateA: (date: string) => void;
  setDateB: (date: string) => void;
  toggleLayer: (id: string) => void;
  setLayerOpacity: (id: string, opacity: number) => void;
  setActiveTab: (tab: ActiveTab) => void;
  resetControls: () => void;
  runAnalysis: () => Promise<void>;
  sendAiMessage: (promptText: string) => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  region: DEFAULT_REGION,
  selectedDataset: 'resourcesat-liss4',
  dateA: '2025-06-15',
  dateB: '2025-07-15',
  layers: DEFAULT_LAYERS,

  analysisResult: null,
  isAnalyzing: false,
  analysisError: null,

  chatMessages: INITIAL_MESSAGES,
  isAsking: false,
  chatError: null,

  activeTab: 'timeline',

  setRegion: (regionUpdate) =>
    set((state) => ({ region: { ...state.region, ...regionUpdate } })),

  setSelectedDataset: (selectedDataset) => set({ selectedDataset }),

  setDateA: (dateA) => set({ dateA }),

  setDateB: (dateB) => set({ dateB }),

  toggleLayer: (id) =>
    set((state) => ({
      layers: state.layers.map((layer) =>
        layer.id === id ? { ...layer, visible: !layer.visible } : layer
      ),
    })),

  setLayerOpacity: (id, opacity) =>
    set((state) => ({
      layers: state.layers.map((layer) =>
        layer.id === id ? { ...layer, opacity } : layer
      ),
    })),

  setActiveTab: (activeTab) => set({ activeTab }),

  resetControls: () =>
    set({
      region: DEFAULT_REGION,
      selectedDataset: 'resourcesat-liss4',
      dateA: '2025-06-15',
      dateB: '2025-07-15',
      layers: DEFAULT_LAYERS,
      analysisResult: null,
      analysisError: null,
    }),

  runAnalysis: async () => {
    const { region, selectedDataset, dateA, dateB } = get();
    set({ isAnalyzing: true, analysisError: null });

    try {
      const result = await apiService.postCompare({
        region,
        dataset: selectedDataset,
        dateA,
        dateB,
      });
      set({ analysisResult: result, isAnalyzing: false });
    } catch (err: any) {
      set({
        analysisError: err?.message || 'Failed to execute EO analysis. Please retry.',
        isAnalyzing: false,
      });
    }
  },

  sendAiMessage: async (promptText: string) => {
    if (!promptText.trim()) return;

    const userMessage: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: promptText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    set((state) => ({
      chatMessages: [...state.chatMessages, userMessage],
      isAsking: true,
      chatError: null,
    }));

    try {
      const { region, dateA, dateB, selectedDataset, analysisResult } = get();
      const aiResponse = await apiService.postAsk({
        question: promptText,
        context: {
          region,
          dateA,
          dateB,
          dataset: selectedDataset,
          analysis: analysisResult,
        },
      });

      const aiMessage: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: aiResponse.answer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        evidence: aiResponse.evidence,
        sources: aiResponse.sources,
        limitations: aiResponse.limitations,
      };

      set((state) => ({
        chatMessages: [...state.chatMessages, aiMessage],
        isAsking: false,
      }));
    } catch (err: any) {
      set({
        chatError: err?.message || 'Failed to generate AI response.',
        isAsking: false,
      });
    }
  },
}));
