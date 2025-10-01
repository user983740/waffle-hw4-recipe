import {createRoot} from 'react-dom/client';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import App from './routes/App.tsx';
import Detail from './routes/Detail.tsx';

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Routes>
      <Route path='/recipe/:name' element={<Detail />} />
      <Route path='/' element={<App />} />
    </Routes>
  </BrowserRouter>
);
