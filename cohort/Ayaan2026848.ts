
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Faatumo Aden",
  location: "Kenya",
  goals: [
    "Learn TypeScript",
    "Become a Full-Stack Software Engineer",
    "Build real-world applications"
  ],
  githubUrl: "https://github.com/Ayaan2026848"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
