// Saves the last year of contributions to activity.json.
// Needs GITHUB_TOKEN and GITHUB_USER; the workflow provides both.
import { writeFileSync } from 'node:fs';

const { GITHUB_TOKEN, GITHUB_USER } = process.env;
if (!GITHUB_TOKEN || !GITHUB_USER) throw new Error('Set GITHUB_TOKEN and GITHUB_USER');

const query = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { firstDay contributionDays { contributionCount } }
      }
    }
  }
}`;

const res = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: { Authorization: `Bearer ${GITHUB_TOKEN}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({ query, variables: { login: GITHUB_USER } }),
});
const { data, errors } = await res.json();
if (!res.ok || errors || !data?.user) throw new Error(`GitHub API ${res.status}: ${JSON.stringify(errors)}`);

const calendar = data.user.contributionsCollection.contributionCalendar;
const weeks = calendar.weeks.map((w) => ({
  start: w.firstDay,
  count: w.contributionDays.reduce((sum, d) => sum + d.contributionCount, 0),
}));
writeFileSync(
  new URL('./activity.json', import.meta.url),
  `${JSON.stringify({ total: calendar.totalContributions, weeks }, null, 1)}\n`,
);
console.log(`${calendar.totalContributions} contributions, ${weeks.length} weeks`);
