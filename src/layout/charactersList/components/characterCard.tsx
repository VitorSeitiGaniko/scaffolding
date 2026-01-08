import type { HarryPotterCharacterNormalized } from '../../../models';

const CharacterCard = ({
  name,
  id,
  actor,
  house,
  patronus_normalized,
  image,
}: HarryPotterCharacterNormalized) => {
  return (
    <div>
      <h2>{name}</h2>
      <p>ID: {id}</p>
      <p>Actor: {actor}</p>
      <p>House: {house}</p>
      <p>Patronus: {patronus_normalized}</p>
      <img src={image} alt={name} />
    </div>
  );
};

export { CharacterCard };
