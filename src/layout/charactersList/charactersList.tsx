import { CustomButton } from '../../component/ui';
import { useEffect } from 'react';
import { apiGet } from '../../service/api';
import { CharacterCard } from './components';
import type { HarryPotterCharacter } from '../../service/models';
import { useCharactersContext } from '../../context';

const urlCharacters = import.meta.env.VITE_API_URL_CHARACTERS;
const CharactersList = () => {
  const { characters, setCharacters } = useCharactersContext();

  async function getCharacters() {
    const data = await apiGet<HarryPotterCharacter[]>(urlCharacters);
    return data;
  }

  function normalizeCharacters(data: HarryPotterCharacter[]) {
    const normalizedData = data.map((character) => ({
      ...character,
      patronus_normalized: character.patronus,
    }));
    setCharacters(normalizedData);
  }

  useEffect(() => {
    getCharacters().then((data) => {
      normalizeCharacters(data);
    });
  }, []);

  return (
    <div>
      <h1 className='text-2xl font-bold text-amber-950'>Characters List</h1>
      <CustomButton />
      <div className='flex'>
        {characters.length > 0 && (
          <>
            <CharacterCard
              name={characters[0].name}
              id={characters[0].id}
              actor={characters[0].actor}
              house={characters[0].house}
              patronus_normalized={characters[0].patronus_normalized}
              image={characters[0].image}
            />

            <CharacterCard
              name={characters[1].name}
              id={characters[1].id}
              actor={characters[1].actor}
              house={characters[1].house}
              patronus_normalized={characters[1].patronus_normalized}
              image={characters[1].image}
            />

            <CharacterCard
              name={characters[2].name}
              id={characters[2].id}
              actor={characters[2].actor}
              house={characters[2].house}
              patronus_normalized={characters[2].patronus_normalized}
              image={characters[2].image}
            />
          </>
        )}
      </div>
    </div>
  );
};

export { CharactersList };
