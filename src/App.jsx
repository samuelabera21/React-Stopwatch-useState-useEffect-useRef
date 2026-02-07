// App.jsx
// This is the root component of the application.
// Its main responsibility is to render the StopWatch component.
//
// Keeping App.jsx simple is a good practice:
// - Business logic stays inside feature components
// - App.jsx acts as a layout / entry point

import StopWatch from "./StopWatch";

function App() {
  return (
    <>
      {/* Rendering the StopWatch component */}
      <StopWatch />
    </>
  );
}

export default App;
