import { create } from 'zustand';
import type { Project } from '../types/project';

interface ProjectStore {
    projects: Project[];
    filter: string;
    setFilter: (category: string) => void;
}

export const useProjectStore = create<ProjectStore>((set) => ({
    filter: 'ALL',
    projects: [
        {
            id: '1',
            title: 'Smart Aquarium',
            description: 'A smart aquarium with automated feeding and water quality monitoring.',
            techStack: ['React', 'Node.js', 'MongoDB'],
            liveUrl: 'https://github.com/araended/smart-aquarium.git'
        },
        {
            id: '2',
            title: 'Kyber Simulation',
            description: 'A simulation of the Kyber cryptographic algorithm for educational purposes.',
            techStack: ['Python', 'NumPy', 'Matplotlib'],
            liveUrl: 'https://github.com/araended/kyber-simulation.git'
        }
    ],
    setFilter: (category) => set({ filter: category }),
}));