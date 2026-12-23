import ListGroup from './Components/ListGroup';

const App = () => {
  const cities = ['Colombo', 'Kandy', 'Galle'];

  const handleItemClick = (city: string) => {
    console.log(`Selected city: ${city}`);
  };

  return (
    <div className="container mt-4">
      <ListGroup
        items={cities}
        heading="Cities in Sri Lanka"
        onItemClick={handleItemClick}
      />
    </div>
  );
};

export default App;