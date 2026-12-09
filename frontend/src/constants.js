// Each department has its own colour, used on the student ID cards.
export const DEPARTMENTS = [
  { name: "Information Technology", color: "#38bdf8" },
  { name: "Computer Science", color: "#a78bfa" },
  { name: "AI and Data Science", color: "#4ade80" },
  { name: "Electronics and Communication", color: "#2dd4bf" },
  { name: "Electrical and Electronics", color: "#fb923c" },
  { name: "Mechanical", color: "#f472b6" },
  { name: "Civil", color: "#facc15" },
];

export const YEARS = ["1st year", "2nd year", "3rd year", "4th year"];

export function colorFor(departmentName) {
  const found = DEPARTMENTS.find((d) => d.name === departmentName);
  return found ? found.color : "#38bdf8";
}
