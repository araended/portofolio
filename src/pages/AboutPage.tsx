export default function AboutPage() {
    return (
        <section className="about-section" style={{ paddingTop: '4rem', paddingBottom: '6rem' }}>
            <div className="container">
                <div className="about-intro" style={{ padding: '0 2rem 2rem' }}>
                    <span className="sec-label">// 02 _ USER_PROFILE</span>
                    <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>
                        ABOUT <span className="text-stroke">SYSTEM</span>
                    </h1>
                </div>

                <div className="hero-grid about-grid">
                    <div className="hero-content about-content">
                        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '1rem' }}>
                            I am an engineering student obsessed with understanding how low-level systems and network protocols interact.
                            My journey spans across software architecture, embedded devices, and securing critical digital assets.
                        </p>
                        <p style={{ fontSize: '1rem', color: 'var(--text-muted, #888)' }}>
                            Passionate about clean code, cyber defense, and building functional hardware/software integrations.
                        </p>
                    </div>

                    <div className="hero-status about-sidebar">
                        <div className="status-box">
                            <span>&gt; FOCUS_AREAS</span>
                            • Cyber Security & Network Defense<br />
                            • Microcontrollers & Embedded Systems<br />
                            • Full-stack Web Architecture
                        </div>
                        <div className="status-box">
                            <span>&gt; LOCATION</span>
                            BANDUNG, INDONESIA
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}