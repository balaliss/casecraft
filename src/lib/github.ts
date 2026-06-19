export type GitHubRepo = {
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  topics: string[];
  language: string | null;
  stargazers_count: number;
  forks_count: number;
};

export type GitHubAnalysis = {
  repo: GitHubRepo;
  languages: Record<string, number>;
  readme: string;
  suggestedTitle: string;
  sectionStarters: Record<string, string>;
};

export function parseGitHubUrl(url: string): { owner: string; repo: string } | null {
  try {
    const parsed = new URL(url);
    if (!parsed.hostname.includes("github.com")) return null;
    const parts = parsed.pathname.split("/").filter(Boolean);
    if (parts.length < 2) return null;
    return { owner: parts[0], repo: parts[1] };
  } catch {
    return null;
  }
}

export async function analyzeRepo(url: string, token?: string): Promise<GitHubAnalysis> {
  const parsed = parseGitHubUrl(url);
  if (!parsed) throw new Error("Invalid GitHub URL");

  const { owner, repo } = parsed;
  const headers: HeadersInit = { Accept: "application/vnd.github.v3+json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const [repoRes, langsRes, readmeRes] = await Promise.all([
    fetch(`https://api.github.com/repos/${owner}/${repo}`, { headers }),
    fetch(`https://api.github.com/repos/${owner}/${repo}/languages`, { headers }),
    fetch(`https://api.github.com/repos/${owner}/${repo}/readme`, { headers }),
  ]);

  if (!repoRes.ok) {
    throw new Error(repoRes.status === 404 ? "Repository not found" : "GitHub API error");
  }

  const repoData: GitHubRepo = await repoRes.json();
  const languages: Record<string, number> = langsRes.ok ? await langsRes.json() : {};

  let readme = "";
  if (readmeRes.ok) {
    const readmeData = await readmeRes.json();
    if (readmeData.content) {
      readme = Buffer.from(readmeData.content, "base64").toString("utf-8").slice(0, 2000);
    }
  }

  const topLangs = Object.keys(languages).slice(0, 4).join(", ") || repoData.language || "unknown";
  const description = repoData.description ?? "";
  const title = repo
    .split(/[-_]/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return {
    repo: repoData,
    languages,
    readme,
    suggestedTitle: title,
    sectionStarters: {
      problem: description || `What problem does ${title} solve?`,
      users: `Who uses ${title} and what situation are they in?`,
      approach: `Built with ${topLangs}. ${description}`,
      decisions: `Key tradeoffs made while building ${title}.`,
      metrics: `How did you measure success for ${title}?`,
      outcomes: `What changed as a result of shipping ${title}?`,
      learnings: `What would you do differently on ${title}?`,
    },
  };
}
