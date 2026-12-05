/**
 * Core Skills Taxonomy (Source of Truth)
 * 
 * Strict Guidelines:
 * - Four verified categories in exact order:
 *   01 / PRODUCT (Product & Strategy)
 *   02 / CODE (Programming)
 *   03 / TOOLKIT (Tools & Platforms)
 *   04 / TECHNOLOGIES EXPLORED (Technologies & Concepts Explored)
 * - Exact confirmed skills and wording only.
 * - Understated caption for Category 04 clarifying project-based exposure.
 * - Zero invented proficiency levels, progress meters, or icons.
 */
export const skillsData = {
  sectionLabel: "SKILLS INDEX",
  sectionTitle: "Skills",
  categories: [
    {
      id: "product-strategy",
      illustration: "sketchbook",
      example: "For Bachat Saathi, I helped design what happens after a missed call, from the first voice prompt to the point where a person might need help.",
      number: "01",
      title: "Product & Strategy",
      skills: [
        "Product Thinking",
        "User Research",
        "Problem Framing",
        "Wireframing",
        "User Flow Design",
        "UX Thinking",
        "Feature Ideation",
        "Team Coordination"
      ]
    },
    {
      id: "programming",
      illustration: "terminal",
      example: "On SatQuery AI, I helped turn our wireframe into a working React interface for asking questions about satellite images.",
      number: "02",
      title: "Programming",
      skills: [
        "C",
        "C++",
        "Python",
        "SQL",
        "HTML",
        "CSS",
        "JavaScript"
      ]
    },
    {
      id: "tools-platforms",
      illustration: "toolbox",
      example: "Floodsafe uses Streamlit to let someone draw an area on a map and explore its estimated population.",
      number: "03",
      title: "Tools & Platforms",
      skills: [
        "Git",
        "GitHub",
        "VS Code",
        "Google Antigravity",
        "Google Colab",
        "Jupyter Notebook",
        "Figma",
        "Canva",
        "Streamlit",
        "FastAPI"
      ]
    },
    {
      id: "technologies-explored",
      illustration: "satellite",
      example: "For SatQuery AI, I fine-tuned a model with QLoRA to work with optical and radar satellite imagery.",
      number: "04",
      title: "Technologies & Concepts Explored",
      caption: "Project-based exposure, including AI-assisted implementation and experimentation.",
      skills: [
        "React",
        "Computer Vision",
        "Multimodal AI",
        "QLoRA",
        "Model Fine-tuning",
        "Geospatial Technologies"
      ]
    }
  ]
};
