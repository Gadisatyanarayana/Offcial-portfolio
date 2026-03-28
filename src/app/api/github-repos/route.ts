export async function GET() {
  const publicUsername = process.env.GITHUB_USERNAME || 'Gadisatyanarayana'
  const githubToken = process.env.GITHUB_TOKEN

  try {
    let selectedUsername = publicUsername
    let repos: Array<Record<string, unknown>> = []

    const headers: HeadersInit = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'portfolio-app',
    }

    if (githubToken) {
      headers.Authorization = `Bearer ${githubToken}`

      const response = await fetch(
        'https://api.github.com/user/repos?sort=updated&per_page=30&affiliation=owner',
        {
          headers,
          cache: 'no-store',
        }
      )

      if (response.ok) {
        const data = await response.json()
        const items = Array.isArray(data) ? data : []

        repos = items
          .filter((repo: Record<string, unknown>) => !repo.fork)
          .map((repo: Record<string, unknown>) => ({
            id: repo.id,
            name: repo.name,
            html_url: repo.html_url,
            description: repo.description,
            stargazers_count: repo.stargazers_count,
            language: repo.language,
            fork: repo.fork,
          }))

        const firstOwner = items[0]?.owner as { login?: string } | undefined
        if (firstOwner?.login) selectedUsername = firstOwner.login
      }
    }

    // Public fallback when token is not provided or token fetch failed.
    if (repos.length === 0) {
      const reposUrl = `https://api.github.com/users/${publicUsername}/repos?sort=updated&per_page=30`
      const response = await fetch(reposUrl, {
        headers,
        cache: 'no-store',
      })

      if (response.ok) {
        const data = await response.json()
        const items = Array.isArray(data) ? data : []

        repos = items
          .filter((repo: Record<string, unknown>) => !repo.fork)
          .map((repo: Record<string, unknown>) => ({
            id: repo.id,
            name: repo.name,
            html_url: repo.html_url,
            description: repo.description,
            stargazers_count: repo.stargazers_count,
            language: repo.language,
            fork: repo.fork,
          }))
      }
    }

    return Response.json(
      {
        username: selectedUsername,
        repos,
      },
      {
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      }
    )
  } catch {
    return Response.json(
      {
        username: publicUsername,
        repos: [],
      },
      { status: 200 }
    )
  }
}
