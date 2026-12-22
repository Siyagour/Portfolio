/**
 * Profile & Bio Configuration (Source of Truth)
 * Edit this file to update biographical details, titles, and verified contact links.
 * 
 * Strict Guidelines:
 * - Only verified links and emails are made active (placeholder: false).
 * - Placeholders remain designated with placeholder: true and empty url to avoid dead links.
 */
export const profileData = {
  name: "Siya Gour",
  title: "Computer Science Student",
  subtitle: "Computer Science Student · AI/ML · Product Thinking",
  intro: "Hi, I’m Siya. I like building with AI, starting from a real person’s problem. I enjoy asking questions, making sense of messy ideas, and figuring things out with people.",
  closingStatement: "Still exploring. Always building.",
  closingNote: "Open to internships, AI/ML initiatives, and student collaborations.",
  contact: {
    linkedin: {
      label: "LinkedIn",
      url: "https://linkedin.com/in/siyagour-299353360",
      placeholder: false
    },
    github: {
      label: "GitHub",
      url: "https://github.com/Siyagour",
      placeholder: false
    },
    email: {
      label: "Email",
      address: "siyagour23@gmail.com",
      url: "mailto:siyagour23@gmail.com",
      placeholder: false
    },
    resume: {
      label: "Resume",
      url: "",
      placeholder: true
    }
  }
};
