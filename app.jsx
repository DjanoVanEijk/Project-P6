import { BrowserRouter, Route, Routes } from 'react-router';
import StartScreen from './pages/StartScreen';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StartScreen />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;