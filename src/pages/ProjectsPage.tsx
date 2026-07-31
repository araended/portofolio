import { useProjectStore } from '../store/useProjectStore';

export default function ProjectsPage() {
    const { projects } = useProjectStore();

    return (
        <section className="projects-section" style={{ paddingTop: '4rem', paddingBottom: '6rem' }}>
            <div className="container">
                <div className="skills-header">
                    <h2>LOGGED PROJECTS</h2>
                    <span className="sec-label">// 03 _ ARCHIVE</span>
                </div>

                <div className="skill-grid" style={{ marginTop: '2rem' }}>
                    {projects.map((proj) => (
                        <article className="skill-card" key={proj.id}>
                            <h3>{proj.title}</h3>
                            <p>{proj.description}</p>

                            {proj.techStack && (
                                <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                    {proj.techStack.map((tech, idx) => (
                                        <span
                                            key={idx}
                                            style={{
                                                fontSize: '0.8rem',
                                                padding: '0.2rem 0.6rem',
                                                border: '1px solid currentColor',
                                                fontFamily: 'monospace'
                                            }}
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            )}

                            <div style={{ marginTop: '1.5rem' }}>
                                {proj.liveUrl && (
                                    <a href={proj.liveUrl} target="_blank" rel="noreferrer" className="btn-link" style={{ fontSize: '0.9rem' }}>
                                        [GITHUB]
                                    </a>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}