import { Project } from '../../data/projects';

interface Props {
  nextProject: Project;
  onProjectClick: (id: string) => void;
}

export function NextProjectCard({ nextProject, onProjectClick }: Props) {
  return (
    <div className="cs-nxt" onClick={() => onProjectClick(nextProject.id)}>
      <div className="cs-nxt-bg" />
      <div
        className="cs-nxt-img"
        style={{ backgroundImage: `url(${nextProject.coverImage})` }}
      />
      <div className="nxt-kicker">Next Project</div>
      <div className="nxt-title">{nextProject.title}</div>
      <div className="nxt-cta">
        View Next Project
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}
