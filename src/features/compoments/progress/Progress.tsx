import s from "./Progress.module.scss";

type SkillsType = {
    id: number
    name: string
    value: string
    width: string
}

const skills: SkillsType[] = [
    {id: 1, name: 'React, TypeScript, JavaScript', value: '90%', width: "90%" },
    {id: 2, name: 'Redux Toolkit, RTK Query, React Router, REST API, WebSocket', value: "85%", width: "85%"},
    {id: 3, name: 'React Hook Form, Material UI, styled-components, SCSS, HTML5, CSS3', value: "95%", width: "95%"},
    {id: 4, name: 'Vite, Git, pnpm, Storybook, Vitest', value: "90%", width: "90%"},
    {id: 5, name: 'Figma, Zeplin, Fhotoshop', value: "95%", width: "95%"},
]

export const Progress= () => {
    return (
        <div className={s.container}>
            {skills.map(skill => (
                <div className={s.progress} key={skill.id}>
                    <div className={s.wrapper}>
                        <span className={s.name}>{skill.name}</span>
                        <span className={s.value}>{skill.value}</span>
                    </div>
                    <div className={s.skills} style={{width: skill.width}}></div>
                </div>
            ))}
        </div>
    )
}