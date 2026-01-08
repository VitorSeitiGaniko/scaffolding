import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';

import {
  expectBeInTheDocumentByTestId,
  responseContractVersion,
  responseDataProducts,
} from '@/utils/testHelpers';

import { ContentAside } from './contentAside';

const mockContractVersionReleases = ['1.0.0'];

function renderContentAside() {
  return render(
    <MemoryRouter>
      <ContentAside
        version={responseContractVersion}
        versionReleases={mockContractVersionReleases}
        dataProducts={[responseDataProducts]}
        showMore={() => {}}
        enableShowMore={true}
        dataProductsTotal={4}
        dataContractId={responseDataProducts.id}
      />
    </MemoryRouter>
  );
}

describe('ContentAside Component', () => {
  beforeEach(() => {
    renderContentAside();
  });

  it('should be render the titles Versões and Data Governance', () => {
    expect(screen.getByText('Versões')).toBeInTheDocument();
    expect(screen.getByText('Data Governance')).toBeInTheDocument();
  });

  it('should be render itens of "Versões"', () => {
    const found = screen.getAllByTestId('ItemVersion');
    expect(found.length).toBeGreaterThan(0);
  });

  it('should be render "Ver mais..." button', () => {
    expectBeInTheDocumentByTestId('showMoreButton');
  });
});

describe('ContentAside Component without Data Products', () => {
  it('should be render "Ver mais..." button', () => {
    render(
      <MemoryRouter>
        <ContentAside
          version={responseContractVersion}
          versionReleases={mockContractVersionReleases}
          dataProducts={[responseDataProducts]}
          showMore={() => {}}
          enableShowMore={false}
          dataProductsTotal={0}
          dataContractId={responseDataProducts.id}
        />
      </MemoryRouter>
    );

    expect(screen.queryByTestId('showMoreButton')).not.toBeInTheDocument();
  });
});
