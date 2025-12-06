import { Routes, Route } from 'react-router-dom'
import FashionList from './pages/FashionList.jsx'
import FashionDetail from './pages/FashionDetail.jsx'
import { useQuery } from '@tanstack/react-query'

const fashions = [
  {
    "id": "item001",
    "name": "오버핏 스트릿 후드티",
    "category": "top",
    "style": ["street", "casual"],
    "price": 39000,
    "description": "스트릿 감성의 오버핏 후드티로 편안한 착용감이 특징입니다.",
    "url": "https://store.musinsa.com/item/123456"
  },
  {
    "id": "item002",
    "name": "테이퍼드 데님 팬츠",
    "category": "bottom",
    "style": ["casual", "dandy"],
    "price": 89000,
    "description": "세미 테이퍼드 핏의 클래식 청바지. 어떤 스타일에도 잘 어울립니다.",
    "url": "https://store.musinsa.com/item/654321"
  },
  {
    "id": "item003",
    "name": "롱 울 코트",
    "category": "outer",
    "style": ["dandy", "minimal"],
    "price": 159000,
    "description": "미니멀한 디자인의 롱 코트로 겨울철 포멀룩에 적합합니다.",
    "url": "https://www.zara.com/item/987654"
  },
]

function App() {
  return (
    <Routes>
      <Route path="/" element={<FashionList fashions={fashions} />} />
      <Route path="/fashion/:id" element={<FashionDetail fashions={fashions} />} />
    </Routes>
  )
}

export default App
