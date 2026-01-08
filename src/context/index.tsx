import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type PropsWithChildren,
  type SetStateAction,
} from 'react';
import type { HarryPotterCharacterNormalized } from '../models';

interface CharactersContextData {
  characters: HarryPotterCharacterNormalized[];
  setCharacters: Dispatch<SetStateAction<HarryPotterCharacterNormalized[]>>;
}

const CharactersContext = createContext<CharactersContextData | null>(null);

const useCharactersContext = () => {
  const context = useContext(CharactersContext);
  if (!context) {
    throw new Error('useCharactersContext must be used within a CharactersProvider');
  }
  return context;
};

export const CharactersProvider = ({ children }: PropsWithChildren) => {
  const [characters, setCharacters] = useState<HarryPotterCharacterNormalized[]>([]);

  return (
    <CharactersContext.Provider value={{ characters, setCharacters }}>{children}</CharactersContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export { useCharactersContext };
