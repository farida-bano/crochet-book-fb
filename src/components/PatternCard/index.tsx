import React from 'react';

interface PatternCardProps {
  name: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  yarn?: string;
  hookOrNeedles?: string;
  time?: string;
  description: string;
  tags?: string[];
}

const difficultyClass: Record<string, string> = {
  Beginner: 'pattern-badge beginner',
  Intermediate: 'pattern-badge intermediate',
  Advanced: 'pattern-badge advanced',
};

export default function PatternCard({
  name,
  difficulty,
  yarn,
  hookOrNeedles,
  time,
  description,
  tags,
}: PatternCardProps) {
  return (
    <div className="pattern-card">
      <h4 className="pattern-card-title">{name}</h4>
      <span className={difficultyClass[difficulty]}>{difficulty}</span>
      {yarn && <p className="pattern-card-meta">Yarn: {yarn}</p>}
      {hookOrNeedles && (
        <p className="pattern-card-meta">Hook/Needles: {hookOrNeedles}</p>
      )}
      {time && <p className="pattern-card-meta">Est. time: {time}</p>}
      <p className="pattern-card-desc">{description}</p>
      {tags && tags.length > 0 && (
        <div className="pattern-card-tags">
          {tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
