import {
    D, App, Card, Grid, Hr, Btn, Chip, Tabs, H1, H2, H3, H4, H5, H6, Muted,
    Input, Textarea, Select, Progress, Modal, Dropzone
} from "./lib"
import { server } from "./server"
import React from "react"

server(() => {
    const [tab, setTab] = React.useState('buttons')
    const [inputVal, setInputVal] = React.useState('editable text')
    const [textarea, setTextarea] = React.useState('some notes here')
    const [select, setSelect] = React.useState(2)
    const [progress, setProgress] = React.useState(0.6)
    const [modal, setModal] = React.useState(false)
    const [dropped, setDropped] = React.useState<string[]>([])
    const [count, setCount] = React.useState(0)

    return <App align='top' wd='50%'>
        <H1>b44ui</H1>
        <D color='#888'>component showcase</D>

        <Hr />

        <D color='#888'>typography</D>
        <H1>heading no. 1</H1>
        <H2>heading no. 2</H2>
        <H3>heading no. 3</H3>
        <H4>heading no. 4</H4>
        <H5>heading no. 5</H5>
        <H6>heading no. 6</H6>
        <Muted>also, muted</Muted>

        <Hr />

        <D color='#888'>buttons</D>
        <D row align='left mid'>
            <Btn click={() => setCount(c => c + 1)}>default</Btn>
            <Btn purple click={() => setCount(c => c + 1)}>purple</Btn>
            <Btn sm click={() => setCount(c => c + 1)}>small</Btn>
            <Btn sm purple click={() => setCount(c => c + 1)}>small purple</Btn>
        </D>
        <Muted>clicks: {count}</Muted>

        <Hr />

        <D color='#888'>chips</D>
        <D row>
            <Chip>design</Chip>
            <Chip>react</Chip>
            <Chip>typescript</Chip>
            <Chip>ui library</Chip>
        </D>

        <Hr />

        <D color='#888' col>tabs
            <Tabs state={[tab, setTab]} list={['buttons', 'inputs', 'layout']} />
            <Card>
                {tab === 'buttons' && <Muted>buttons tab content</Muted>}
                {tab === 'inputs' && <Muted>inputs tab content</Muted>}
                {tab === 'layout' && <Muted>iayout tab content</Muted>}
            </Card>
        </D>

        <Hr />

        <D color='#888'>input / textarea / select</D>
        <D col>
            <Muted>Input ({inputVal})</Muted>
            <Input state={[inputVal, setInputVal]} />
        </D>
        <D col>
            <Muted>Textarea</Muted>
            <Textarea state={[textarea, setTextarea]} />
        </D>
        <D col>
            <Muted>Select</Muted>
            <Select state={[select, setSelect]} options={{ 'use 1': 1, 'use 2': 2, 'use 3': 3 }} />
            <Muted>Selected: {select}</Muted>
        </D>

        <Hr />

        <D color='#888'>progress</D>
        <Progress value={progress} />
        <D row >
            <Btn sm click={() => setProgress(p => Math.max(0, p - 0.1))}>−10%</Btn>
            <Btn sm click={() => setProgress(p => Math.min(1, p + 0.1))}>+10%</Btn>
            <Muted>{Math.round(progress * 100)}%</Muted>
        </D>

        <Hr />

        <D color='#888'>grid</D>
        <Grid cols={3} gap={16}>
            {['one', 'two', 'three', 'four', 'five', 'six'].map(n => <Card key={n}>{n}</Card>)}
        </Grid>

        <Hr />

        <D color='#888'>dropzone</D>
        <Dropzone dashed onFiles={files => setDropped(files.map(f => f.name))}
            p={32} borderRadius={6} align='center mid' col >
            <Muted>Drop files here or click to upload</Muted>
            {dropped.length > 0 && dropped.map(n => <Chip key={n}>{n}</Chip>)}
        </Dropzone>

        <Hr />

        <D color='#888'>modal</D>
        <Btn click={() => setModal(true)}>open modal</Btn>
        <Modal open={modal} onClose={() => setModal(false)} gap={16}>
            <H3>my cool modal</H3>
            <Muted>you can write things here if you want</Muted>
            <Btn click={() => setModal(false)}>nice</Btn>
        </Modal>

        <Hr />

        <D color='#888'>vertical hr</D>
        <D row ht={40} gap={16} align='left mid'>
            <Muted>left</Muted>
            <Hr vertical />
            <Muted>right</Muted>
        </D>
    </App >
})