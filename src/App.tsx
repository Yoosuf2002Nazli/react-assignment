import React from 'react';
import Header from './components/Header';
import ListEmployeeComponent from './components/ListEmployeeComponent';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
  <div>
  <Header />
  <ListEmployeeComponent />
  <Footer />
  </div>
  );
};
export default App;