import { useState } from 'react'
import Badge from './components/Badge'
import Button from './components/Button'
import Card from './components/Card'
import Input from './components/Input'
import NavItem from './components/NavItem'
import Table from './components/Table'
import type { TableColumn } from './components/Table'

// 공통 부품 확인용 임시 화면. 워크벤치 화면을 만들면 지운다.

type SampleServer = { name: string; target: string; calls: number }

const sampleServers: SampleServer[] = [
  { name: 'figma', target: 'https://mcp.figma.com/mcp', calls: 3 },
  { name: 'github', target: 'stdio', calls: 12 },
]

const sampleColumns: TableColumn<SampleServer>[] = [
  { key: 'name', header: '이름', render: (row) => row.name },
  { key: 'target', header: '대상', render: (row) => row.target },
  { key: 'status', header: '상태', render: () => <Badge tone="success" dot>연결됨</Badge> },
  { key: 'calls', header: '이번 달', align: 'right', render: (row) => row.calls },
  { key: 'actions', header: '', align: 'right', render: () => <Button variant="danger">삭제</Button> },
]

function App() {
  const [selectedMenu, setSelectedMenu] = useState('all')
  const [name, setName] = useState('')

  return (
    <main style={{ padding: 'var(--space-8)', display: 'grid', gap: 'var(--space-8)', maxWidth: 960 }}>
      <h1>개발 워크벤치 - 부품 확인</h1>

      <Card title="Button">
        <div style={{ display: 'flex', gap: 'var(--space-6)' }}>
          <Button>Edit</Button>
          <Button variant="primary">서버 추가</Button>
          <Button variant="danger">삭제</Button>
          <Button variant="dark">닫기</Button>
          <Button disabled>비활성</Button>
        </div>
      </Card>

      <Card title="Badge">
        <div style={{ display: 'flex', gap: 'var(--space-6)', alignItems: 'center' }}>
          <Badge tone="success" dot>연결됨</Badge>
          <Badge tone="danger" dot>연결 실패</Badge>
          <Badge tone="warning" dot>로그인 필요</Badge>
          <Badge dot>알 수 없음</Badge>
          <Badge tone="danger">1</Badge>
          <Badge tone="info">추가·삭제 후 /mcp에서 다시 연결하세요</Badge>
        </div>
      </Card>

      <Card title="NavItem">
        <div style={{ width: 200 }}>
          <NavItem selected={selectedMenu === 'all'} count={4} onClick={() => setSelectedMenu('all')}>
            전체
          </NavItem>
          <NavItem selected={selectedMenu === 'ok'} count={2} onClick={() => setSelectedMenu('ok')}>
            <Badge tone="success" dot>연결됨</Badge>
          </NavItem>
          <NavItem selected={selectedMenu === 'auth'} count={0} onClick={() => setSelectedMenu('auth')}>
            <Badge tone="warning" dot>로그인 필요</Badge>
          </NavItem>
        </div>
      </Card>

      <Card title="Input" actions={<Button variant="primary">추가</Button>}>
        <div style={{ display: 'grid', gap: 'var(--space-6)', maxWidth: 320 }}>
          <Input label="서버 이름" placeholder="예: figma" value={name} onChange={(e) => setName(e.target.value)} />
          <Input label="URL" placeholder="https://..." error="https:// 로 시작해야 합니다." />
        </div>
      </Card>

      <Card title="Table">
        <Table columns={sampleColumns} rows={sampleServers} rowKey={(row) => row.name} />
        <Table columns={sampleColumns} rows={[]} rowKey={(row) => row.name} emptyText="등록된 서버가 없습니다." />
      </Card>
    </main>
  )
}

export default App
