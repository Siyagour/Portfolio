/**
 * Core Skills Taxonomy (Source of Truth)
 * 
 * Strict Guidelines:
 * - Four verified categories in exact order:
 *   01 / PRODUCT (Product & Design)
 *   02 / CODE (Programming)
 *   03 / TOOLKIT (Tools & Platforms)
 *   04 / EXPLORING (Exploring)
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
      number: "01",
      title: "Product & Design",
      usedIn: ["satquery-ai", "bachat-saathi", "zeroleak"],
      skills: [
        "Problem Framing",
        "User Research",
        "User Flows",
        "Wireframing",
        "Team Coordination"
      ]
    },
    {
      id: "programming",
      illustration: "terminal",
      number: "02",
      title: "Programming",
      usedIn: ["satquery-ai", "floodsafe"],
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
      number: "03",
      title: "Tools & Platforms",
      usedIn: ["satquery-ai", "floodsafe", "zeroleak"],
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
        "FastAPI",
        "Firebase"
      ]
    },
    {
      id: "technologies-explored",
      illustration: "satellite",
      number: "04",
      title: "Exploring",
      usedIn: ["satquery-ai", "floodsafe"],
      caption: "Project-based exposure, including AI-assisted implementation and experimentation.",
      skills: [
        "React",
        "Computer Vision",
        "Multimodal AI",
        "QLoRA",
        "Model Fine-tuning",
        "Geospatial Technologies",
        "Random Forest",
        "Google Earth Engine"
      ]
    }
  ]
};
