import React from 'react';
import Hi from './Components/Hi';

const App: React.FC = () => {
  return (
    <div className="container mt-4">
      <Hi>
        <h3>Welcome to the React Tutorial</h3>
        <p>This is a reusable component with custom HTML content passed as children!</p>
      </Hi>
    </div>
  );
};

export default App;