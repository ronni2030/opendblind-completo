import type { TrackingItem } from '../types/tracking.types';

// Datos mock para desarrollo
const mockTracking: TrackingItem[] = [];

// Simular delay de red
const delay = (ms: number = 300) => new Promise(resolve => setTimeout(resolve, ms));

export const getTracking = async (): Promise<TrackingItem[]> => {
  await delay();
  return [...mockTracking];
};

export const saveTracking = async (item: TrackingItem): Promise<void> => {
  await delay();
  const index = mockTracking.findIndex(t => t.id === item.id);
  if (index !== -1) {
    mockTracking[index] = item;
  } else {
    mockTracking.push(item);
  }
};

export const deleteTracking = async (id: string | number): Promise<void> => {
  await delay();
  const index = mockTracking.findIndex(t => String(t.id) === String(id));
  if (index !== -1) {
    mockTracking.splice(index, 1);
  }
};

export const clearTracking = async (): Promise<void> => {
  await delay();
  mockTracking.length = 0;
};