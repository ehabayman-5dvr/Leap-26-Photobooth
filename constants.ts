import { CareerData, CareerId, EraData } from './types';

export const CAREERS: CareerData[] = [
  {
    id: CareerId.AI,
    name: 'Artificial Intelligence',
    description: 'Step into a visionary AI Innovation Lab developing intelligent systems, neural networks, and autonomous robotics.',
    promptInstructions: `Transform the reference photograph into an ultra-realistic, premium commercial photograph of the subject(s) as successful, visionary Artificial Intelligence professionals working in a futuristic AI innovation center.

{{SUBJECT_DESCRIPTION}}

ENVIRONMENT & SCENERY:
- Setting: State-of-the-art AI Research & Innovation Center featuring modern architectural lines, frosted glass surfaces, and intelligent clean infrastructure.
- Interactive Displays: Large wall-mounted and transparent glass panels displaying abstract neural network graphs, computer vision telemetry, and machine-learning system architectures (strictly graphical visualizations, no readable text or fake logos).
- Subtle Holograms: Semi-transparent 3D floating visual models of neural network clusters and robotic AI kinematics floating near workspace stations (subtle and photorealistic, not obscuring any faces).
- Projection Mapping: Ambient mathematical data streams and neural pathways subtly projected onto architectural walls and clean floors.
- Believable Gadgets: Subjects naturally equipped with diverse, non-identical professional gear such as sleek AR smart glasses, smart rings, temple-mounted audio assistants, or compact AI diagnostic controllers.

LIGHTING & INTEGRATION:
- Sophisticated ambient lighting with balanced cool daylight and warm architectural accents.
- Subtle, physically plausible directional light reflections from screens and holograms cast gently onto clothing and surroundings.
- Maintain accurate, natural human skin tones with zero artificial facial glow.

STYLE & QUALITY SPECIFICATIONS:
- Aspect Ratio: 2:3 vertical portrait orientation.
- Hyper-realistic, high-end commercial photography style (8K ultra-detailed, HDR, sharp focus, natural depth of field).
- Physically natural anatomy (accurate hands, 5 fingers per hand, correct proportions).
- Aspirational and believable near-future realism; avoid sci-fi fantasy, cyborg elements, or glowing superhero suits.`
  },
  {
    id: CareerId.DATA_SCIENCE,
    name: 'Data Science',
    description: 'Pioneer predictive algorithms and large-scale data modeling in an advanced predictive intelligence center.',
    promptInstructions: `Transform the reference photograph into an ultra-realistic, premium commercial photograph of the subject(s) as accomplished Data Science leaders working in an advanced predictive intelligence laboratory.

{{SUBJECT_DESCRIPTION}}

ENVIRONMENT & SCENERY:
- Setting: Futuristic Data Science & Algorithm Lab featuring elegant curved workstations, acoustic architectural panels, and sleek collaborative tech hubs.
- Interactive Displays: Edge-to-edge transparent digital screens displaying complex multidimensional data distributions, statistical correlation manifolds, and predictive modeling graphs (strictly visual data charts, no readable text or fake logos).
- Subtle Holograms: Floating 3D geometric data clusters and predictive probability surfaces hovering above collaborative work surfaces without obscuring any faces.
- Projection Mapping: Fluid digital data ribbons and statistical vectors subtly illuminating feature walls.
- Believable Gadgets: Distinct professional equipment among subjects, such as an ultra-thin transparent analytics tablet, digital data stylus, smart biometric ring, or lightweight smart glasses.

LIGHTING & INTEGRATION:
- Clean studio-quality environmental illumination mixed with soft cyan and golden architectural accent lighting.
- Natural, physically accurate reflections on surfaces and clothing corresponding to nearby digital displays.
- Natural human skin textures and tones preserved with photorealistic fidelity.

STYLE & QUALITY SPECIFICATIONS:
- Aspect Ratio: 2:3 vertical portrait orientation.
- Premium commercial technology portrait (8K ultra-detailed, HDR, crisp optical focus, authentic textures).
- Flawless human anatomy (natural hands, proper fingers, believable standing postures).
- Realistic near-future aesthetic; avoid exaggerated sci-fi props, cyborg implants, or fantasy tropes.`
  },
  {
    id: CareerId.CYBERSECURITY,
    name: 'Cybersecurity',
    description: 'Defend critical infrastructure and digital frontiers in a futuristic Cyber Defense Operations Center.',
    promptInstructions: `Transform the reference photograph into an ultra-realistic, premium commercial photograph of the subject(s) as elite Cybersecurity professionals in a state-of-the-art Cyber Defense Operations Center (SOC).

{{SUBJECT_DESCRIPTION}}

ENVIRONMENT & SCENERY:
- Setting: High-security futuristic Cybersecurity Command Center with dark matte finishes, integrated glowing status light strips, and multi-tier command consoles.
- Interactive Displays: Massive situational awareness wall displays and curved consoles displaying encrypted network streams, topological threat detection matrices, and secure perimeter visualizations (purely graphical cyber telemetry, no readable text or fake logos).
- Subtle Holograms: Semi-transparent 3D digital security shields and encrypted topological mesh structures floating near workstations.
- Projection Mapping: Geometric defensive node patterns and encrypted digital pathways mapped onto architectural walls.
- Believable Gadgets: Diverse high-tech security tools such as biometric authentication tokens, encrypted smart communication earpieces, diagnostic cyber tablets, or smart security badges.

LIGHTING & INTEGRATION:
- Moody, high-contrast cinematic lighting with deep blues, subtle amber security accents, and soft overhead key lights.
- Believable screen reflections and ambient bounce lighting naturally cast across the subjects' attire.
- Preserved natural skin tones and facial textures without neon facial wash.

STYLE & QUALITY SPECIFICATIONS:
- Aspect Ratio: 2:3 vertical portrait orientation.
- Editorial technology photography (8K ultra-detailed, HDR, sharp focus, natural depth of field).
- Anatomically accurate hands and postures with dignified professional presence.
- Believable near-future technology; avoid military armor, fantasy costumes, or glowing cyborg bodies.`
  },
  {
    id: CareerId.DATA_ANALYSIS,
    name: 'Data Analysis',
    description: 'Uncover transformative insights and operational metrics in a high-tech analytics command facility.',
    promptInstructions: `Transform the reference photograph into an ultra-realistic, premium commercial photograph of the subject(s) as expert Data Analysts working inside a modern analytics intelligence center.

{{SUBJECT_DESCRIPTION}}

ENVIRONMENT & SCENERY:
- Setting: High-tech Business Analytics Hub with ergonomic modern furniture, luminous ceiling panels, and sleek glass partitions.
- Interactive Displays: Dynamic interactive glass dashboards displaying real-time KPI trend lines, comparative bar charts, geographical heat maps, and operational efficiency gauges (strictly visual metrics, no readable text or fake logos).
- Subtle Holograms: Delicate 3D interactive bar charts, funnel graphs, and data relationship trees floating above central meeting consoles.
- Projection Mapping: Subtle analytical trend lines and gradient data contours illuminating feature walls.
- Believable Gadgets: Varied personal tech tools including an interactive analytics tablet, smart stylus, sleek smartwatch, or lightweight smart eyewear.

LIGHTING & INTEGRATION:
- Warm, bright, and inviting contemporary office lighting with balanced ambient luminescence.
- Subtle soft light reflections from analytics screens falling naturally across subjects' clothing and surroundings.
- Preserved lifelike skin tones, true facial features, and authentic textures.

STYLE & QUALITY SPECIFICATIONS:
- Aspect Ratio: 2:3 vertical portrait orientation.
- High-end corporate technology photography (8K ultra-detailed, HDR, sharp focus, beautiful bokeh).
- Natural anatomical proportions, realistic hands, and relaxed confident standing postures.
- Grounded in realistic near-future technology; avoid fictional sci-fi uniforms or cartoon effects.`
  },
  {
    id: CareerId.IT,
    name: 'Information Technology',
    description: 'Architect next-generation cloud networks and intelligent infrastructure systems.',
    promptInstructions: `Transform the reference photograph into an ultra-realistic, premium commercial photograph of the subject(s) as leading Information Technology (IT) & Cloud Infrastructure specialists in an advanced enterprise data facility.

{{SUBJECT_DESCRIPTION}}

ENVIRONMENT & SCENERY:
- Setting: Next-generation Enterprise Cloud Infrastructure Center featuring glass-encased server arrays, illuminated cable channels, and sleek modern diagnostic pods.
- Interactive Displays: Transparent monitoring panels illustrating distributed cloud architecture nodes, server telemetry, bandwidth throughput, and automated system health matrices (strictly graphical, no readable text or fake logos).
- Subtle Holograms: 3D modular cloud infrastructure models and floating system topology schematics hovering near control stations.
- Projection Mapping: Flowing network grid lines and server connectivity maps projected across polished floors and accent walls.
- Believable Gadgets: Practical IT diagnostics gear like smart infrastructure scanners, digital enterprise tablets, smart badge monitors, or wearable IT system controllers.

LIGHTING & INTEGRATION:
- Modern technological lighting with crisp cool white LEDs and subtle emerald/cyan server indicators.
- Realistic diffuse lighting and authentic environmental reflections cast onto the subjects' clothing.
- True-to-life skin tones and natural facial textures preserved with high fidelity.

STYLE & QUALITY SPECIFICATIONS:
- Aspect Ratio: 2:3 vertical portrait orientation.
- Professional commercial tech photography (8K ultra-detailed, HDR, tack-sharp subject focus).
- Physically natural anatomy (proper fingers, realistic joints, authentic stances).
- Believable near-future realism; avoid sci-fi power suits, cyborg attachments, or fantasy elements.`
  },
  {
    id: CareerId.SOFTWARE_DEVELOPMENT,
    name: 'Software Development',
    description: 'Build next-generation digital platforms and scalable architectures in an innovation engineering hub.',
    promptInstructions: `Transform the reference photograph into an ultra-realistic, premium commercial photograph of the subject(s) as visionary Software Engineers and Architects in a cutting-edge software development innovation center.

{{SUBJECT_DESCRIPTION}}

ENVIRONMENT & SCENERY:
- Setting: Sleek, vibrant Software Engineering Campus featuring open collaborative spaces, acoustic wooden accents, and floating modular glass desks.
- Interactive Displays: Multi-screen panoramic curved monitors and floating glass panels displaying abstract software architectures, microservice graphs, deployment pipeline flows, and component dependency maps (purely graphical visualizations, no readable text or fake logos).
- Subtle Holograms: Semi-transparent 3D modular code architecture cubes and interconnected API logic flows hovering gracefully near work surfaces.
- Projection Mapping: Abstract geometric software flowcharts and algorithm pathways projected onto modern architectural walls.
- Believable Gadgets: Distinct gadgets among subjects, such as developer smart glasses, gesture-control smart ring, slim developer tablet, or wireless AI audio earbuds.

LIGHTING & INTEGRATION:
- Modern ambient office lighting accented by warm architectural downlights and subtle monitor glows.
- Physically plausible light bounce onto subjects' attire, harmonizing with the surrounding digital interfaces.
- Completely authentic skin tones, natural textures, and accurate facial expressions.

STYLE & QUALITY SPECIFICATIONS:
- Aspect Ratio: 2:3 vertical portrait orientation.
- Crisp editorial portrait photography (8K ultra-detailed, HDR, shallow depth of field, sharp subject focus).
- Perfect human anatomy (accurate fingers, natural hands, confident standing poses).
- Believable near-future engineering environment; no cyberpunk costumes, robotic limbs, or exaggerated fantasy tropes.`
  },
  {
    id: CareerId.ERP,
    name: 'Enterprise Resource Planning',
    description: 'Orchestrate global enterprise workflows, supply chains, and digital operations.',
    promptInstructions: `Transform the reference photograph into an ultra-realistic, premium commercial photograph of the subject(s) as leading Enterprise Resource Planning (ERP) directors and digital transformation leaders in an enterprise operations hub.

{{SUBJECT_DESCRIPTION}}

ENVIRONMENT & SCENERY:
- Setting: High-level Global Operations & Enterprise Management Center with expansive glass walls, refined executive architecture, and collaborative decision pods.
- Interactive Displays: Floor-to-ceiling interactive digital boards displaying global supply chain flows, resource allocation matrices, automated logistics flows, and financial pipeline models (strictly graphical charts and workflows, no readable text or fake logos).
- Subtle Holograms: Interactive 3D globe showing logistics pathways, interconnected supply chain node webs, and enterprise resource flow models.
- Projection Mapping: Interconnected enterprise workflow pathways and data matrices projected across architectural panels.
- Believable Gadgets: Elegant professional tools such as an enterprise digital clipboard tablet, smart executive stylus, smart digital ID badge, or modern workflow wearable.

LIGHTING & INTEGRATION:
- Bright, sophisticated corporate illumination with premium architectural downlighting and soft display radiance.
- Cohesive lighting integration with believable ambient shadows and reflections on subjects' clothing.
- Natural, unwashed skin tones and highly authentic facial details.

STYLE & QUALITY SPECIFICATIONS:
- Aspect Ratio: 2:3 vertical portrait orientation.
- Premium executive commercial photography (8K ultra-detailed, HDR, razor-sharp focus).
- Natural anatomical details (precise hands, natural fingers, authoritative standing postures).
- Believable near-future business technology; avoid fictional science-fiction uniforms or unrealistic props.`
  },
  {
    id: CareerId.NETWORK_ADMINISTRATION,
    name: 'Network Administration',
    description: 'Command advanced high-speed telecommunications and optical routing in a state-of-the-art NOC.',
    promptInstructions: `Transform the reference photograph into an ultra-realistic, premium commercial photograph of the subject(s) as expert Network Administrators and Telecommunications Engineers inside a high-tech Network Operations Center (NOC).

{{SUBJECT_DESCRIPTION}}

ENVIRONMENT & SCENERY:
- Setting: Futuristic Network Operations Center (NOC) featuring multi-tiered command stations, illuminated fiber-optic channels, and high-density network racks.
- Interactive Displays: Ultrawide curved wall displays showing real-time network topologies, fiber routing conduits, packet flow animations, and bandwidth distribution telemetry (strictly visual maps, no readable text or fake logos).
- Subtle Holograms: 3D floating network node webs and communication pathways hovering above central diagnostics consoles.
- Projection Mapping: Luminous data routing pathways and connectivity grids cast onto walls and reflective flooring.
- Believable Gadgets: Field diagnostics equipment such as a handheld network spectrum scanner, AR network diagnostic glasses, smart communication headset, or network telemetry wearable.

LIGHTING & INTEGRATION:
- Dynamic NOC lighting with deep indigo ambient tones, crisp white overhead task lighting, and subtle fiber-optic accents.
- Physically accurate light bounce onto clothing, seamlessly embedding subjects into the control room.
- Lifelike skin tones and photorealistic facial rendering without color distortion.

STYLE & QUALITY SPECIFICATIONS:
- Aspect Ratio: 2:3 vertical portrait orientation.
- Commercial technology photography (8K ultra-detailed, HDR, sharp subject detail, natural depth).
- Correct anatomical structures (5 fingers per hand, natural posture, confident standing stance).
- Grounded near-future realism; avoid sci-fi combat gear, cyborg implants, or cheesy fantasy props.`
  },
  {
    id: CareerId.BUSINESS_INTELLIGENCE,
    name: 'Business Intelligence',
    description: 'Drive strategic executive decisions and market intelligence in a luxury corporate decision center.',
    promptInstructions: `Transform the reference photograph into an ultra-realistic, premium commercial photograph of the subject(s) as visionary Business Intelligence (BI) leaders and executive strategists in a high-end decision intelligence lounge.

{{SUBJECT_DESCRIPTION}}

ENVIRONMENT & SCENERY:
- Setting: Luxury Strategic Intelligence Center featuring floor-to-ceiling panoramic skyline views, polished marble and warm wood accents, and integrated digital consoles.
- Interactive Displays: Flush-mounted wall displays and smart glass conference tables displaying strategic business forecasts, predictive market indices, customer intelligence trees, and financial performance matrices (strictly visual graphics, no readable text or fake logos).
- Subtle Holograms: Semi-transparent 3D strategic growth models, multidimensional KPI matrices, and market dynamics projections floating over meeting tables.
- Projection Mapping: Sleek gradient contour lines and market intelligence trends subtly illuminating architectural accent walls.
- Believable Gadgets: Executive smart glasses, luxury smart ring, ultra-slim strategy tablet, or discreet biometric communicator.

LIGHTING & INTEGRATION:
- Warm, luxurious executive ambient lighting paired with gentle daylight and subtle display luminescence.
- Authentic, physically plausible reflections and shadows falling naturally across the subjects' attire.
- Photorealistic skin tones, fine facial details, and genuine facial expressions.

STYLE & QUALITY SPECIFICATIONS:
- Aspect Ratio: 2:3 vertical portrait orientation.
- High-end commercial executive portraiture (8K ultra-detailed, HDR, crisp focus, smooth elegant bokeh).
- Natural anatomy, realistic hands, and confident, dignified standing postures.
- Believable near-future business technology; avoid generic sci-fi costumes, fantasy gear, or cyborg aesthetics.`
  }
];

// Backward compatibility alias for the rest of the application
export const ERAS: EraData[] = CAREERS;