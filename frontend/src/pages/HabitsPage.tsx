import DayButton from "../components/DayButton"
import { useState } from "react"

function HabitsPage() {
  const [selected, setSelected] = useState(false)

  return (
    <>
      <h1>Habits</h1>
      <DayButton label="S" name="Segunda" selected={selected} onClick={() => setSelected(!selected)} />
    </>
  )
}

export default HabitsPage