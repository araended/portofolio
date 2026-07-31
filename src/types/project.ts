export interface Project {
    id: string;
    title: string;
    description: string;
    techStack: string[];
    liveUrl?: string;
}

export interface ProjectCardProps {
    project: Project;
}