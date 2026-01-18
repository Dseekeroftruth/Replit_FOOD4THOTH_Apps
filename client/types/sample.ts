export interface Sample {
  id: string;
  name: string;
  uri: string;
  duration: number;
  format: string;
  thumbnailUri?: string;
  createdAt: number;
  volume: number;
  startTime: number;
  endTime: number;
}

export interface PadAssignment {
  padIndex: number;
  sampleId: string;
  color: string;
}
