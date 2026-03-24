import { useState } from 'react'
import { App, Card, Btn } from './index.tsx'

const Example = () => {
  let [i, setI] = useState(0)

  return <App>
    <Card>
      <h1>b44ui</h1>
      <Btn onClick={() => setI(i+1)}>clicks: {i}</Btn>
    </Card>
  </App>
}

import { createRoot } from "react-dom/client"
createRoot(document.getElementById("root")!).render(<Example />)
