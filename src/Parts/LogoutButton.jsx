// import React from 'react';

function App() {
  const handleLogout = () => {
    // Perform logout logic here
    // For example, clear user session or token
     // Clear user token from localStorage (or your preferred storage)
        sessionStorage.removeItem('jwttoken');

    // Redirect to the login page or another appropriate page
    window.location.href = '/'; // You can use React Router for better routing
  };

  return (
    <div>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default App;
