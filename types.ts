import React from 'react';

export interface Service {
  nameKey: string;
  descriptionKey: string;
  priceKey: string;
  // Fix: Use React.ReactNode for component types to resolve JSX namespace error.
  icon: React.ReactNode;
}

export interface TeamMember {
  name: string;
  roleKey: string;
  avatar: string;
}

export interface ServiceRequest {
  id: string;
  name: string;
  service: string;
  contact: string;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Cancelled';
  timestamp: Date;
}

export type Language = 'en' | 'hi';

export type Page = 'home' | 'aiTools' | 'apply' | 'status';

export interface Translations {
  [key: string]: {
    [lang in Language]: string;
  };
}