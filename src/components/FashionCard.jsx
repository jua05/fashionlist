import { Link } from 'react-router-dom'

export default function FashionCard({ fashion }) {
return (
<Link to={`/fashion/${fashion.id}`} >
    <img 
    src={`https://picsum.photos/100/100?random=${fashion.id}`} 
    alt={`${fashion.name} 앨범 이미지`}
    />
    <div>{fashion.name}</div>
</Link>
)
}