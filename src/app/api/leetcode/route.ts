export async function GET() {
  const username = process.env.LEETCODE_USERNAME || 'satyanarayanag'

  const profileQuery = `
    query userProfile($username: String!) {
      allQuestionsCount {
        difficulty
        count
      }
      matchedUser(username: $username) {
        username
        submissionCalendar
        profile {
          realName
          countryName
          ranking
          userAvatar
        }
        submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
            submissions
          }
          totalSubmissionNum {
            difficulty
            submissions
          }
        }
        userCalendar {
          activeYears
          streak
          totalActiveDays
        }
      }
    }
  `

  try {
    const response = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        Origin: 'https://leetcode.com',
        'Referer': 'https://leetcode.com',
        'Accept': 'application/json',
        'Accept-Encoding': 'gzip, deflate',
      },
      body: JSON.stringify({
        operationName: 'userProfile',
        query: profileQuery,
        variables: { username },
      }),
      cache: 'no-store',
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error(`LeetCode API returned ${response.status}: ${errorText}`)
      throw new Error(`LeetCode API returned ${response.status}`)
    }

    const contentType = response.headers.get('content-type') || ''
    if (!contentType.includes('application/json')) {
      const nonJson = await response.text()
      console.error('LeetCode API non-JSON response snippet:', nonJson.slice(0, 500))
      throw new Error('LeetCode API returned non-JSON content')
    }

    const json = await response.json()
    console.log('LeetCode API Response:', JSON.stringify(json, null, 2))
    
    // Check for GraphQL errors
    if (json.errors) {
      console.error('GraphQL Errors:', json.errors)
      throw new Error(`GraphQL Error: ${json.errors.map((e: Record<string, unknown>) => (e as Record<string, string>).message).join(', ')}`)
    }
    
    const matchedUser = json?.data?.matchedUser

    if (!matchedUser) {
      throw new Error('User not found or API blocked')
    }
    
    console.log('User Calendar data:', matchedUser.userCalendar)

    // Submission calendar is a JSON string keyed by unix timestamp (seconds)
    const rawCalendar = matchedUser.submissionCalendar
      ? JSON.parse(matchedUser.submissionCalendar)
      : {}

    // Normalize to date-string keys (YYYY-MM-DD) for the frontend calendar component
    const submissionCalendar: { [key: string]: number } = {}
    Object.entries(rawCalendar).forEach(([ts, count]) => {
      const millis = Number(ts) * 1000
      const date = new Date(millis).toISOString().split('T')[0]
      submissionCalendar[date] = typeof count === 'number' ? count : 0
    })

    // Total question count by difficulty
    const totalCountMap = (json?.data?.allQuestionsCount || []).reduce(
      (acc: Record<string, number>, item: Record<string, unknown>) => {
        const difficulty = (item.difficulty as string).toUpperCase()
        if (['EASY', 'MEDIUM', 'HARD'].includes(difficulty)) {
          acc[difficulty] = (item.count as number) || 0
        }
        return acc
      },
      { EASY: 0, MEDIUM: 0, HARD: 0 }
    )

    // Total question count
    const totalQuestions = (json?.data?.allQuestionsCount || []).reduce(
      (sum: number, item: Record<string, unknown>) => sum + ((item?.count as number) || 0),
      0
    )

    const acSubmissionStats = matchedUser.submitStatsGlobal?.acSubmissionNum || []
    const totalSubmissionStats = matchedUser.submitStatsGlobal?.totalSubmissionNum || []

    // Difficulty counts (accepted)
    const difficultyMap = acSubmissionStats.reduce(
      (acc: Record<string, number>, item: Record<string, unknown>) => {
        const difficulty = (item.difficulty as string).toUpperCase()
        if (['EASY', 'MEDIUM', 'HARD'].includes(difficulty)) {
          acc[difficulty] = (item.count as number) || 0
        }
        return acc
      },
      { EASY: 0, MEDIUM: 0, HARD: 0 }
    )

    // Difficulty counts (total submissions)
    const submissionMap = acSubmissionStats.reduce(
      (acc: Record<string, number>, item: Record<string, unknown>) => {
        const difficulty = (item.difficulty as string).toUpperCase()
        if (['EASY', 'MEDIUM', 'HARD'].includes(difficulty)) {
          acc[difficulty] = (item.submissions as number) || 0
        }
        return acc
      },
      { EASY: 0, MEDIUM: 0, HARD: 0 }
    )

    const allAcceptedStats = acSubmissionStats.find(
      (item: Record<string, unknown>) => ((item.difficulty as string) || '').toUpperCase() === 'ALL'
    )

    const allSubmissionStats = totalSubmissionStats.find(
      (item: Record<string, unknown>) => ((item.difficulty as string) || '').toUpperCase() === 'ALL'
    )

    // Acceptance numerator should be accepted submissions, not solved-question count.
    const totalAccepted = allAcceptedStats
      ? ((allAcceptedStats.submissions as number) || 0)
      : (submissionMap.EASY + submissionMap.MEDIUM + submissionMap.HARD)

    // Prefer explicit totalSubmissionNum count from API, then acSubmissionNum.submissions, then per-difficulty fallback.
    const totalSubmissions = allSubmissionStats
      ? ((allSubmissionStats.submissions as number) || 0)
      : (allAcceptedStats && (allAcceptedStats.submissions as number))
        ? ((allAcceptedStats.submissions as number) || 0)
        : (submissionMap.EASY + submissionMap.MEDIUM + submissionMap.HARD)

    const acceptanceRate = totalSubmissions > 0
      ? Number(((totalAccepted / totalSubmissions) * 100).toFixed(2))
      : 0

    const currentStreak = matchedUser.userCalendar?.streak || 0
    const longestStreak = currentStreak // LeetCode API doesn't provide longest streak separately, so we use current

    const stats = {
      username: matchedUser.username || username,
      realName: matchedUser.profile?.realName || 'LeetCode User',
      ranking: matchedUser.profile?.ranking || 0,
      countryName: matchedUser.profile?.countryName || '',
      currentStreak,
      longestStreak,
      totalSolved:
        difficultyMap.EASY + difficultyMap.MEDIUM + difficultyMap.HARD,
      easySolved: difficultyMap.EASY,
      mediumSolved: difficultyMap.MEDIUM,
      hardSolved: difficultyMap.HARD,
      totalEasy: totalCountMap.EASY,
      totalMedium: totalCountMap.MEDIUM,
      totalHard: totalCountMap.HARD,
      totalQuestions: totalQuestions || 0,
      totalAccepted,
      totalSubmissions,
      acceptanceRate,
      submissionCalendar,
    }

    return Response.json(stats, {
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    })
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    console.error('LeetCode API Error:', errorMessage)

    // Fallback: safe defaults
    return Response.json(
      {
        username,
        realName: 'Satyanarayana',
        ranking: 0,
        countryName: '',
        currentStreak: 0,
        longestStreak: 0,
        totalSolved: 0,
        easySolved: 0,
        mediumSolved: 0,
        hardSolved: 0,
        totalEasy: 0,
        totalMedium: 0,
        totalHard: 0,
        totalQuestions: 0,
        totalAccepted: 0,
        totalSubmissions: 0,
        acceptanceRate: 0,
        submissionCalendar: {},
      },
      { status: 200 }
    )
  }
}
