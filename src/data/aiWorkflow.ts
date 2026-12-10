// Penjelasan workflow multi-agent di Claude Code.
export const steps = [
  { who: 'Me', title: 'Write the task', text: 'One command, for example /task fix saving lecturer data, size M.' },
  { who: 'Explorer', title: 'Find the code', text: 'Searches the repo and reports which files matter.' },
  { who: 'Planner', title: 'Plan, then wait', text: 'For large tasks only. Nothing is built until I approve the plan.' },
  { who: 'Builders', title: 'Implement', text: 'Backend and frontend agents work in parallel when the parts do not touch.' },
  { who: 'QA', title: 'Test it', text: 'Runs the tests and checks the behaviour against the task.' },
  { who: 'Reviewer', title: 'Approve or send back', text: 'Reviews the diff without seeing the builders\' notes, so the review stays honest.' },
  { who: 'Me', title: 'Final check and ship', text: 'I read the result and deploy. Agents never push or deploy.' },
];

// model: tingkat model yang dipakai tiap agent
export const agents = [
  { name: 'Explorer', model: 'Haiku', why: 'Searching is simple, so it runs on the fastest, cheapest model.', color: 'lime' },
  { name: 'Planner', model: 'Opus', why: 'Breaks a large task into steps and risks before any code is written.', color: 'purple' },
  { name: 'Backend and frontend builders', model: 'Sonnet', why: 'Write the code, each limited to its own part of the project.', color: 'green' },
  { name: 'QA', model: 'Sonnet', why: 'Runs tests and checks edge cases the builders might skip.', color: 'yellow' },
  { name: 'Reviewer', model: 'Opus', why: 'The strongest model, kept independent from the builders.', color: 'pink' },
];

export const sizes = [
  { size: 'S', label: 'Small fix', flow: 'One builder, then QA. No planning overhead.' },
  { size: 'M', label: 'Normal feature', flow: 'Explorer, builder, QA, then the independent reviewer.' },
  { size: 'L', label: 'Large change', flow: 'Full team: approved plan first, builders in parallel, QA and review.' },
];

export const setup = [
  { title: 'One file per agent', text: 'Each agent lives in .claude/agents with its role prompt, allowed tools and model.' },
  { title: 'A /task skill as the lead', text: 'It reads the task size and decides which agents to call and in what order.' },
  { title: 'Rules per project', text: 'A CLAUDE.md in each repo holds the stack, conventions and commands, so every agent follows the same rules.' },
  { title: 'Guardrails', text: 'Deny rules block git push, deploys and destructive commands for every agent, whatever shell it uses.' },
];
