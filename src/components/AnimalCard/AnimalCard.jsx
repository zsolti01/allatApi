import './AnimalCard.css'

export default function AnimalCard(props) {
  return (
    <div>
      <div className="card" style={{width: '18rem'}}>
      <img src={props.imageUrl} className="card-img-top" alt={props.alt} />
        <div className="card-body">
          <h5 className="card-title">{props.name}</h5>
          <p className="card-text">{props.description}</p>
          <a href="#" className="btn btn-primary">Tovább</a>
        </div>
      </div>
    </div>
  )
}
