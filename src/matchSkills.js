export function findMatches(currentUser, allUsers) {
  const results = []

  allUsers.forEach(user => {
    if (user.id === currentUser.id) return

    let score = 0

    // 1️⃣ Skills you want → they have
    currentUser.skillsWanted.forEach(skill => {
      if (user.skillsOffered.includes(skill)) {
        score += 2
      }
    })

    // 2️⃣ Skills they want → you have
    user.skillsWanted.forEach(skill => {
      if (currentUser.skillsOffered.includes(skill)) {
        score += 2
      }
    })

    // 3️⃣ Common interests (optional bonus)
    currentUser.skillsOffered.forEach(skill => {
      if (user.skillsOffered.includes(skill)) {
        score += 1
      }
    })

    if (score > 0) {
      results.push({
        ...user,
        matchScore: score
      })
    }
  })

  // 4️⃣ Sort highest score first
  results.sort((a, b) => b.matchScore - a.matchScore)

  return results
}