import Icon from '../components/Icon.jsx';

const iconsBySkill = {
  react: 'react',
  'react native': 'react',
  'node.js': 'node',
  mongodb: 'mongo',
  github: 'github',
  git: 'git',
  aws: 'cloud',
  codex: 'ai',
  ollama: 'ai',
};

const iconsByCategory = {
  Frontend: 'code',
  Backend: 'server',
  Databases: 'database',
  'AI tools and integration': 'ai',
  'Developer tools': 'git',
  'Cloud and deployment': 'cloud',
};

export default function Skills({ skills }) {
  return (
    <section className="section skills" id="skills" aria-labelledby="skills-title">
      <div className="shell">
        <div className="section-heading" data-reveal>
          <h2 id="skills-title">Technical skills</h2>
        </div>
        <div className="skills-list">
          {skills.map(({ category, items }) => (
            <div className="skill-group" data-reveal key={category}>
              <Icon name={iconsByCategory[category] ?? 'code'} className="skill-category-icon" />
              <h3>{category}</h3>
              <ul className="skill-items">
                {items.map((item) => {
                  const mark = iconsBySkill[item.toLowerCase()];

                  return (
                    <li className="skill-item" key={item}>
                      {mark && <Icon name={mark} />}
                      {item}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
