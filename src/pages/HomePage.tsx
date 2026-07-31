import { ProjectCard } from '../components/ProjectCard';
import type { SkillItem } from '../components/ProjectCard';

export default function HomePage() {
    const skillsData: SkillItem[] = [
        {
            id: '1',
            title: 'Web Dev',
            description: 'Building, maintaining, and designing websites and web applications with a focus on structured logic and raw interfaces.'
        },
        {
            id: '2',
            title: 'Cybersec',
            description: 'The practice of protecting digital systems, networks, devices, and data from unauthorized access, cyberattacks, and damage.'
        },
        {
            id: '3',
            title: 'Embedded',
            description: 'Designing specialized computer systems that perform dedicated functions, combining hardware, software, and firmware under constraints.'
        }
    ];

    return (
        <>
            <section id="hero">
                <div className="container hero-grid">
                    <div className="hero-content">
                        <span className="sec-label">// 01 _ SYSTEM_BOOT</span>
                        <h1>HI! I'M <span className="text-stroke">ARA</span></h1>
                        <p>
                            A freshman student driven by sheer curiosity about how systems around me work. Currently
                            exploring tech with GDGOC. When the bugs get too loud, you'll find me catching a solo movie for a quick reset.
                        </p>
                    </div>
                    <div className="hero-status">
                        <div className="status-box">
                            <span>&gt; STATUS</span>
                            ALL SYSTEMS OPERATIONAL<br />
                            READY FOR INPUT
                        </div>
                        <div className="status-box">
                            <span>&gt; CURRENT_TARGET</span>
                            SYSTEM ARCHITECTURE<br />
                            EMBEDDED LOGIC
                        </div>
                    </div>
                </div>
            </section>

            <section id="skills" className="skill-section">
                <div className="container">
                    <div className="skills-header">
                        <h2>SKILLS</h2>
                        <span className="sec-label">// 02</span>
                    </div>
                    <div className="skill-grid">
                        {skillsData.map((skill) => (
                            <ProjectCard key={skill.id} item={skill} />
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}