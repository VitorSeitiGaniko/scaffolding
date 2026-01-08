import './App.css';
import { CharactersProvider } from './context';
import { CharactersListPage } from './page';

function App() {
  return (
    <>
      <CharactersProvider>
        <CharactersListPage />
      </CharactersProvider>
    </>
  );
}

export default App;
