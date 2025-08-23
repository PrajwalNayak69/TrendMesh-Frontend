// data/mockData.ts - Mock data for development

import { HotTopic, RecommendedTile } from '../types';

export const mockHotTopics: HotTopic[] = [
  {
    id: '1',
    title: 'AI Ethics',
    momentum: 85,
    category: 'Technology'
  },
  {
    id: '2',
    title: 'Climate Tech',
    momentum: 92,
    category: 'Environment'
  },
  {
    id: '3',
    title: 'Quantum Computing',
    momentum: 78,
    category: 'Science'
  },
  {
    id: '4',
    title: 'Remote Work',
    momentum: 67,
    category: 'Lifestyle'
  },
  {
    id: '5',
    title: 'Web3 & DeFi',
    momentum: 73,
    category: 'Finance'
  },
  {
    id: '6',
    title: 'Space Tourism',
    momentum: 81,
    category: 'Space'
  }
];

export const mockRecommendedTiles: RecommendedTile[] = [
  {
    id: '1',
    title: 'Neural Networks in Healthcare',
    description: 'Latest advances in medical AI diagnostics and treatment planning',
    source: 'Nature Medicine',
    category: 'Health',
    query: 'neural networks healthcare'
  },
  {
    id: '2',
    title: 'Sustainable Energy Solutions',
    description: 'Breakthrough technologies in renewable energy storage',
    source: 'Energy Research',
    category: 'Energy',
    query: 'sustainable energy solutions'
  },
  {
    id: '3',
    title: 'Metaverse Development',
    description: 'Building immersive virtual worlds for collaboration',
    source: 'Tech Digest',
    category: 'VR/AR',
    query: 'metaverse development'
  },
  {
    id: '4',
    title: 'Autonomous Vehicles',
    description: 'Progress in self-driving car technology and regulations',
    source: 'Auto Innovation',
    category: 'Transport',
    query: 'autonomous vehicles'
  },
  {
    id: '5',
    title: 'Gene Therapy Advances',
    description: 'Revolutionary treatments using CRISPR gene editing',
    source: 'BioTech Today',
    category: 'Biotech',
    query: 'gene therapy CRISPR'
  },
  {
    id: '6',
    title: 'Quantum Cryptography',
    description: 'Unbreakable security through quantum key distribution',
    source: 'Security Weekly',
    category: 'Security',
    query: 'quantum cryptography'
  },
  {
    id: '7',
    title: 'Carbon Capture Tech',
    description: 'Industrial solutions for removing CO2 from atmosphere',
    source: 'Climate Solutions',
    category: 'Environment',
    query: 'carbon capture technology'
  },
  {
    id: '8',
    title: 'Brain-Computer Interfaces',
    description: 'Direct neural control of digital devices and prosthetics',
    source: 'Neuroscience Now',
    category: 'Neuroscience',
    query: 'brain computer interfaces'
  },
  {
    id: '9',
    title: 'Vertical Farming',
    description: 'Revolutionary indoor agriculture for urban food production',
    source: 'AgTech Review',
    category: 'Agriculture',
    query: 'vertical farming technology'
  }
];
