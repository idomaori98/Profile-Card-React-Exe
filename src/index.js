import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const myData = {
    img: "/profile.jpg",
    name: "Ido Maori",
    bio: "Full - stack web developer, just graduated from the Academic of Tel - Aviv Jaffe , when I'm not coding I like to watch football games and nba, meet with friends and watch netflix physologis series.",
    skills: ["git + github", "java", "java-script", "phyton", "c", "c++"],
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

function Skill(props) {
    return (
        <li className="skill">
            <span>{props.skill}</span>
        </li>
    );
}

function SkillList() {
    return (
        <ul className="skill-list">
            {myData.skills.map((skill) => (
                <Skill skill={skill} />
            ))}
        </ul>
    );
}
const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
    <StrictMode>
        <App />
    </StrictMode>
);
