import styles from '@/app/assets/styles/About.module.css';

type Props = { title: string; skills: string[] };

export default function SkillCategory({ title, skills }: Props) {
  return (
    <section>
      <h2>{title}</h2>
      <ul className={styles.tags}>
        {skills.map((skill) => <li key={skill}>{skill}</li>)}
      </ul>
    </section>
  );
}
