export type FrameworkName =
  | 'MVP'
  | 'JTBD'
  | 'RICE'
  | 'SWOT'
  | 'PESTLE'
  | 'Five Forces'
  | 'Ansoff Matrix'
  | 'BCG Matrix'
  | 'Value Chain'
  | 'Porter Generic Strategies'
  | 'Blue Ocean Strategy'
  | 'Lean Startup'
  | 'Design Thinking'
  | 'Agile'
  | 'Scrum'
  | 'Kanban'
  | 'Waterfall'
  | 'Six Sigma'
  | 'Total Quality Management'
  | 'Theory of Constraints'
  | 'GIST Planning';

export const ALL_FRAMEWORKS: FrameworkName[] = [
  'MVP',
  'JTBD',
  'RICE',
  'SWOT',
  'PESTLE',
  'Five Forces',
  'Ansoff Matrix',
  'BCG Matrix',
  'Value Chain',
  'Porter Generic Strategies',
  'Blue Ocean Strategy',
  'Lean Startup',
  'Design Thinking',
  'Agile',
  'Scrum',
  'Kanban',
  'Waterfall',
  'Six Sigma',
  'Total Quality Management',
  'Theory of Constraints',
  'GIST Planning',
];

/** Soft recommendation shown in UI — no hard cap enforced */
export const RECOMMENDED_MAX_FRAMEWORKS = 8;
