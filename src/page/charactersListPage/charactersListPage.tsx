import { Database } from 'lucide-react';
import { CharactersList } from '../../layout';

const CharactersListPage = () => {
  return (
    <div>
      <Database size={48} />
      <h1>Characters List Page</h1>
      <CharactersList />
    </div>
  );
};

export { CharactersListPage };
