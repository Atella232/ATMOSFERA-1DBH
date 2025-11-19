import React from 'react';

export type Language = 'eu' | 'es' | 'ar';

export interface NavItem {
  id: string;
  label: string;
  path: string;
  icon?: React.ReactNode;
}

export interface GasData {
  name: string;
  value: number;
  color: string;
  desc: string;
}

export interface LayerInfo {
  title: string;
  height: string;
  desc: string;
  fact: string;
  camDist: number;
}

export interface Experiment {
  id: number;
  title: string;
  icon?: React.ReactNode; // Optional because icon component is handled in the view
  materials: string[];
  procedure: string[];
  explanation: string;
}

export interface TimelineItem {
  era: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
}