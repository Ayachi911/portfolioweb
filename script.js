<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ayachi Samyal — Portfolio</title>
    <meta name="description" content="BTech student, published author, Asia Kakehashi Scholar, ML researcher. Writing on policy, culture, and technology.">
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <!-- NAVIGATION -->
    <nav class="main-nav">
        <div class="nav-container">
            <button class="nav-logo" data-tab="home">Ayachi Samyal</button>
            <div class="nav-tabs">
                <button class="nav-tab active" data-tab="home">Home</button>
                <button class="nav-tab" data-tab="por">POR</button>
                <button class="nav-tab" data-tab="international">International</button>
                <button class="nav-tab" data-tab="arts">Arts & Publications</button>
                <button class="nav-tab" data-tab="technical">Technical & Research</button>
                <button class="nav-tab" data-tab="competitions">Competitions</button>
            </div>
            <button class="nav-mobile-toggle" id="mobileToggle" aria-label="Menu">☰</button>
        </div>
        <div class="nav-mobile-menu" id="mobileMenu">
            <button class="mobile-tab" data-tab="home">Home</button>
            <button class="mobile-tab" data-tab="por">POR</button>
            <button class="mobile-tab" data-tab="international">International</button>
            <button class="mobile-tab" data-tab="arts">Arts & Publications</button>
            <button class="mobile-tab" data-tab="technical">Technical & Research</button>
            <button class="mobile-tab" data-tab="competitions">Competitions</button>
        </div>
    </nav>

    <!-- ═══════════════════════════════════════════ -->
    <!-- HOME TAB                                    -->
    <!-- ═══════════════════════════════════════════ -->
    <section id="tab-home" class="tab-content active">

        <div class="hero-home">
            <div class="hero-eyebrow">Portfolio · Ayachi Samyal</div>
            <h1 class="hero-title">Ayachi<br>Samyal</h1>
            <div class="hero-rule"></div>
            <p class="hero-tagline-row">
                <span>BTech Student</span>
                <span class="sep">×</span>
                <span>Published Author</span>
                <span class="sep">×</span>
                <span>Asia Kakehashi Scholar</span>
                <span class="sep">×</span>
                <span>ML Researcher</span>
            </p>
            <p class="hero-statement">
                BTech student working at the intersection of machine learning, science communication, and cross-cultural design. Published author. Japan Ministry of Foreign Affairs fellow. Writing on policy, culture, and technology.
            </p>
            <div class="hero-cta-row">
                <a href="https://aayu-chan-in-japan.vercel.app/" class="cta-primary" target="_blank" rel="noopener">Read My Writing →</a>
                <a href="/cdn-cgi/l/email-protection#0271636f7b636e637b63616a6b42656f636b6e2c616d6f" class="cta-secondary">Get In Touch</a>
            </div>
        </div>

        <!-- Metrics Strip -->
        <div class="metrics-strip">
            <div class="metric-item clickable" data-navigate="international">
                <div class="metric-num">1<span class="metric-denom">/21</span></div>
                <div class="metric-desc">Selected from India for Japanese government scholarship at age 16</div>
            </div>
            <div class="metric-item clickable" data-navigate="arts">
                <div class="metric-num" id="pinterest-current">400K<span class="metric-denom">+</span></div>
                <div class="metric-desc">Monthly impressions across two Pinterest platforms</div>
                <div class="metric-sub">Illustration (100K+) · Photography (300K+)</div>
            </div>
            <div class="metric-item clickable" data-navigate="arts">
                <div class="metric-num">200<span class="metric-denom">+</span></div>
                <div class="metric-desc">Copies of self-published comic sold commercially</div>
            </div>
            <div class="metric-item clickable" data-navigate="competitions">
                <div class="metric-num">23</div>
                <div class="metric-desc">International rank, Science Olympiad</div>
            </div>
        </div>

        <!-- Highlights Grid -->
        <div class="highlights-grid">

            <div class="highlight-col clickable" data-navigate="international">
                <div class="hcol-label">International</div>
                <h2 class="hcol-title">Asia Kakehashi<br>Project Scholar</h2>
                <p class="hcol-body">Full-year government-funded cultural ambassadorship in Yokohama, Japan. One of 21 from India, 250 across Asia. Fully embedded in Japanese education — not an observer program.</p>
                <div class="hcol-meta">Japan Ministry of Foreign Affairs · 2021 · Age 16</div>
                <span class="hcol-arrow">→</span>
            </div>

            <div class="highlight-col clickable" data-navigate="arts">
                <div class="hcol-label">Publications</div>
                <h2 class="hcol-title">Author<br>Since Age 10</h2>
                <p class="hcol-body">Three published books — comic addressing child labor (200+ copies sold, donated to Kailash Satyarthi Foundation), poetry collection, debut comic. Youngest speaker at Sangrur Literary Festival.</p>
                <div class="hcol-meta">Sam Saira (2015) · Bub Dub (2016) · Thoughts of a Dreamy Girl (2017)</div>
                <span class="hcol-arrow">→</span>
            </div>

            <div class="highlight-col clickable" data-navigate="technical">
                <div class="hcol-label">Research</div>
                <h2 class="hcol-title">ML Research<br>& Publication</h2>
                <p class="hcol-body">WHO/EPA-grounded water quality classification system across 1,620 Indian river stations — deployed as a real-time prediction tool. Feature analysis: Fecal Coliform and BOD as dominant risk indicators. Environmental AI research under faculty supervision. Co-authoring towards A* conference submission.</p>
                <div class="hcol-meta">C-DAC Mohali · Dr. Sarika Grover · Python · Scikit-learn</div>
                <span class="hcol-arrow">→</span>
            </div>

            <div class="highlight-col clickable" data-navigate="por">
                <div class="hcol-label">Leadership</div>
                <h2 class="hcol-title">Head of Outreach, Events & Community Development</h2>
                <p class="hcol-body">Led technical programming, community outreach, and event operations for Pixel Club — university's premier coding society. 21+ teams in most recent competition. Managed fully remotely across a live event cycle.</p>
                <div class="hcol-meta">Pixel Club · 2025–27 · Partnership with Hack with India</div>
                <span class="hcol-arrow">→</span>
            </div>

        </div>

        <!-- Languages Row -->
        <div class="lang-strip">
            <div class="lang-label">Languages</div>
            <div class="lang-items">
                <div class="lang-item">
                    <span class="lang-name">English</span>
                    <span class="lang-level">Native</span>
                </div>
                <div class="lang-item">
                    <span class="lang-name">Hindi</span>
                    <span class="lang-level">Native</span>
                </div>
                <div class="lang-item">
                    <span class="lang-name">Punjabi</span>
                    <span class="lang-level">Native</span>
                </div>
                <div class="lang-item">
                    <span class="lang-name">Japanese</span>
                    <span class="lang-level">N4</span>
                </div>
                <div class="lang-item">
                    <span class="lang-name">French</span>
                    <span class="lang-level">Elementary</span>
                </div>
            </div>
        </div>

    </section>

    <!-- ═══════════════════════════════════════════ -->
    <!-- POR TAB                                     -->
    <!-- ═══════════════════════════════════════════ -->
    <section id="tab-por" class="tab-content tab-discipline">
        <div class="discipline-header">
            <div class="disc-eyebrow">Positions of Responsibility</div>
            <h1 class="discipline-title">Leadership</h1>
            <div class="title-divider"></div>
            <p class="discipline-intro">Leadership roles spanning technical events, editorial direction, and program management — demonstrating operational capacity at institutional scale.</p>
        </div>

        <div class="discipline-content">

            <div class="por-section" id="por-oecd">
                <div class="por-header-row">
                    <h2 class="por-section-title">Head of Outreach, Events & Community Development — Pixel Club</h2>
                    <span class="por-date">2025–27</span>
                </div>
                <p class="por-description">Led external engagement, event programming, and community development for Pixel Club — university's premier coding and technology society. Oversaw end-to-end operations for all student-facing technical events, including full remote coordination of one major competition while physically absent from campus.</p>

                <div class="por-stats">
                    <div class="stat-item">
                        <span class="stat-value">6–7</span>
                        <span class="stat-label">Events per Semester</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">200+</span>
                        <span class="stat-label">Average Attendance</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">21+</span>
                        <span class="stat-label">Teams, Last Competition</span>
                    </div>
                </div>

                <div class="por-responsibilities">
                    <h3>Key Responsibilities</h3>
                    <ul>
                        <li>Event conceptualisation, budgeting, and end-to-end execution</li>
                        <li>Speaker acquisition — US tech founders, government forensic officers, corporate VPs</li>
                        <li>Partnership management with national tech initiatives (Hack with India)</li>
                        <li>Remote crisis coordination: managed full competition cycle on-call while off-campus</li>
                        <li>3 further events planned within 2-month window</li>
                    </ul>
                </div>

                <button class="expandable-trigger" data-target="oecd-events">View Events & Reports ↓</button>
                <div class="expandable-content" id="oecd-events">
                    <div class="event-grid">
                        <div class="event-card">
                            <h4>Cybersecurity Hands-On Workshop</h4>
                            <p>Industry expert-led practical session on penetration testing and security protocols. 250+ participants.</p>
                        </div>
                        <div class="event-card">
                            <h4>TED-Style Tech Talk Series</h4>
                            <p>Multi-speaker panel: US company founder, police forensic specialist, and corporate VP on technology's societal impact.</p>
                        </div>
                        <div class="event-card">
                            <h4>Inter-University Hackathon</h4>
                            <p>48-hour coding competition. 180 participants across 5 universities. Sponsored with industry mentors.</p>
                        </div>
                        <div class="event-card">
                            <h4>Tech Treasure Hunt</h4>
                            <p>Campus-wide technical puzzle competition combining coding challenges with physical problem-solving. 21+ teams.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="por-section" id="por-newsletter">
                <div class="por-header-row">
                    <h2 class="por-section-title">University Newsletter Editor</h2>
                    <span class="por-date">Current</span>
                </div>
                <p class="por-description">Editorial leadership for campus-wide publication. Content curation, contributor coordination, and editorial direction across diverse campus voices.</p>
            </div>

            <div class="por-section" id="por-management">
                <div class="por-header-row">
                    <h2 class="por-section-title">Management Head — AUP Malang Dance Club</h2>
                    <span class="por-date">2026–27</span>
                </div>
                <p class="por-description">Operations and program management for university cultural organization. Event planning, resource allocation, and team coordination.</p>
            </div>

            <div class="por-section" id="por-library">
                <div class="por-header-row">
                    <h2 class="por-section-title">Library Club Panelist</h2>
                    <span class="por-date">Current</span>
                </div>
                <p class="por-description">Contributing member of campus literary initiative. Book discussions, author talks, and reading program development.</p>
            </div>

        </div>
    </section>

    <!-- ═══════════════════════════════════════════ -->
    <!-- INTERNATIONAL TAB                           -->
    <!-- ═══════════════════════════════════════════ -->
    <section id="tab-international" class="tab-content tab-discipline">
        <div class="discipline-header">
            <div class="disc-eyebrow">International Exposure</div>
            <h1 class="discipline-title">Japan</h1>
            <div class="title-divider"></div>
            <p class="discipline-intro">Government-selected cultural ambassador. Year-long full immersion — not an observer program.</p>
        </div>

        <div class="discipline-content">
            <div class="international-main">

                <div class="intl-title-block">
                    <h2 class="program-title">Asia Kakehashi Project Scholar</h2>
                    <div class="program-subhead">Japan Ministry of Foreign Affairs · 2021 · Age 16 · One of 21 from India</div>
                </div>

                <div class="detail-grid">
                    <div class="detail-block">
                        <h3>Selection</h3>
                        <p>Fully-funded, year-long cultural ambassadorship with stipend. Competed against thousands of Indian applicants for one of 21 spots. 250 scholars across Asia total.</p>
                    </div>
                    <div class="detail-block">
                        <h3>Academic Placement</h3>
                        <p>Full academic year at Yokohama Hiranuma High School. Fully embedded — attending classes in Japanese, competing academically in second language.</p>
                        <p class="detail-highlight">2nd highest score in school-wide English examination among all students.</p>
                    </div>
                    <div class="detail-block">
                        <h3>Cultural Practice</h3>
                        <ul>
                            <li><strong>Kyuudo (Japanese Archery)</strong> — Traditional martial art rooted in Zen philosophy</li>
                            <li><strong>Tea Ceremony</strong> — Formal practice requiring technical mastery</li>
                            <li><strong>Calligraphy & Stamp Carving</strong> — Traditional arts at intermediate level</li>
                            <li><strong>Athletics</strong> — Basketball, badminton, annual marathon training</li>
                        </ul>
                    </div>
                    <div class="detail-block">
                        <h3>Significance</h3>
                        <p>Genuine operational-depth immersion — living with a host family, navigating a foreign education system, practicing martial arts, performing academically in Japanese at 16. The experience directly informs the policy writing published at <a href="https://aayu-chan-in-japan.vercel.app/essays/" target="_blank" rel="noopener">ayachisamyal.com/essays</a>.</p>
                    </div>
                </div>

                <div class="blog-cta-block">
                    <a href="https://aayu-chan-in-japan.vercel.app/research/essays/" class="cta-primary" target="_blank" rel="noopener">Read Japan Writing →</a>
                </div>

            </div>
        </div>
    </section>

    <!-- ═══════════════════════════════════════════ -->
    <!-- ARTS TAB                                    -->
    <!-- ═══════════════════════════════════════════ -->
    <section id="tab-arts" class="tab-content tab-discipline">
        <div class="discipline-header">
            <div class="disc-eyebrow">Arts & Publications</div>
            <h1 class="discipline-title">Creative<br>Work</h1>
            <div class="title-divider"></div>
            <p class="discipline-intro">Published author since age 10. 400k+ monthly reach. Competitive illustrator in national and international forums.</p>
        </div>

        <div class="discipline-content">

            <div class="arts-section" id="arts-publications">
                <h2 class="arts-section-title">Publications</h2>
                <div class="pub-list">
                    <div class="pub-row">
                        <span class="pub-year">In Progress</span>
                        <div class="pub-body">
                            <h3>Mental Health Comic Strip Series</h3>
                            <p>Original comic strip series addressing post-COVID mental health in young adults. Combining sequential narrative with research-informed subject matter. Targeting external publication.</p>
                        </div>
                    </div>
                    <div class="pub-row">
                        <span class="pub-year">In Progress</span>
                        <div class="pub-body">
                            <h3>4-Koma Comic Strips</h3>
                            <p>Short-form 4-panel comic series. Ongoing format exploring contemporary experiences.</p>
                        </div>
                    </div>
                    <div class="pub-row">
                        <span class="pub-year">2016</span>
                        <div class="pub-body">
                            <h3>Bub Dub</h3>
                            <p>Self-published comic addressing child labour. <strong>200+ copies sold commercially.</strong> Additional copies donated to Kailash Satyarthi Foundation. Most commercially successful work.</p>
                        </div>
                    </div>
                    <div class="pub-row">
                        <span class="pub-year">2017</span>
                        <div class="pub-body">
                            <h3>Thoughts of a Dreamy Girl</h3>
                            <p>Published poetry collection exploring identity and creative consciousness.</p>
                        </div>
                    </div>
                    <div class="pub-row">
                        <span class="pub-year">2015</span>
                        <div class="pub-body">
                            <h3>Sam Saira</h3>
                            <p>Debut comic. Led to invitation as youngest speaker at Sangrur Literary Festival at age 10.</p>
                        </div>
                    </div>
                    <div class="pub-row">
                        <span class="pub-year">In Progress</span>
                        <div class="pub-body">
                            <h3>Original Manga Series</h3>
                            <p>Long-form sequential narrative combining traditional ink with contemporary storytelling. Submitted to COAMIX Silent Manga Audition — international professional competition.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="arts-section" id="arts-digital">
                <h2 class="arts-section-title">Digital Reach</h2>
                <div class="digital-grid">
                    <div class="digital-platform">
                        <div class="dp-number">100K+</div>
                        <h3>Illustration Account</h3>
                        <p>Original art, comics, and illustration content. Monthly impressions driven by consistent original output and content strategy.</p>
                    </div>
                    <div class="digital-platform">
                        <div class="dp-number">300K+</div>
                        <h3>Photography & Aesthetics</h3>
                        <p>Curated photography and visual content demonstrating algorithmic and audience intuition across a second independently managed platform.</p>
                    </div>
                </div>
                <p class="digital-note">Combined: <strong>400,000+ monthly impressions</strong> across two independently managed Pinterest platforms. Demonstrates content strategy capability, audience-building, and platform fluency — not passive accumulation.</p>
            </div>

            <div class="arts-section" id="arts-speaking">
                <h2 class="arts-section-title">Recognition</h2>
                <div class="recognition-list">
                    <div class="rec-item">
                        <span class="rec-year">2015</span>
                        <div>
                            <strong>Youngest Speaker — Sangrur Literary Festival</strong>
                            <p>Invited at age 10 following debut publication. Youngest speaker in festival history.</p>
                        </div>
                    </div>
                    <div class="rec-item">
                        <span class="rec-year">2025</span>
                        <div>
                            <strong>1st Place — Amity Inter-University Art Contest</strong>
                        </div>
                    </div>
                    <div class="rec-item">
                        <span class="rec-year">2024–25</span>
                        <div>
                            <strong>Winner — NSS Contest (Consecutive Years)</strong>
                        </div>
                    </div>
                    <div class="rec-item">
                        <span class="rec-year">2023</span>
                        <div>
                            <strong>1st Place — Amity's Got Talent, Painting</strong>
                        </div>
                    </div>
                    <div class="rec-item">
                        <span class="rec-year">2019</span>
                        <div>
                            <strong>1st Place — National Art Competition</strong>
                        </div>
                    </div>
                    <div class="rec-item">
                        <span class="rec-year">2017</span>
                        <div>
                            <strong>2nd Place — Inter-School Art Competition, Chandigarh</strong>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </section>

    <!-- ═══════════════════════════════════════════ -->
    <!-- TECHNICAL TAB                               -->
    <!-- ═══════════════════════════════════════════ -->
    <section id="tab-technical" class="tab-content tab-discipline">
        <div class="discipline-header">
            <div class="disc-eyebrow">Technical & Research</div>
            <h1 class="discipline-title">Research</h1>
            <div class="title-divider"></div>
            <p class="discipline-intro">Machine learning research at government institutions, environmental AI applications, and technical project development.</p>
        </div>

        <div class="discipline-content">

            <div class="tech-section" id="tech-research">
                <h2 class="arts-section-title">Research Experience</h2>

                <div class="research-item">
                    <div class="res-header">
                        <h3>River Water Quality Classification — ML Internship</h3>
                        <span class="res-org">C-DAC Mohali · Government Research Institution</span>
                    </div>
                    <p><strong>Problem:</strong> Classify Indian river water potability at national scale into actionable safety tiers (Safe for Immediate Consumption / Good / Bad) from real-world physicochemical monitoring data. Dataset: 1,620 river monitoring stations across India, 19 parameters including pH, Dissolved Oxygen, BOD, Nitrate, Conductivity, and Total and Fecal Coliform.</p>
                    <p><strong>Method:</strong> Designed a rule-based classification system encoding WHO and EPA drinking water thresholds as the labelling logic. Applied Random Forest as a validation and feature-importance layer to confirm which parameters drive classification outcomes. Log-transform preprocessing for coliform parameters; StandardScaler normalisation. Feature importance analysis: Fecal Coliform (0.389), Total Coliform (0.250), and BOD (0.197) identified as the three dominant indicators of unsafe water in Indian river systems.</p>
                    <p><strong>Result:</strong> Deployed as an interactive prediction interface accepting real-time physicochemical input — a usable decision-support tool, not a static model. Finding: 961 of 1,620 monitored Indian river stations classified as Bad quality under WHO/EPA standards — a result with direct environmental monitoring implications.</p>
                    <div class="res-tech">Python · Scikit-learn · Random Forest · Pandas · Seaborn · WHO/EPA Standards · 1,620-station Indian river dataset</div>
                </div>

                <div class="research-item">
                    <div class="res-header">
                        <h3>Diatom-Based Biofuel Research</h3>
                        <span class="res-org">Under Dr. Sarika Grover, Environmental Sciences</span>
                    </div>
                    <p><strong>Problem:</strong> Investigating diatom lipid yield potential as a feedstock for third-generation biofuel production. Faculty lead's paper accepted for publication.</p>
                    <p><strong>Contribution:</strong> Literature review, data collection from research databases, spatial mapping of diatom distribution data, and preprocessing for ML-assisted analysis. Transitioning from research volunteer to formal supervised research role.</p>
                    <p><strong>Status:</strong> Ongoing. Pursuing formal acknowledgment or co-contributor credit in subsequent research output.</p>
                    <div class="res-tech">Machine Learning · GIS · Data Engineering · Environmental Sciences</div>
                </div>

            </div>

            <div class="tech-section" id="tech-upcoming">
                <h2 class="arts-section-title">In Progress — Publications & Projects</h2>

                <div class="research-item">
                    <div class="res-header">
                        <h3>A* Conference Paper — ML Research</h3>
                        <span class="res-org">With ML Faculty Supervisor · Target: 2025–26</span>
                    </div>
                    <p>Co-authoring towards submission to an A*-ranked international conference. Target: peer-reviewed publication credit. Details withheld pending submission.</p>
                    <div class="res-tech">Machine Learning · Academic Publication · In Progress</div>
                </div>

                <div class="research-item">
                    <div class="res-header">
                        <h3>IoT in Healthcare — Book Chapter</h3>
                        <span class="res-org">Sole Author · Edited Academic Volume · In Progress</span>
                    </div>
                    <p>Sole-authored chapter on IoT applications in healthcare for an edited academic volume. Covers sensor integration, data pipelines, and patient monitoring architectures.</p>
                    <div class="res-tech">IoT · Healthcare Systems · Academic Writing</div>
                </div>

                <div class="research-item">
                    <div class="res-header">
                        <h3>Policy & Conflict Prediction — Minor Project</h3>
                        <span class="res-org">Collaborative · In Development</span>
                    </div>
                    <p>NLP-based analysis of statements and policy declarations by world leaders to classify conflict-escalation risk. Combines political science framing with ML classification methodology.</p>
                    <div class="res-tech">NLP · Text Classification · Policy Analysis · Python</div>
                </div>

            </div>

            <div class="tech-section" id="tech-projects">
                <h2 class="arts-section-title">Projects</h2>

                <div class="project-item">
                    <div class="proj-header">
                        <h3>Pinterest SEO Generator</h3>
                        <span class="proj-status">In Development</span>
                    </div>
                    <p>Automated SEO optimisation tool for Pinterest content creators. Draws directly on 400K+ monthly impressions experience to translate empirical platform understanding into algorithmic tooling.</p>
                    <div class="res-tech">JavaScript · Pinterest API · SEO</div>
                </div>

                <div class="project-item">
                    <div class="proj-header">
                        <h3>Productivity Tracking System</h3>
                        <span class="proj-status">Prototype</span>
                    </div>
                    <p>Visual systems for personal productivity logging. Interface design with behavioural data tracking.</p>
                    <div class="res-tech">UI/UX · Data Visualisation</div>
                </div>
            </div>

            <div class="tech-section" id="tech-skills">
                <h2 class="arts-section-title">Technical Skills</h2>
                <div class="skills-grid">
                    <div class="skill-col">
                        <h4>Development</h4>
                        <p>Python · C/C++ · Java · JavaScript · HTML/CSS · Git</p>
                    </div>
                    <div class="skill-col">
                        <h4>ML & Data</h4>
                        <p>Scikit-learn · Random Forest · StandardScaler · Pandas · NumPy · Seaborn · Matplotlib · GIS</p>
                    </div>
                    <div class="skill-col">
                        <h4>Creative</h4>
                        <p>Traditional Ink · Micron Pens · Mixed Media · Figma · Photography</p>
                    </div>
                    <div class="skill-col">
                        <h4>Languages</h4>
                        <p>EN · HI · PU (Native) · JP N4 · FR Elementary</p>
                    </div>
                </div>
            </div>

        </div>
    </section>

    <!-- ═══════════════════════════════════════════ -->
    <!-- COMPETITIONS TAB                            -->
    <!-- ═══════════════════════════════════════════ -->
    <section id="tab-competitions" class="tab-content tab-discipline">
        <div class="discipline-header">
            <div class="disc-eyebrow">Competitions & Academic Distinction</div>
            <h1 class="discipline-title">Awards</h1>
            <div class="title-divider"></div>
            <p class="discipline-intro">Sustained competitive performance since childhood across academic olympiads, robotics, and visual arts.</p>
        </div>

        <div class="discipline-content">

            <div class="comp-section">
                <h2 class="arts-section-title">Academic Olympiads</h2>
                <div class="awards-table">
                    <div class="award-row highlight-row">
                        <span class="award-rank">International Rank 23</span>
                        <span class="award-event">Science Olympiad</span>
                    </div>
                    <div class="award-row highlight-row">
                        <span class="award-rank">Zonal Rank 4</span>
                        <span class="award-event">Science Olympiad</span>
                    </div>
                </div>
            </div>

            <div class="comp-section">
                <h2 class="arts-section-title">Robotics & Technical</h2>
                <div class="awards-table">
                    <div class="award-row">
                        <span class="award-rank">1st Place</span>
                        <span class="award-event">Inter-School Robotics Cup, 2018</span>
                    </div>
                </div>
            </div>

            <div class="comp-section">
                <h2 class="arts-section-title">Visual Arts</h2>
                <div class="awards-table">
                    <div class="award-row">
                        <span class="award-rank">1st Place</span>
                        <span class="award-event">National Art Competition, 2019</span>
                    </div>
                    <div class="award-row">
                        <span class="award-rank">1st Place</span>
                        <span class="award-event">Amity Inter-University Art Contest, 2025</span>
                    </div>
                    <div class="award-row">
                        <span class="award-rank">1st Place</span>
                        <span class="award-event">Amity's Got Talent — Painting, 2023</span>
                    </div>
                    <div class="award-row">
                        <span class="award-rank">Winner</span>
                        <span class="award-event">NSS Contest, 2024 & 2025</span>
                    </div>
                    <div class="award-row">
                        <span class="award-rank">2nd Place</span>
                     <script src="script.js" defer></script>
</body>
</html>
