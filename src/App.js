import React, { useEffect, useRef, useState } from "react";
import "./styles.css";

// Existing website assets — retained from the original project.
import logo from "./assets/logo.png";
import nursery1 from "./assets/nursery1.jpg";
import nursery2 from "./assets/nursery2.jpg";
import nursery3 from "./assets/nursery3.jpg";
import nursery4 from "./assets/nursery4.jpg";
import nursery5 from "./assets/nursery5.jpg";
import nursery6 from "./assets/nursery6.jpg";
import nursery7 from "./assets/nursery7.jpg";
import coir from "./assets/coir.jpg";
import expo from "./assets/expo.jpg";
import organic from "./assets/organic.jpg";
import background from "./assets/background.png";

const futureMindCharacteristics = [
  ["Curiosity", "Explore, question and understand."],
  ["Creative Thinking", "Generate new ideas and possibilities."],
  ["Critical Thinking", "Examine information, assumptions and evidence."],
  ["Problem Solving", "Understand problems and develop solutions."],
  ["Decision Making", "Evaluate alternatives and make informed decisions."],
  ["Digital and Technological Awareness", "Understand and respond to technological developments."],
  ["Communication and Collaboration", "Exchange knowledge and work effectively with others."],
  ["Self-Confidence and Initiative", "Take responsibility and initiate action."],
  ["Adaptability and Resilience", "Respond to change and recover from difficulties."],
  ["Social and Environmental Responsibility", "Consider wider social and environmental consequences."]
];

const thinkingFunctions = [
  {
    name: "OBSERVE",
    unit: "Sensory Unit",
    meaning: "Receive and interpret information.",
    contribution: "Recognise situations, details and relevant signals."
  },
  {
    name: "RECALL",
    unit: "Memory Unit",
    meaning: "Retrieve previous knowledge and experience.",
    contribution: "Connect current situations with existing knowledge."
  },
  {
    name: "GENERATE",
    unit: "Idea Unit",
    meaning: "Produce ideas and possibilities.",
    contribution: "Explore alternative explanations and solutions."
  },
  {
    name: "DEVELOP",
    unit: "Design Unit",
    meaning: "Organise and elaborate ideas.",
    contribution: "Convert ideas into plans, designs and potential solutions."
  },
  {
    name: "EVALUATE",
    unit: "Control Unit",
    meaning: "Examine alternatives and evidence.",
    contribution: "Judge suitability, identify weaknesses and make decisions."
  },
  {
    name: "ACT",
    unit: "Power Unit",
    meaning: "Translate intentions into action.",
    contribution: "Implement, test and demonstrate solutions."
  }
];

const cycleStages = [
  ["01", "Identify Future Requirements", "Understand the capabilities required by Future Mind, Future Industry and Future Employers."],
  ["02", "Identify the Capability Gap", "Compare current capabilities and conditions with the desired future requirements."],
  ["03", "Understand Brain-Informed Thinking", "Introduce the six educational thinking functionalities and relevant brain-network concepts."],
  ["04", "Introduce the Six-Unit Brain Model", "Use an accessible educational representation to explain six interconnected thinking functionalities."],
  ["05", "Practise Through Simulations", "Exercise the six functionalities through practical activities, demonstrations and unfamiliar challenges."],
  ["06", "Investigate Beyond the Answer", "Explore how individuals arrive at answers, explanations and decisions."],
  ["07", "Identify Development Needs", "Recognise context-specific opportunities for developing thinking capabilities."],
  ["08", "Develop Targeted Exercises", "Design practical activities aligned with identified needs and future requirements."],
  ["09", "Apply PRO-CAPA™", "Apply the eight-stage methodology to practical problems, innovation and performance advancement."]
];

const capaStages = [
  ["01", "UNDERSTAND", "Establish a clear understanding of the situation and expected outcome.", "Defined problem or opportunity"],
  ["02", "INVESTIGATE", "Gather information and examine available evidence.", "Understanding of relevant conditions"],
  ["03", "SYNTHESIZE", "Connect information, ideas and relationships.", "Integrated understanding"],
  ["04", "DIAGNOSE", "Identify underlying causes and development needs.", "Identified causes and priorities"],
  ["05", "CORRECT", "Develop and implement appropriate corrective actions.", "Implemented improvement"],
  ["06", "MEASURE", "Assess results using appropriate indicators.", "Evidence of performance"],
  ["07", "VERIFY", "Confirm whether intended improvements have been achieved.", "Verified results"],
  ["08", "ADVANCE", "Capture learning and identify further opportunities.", "Continuous improvement and advancement"]
];

const futureIndustryCharacteristics = [
  "Intelligent and technology-enabled operations",
  "Digitalisation and connectivity",
  "Adaptability and responsiveness to change",
  "Innovation and continuous improvement",
  "Evidence-based processes and decision-making",
  "Sustainability and environmental responsibility",
  "Resilience to disruptions",
  "Collaboration and knowledge integration",
  "Human-centred production and services",
  "Improved productivity and performance"
];

const futureEmployerCharacteristics = [
  "Curiosity and learning agility",
  "Analytical and critical thinking",
  "Creative thinking and problem-solving",
  "Decision-making and digital literacy",
  "Communication and collaboration",
  "Adaptability and resilience",
  "Self-confidence and initiative",
  "Leadership and social influence",
  "Ethical judgement and accountability",
  "Sustainability and social responsibility"
];

const targetedExamples = [
  ["Observation", "Important information is overlooked.", "Structured observation and information-recognition challenges."],
  ["Recall", "Relevant knowledge or experience is not retrieved.", "Memory retrieval and experience-connection exercises."],
  ["Idea generation", "Only one explanation or solution is considered.", "Alternative idea-generation and possibility-exploration activities."],
  ["Idea development", "Ideas remain disconnected or impractical.", "Concept mapping, design and solution-development exercises."],
  ["Evaluation", "Decisions are made without examining evidence or alternatives.", "Evidence comparison, assumption-checking and feasibility exercises."],
  ["Action", "A decision is not translated into implementation.", "Practical implementation, testing and demonstration challenges."]
];

const beneficiaries = [
  ["Schools and students", "Support future-ready learning, curiosity, independent thinking and practical problem-solving."],
  ["Universities", "Connect research, critical thinking, innovation and unfamiliar problem-solving challenges."],
  ["Technical and vocational institutions", "Use practical simulations, design tasks and applied learning experiences."],
  ["Industries and employers", "Strengthen employee problem-solving, evidence-based decisions and continuous improvement."],
  ["Public-sector institutions", "Support analytical capability, institutional learning and improved service delivery."],
  ["Inventors and entrepreneurs", "Develop ideas, evaluate concepts, improve prototypes and advance innovations."]
];

const evaluationIndicators = [
  ["Observation", "Ability to identify relevant information and details."],
  ["Recall", "Ability to retrieve and apply relevant knowledge."],
  ["Idea generation", "Number, diversity and relevance of ideas generated."],
  ["Idea development", "Ability to organise ideas into workable solutions."],
  ["Evaluation", "Ability to compare alternatives and use evidence."],
  ["Action", "Ability to implement and demonstrate solutions."],
  ["Beyond-the-Answer", "Ability to explain and reflect on the thinking process."],
  ["PRO-CAPA™ application", "Ability to complete the stages using evidence and practical outcomes."]
];

export default function App() {
  const [lightboxImage, setLightboxImage] = useState(null);
  const sectionsRef = useRef([]);
  const imageRefs = useRef([]);
  const appRef = useRef(null);

  const nurseryImages = [
    nursery1, nursery2, nursery3, nursery4, nursery5, nursery6, nursery7
  ];

  const imageSpeeds = [0.15, 0.2, 0.25, 0.18, 0.22, 0.17, 0.2, 0.12, 0.15];

  // Preserve the original scroll-triggered section and child animations.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add("slide-fade-in");
          Array.from(entry.target.children).forEach((child, index) => {
            child.style.transitionDelay = `${index * 0.12}s`;
            child.classList.add("fade-slide-in");
          });
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08 }
    );

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  // Preserve the original background and image parallax behaviour.
  useEffect(() => {
    const handleScroll = () => {
      if (appRef.current) {
        const offset = window.scrollY * 0.3;
        appRef.current.style.backgroundPosition = `center ${-offset}px`;
      }

      imageRefs.current.forEach((img, index) => {
        if (!img) return;
        const rect = img.getBoundingClientRect();
        const speed = imageSpeeds[index] || 0.2;
        img.style.transform = `translateY(${rect.top * speed}px)`;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!lightboxImage) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setLightboxImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxImage]);

  const setSectionRef = (index) => (element) => {
    sectionsRef.current[index] = element;
  };

  const setImageRef = (element, index) => {
    imageRefs.current[index] = element;
  };

  const openLightbox = (src) => setLightboxImage(src);

  return (
    <div
      className="app"
      ref={appRef}
      style={{ backgroundImage: `url(${background})` }}
    >
      <header className="header">
        <div className="brand">
          <img src={logo} alt="NEAT SOLUTION logo" className="logo" />
          <h1>PRO-CAPA CYCLE</h1>
        </div>
        <p>
          A Brain-Informed Framework for Future-Ready Human Capability,
          Innovation and Performance Advancement
        </p>
        <p className="developer-line">Developed by Chandima Gunasena</p>
      </header>

      <main>
        {/* SECTION 1 — HOME */}
        <section className="section part-introduction" id="home" ref={setSectionRef(0)}>
          <div className="section-heading">
            <span className="section-kicker">SECTION 01 · INTRODUCTION</span>
            <h2>UNDERSTAND THE BRAIN. DEVELOP THE MIND.</h2>
          </div>
          <p className="lead-text">
            PRO-CAPA CYCLE is a brain-informed framework designed to connect
            future human capability requirements, understanding of thinking,
            practical capability development and the application of those
            capabilities to innovation and performance advancement.
          </p>
          <p>
            The framework provides a structured pathway through which
            individuals and organisations can identify future requirements,
            understand thinking processes, recognise development opportunities
            and apply developed capabilities to unfamiliar challenges.
          </p>
          <div className="download-section">
            <a
              href="https://drive.google.com/file/d/1aHtMRwxheK_nqfbN1hoJla1hQ1bIVaDr/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="amazon-button"
            >
              Download Workshop Summary in English
            </a>
          </div>
          <div className="download-section">
            <a
              href="https://drive.google.com/uc?export=download&id=1dmXyPdTliHUNi3npqAXfuBN26odtqW8h"
              target="_blank"
              rel="noopener noreferrer"
              className="amazon-button"
            >
              සිංහල සංස්කරණය බාගත කරන්න | Download Sinhala Version
            </a>
          </div>
          <div className="guiding-philosophy">
            <strong>Understand the brain. Develop the mind. Challenge assumptions.
              Create possibilities. Advance performance.</strong>
          </div>
          <p>
            It is not simply a training programme or a collection of separate
            thinking tools. It is an integrated development cycle connecting
            future requirements, brain-informed learning, targeted exercises
            and practical application.
          </p>
        </section>

        {/* SECTION 2 — ABOUT THE FRAMEWORK */}
        <section className="section alt part-introduction" id="about-framework" ref={setSectionRef(1)}>
          <div className="section-heading">
            <span className="section-kicker">SECTION 02 · FRAMEWORK OVERVIEW</span>
            <h2>ABOUT THE PRO-CAPA CYCLE FRAMEWORK</h2>
          </div>
          <div className="side-by-side">
            <div className="text">
              <p>
                Rapid technological advancement, artificial intelligence,
                automation, digitalisation, environmental change and evolving
                economic and social conditions are changing the capabilities
                expected from people, industries and employers.
              </p>
              <p>
                Technical knowledge and professional qualifications remain
                important. However, people also need curiosity, creativity,
                critical thinking, problem-solving, decision-making,
                adaptability, collaboration and responsibility.
              </p>
              <p>
                PRO-CAPA CYCLE connects four dimensions:
              </p>
              <ol>
                <li>Identifying future requirements.</li>
                <li>Understanding human thinking through an accessible educational model.</li>
                <li>Developing thinking capabilities through simulations and targeted exercises.</li>
                <li>Applying developed capabilities through the eight-stage PRO-CAPA™ methodology.</li>
              </ol>
            </div>
            <div className="image-box">
              <img
                src={expo}
                alt="Professional learning and innovation activity"
                ref={(el) => setImageRef(el, 0)}
                className="hover-parallax shadow-lift"
              />
            </div>
          </div>
          <p>
            The framework is intended to be adaptable to individuals, schools,
            universities, technical and vocational institutions, professional
            organisations, public-sector institutions, industries, inventors
            and entrepreneurs.
          </p>
        </section>

        {/* SECTION 3 — NINE-STAGE CYCLE */}
        <section className="section part-introduction" id="nine-stage-cycle" ref={setSectionRef(2)}>
          <div className="section-heading">
            <span className="section-kicker">SECTION 03 · THE COMPLETE FRAMEWORK</span>
            <h2>THE NINE-STAGE PRO-CAPA CYCLE</h2>
          </div>
          <p className="lead-text">
            The cycle begins by identifying future requirements and ends by
            applying developed capabilities to practical problems, innovation
            and performance advancement.
          </p>
          <div className="stage-grid nine-stage-grid">
            {cycleStages.map(([number, title, description]) => (
              <article className="stage-card" key={number}>
                <span className="stage-number">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <p className="note-text">
            The nine-stage PRO-CAPA CYCLE is the complete human capability
            development framework. Its ninth stage incorporates the separate
            eight-stage PRO-CAPA™ application methodology described in Section 9.
          </p>
        </section>

        {/* SECTION 4 — FUTURE REQUIREMENTS */}
        <section className="section alt part-brain" id="future-requirements" ref={setSectionRef(3)}>
          <div className="section-heading">
            <span className="section-kicker">SECTION 04 · FUTURE REQUIREMENTS</span>
            <h2>FUTURE MIND, FUTURE INDUSTRY AND FUTURE EMPLOYERS</h2>
          </div>
          <p>
            The framework begins by identifying three interconnected
            dimensions that determine future human capability requirements.
            Future Industry identifies emerging challenges and opportunities;
            Future Employers establish the environment for developing and
            applying capabilities; and Future Mind develops the human
            capabilities needed to respond.
          </p>
          <h3>Future Mind — ten characteristics</h3>
          <div className="characteristic-grid">
            {futureMindCharacteristics.map(([name, description], index) => (
              <article className="info-card" key={name}>
                <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
                <h4>{name}</h4>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <div className="side-by-side future-dimensions">
            <div className="text">
              <h3>Future Industry</h3>
              <p>Future industries will increasingly operate in environments influenced by technology, automation, artificial intelligence, digital connectivity, environmental pressures and changing market expectations.</p>
              <ul>
                {futureIndustryCharacteristics.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div className="text">
              <h3>Future Employers</h3>
              <p>Future-ready employers need organisational environments that enable people to develop and apply their capabilities.</p>
              <ul>
                {futureEmployerCharacteristics.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
          <h3>Identifying the capability gap</h3>
          <p>
            Once future characteristics are identified, the next task is to
            examine the difference between present conditions and the desired
            future status. This can be considered at individual, institutional
            and organisational levels to establish development priorities.
          </p>
        </section>

        {/* SECTION 5 — SIX THINKING FUNCTIONALITIES */}
        <section className="section part-brain" id="thinking-functionalities" ref={setSectionRef(4)}>
          <div className="section-heading">
            <span className="section-kicker">SECTION 05 · BRAIN-INFORMED THINKING</span>
            <h2>THE SIX THINKING FUNCTIONALITIES</h2>
          </div>
          <p>
            The brain is a highly interconnected biological system. For
            educational purposes, PRO-CAPA CYCLE organises six important
            thinking activities into an accessible functional sequence.
          </p>
          <div className="function-grid">
            {thinkingFunctions.map((item, index) => (
              <article className="function-card" key={item.name}>
                <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.name}</h3>
                <h4>{item.unit}</h4>
                <p><strong>Educational meaning:</strong> {item.meaning}</p>
                <p><strong>Contribution:</strong> {item.contribution}</p>
              </article>
            ))}
          </div>
          <h3>Three interacting brain networks</h3>
          <div className="network-grid">
            <article className="info-card">
              <h4>Default Mode Network (DMN)</h4>
              <p>Associated with internally directed thinking, self-reflection, aspects of memory-related processing, imagining possibilities and considering the future.</p>
            </article>
            <article className="info-card">
              <h4>Executive Control Network (ECN)</h4>
              <p>Associated with goal-directed attention, working memory, planning, reasoning and cognitive control.</p>
            </article>
            <article className="info-card">
              <h4>Salience Network (SN)</h4>
              <p>Associated with identifying relevant or important information and coordinating shifts between internally directed thought and goal-directed attention.</p>
            </article>
          </div>
          <p className="note-text">
            The six functionalities are educational categories, not six
            independent anatomical processes. They can overlap, interact and
            occur in different sequences. The three brain networks also interact
            dynamically and do not correspond one-to-one with the six units.
          </p>
        </section>

        {/* SECTION 6 — SIX-UNIT BRAIN MODEL */}
        <section className="section alt part-brain" id="six-unit-model" ref={setSectionRef(5)}>
          <div className="section-heading">
            <span className="section-kicker">SECTION 06 · EDUCATIONAL MODEL</span>
            <h2>THE SIX-UNIT BRAIN MODEL</h2>
          </div>
          <p>
            The Six-Unit Brain Model translates the six educational
            functionalities into six familiar units. It provides a common
            language through which participants can discuss, practise and
            reflect on their thinking processes.
          </p>
          <div className="model-grid">
            {thinkingFunctions.map((item, index) => (
              <article className="model-card" key={item.unit}>
                <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.unit}</h3>
                <p className="model-function">{item.name}</p>
                <p>{item.meaning}</p>
              </article>
            ))}
          </div>
          <div className="side-by-side">
            <div className="text">
              <h3>Educational value</h3>
              <ul>
                <li>Students can discuss how they approach learning activities.</li>
                <li>Teachers can explain different aspects of thinking.</li>
                <li>Trainers can design activities targeting particular capabilities.</li>
                <li>Employees can examine their approaches to workplace challenges.</li>
                <li>Managers can support employee development and organisational learning.</li>
              </ul>
            </div>
            <div className="image-box">
              <img
                src={organic}
                alt="Practical learning and applied development"
                ref={(el) => setImageRef(el, 1)}
                className="hover-parallax shadow-lift"
              />
            </div>
          </div>
          <p className="note-text">
            The six units are conceptual educational representations. They are
            not proposed as six anatomically separate brain structures and do
            not replace neuroscience.
          </p>
        </section>

                {/* SECTION 7 — BEYOND THE ANSWER */}
        <section className="section part-development" id="beyond-the-answer" ref={setSectionRef(6)}>
          <div className="section-heading">
            <span className="section-kicker">SECTION 07 · PROCESS-ORIENTED LEARNING</span>
            <h2>BEYOND-THE-ANSWER LEARNING</h2>
          </div>
          <p className="lead-text">
            Do not evaluate an individual only by the answer provided. Explore
            how the individual arrived at that answer and identify opportunities
            to develop the thinking capabilities involved.
          </p>
          <p>
            A correct answer may result from investigation and evaluation of
            alternatives, or from recalling a memorised response without
            understanding the situation. An incorrect answer may also arise
            from different circumstances, including insufficient observation,
            limited relevant knowledge, difficulty generating alternatives or
            inadequate evaluation.
          </p>
          <h3>Illustrative example — Why does a water tank overflow?</h3>
          <div className="example-grid">
            <article className="info-card">
              <h4>Response A</h4>
              <p>“The water level is too high.”</p>
              <p className="note-text">What was observed? Which details were noticed?</p>
            </article>
            <article className="info-card">
              <h4>Response B</h4>
              <p>“The inlet valve may not be stopping the water supply.”</p>
              <p className="note-text">What knowledge or previous experience was recalled?</p>
            </article>
            <article className="info-card">
              <h4>Response C</h4>
              <p>“The level-control mechanism and changing inflow conditions should be investigated.”</p>
              <p className="note-text">What possible explanations were developed and evaluated?</p>
            </article>
          </div>
          <p>
            The trainer can explore how each participant observed the situation,
            recalled relevant knowledge, generated explanations, developed
            ideas, evaluated evidence and proposed action. The purpose is not
            to rank participants, but to understand possible development needs.
          </p>
          <p>
            The final answer alone does not necessarily reveal the thinking
            process used to reach it. Exploring that process creates an
            opportunity for more meaningful learning and targeted development.
          </p>
        </section>

        {/* SECTION 8 — TARGETED DEVELOPMENT */}
        <section className="section alt part-development" id="targeted-development" ref={setSectionRef(7)}>
          <div className="section-heading">
            <span className="section-kicker">SECTION 08 · DEVELOPMENT NEEDS</span>
            <h2>IDENTIFY NEEDS AND DEVELOP TARGETED EXERCISES</h2>
          </div>
          <p>
            The Beyond-the-Answer approach provides a basis for identifying
            context-specific development opportunities. Exercises can then be
            selected according to the participant's age, experience, discipline
            and institutional requirements.
          </p>
          <div className="development-grid">
            {targetedExamples.map(([area, need, exercise], index) => (
              <article className="info-card" key={area}>
                <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{area}</h3>
                <p><strong>Possible development need:</strong> {need}</p>
                <p><strong>Possible exercise:</strong> {exercise}</p>
              </article>
            ))}
          </div>
          <h3>Practical simulation activities</h3>
          <div className="side-by-side">
            <div className="text">
              <ul>
                <li><strong>OBSERVE:</strong> Examine unfamiliar objects, situations and processes; identify relevant details.</li>
                <li><strong>RECALL:</strong> Retrieve previous knowledge, facts and experience relevant to a new challenge.</li>
                <li><strong>GENERATE:</strong> Brainstorm alternative explanations, solutions and possible applications.</li>
                <li><strong>DEVELOP:</strong> Convert ideas into diagrams, designs, prototypes or practical steps.</li>
                <li><strong>EVALUATE:</strong> Compare alternatives, examine evidence and identify assumptions and weaknesses.</li>
                <li><strong>ACT:</strong> Implement, test and demonstrate a proposed solution.</li>
              </ul>
            </div>
            <div className="image-box">
              <img
                src={coir}
                alt="Practical production and problem-solving activity"
                ref={(el) => setImageRef(el, 2)}
                className="hover-parallax shadow-lift"
              />
            </div>
          </div>
        </section>

        {/* SECTION 9 — EIGHT-STAGE PRO-CAPA */}
        <section className="section part-application" id="pro-capa-methodology" ref={setSectionRef(8)}>
          <div className="section-heading">
            <span className="section-kicker">SECTION 09 · PRACTICAL APPLICATION METHODOLOGY</span>
            <h2>PRO-CAPA™ — THE EIGHT-STAGE METHODOLOGY</h2>
          </div>
          <p className="lead-text">
            Professional Corrective Action &amp; Performance Advancement
          </p>
          <p>
            The final stage of the nine-stage PRO-CAPA CYCLE applies the
            eight-stage PRO-CAPA™ methodology to convert developed thinking
            capabilities into practical achievements. It provides an adaptable
            way to understand problems, investigate conditions, identify
            underlying causes, implement corrective actions, measure results
            and advance performance.
          </p>
          <div className="stage-grid capa-grid">
            {capaStages.map(([number, title, description, outcome]) => (
              <article className="stage-card capa-card" key={number}>
                <span className="stage-number">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <p className="stage-outcome"><strong>Outcome:</strong> {outcome}</p>
              </article>
            ))}
          </div>
          <h3>Practical thinking tools</h3>
          <ul>
            <li>Problem identification — clearly define what needs attention.</li>
            <li>Observation and evidence — separate facts from assumptions.</li>
            <li>Problem analysis — examine the situation systematically.</li>
            <li>Root cause analysis — identify why the problem is occurring.</li>
            <li>Corrective action planning — decide what should be done.</li>
            <li>Implementation planning — convert decisions into action.</li>
            <li>Performance measurement — determine whether the action worked.</li>
            <li>Verification and improvement — sustain and advance the result.</li>
          </ul>
          <p>
            Individuals can use the methodology to understand personal and
            professional challenges, identify development needs, investigate
            difficulties, implement improvement strategies and measure progress.
            Organisations can apply it to operational problems, products,
            services, quality-related issues, employee performance and innovation.
            Inventors and entrepreneurs can use it to investigate unmet needs,
            develop concepts, improve prototypes and advance innovations.
          </p>
          <p className="note-text">
            PRO-CAPA™ is intended to complement established quality-management
            and continual-improvement practices rather than replace applicable
            technical or management-system requirements.
          </p>
        </section>

        {/* SECTION 10 — APPLICATIONS */}
        <section className="section alt part-application" id="applications" ref={setSectionRef(9)}>
          <div className="section-heading">
            <span className="section-kicker">SECTION 10 · APPLICATIONS</span>
            <h2>APPLICATIONS AND BENEFICIARIES</h2>
          </div>
          <p>
            The framework is designed to be adaptable across educational,
            professional, industrial and institutional environments. Activities
            can be adjusted to the requirements and experience of each group.
          </p>
          <div className="beneficiary-grid">
            {beneficiaries.map(([name, description], index) => (
              <article className="info-card" key={name}>
                <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{name}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <h3>Four professional pathways</h3>
          <div className="beneficiary-grid">
            <article className="info-card">
              <h3>SME Owner</h3>
              <p>Improve business performance and solve operational bottlenecks.</p>
            </article>
            <article className="info-card">
              <h3>Executive / Leader</h3>
              <p>Improve decisions, leadership and organisational performance.</p>
            </article>
            <article className="info-card">
              <h3>Industrial Worker</h3>
              <p>Solve workplace problems systematically and contribute to continuous improvement.</p>
            </article>
            <article className="info-card">
              <h3>Shop / Self-employed Professional</h3>
              <p>Improve daily operations, productivity and income-generating activities.</p>
            </article>
          </div>
          <h3>What makes the framework distinctive?</h3>
          <ul>
            <li>It connects future requirements with human capability development.</li>
            <li>It uses an accessible educational interpretation of six interconnected thinking functionalities.</li>
            <li>It includes practical simulations rather than relying on theoretical explanation alone.</li>
            <li>It investigates the thinking processes behind answers and decisions.</li>
            <li>It links identified development needs with targeted exercises.</li>
            <li>It connects thinking development with practical problem-solving and performance advancement.</li>
          </ul>
        </section>

        {/* SECTION 11 — SLIC PILOT */}
        <section className="section part-application" id="slic-pilot" ref={setSectionRef(10)}>
          <div className="section-heading">
            <span className="section-kicker">SECTION 11 · PROPOSED INSTITUTIONAL COLLABORATION</span>
            <h2>PROPOSED PILOT COLLABORATION WITH SLIC</h2>
          </div>
          <p>
            The Sri Lanka Inventors Commission provides a relevant institutional
            environment for introducing the framework, particularly in relation
            to invention, creativity, entrepreneurship and innovation. A pilot
            programme could allow the Commission and participating stakeholders
            to examine its practical applicability.
          </p>
          <h3>Proposed pilot objectives</h3>
          <ol>
            <li>Introduce the complete PRO-CAPA CYCLE framework.</li>
            <li>Demonstrate the Six-Unit Brain Model.</li>
            <li>Conduct practical simulations of the six functionalities.</li>
            <li>Demonstrate the Beyond-the-Answer Learning Approach.</li>
            <li>Identify participant development opportunities.</li>
            <li>Conduct targeted practical exercises.</li>
            <li>Apply PRO-CAPA™ to an actual problem or innovation challenge.</li>
            <li>Collect evidence and feedback to refine the programme.</li>
          </ol>
          <h3>Suggested participant groups</h3>
          <ul>
            <li>Inventors and innovators</li>
            <li>University students</li>
            <li>Technical and vocational students</li>
            <li>Entrepreneurs and young professionals</li>
            <li>Industry representatives and institutional personnel</li>
          </ul>
          <h3>Proposed pilot outputs</h3>
          <ul>
            <li>A documented training programme and practical teaching materials.</li>
            <li>A Six-Unit Brain Model demonstration package.</li>
            <li>A Beyond-the-Answer assessment guide.</li>
            <li>Targeted developmental exercises and participant development profiles.</li>
            <li>A PRO-CAPA™ practical application case study.</li>
            <li>An evaluation report and recommendations for further implementation.</li>
          </ul>
          <p className="note-text">
            This is a proposal for discussion, practical demonstration and
            evaluation. It should not be interpreted as an approved or
            established SLIC programme.
          </p>
        </section>

        {/* SECTION 12 — MONITORING AND EVALUATION */}
        <section className="section alt part-application" id="monitoring-evaluation" ref={setSectionRef(11)}>
          <div className="section-heading">
            <span className="section-kicker">SECTION 12 · EVIDENCE AND LEARNING</span>
            <h2>MONITORING, EVALUATION AND FUTURE DEVELOPMENT</h2>
          </div>
          <p>
            Implementation should be accompanied by an appropriate monitoring
            and evaluation approach to examine learning outcomes, practical task
            performance and longer-term transfer to real-life situations.
          </p>
          <div className="evaluation-grid">
            {evaluationIndicators.map(([area, indicator]) => (
              <article className="info-card" key={area}>
                <h3>{area}</h3>
                <p>{indicator}</p>
              </article>
            ))}
          </div>
          <h3>Possible evaluation methods</h3>
          <ul>
            <li>Initial and follow-up practical assessments.</li>
            <li>Observation of task performance.</li>
            <li>Participant explanations of their thinking processes.</li>
            <li>Assessment of problem identification and idea development.</li>
            <li>Review of evidence-based evaluation and implementation.</li>
            <li>Participant feedback and application to unfamiliar challenges.</li>
          </ul>
          <p className="note-text">
            Assessment instruments should be developed and validated as part
            of a pilot. Improvement in an individual exercise should not
            automatically be interpreted as general improvement in intelligence
            or neurological function.
          </p>
        </section>

                {/* SECTION 13 — DEVELOPER */}
        <section className="section part-engagement" id="about-developer" ref={setSectionRef(12)}>
          <div className="section-heading">
            <span className="section-kicker">SECTION 13 · DEVELOPER</span>
            <h2>ABOUT THE DEVELOPER</h2>
          </div>

          <div className="side-by-side">
            <div className="text">
              <h3>Chandima Gunasena</h3>
              <p>
                Developer of PRO-CAPA CYCLE and the Future Mind Framework.
                Chandima Gunasena's academic and professional background
                combines agriculture, integrated water resource management,
                green technology, systems thinking and solution architecture.
              </p>
              <ul>
                <li>BSc in Agriculture — University of Peradeniya (1992).</li>
                <li>MPhil in Integrated Water Resource Management — University of Peradeniya (2004).</li>
                <li>MSc in Green Technology — University of Ruhuna (2014).</li>
              </ul>
              <p>
                His work includes the development of brain-informed learning
                approaches, structured problem-solving methodologies,
                professional capability development and practical innovation.
              </p>
              <p>
                The PRO-CAPA CYCLE framework brings these interests together
                in an integrated approach to future-ready human capability,
                innovation and performance advancement.
              </p>
              <a
                href="https://drive.google.com/file/d/1CvlXFm3ktMUqMDGrPen7SOY-UU91ry0I/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="amazon-button"
              >
                View My Curriculum Vitae
              </a>
            </div>

            <div className="image-box">
              <img
                src={nursery7}
                alt="Professional and practical development activity"
                ref={(el) => setImageRef(el, 3)}
                className="hover-parallax shadow-lift"
              />
            </div>
          </div>
        </section>

        {/* SECTION 14 — PUBLICATIONS AND RESOURCES */}
        <section className="section alt part-engagement" id="publications" ref={setSectionRef(13)}>
          <div className="section-heading">
            <span className="section-kicker">SECTION 14 · PUBLICATIONS AND RESOURCES</span>
            <h2>BOOKS AND PUBLICATIONS</h2>
          </div>

          <p>
            These books provide additional reading for participants who wish to
            explore creative thinking, structured problem solving, environmental
            data, greenhouse gas monitoring, workforce development and practical
            industrial improvement beyond the workshop.
          </p>

          <div className="text">
            <h2>BOOKS BY CHANDIMA GUNASENA</h2>

            {/* BOOK 1 */}
            <div className="book-card">
              <h3>Curiosity Builds a Creative Mind</h3>

              <p>
                <strong>Brain-Informed Innovation Framework</strong>
              </p>

              <p>
                <em>Curiosity Builds a Creative Mind</em> introduces a
                brain-informed approach to developing curiosity, creativity,
                structured thinking, systems thinking and innovation.
              </p>

              <p>
                The book explores how curiosity can lead to observation,
                questioning, creative thinking and practical innovation. It
                provides a foundation for developing a mindset capable of
                understanding complex challenges and creating meaningful
                solutions.
              </p>

              <p>
                <strong>Key themes:</strong>
                <br />
                Curiosity • Creative Thinking • Brain-Informed Learning •
                Systems Thinking • Innovation • Sustainability
              </p>

              <a
                href="https://www.amazon.com/dp/B0H73QWYBL"
                target="_blank"
                rel="noopener noreferrer"
                className="amazon-button"
              >
                Buy on Amazon
              </a>
            </div>

            {/* BOOK 2 */}
            <div className="book-card">
              <h3>From MRV to ISO Readiness</h3>

              <p>
                <strong>
                  A Simple Factory Manager’s Guide to Environmental Data,
                  GHG Monitoring and Certification Preparation
                </strong>
              </p>

              <p>Factories cannot improve what they do not measure.</p>

              <p>
                This book provides a simple and practical pathway for factory
                managers, environmental officers, engineers, accountants,
                production officers, consultants and SME owners who want to
                move from scattered factory records toward a reliable MRV
                system and ISO readiness.
              </p>

              <p>
                MRV means <strong>Monitoring, Reporting and Verification</strong>.
                In simple factory language, this means monitoring what happens
                inside the factory, reporting the information in a useful way,
                and verifying the records so that the data can be trusted.
              </p>

              <p>
                The guide shows how familiar factory records such as
                electricity bills, fuel invoices, water meter readings,
                waste records, production reports and logbooks can be
                converted into environmental data, greenhouse gas evidence
                and management information.
              </p>

              <p>
                <strong>Main pathway:</strong>
                <br />
                Measure → Report → Verify → Improve → Prepare for ISO
              </p>

              <p>
                The book covers practical approaches to factory-level MRV,
                environmental and GHG data sources, Scope 1 and Scope 2
                emissions, Scope 3 concepts, evidence systems, ISO 14001
                readiness and ISO 14064-1 GHG inventory preparation.
              </p>

              <p>
                It is particularly useful for small and medium factories
                that may not have large sustainability teams, expensive
                software or full-time consultants.
              </p>

              <p>
                <strong>Key themes:</strong>
                <br />
                MRV • Environmental Data • GHG Monitoring • Scope 1 &amp; 2 •
                Scope 3 • Evidence Management • ISO 14001 Readiness •
                ISO 14064-1 • Continuous Improvement
              </p>

              <a
                href="https://www.amazon.com/dp/B0H8MPBCTP"
                target="_blank"
                rel="noopener noreferrer"
                className="amazon-button"
              >
                Buy on Amazon
              </a>
            </div>

            {/* BOOK 3 */}
            <div className="book-card">
              <h3>
                PRO-CAPA™ — Professional Corrective Action &amp; Performance
                Advancement
              </h3>

              <p>
                <strong>Volume I | Brain-Informed Structured Thinking</strong>
              </p>

              <p>
                <em>
                  PRO-CAPA™ — Professional Corrective Action &amp; Performance
                  Advancement
                </em> introduces a structured approach to understanding
                professional problems, identifying their root causes,
                implementing corrective actions and advancing performance.
              </p>

              <p>
                The book presents a practical methodology that connects
                structured thinking with professional development. It guides
                readers through eight stages: Diagnose, Analyse, Identify
                Root Cause, Correct, Implement, Measure, Verify and Improve.
              </p>

              <p>
                <strong>Key themes:</strong>
                <br />
                Brain-Informed Thinking • Problem Diagnosis • Root Cause
                Analysis • Corrective Action • Implementation • Performance
                Measurement • Verification • Continuous Improvement
              </p>

              <a
                href="https://www.amazon.com/dp/B0HMFVY4R6"
                target="_blank"
                rel="noopener noreferrer"
                className="amazon-button"
              >
                Buy on Amazon
              </a>
            </div>

            {/* BOOK 4 */}
            <div className="book-card">
              <h3>
                PRO-CAPA™ — WORKFORCE: Developing the Future-Ready Workforce
              </h3>

              <p>
                <strong>
                  Volume II | A Brain-Informed Framework for Human Capability
                  Development, Learning, Assessment and Workforce Transformation
                </strong>
              </p>

              <p>
                <em>
                  PRO-CAPA™ Volume II — WORKFORCE: Developing the Future-Ready
                  Workforce
                </em> introduces a brain-informed framework for developing
                human capabilities and preparing individuals and organisations
                for the changing demands of the future workplace.
              </p>

              <p>
                The book explores the connection between thinking, learning,
                application and demonstrated performance. It presents a
                structured approach to human capability development, linking
                the development of individual abilities with workplace
                learning, assessment and workforce transformation.
              </p>

              <p>
                The framework brings together seven interconnected capability
                dimensions: Observe, Think, Create, Learn, Apply, Demonstrate
                and Improve. These dimensions provide a foundation for
                developing a workforce capable of continuous learning,
                practical application, innovation and performance advancement.
              </p>

              <p>
                <strong>Key themes:</strong>
                <br />
                Brain-Informed Learning • Human Capability Development •
                Future-Ready Workforce • Structured Thinking • Creativity •
                Workplace Learning • Competency Assessment • Practical
                Application • Demonstrated Performance • Continuous Improvement
              </p>

              <a
                href="https://www.amazon.com/dp/B0HR4F2K7M"
                target="_blank"
                rel="noopener noreferrer"
                className="amazon-button"
              >
                Buy on Amazon
              </a>
            </div>

            {/* BOOK 5 */}
            <div className="book-card">
              <h3>
                FUTURE MIND: A Teacher's Handbook for Developing Human Thinking
                and Future Capabilities
              </h3>

              <p>
                <strong>
                  A Teacher's Handbook for Developing Human Thinking and
                  Building the Dynamic Future Self
                </strong>
              </p>

              <p>
                <strong>
                  <em>Future Mind</em> introduces a practical educational
                  framework that helps teachers move beyond content delivery
                  towards deliberately developing human thinking through
                  purposeful learning activities.
                </strong>
              </p>

              <p>
                <strong>
                  The handbook addresses a fundamental question in education:
                  Are we preparing learners merely to acquire knowledge, or
                  helping them develop the capacity to think, create and shape
                  their own futures?
                </strong>
              </p>

              <p>
                <strong>
                  At the heart of this handbook is the Six-Function Brain
                  Model: OBSERVE, RECALL, GENERATE, DEVELOP, EVALUATE and ACT.
                </strong>
                These six pedagogical functionalities provide a practical
                structure for designing learning experiences that encourage
                students to notice, remember, question, create, evaluate and
                implement ideas.
              </p>

              <p>
                The framework connects four dimensions of development:
                <strong> Functional Thinking Facilitation, Functional KSA
                Development, Present-Time KSA Packaging and Dynamic
                Future-Self Development.</strong> Together, these dimensions
                connect purposeful learning activities with the development
                of knowledge, skills, attitudes and future capabilities.
              </p>

              <p>
                This handbook provides practical guidance for integrating
                these dimensions into lesson planning, classroom activities,
                technical and vocational education, university teaching
                and professional development.
              </p>

              <p>
                Teachers will discover how to design activities around
                six thinking functionalities, integrate thinking objectives
                with subject learning outcomes, develop and assess Knowledge,
                Skills and Attitudes, encourage personal reflection, and use
                practical teaching matrices, assessment rubrics and learning
                templates.
              </p>

              <p>
                Whether you are a schoolteacher, TVET instructor, university
                lecturer, trainer or educational leader, this handbook offers
                a practical starting point for creating learning experiences
                that develop capable, adaptable and future-oriented individuals.
              </p>

              <p>
                Education should not only prepare learners for the future.
                It should develop their capacity to shape it.
              </p>

              <p>
                <strong>Key themes:</strong>
                <br />
                Future Mind • Brain-Informed Education • Six-Function Brain
                Model • Human Thinking Development • Functional KSA
                Development • Dynamic Future Self • Lesson Planning • TVET
                Education • Competency Development • Learning Assessment •
                Future Capabilities
              </p>

              <a
                href="https://www.amazon.com/dp/B0HSJ71NY2"
                target="_blank"
                rel="noopener noreferrer"
                className="amazon-button"
              >
                Buy on Amazon
              </a>
            </div>

            <p>
              <strong>
                Together, these books reflect complementary dimensions of
                professional development: developing the creative and
                structured mind, strengthening environmental measurement
                and industrial improvement, advancing corrective action,
                and preparing people and organisations for future workforce
                challenges.
              </strong>
            </p>
          </div>
        </section>

        {/* SECTION 15 — WORKSHOPS AND GALLERY */}
        <section className="section part-engagement gallery" id="workshops-gallery" ref={setSectionRef(14)}>
          <div className="section-heading">
            <span className="section-kicker">SECTION 15 · WORKSHOPS AND ACTIVITIES</span>
            <h2>WORKSHOPS AND GALLERY</h2>
          </div>

          <p>
            Practical learning, demonstrations and workshops provide
            opportunities to explore thinking processes, exercise the six
            functionalities and apply structured approaches to real challenges.
          </p>

          <div className="side-by-side workshop-feature">
            <div className="text">
              <h3>Brain-Informed Structured Thinking</h3>
              <p>
                This learning portal accompanies professional development
                activities introducing a practical approach to understanding
                problems, examining evidence, developing ideas, taking
                appropriate action and advancing performance.
              </p>
              <p><strong>Developer and facilitator:</strong> Chandima Gunasena</p>
              <p>
                <strong>Underlying methodology:</strong> PRO-CAPA™ —
                Professional Corrective Action &amp; Performance Advancement
              </p>
            </div>

            <div className="image-box">
              <img
                src={expo}
                alt="Workshop and professional learning"
                ref={(el) => setImageRef(el, 4)}
                className="hover-parallax shadow-lift"
              />
            </div>
          </div>

          {/* Original workshops and institutional engagements */}
          <div className="workshops-conducted">
            <h2>WORKSHOPS CONDUCTED</h2>

            <p>
              I have conducted professional consultancy, creativity
              development and teachers training programmes across government
              institutions, universities, schools and professional organisations.
              These engagements focus on developing structured thinking,
              creativity, problem-solving capabilities and practical application.
            </p>

            <ul>
              <li>
                <strong>AFOLU MRV Consultant</strong> – Ministry of Environment
              </li>
              <li>
                <strong>Creativity Workshop</strong> – Lanka Association of
                Building Services Engineers (LABSE)
              </li>
              <li>
                <strong>Creativity Workshop</strong> – Samudradevi Balika
                Vidyalaya, Nugegoda
              </li>
              <li>
                <strong>Creativity Workshop</strong> – Industry Interaction
                Cell for Computing and Technology (IICFCT), University of Kelaniya
              </li>
              <li>
                <strong>Creativity Workshop</strong> – Gampaha Wickramarachchi
                University of Indigenous Medicine (GWUIM)
              </li>
              <li>
                <strong>Creativity Workshop</strong> – Department of Biosystems
                Technology, Faculty of Technology, University of Sri Jayewardenepura
              </li>
              <li>
                <strong>Creativity Workshop</strong> – Department of Mechanical
                Engineering, Faculty of Engineering, Open University of Sri Lanka
              </li>
              <li>
                <strong>Creativity Workshop</strong> – Vocational Training
                Authority of Sri Lanka
              </li>
              <li>
                <strong>Teachers Training Workshop</strong> – Ceylon Campus
              </li>
              <li>
                <strong>Creativity Workshop</strong> – Technical College Ambilipitiya
              </li>
            </ul>

            <p>
              These engagements reflect the practical application of creativity
              development and structured-thinking approaches in educational,
              professional and institutional environments.
            </p>
          </div>

          {/* Original six training and development programmes */}
          <div className="programs-section">
            <div className="programs-heading">
              <h2>PRO-CAPA™ Training and Development Programmes</h2>
              <p>
                Six structured programmes designed to develop curiosity,
                creative thinking, professional capabilities and future-ready
                workforce skills through learning and practical application.
              </p>
            </div>

            <div className="programs-grid">
              <article className="program-card">
                <span className="program-number">01</span>
                <h3>Improve Creativity</h3>
                <h4>Common Workshop</h4>
                <p>
                  Develop curiosity, creative thinking and the ability to generate
                  original ideas and practical solutions.
                </p>
              </article>

              <article className="program-card">
                <span className="program-number">02</span>
                <h3>A Future Pathway for Success</h3>
                <h4>School Workshop</h4>
                <p>
                  Help students develop future-ready thinking, explore possibilities
                  and make thoughtful decisions about future opportunities.
                </p>
              </article>

              <article className="program-card">
                <span className="program-number">03</span>
                <h3>Teacher Training for Future Minds</h3>
                <h4>Workshop</h4>
                <p>
                  Introduce educators to Future Mind characteristics and practical
                  approaches for facilitating thinking and learning.
                </p>
              </article>

              <article className="program-card">
                <span className="program-number">04</span>
                <h3>Future Mind</h3>
                <h4>Certificate Course for Teachers</h4>
                <p>
                  Develop teachers’ understanding and application of future-ready
                  human capabilities through structured learning and practice.
                </p>
              </article>

              <article className="program-card">
                <span className="program-number">05</span>
                <h3>Future Industry</h3>
                <h4>Workshop</h4>
                <p>
                  Explore changing industry characteristics, employer expectations
                  and the workforce capabilities needed for the future.
                </p>
              </article>

              <article className="program-card">
                <span className="program-number">06</span>
                <h3>Future Industry</h3>
                <h4>Certificate Course</h4>
                <p>
                  Examine future industry requirements and apply structured
                  approaches to workforce capability assessment and development.
                </p>
              </article>
            </div>
          </div>

          <h3>Gallery</h3>
          <p>Select an image to view it at a larger size.</p>

          <div className="image-grid">
            {nurseryImages.map((src, index) => (
              <button
                type="button"
                key={src}
                className="gallery-image-button"
                onClick={() => openLightbox(src)}
                aria-label={`Enlarge gallery image ${index + 1}`}
              >
                <img
                  src={src}
                  alt={`Workshop and activity gallery image ${index + 1}`}
                  ref={(el) => setImageRef(el, index + 5)}
                  className="hover-parallax shadow-lift"
                />
              </button>
            ))}
          </div>
        </section>

        {/* SECTION 16 — CONTACT */}
        <section className="section alt part-engagement" id="contact-collaboration" ref={setSectionRef(15)}>
          <div className="section-heading">
            <span className="section-kicker">SECTION 16 · CONTACT AND COLLABORATION</span>
            <h2>CONTACT AND COLLABORATION</h2>
          </div>

          <p>
            PRO-CAPA CYCLE is intended for further discussion, practical
            demonstration, evaluation and collaboration with educational
            institutions, professional organisations, industries, inventors
            and entrepreneurs.
          </p>

          <p>For learning resources and related information, visit:</p>

          <p>
            <a
              href="https://solutionswaterminds.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Solutions WaterMinds
            </a>
          </p>

          <p>
            Potential collaboration may include introductory presentations,
            practical demonstrations, institutional pilots, training
            activities and further development of the framework.
          </p>

          <div className="footer-contact contact-details">
            <h3>Chandima Gunasena</h3>

            <p>
              <strong>Phone:</strong>{" "}
              <a href="tel:+94777181928">0777181928</a>
              {" / "}
              <a href="tel:+94716287419">0716287419</a>
            </p>

            <p>
              <strong>Email:</strong>{" "}
              <a href="mailto:swmv810@gmail.com">swmv810@gmail.com</a>
            </p>

            <p>
              <strong>LinkedIn:</strong>{" "}
              <a
                href="https://www.linkedin.com/in/chandima-gunasena/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Chandima Gunasena
              </a>
            </p>

            <p>
              <strong>YouTube:</strong>{" "}
              <a
                href="https://www.youtube.com/@curiknow810"
                target="_blank"
                rel="noopener noreferrer"
              >
                CuriKnow
              </a>
            </p>

            <p>
              <strong>Facebook:</strong>{" "}
              <a
                href="https://www.facebook.com/curiknow"
                target="_blank"
                rel="noopener noreferrer"
              >
                CuriKnow
              </a>
            </p>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} PRO-CAPA CYCLE — A Brain-Informed
          Framework for Future-Ready Human Capability, Innovation and
          Performance Advancement.
        </p>

        <p>
          Understand the brain. Develop the mind. Challenge assumptions.
          Create possibilities. Advance performance.
        </p>
      </footer>

      {/* GALLERY LIGHTBOX */}
      <div
        className={`lightbox-overlay ${lightboxImage ? "active" : ""}`}
        onClick={() => setLightboxImage(null)}
        role="presentation"
        aria-hidden={!lightboxImage}
      >
        {lightboxImage && (
          <img
            src={lightboxImage}
            alt="Enlarged workshop gallery"
            onClick={(event) => event.stopPropagation()}
          />
        )}
      </div>
    </div>
  );
}