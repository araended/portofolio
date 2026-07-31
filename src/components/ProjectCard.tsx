import React from 'react';

export interface SkillItem {
    id: string;
    title: string;
    description: string;
}

interface ProjectCardProps {
    item: SkillItem;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ item }) => {
    return (
        <article className="skill-card">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
        </article>
    );
};