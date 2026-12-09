// Site settings that don't live in the profile README (profile/README.md).
export const site = {
  name: 'Heyramb Narayan Goyal',
  url: 'https://hey24sheep.com',
  githubUser: 'hey24sheep',
  // Public contact email. Used only if the README's "Reach me" has no mailto: link.
  email: '',
  commits: '1.7K',
  // SEO: job title, experience (counted from careerStart, so "12+ years" updates itself) and focus.
  jobTitle: 'Technical Architect',
  careerStart: '2014-01-01',
  focus: 'cloud architecture, Azure, .NET and Flutter',
  expertise: ['Software architecture', 'Cloud architecture', 'Microsoft Azure', '.NET', 'C#', 'Database design', 'Azure DevOps', 'Flutter', 'Engineering leadership', 'Security research'],
  base: 'Delhi, IN',
  // Open source items that also have a page on this site (README name → path), linked from the inventory card.
  pages: { videoforge: '/videoforge' } as Record<string, string>,
  // Shown if the GitHub API can't be reached at build time.
  fallbackStars: 175,
};
