import './App.css'

function App() {
  const today = new Date()
  const year = today.getFullYear()
  const month = today.getMonth()

  const monthName = new Intl.DateTimeFormat('en-US', { month: 'long' }).format(
    today,
  )

  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const daysInMonth = lastDay.getDate()

  // Monday-based: Mon=0, Tue=1, ..., Sun=6
  const firstDayOfWeek = (firstDay.getDay() + 6) % 7
  const totalCells = Math.ceil((firstDayOfWeek + daysInMonth) / 7) * 7

  const cells: (number | null)[] = []
  for (let i = 0; i < totalCells; i++) {
    const dayNum = i - firstDayOfWeek + 1
    cells.push(dayNum >= 1 && dayNum <= daysInMonth ? dayNum : null)
  }

  const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

  return (
    <div className="calendar">
      <header className="calendar-header">
        <h1 className="month-name">{monthName}</h1>
        <span className="year-label">{year}</span>
      </header>

      <div className="separator" />

      <div className="grid">
        {weekdays.map((day) => (
          <div key={day} className="weekday">
            {day}
          </div>
        ))}

        {cells.map((day, i) => {
          const row = Math.floor(i / 7)
          const col = i % 7
          const isEmpty = day === null

          return (
            <div
              key={i}
              className={[
                'cell',
                isEmpty && 'cell--empty',
              ]
                .filter(Boolean)
                .join(' ')}
              style={{ animationDelay: `${(row + col) * 35 + 300}ms` }}
            >
              {day !== null && <span className="cell-num">{day}</span>}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default App
