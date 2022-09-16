const App = () => {

  const categories = [
    {
      id: 1,
      title: 'Hats'
    },
    {
      id: 2,
      title: 'T-Shirts'
    },
    {
      id: 3,
      title: 'Jeans'
    },
    {
      id: 4,
      title: 'Mens'
    },
    {
      id: 5,
      title: 'Womens'
    }
  ]

  return (
    <div className="App">
      <h1 className="title">
        SHOP NOW!!!
      </h1>
      <div className="categories-grid">
        {categories.map(category => {
          return (
            <div className="category">
              <div className="category-body">
                <h2 className="title">{category.title}</h2>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  );
}

export default App;
