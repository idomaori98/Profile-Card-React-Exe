import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const skills = [
    {
        skill: "HTML+CSS",
        level: "advanced",
        color: "#2662EA",
    },
    {
        skill: "JavaScript",
        level: "advanced",
        color: "#EFD81D",
    },
    {
        skill: "Web Design",
        level: "advanced",
        color: "#C3DCAF",
    },
    {
        skill: "Git and GitHub",
        level: "intermediate",
        color: "#E84F33",
    },
    {
        skill: "React",
        level: "advanced",
        color: "#60DAFB",
    },
    {
        skill: "Svelte",
        level: "beginner",
        color: "#FF3B00",
    },
];

const myData = {
    img: "/profile.jpg",
    name: "Ido Maori",
    bio: "Full - stack web developer, just graduated from the Academic of Tel - Aviv Jaffe , when I'm not coding I like to watch football games and nba, meet with friends and watch netflix physologis series.",
    skills: skills,
};

function App() {
    return (
        <div className="card">
            <Avatar />
            <div className="data">
                <Intro />

                <SkillList />
            </div>
        </div>
    );
}

//function Header() {
// const style = {};
// const style = {
//     color: "red",
//     fontSize: "48px",
//     textTransform: "uppercase",
// };
//   return (
//       <header className="header">
//           <h1 style={style}>Fast React Pizza Co.</h1>
//       </header>
//   );
// }

function Avatar() {
    return <img className="avatar" src={myData.img} alt="Ido Maori" />;
}

function Intro() {
    return (
        <div>
            <h1>{myData.name}</h1>
            <p>{myData.bio}</p>
        </div>
    );
}

function Skill({ skill, color, level }) {
    return (
        <div className="skill" style={{ backgroundColor: color }}>
            <span>{skill}</span>
            <span>
                {level === "beginner" && "👶"}
                {level === "intermediate" && "👍"}
                {level === "advanced" && "😎"}
            </span>
        </div>
    );
}

function SkillList() {
    return (
        <div className="skill-list">
            {myData.skills.map((skill) => (
                <Skill
                    skill={skill.skill}
                    color={skill.color}
                    level={skill.level}
                />
            ))}
        </div>
    );
}
const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
    <StrictMode>
        <App />
    </StrictMode>
);
