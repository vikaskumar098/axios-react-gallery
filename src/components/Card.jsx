function Card({ elem }) {
  return (
    <div className="card-wrapper">
      <img src={elem.download_url} alt="" />
      <div className="card-content">
        <h3>{elem.author}</h3>
        <p>ID : {elem.id}</p>
      </div>
    </div>
  )
}

export default Card
