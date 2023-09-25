import { useEffect } from 'react';

function AutoRefreshPage() {
    useEffect(() => {
      // Use a setTimeout to add a delay before refreshing the page.
      const delay = 1000; // 5000 milliseconds (5 seconds)
  
      const timer = setTimeout(() => {
        window.location.reload();
      }, delay);
  
      return () => clearTimeout(timer);
    }, []);
  
    return (
      <div>
        {/* Your component content */}
      </div>
    );
  }
  
  export default AutoRefreshPage;