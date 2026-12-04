"use strict";

// --- Profile Data & Arrays ---
const profileInfo = {
  fullname: "Moazzam Ali",
  role: "Software Developer",
  skills: "HTML CSS Javascript",
  experience: 1,
  email: "moazzamali1212@gmail.com"
};

const skills = [
  { name: "Critical thinking", score: 85 },
  { name: "Problem Solving", score: 92 },
  { name: "Self Learning", score: 95 },
  { name: "Consistency", score: 88 }
];

// Combine existing skills with a new skill using spread syntax
const allSkills = [...skills, { name: "Adaptability", score: 84 }];

const education = ["BS(EE) - FAST NUCES", "FSc - Govt College", "Matric -  Govt High School"];
const projects = ["Portfolio Website", "Furniture Ecommerce Website", "Mini Game Website"];

// --- Helper Functions ---

// Formats a label and value into a display string
function formatProfileField(label, value) {
  return `${label}: ${value ?? "Not provided"}`;
}

// Safely updates the text content of a DOM element
function renderTextElement(selector, text) {
  const element = document.querySelector(selector);
  if (!element) return false;

  element.textContent = text;
  return true;
}

// Determines experience level based on years
function calculateExpLevel(exp) {
  if (!exp) {
    return "Not Provided";
  } else if (exp >= 5) {
    return "Senior";
  } else if (exp >= 2) {
    return "Intermediate";
  } else {
    return "Beginner";
  }
}

// --- Display Profile Information ---
const { fullname } = profileInfo; // Destructure fullname from object

renderTextElement(".name", formatProfileField("Name", fullname));
renderTextElement(".role", formatProfileField("Role", profileInfo.role));
renderTextElement(".skills", formatProfileField("Skills", profileInfo.skills));
renderTextElement(".experience", formatProfileField("Experience(years)", profileInfo.experience));
renderTextElement(".experience-level", formatProfileField("Experience(Level)", calculateExpLevel(profileInfo.experience)));
renderTextElement(".email", formatProfileField("Email", profileInfo.email));

// --- Projects List ---
document.querySelector(".projects-list").innerHTML = projects.map(p => `<li>${p}</li>`).join("");

// --- Education List ---
document.querySelector(".edu-list").innerHTML = education.map(e => `<li>${e}</li>`).join("");

// --- Render Skills List ---
const softSkillsHtml = allSkills.map((skill) => `<li>${skill.name}</li>`).join("");

document.querySelector(".soft-skills").innerHTML = softSkillsHtml;

// --- Skill Search Feature ---
function checkSkillScore(searchTerm) {
  const resultText = document.getElementById("skill-result");
  const foundSkill = allSkills.find((skill) =>
    skill.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  if (!searchTerm.trim()) {
    resultText.textContent = "";
  } else if (foundSkill) {
    resultText.textContent = `${foundSkill.name}: ${foundSkill.score}`;
  } else {
    resultText.textContent = "Skill not found";
  }
}

// Listen for typing in the search input
document.getElementById("skill-search").addEventListener("input", (e) => {
  checkSkillScore(e.target.value);
});

// --- Skill Calculations & Filtering ---

// Find the first skill with a score above 90
const topSkill = allSkills.find((skill) => skill.score > 90);
document.getElementById("top-skill-score").textContent = `Top Skill: ${topSkill.name} - ${topSkill.score}`;

// Calculate the sum of all skill scores
const totalScore = allSkills.reduce((sum, skill) => sum + skill.score, 0);
document.getElementById("total-score").textContent = `Total Skill Score: ${totalScore}`;

// Filter skills that meet or exceed a minimum score
function filterHighSkills(skillList, minScore) {
  return skillList.filter((skill) => skill.score >= minScore);
}

const strongSkills = filterHighSkills(allSkills, 85);
renderTextElement(
  "#strong-skills",
  formatProfileField("Strong Skills (85%+)", strongSkills.map((s) => s.name).join(", "))
);

// --- Error Handling ---
try {
  const data = JSON.parse("broken text");
} catch (error) {
  document.getElementById("error-msg").textContent = "Something went wrong loading extra info.";
}
