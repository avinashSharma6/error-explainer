// Main JS for Explain My Error

let errorData = {}

// DOM ELEMENTS
const input = document.getElementById("errorInput")
const detectBtn = document.getElementById("detectBtn")
const result = document.getElementById("resultSection")
const searchInput = document.getElementById("searchInput")
const searchResults = document.getElementById("searchResults")
const stats = document.getElementById("stats")
const recentList = document.getElementById("recentList")
const darkToggle = document.getElementById("darkToggle")
const clearRecentBtn = document.getElementById("clearRecentBtn")

// LOAD ERROR DATA
fetch("errors.json")
  .then(res => res.json())
  .then(data => {
    errorData = data
    renderStats()
    renderRecent()
  })

// DETECT ERROR
detectBtn.onclick = function() {
  const text = input.value.toLowerCase()
  let bestMatch = null
  let bestScore = 0

  for (let lang in errorData) {
    for (let err of errorData[lang]) {
      let score = 0
      if (text.includes(err.error.toLowerCase())) score += 5
      if (err.keywords) err.keywords.forEach(k => { if(text.includes(k.toLowerCase())) score+=2 })
      if (err.patterns) err.patterns.forEach(p => { if(text.includes(p.toLowerCase())) score+=3 })
      if (score > bestScore) { bestScore = score; bestMatch = { lang, err } }
    }
  }

  if (bestMatch) {
    showError(bestMatch.err)
    saveRecent(bestMatch.lang, bestMatch.err.error)
  } else {
    result.innerHTML = `<div class='alert alert-danger'>Error not recognized. Try searching instead.</div>`
  }
}

// DISPLAY ERROR DETAILS
function showError(err) {
  const causes = err.causes.map(c => `<li>${c}</li>`).join("")
  const fixes = err.fixes.map(f => `<li>${f}</li>`).join("")

  result.innerHTML = `
    <div class="card p-4 shadow">
      <h4>${err.error}</h4>
      <p>${err.meaning}</p>
      <h6>Example</h6>
      <pre><code>${err.example}</code></pre>
      <h6>Common Causes</h6>
      <ul>${causes}</ul>
      <h6>Fixes</h6>
      <ul>${fixes}</ul>
    </div>
  `
}

// SEARCH ERRORS
searchInput.addEventListener("input", function() {
  const value = this.value.toLowerCase()
  searchResults.innerHTML = ""
  if (!value) return

  for (let lang in errorData) {
    errorData[lang].forEach(err => {
      if(err.error.toLowerCase().includes(value)) {
        const li = document.createElement("li")
        li.className = "list-group-item"
        li.textContent = `${lang.toUpperCase()} — ${err.error}`
        li.onclick = () => { showError(err); saveRecent(lang, err.error) }
        searchResults.appendChild(li)
      }
    })
  }
})

// STATS
function renderStats() {
  const languages = Object.keys(errorData).length
  let total = 0
  for (let lang in errorData) total += errorData[lang].length
  stats.innerHTML = `<p>Languages: <b>${languages}</b></p><p>Total Errors: <b>${total}</b></p>`
}

// RECENT ERRORS
function saveRecent(lang, error) {
  let recent = JSON.parse(localStorage.getItem("recentErrors")) || []
  recent.unshift({ lang, error })
  recent = recent.slice(0, 10)
  localStorage.setItem("recentErrors", JSON.stringify(recent))
  renderRecent()
}

function renderRecent() {
  const recent = JSON.parse(localStorage.getItem("recentErrors")) || []
  recentList.innerHTML = ""
  recent.forEach(r => {
    const err = errorData[r.lang]?.find(e => e.error === r.error)
    if (!err) return
    const li = document.createElement("li")
    li.className = "list-group-item"
    li.textContent = `${r.lang.toUpperCase()} — ${err.error}`
    li.onclick = () => showError(err)
    recentList.appendChild(li)
  })
}

// DARK MODE TOGGLE
darkToggle.onclick = () => document.body.classList.toggle("dark")

// CLEAR RECENT ERRORS
clearRecentBtn.onclick = () => {
  localStorage.removeItem("recentErrors")
  renderRecent()
}