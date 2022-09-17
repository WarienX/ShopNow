import './app.style.scss';
import CategoriesList from './components/categories-list/categories-list.component';

const App = () => {

  const categories = [
    {
      id: 1,
      title: 'Hats',
      imageUrl: 'http://drive.google.com/uc?export=view&id=1MIHXD9JZ45_OlCmcwU5lFHThlvNs9s0T'
    },
    {
      id: 2,
      title: 'T-Shirts',
      imageUrl: 'http://drive.google.com/uc?export=view&id=1yw6Q9IB4klhpSa8-3h7MPY3gXhqCC_sV'
    },
    {
      id: 3,
      title: 'Jeans',
      imageUrl: 'http://drive.google.com/uc?export=view&id=1dGJ2icORVsU1aYwfn80k_DMzm5HeKMfo'
    },
    {
      id: 4,
      title: 'Mens',
      imageUrl: 'http://drive.google.com/uc?export=view&id=161zMt1YuhG9HB58sHMKbVxghftgEYlRp'
    },
    {
      id: 5,
      title: 'Womens',
      imageUrl: 'http://drive.google.com/uc?export=view&id=1jOLlPGOX8Hzpo6PNKv52VoXsoL4dGcZo'
    }
  ]

  return (
    <div className="App">
      <h1 className="title">
        SHOP NOW!!!
      </h1>
      <CategoriesList categories={categories} />
    </div>
  );
}

export default App;
