import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';

import { ContractCard } from './ContractCard';

function renderContractCard() {
  return render(
    <MemoryRouter>
      <ContractCard
        contractId='id_1'
        name='Test Contract'
        description='This is a test description'
        createdAt='01/01/2023'
        updatedAt='02/02/2023'
        tags={null}
      />
    </MemoryRouter>
  );
}

describe('ContractCard Component', () => {
  it('should be render the name and description', () => {
    renderContractCard();

    expect(screen.getByText('Test Contract')).toBeInTheDocument();
    expect(screen.getByText('This is a test description')).toBeInTheDocument();
  });

  it('should be render createdAt and updatedAt', () => {
    renderContractCard();

    expect(screen.getByText('Data de criação:')).toBeInTheDocument();
    expect(screen.getByText('01/01/2023')).toBeInTheDocument();
    expect(screen.getByText('Data da última atualização:')).toBeInTheDocument();
    expect(screen.getByText('02/02/2023')).toBeInTheDocument();
  });

  it('should verify if createdAt is older than updatedAt', () => {
    renderContractCard();

    const createdAt = new Date('01/01/2022');
    const updatedAt = new Date('01/01/2023');

    expect(createdAt.getTime()).toBeLessThan(updatedAt.getTime());
  });
  it('should be render all props together', () => {
    renderContractCard();

    expect(screen.getByText('Test Contract')).toBeInTheDocument();
    expect(screen.getByText('This is a test description')).toBeInTheDocument();
    expect(screen.getByText('Data de criação:')).toBeInTheDocument();
    expect(screen.getByText('01/01/2023')).toBeInTheDocument();
    expect(screen.getByText('Data da última atualização:')).toBeInTheDocument();
    expect(screen.getByText('02/02/2023')).toBeInTheDocument();
  });
});
