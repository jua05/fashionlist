import FashionCard from '../components/FashionCard.jsx'

export default function FashionList({ fashions }) {
  return (
    <>
      {fashions.map(fashion => (
        <FashionCard key={fashion.id} fashion={fashion} />
      ))}
    </>
  )
}
