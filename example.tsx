import { useState } from 'react'
import { App, Card, D, Input, Scroll } from './index'

const Example = () => {
  let [text, setText] = useState('')

  return <App htScreen>
    <Card row>
      <h1>b44ui</h1>
      <Input state={[text, setText]} placeholder='input supports useState natively' />
    </Card>
    <Card grow>
      <Scroll>
        {Array.from({ length: 24 }, (_, i) => <D key={i}>item {i + 1}</D>)}
      </Scroll>
    </Card>
  </App>
}

import { createRoot } from 'react-dom/client'
createRoot(document.getElementById('root')!).render(<Example />)
