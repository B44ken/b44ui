import {
    D, App, Card, Grid, Hr, Btn, Chip, H1, H2, H3, H4, Muted,
    Input, Textarea, Select, Progress, Modal, Dropzone, Alert, Badge, Empty, Field, IconBtn,
    Label, List, MediaCard, NavItem, Page, PageHeader, Row, Segmented, Code
} from "./lib"
import { Chart } from "./Chart"
import { server } from "./server"
import React from "react"

// any component taking className works as an icon, e.g. lucide-react
const Dot = (p: object) => <svg viewBox='0 0 16 16' fill='currentColor' {...p}><circle cx='8' cy='8' r='4' /></svg>
const files = ['arm.py', 'notes.md', 'so101.robot']

server(() => {
    const [file, setFile] = React.useState(files[0])
    const [tab, setTab] = React.useState('buttons')
    const [inputVal, setInputVal] = React.useState('editable text')
    const [textarea, setTextarea] = React.useState('some notes here')
    const [select, setSelect] = React.useState(2)
    const [progress, setProgress] = React.useState(0.6)
    const [modal, setModal] = React.useState(false)
    const [dropped, setDropped] = React.useState<string[]>([])
    const [count, setCount] = React.useState(0)

    return <App align='top' maxWd={900} m='0 auto'>
        <H1>b44ui</H1>
        <D color='var(--dim)'>component showcase</D>

        <Hr />

        <D color='var(--dim)'>typography</D>
        <H1>heading no. 1</H1>
        <H2>heading no. 2</H2>
        <H3>heading no. 3</H3>
        <H4>heading no. 4</H4>
        <Muted>also, muted</Muted>

        <Hr />

        <D color='var(--dim)'>buttons</D>
        <D row align='left mid'>
            <Btn click={() => setCount(c => c + 1)}>default</Btn>
            <Btn purple click={() => setCount(c => c + 1)}>purple</Btn>
            <Btn sm click={() => setCount(c => c + 1)}>small</Btn>
            <Btn sm purple click={() => setCount(c => c + 1)}>small purple</Btn>
        </D>
        <Muted>clicks: {count}</Muted>

        <Hr />

        <D color='var(--dim)'>chips</D>
        <D row>
            <Chip>design</Chip>
            <Chip>react</Chip>
            <Chip>typescript</Chip>
            <Chip>ui library</Chip>
        </D>

        <Hr />

        <D color='var(--dim)' col>segmented
            <Segmented state={[tab, setTab]} options={['buttons', 'inputs', 'layout']} />
            <Card>
                {tab === 'buttons' && <Muted>buttons tab content</Muted>}
                {tab === 'inputs' && <Muted>inputs tab content</Muted>}
                {tab === 'layout' && <Muted>layout tab content</Muted>}
            </Card>
        </D>

        <Hr />

        <D color='var(--dim)'>input / textarea / select</D>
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

        <D color='var(--dim)'>progress</D>
        <Progress value={progress} />
        <D row >
            <Btn sm click={() => setProgress(p => Math.max(0, p - 0.1))}>−10%</Btn>
            <Btn sm click={() => setProgress(p => Math.min(1, p + 0.1))}>+10%</Btn>
            <Muted>{Math.round(progress * 100)}%</Muted>
        </D>

        <Hr />

        <D color='var(--dim)'>grid</D>
        <Grid cols={3} gap={16}>
            {['one', 'two', 'three', 'four', 'five', 'six'].map(n => <Card key={n}>{n}</Card>)}
        </Grid>

        <Hr />

        <D color='var(--dim)'>dropzone</D>
        <Dropzone dashed onFiles={files => setDropped(files.map(f => f.name))}
            p={32} borderRadius={6} align='center mid' col >
            <Muted>Drop files here or click to upload</Muted>
            {dropped.length > 0 && dropped.map(n => <Chip key={n}>{n}</Chip>)}
        </Dropzone>

        <Hr />

        <D color='var(--dim)'>page, crumbs, nav, list</D>
        <Page grow={false} crumbs={[{ label: 'projects', icon: Dot, href: '/' }, { label: 'desk-arm' }]} actions={<Btn sm>share</Btn>}
            nav={<><Label p='0 9px 6px'>projects</Label><NavItem active icon={Dot}>desk-arm</NavItem><NavItem depth={1} icon={Dot}>meshes</NavItem></>}>
            <PageHeader title='desk-arm' sub={`${files.length} files`}><Btn purple icon={Dot}>new</Btn></PageHeader>
            <List head={['name', 'kind']}>
                {files.map(f => <Row key={f} icon={Dot} meta={f.split('.')[1]} active={f === file} click={() => setFile(f)}
                    actions={<IconBtn icon={Dot} label={`actions for ${f}`} />}>{f}</Row>)}
            </List>
        </Page>

        <Hr />

        <D color='var(--dim)'>badge, field, alert, empty, media card</D>
        <D row><Badge>servo</Badge><Badge tone='good'>live</Badge><Badge tone='bad'>failed</Badge><Badge tone='accent'>new</Badge></D>
        <Field label='robot name'><Input state={[inputVal, setInputVal]} /></Field>
        <Alert>something went wrong</Alert>
        <Grid cols={2}>
            <Card><Empty icon={Dot} title='nothing here yet'>add a file to start</Empty></Card>
            <MediaCard title='media card' sub='image, title, subtitle' click={() => {}}
                src={`data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'><rect width='4' height='3' fill='#8ab'/></svg>")}`} />
        </Grid>
        <Code lang='python'>{"import other_python_file"}</Code>

        <Hr />

        <D color='var(--dim)'>chart</D>
        <Card><Chart label='loss by step' fmt={v => v.toFixed(1)} min={0} marks={[{ at: 0.4, label: 'goal' }]} series={[
            { label: 'train', points: Array.from({ length: 20 }, (_, i) => [i, 2 / (1 + i / 4) + (i % 3) / 10]) },
            { label: 'test', points: Array.from({ length: 5 }, (_, i) => [i * 4, 2.1 / (1 + i)]) }]} /></Card>

        <Hr />

        <D color='var(--dim)'>modal</D>
        <Btn click={() => setModal(true)}>open modal</Btn>
        <Modal open={modal} onClose={() => setModal(false)} gap={16}>
            <H3>my cool modal</H3>
            <Muted>you can write things here if you want</Muted>
            <Btn click={() => setModal(false)}>nice</Btn>
        </Modal>

        <Hr />

        <D color='var(--dim)'>vertical hr</D>
        <D row ht={40} gap={16} align='left mid'>
            <Muted>left</Muted>
            <Hr vertical />
            <Muted>right</Muted>
        </D>
    </App >
})