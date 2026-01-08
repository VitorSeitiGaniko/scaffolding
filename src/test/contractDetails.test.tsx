import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it, Mock, vi } from 'vitest';

import {
  expectBeInTheDocumentByTestId,
  getByContentAndTestId,
  responseContractDetails,
  responseContractSchema,
  responseContractVersion,
} from '@/utils/testHelpers';

import { ContractDetails } from './contractDetails.test';

const mockUser = { idToken: 'mock-test-token' };
localStorage.setItem('active_user', JSON.stringify(mockUser));

vi.mock('@/services', async () => {
  const actual = await vi.importActual('@/services');
  return {
    ...actual,
    getFetch: vi.fn().mockImplementation((url) => {
      if (url.endsWith('/versions')) return Promise.resolve([responseContractVersion]);
      if (url.includes('schema')) return Promise.resolve(responseContractSchema);

      return Promise.resolve(responseContractDetails);
    }),
  };
});

async function renderComponent() {
  render(
    <MemoryRouter>
      <ContractDetails />
    </MemoryRouter>
  );
}

describe('ContractDetails Component', () => {
  beforeEach(async () => {
    await renderComponent();

    await waitFor(() => {
      expect(screen.queryByTestId('loading')).not.toBeInTheDocument();
    });
  });

  it('should be render main component', async () => {
    await waitFor(() => {
      expectBeInTheDocumentByTestId('contractDetailsComponent');
    });

    await waitFor(() => {
      getByContentAndTestId('Order Data Sharing Contract', 'contractDetailsComponentTitle');
    });
  });

  it('should be render aside component', async () => {
    await waitFor(() => {
      expect(screen.getByText('Versões')).toBeInTheDocument();
      expect(screen.getByText('Data Governance')).toBeInTheDocument();
    });
  });

  it('should be render all main components', async () => {
    await waitFor(() => {
      expect(screen.getByText('Schema')).toBeInTheDocument();
      expect(screen.getByText('Informações')).toBeInTheDocument();
      expect(screen.getByText('Termos')).toBeInTheDocument();
      expect(screen.getByText('Data Model')).toBeInTheDocument();
    });
  });

  it('should be render all tags of contract', async () => {
    await waitFor(() => {
      expect(screen.getByText('Ingestion')).toBeInTheDocument();
      expect(screen.getByText('Bronze')).toBeInTheDocument();
      expect(screen.getByText('Draft')).toBeInTheDocument();
    });
  });
});

describe('when handling paginated data products', () => {
  it('should load more products and hide the button when clicked', async () => {
    const { getFetch } = await import('@/services');
    const getFetchMock = getFetch as Mock;

    getFetchMock.mockImplementation((url) => {
      if (url.endsWith('/versions')) return Promise.resolve([responseContractVersion]);
      if (url.includes('schema')) return Promise.resolve(responseContractSchema);
      if (url.includes('/products')) {
        return Promise.resolve({
          items: [{ id: 'product-1', name: 'First Product' }],
          hasMore: true,
          total: 2,
        });
      }
      return Promise.resolve(responseContractDetails);
    });

    render(
      <MemoryRouter>
        <ContractDetails />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText((content) => content.includes('Data Products'))).toBeInTheDocument();
      expect(screen.getByText((content) => content.includes('First Product'))).toBeInTheDocument();
    });

    const showMoreButton = screen.getByTestId('showMoreButton');
    expect(showMoreButton).toBeInTheDocument();

    getFetchMock.mockImplementation((url) => {
      if (url.includes('/products')) {
        return Promise.resolve({
          items: [{ id: 'product-2', name: 'Second Product' }],
          hasMore: false,
          total: 2,
        });
      }
      return Promise.resolve({});
    });

    fireEvent.click(showMoreButton);

    await waitFor(() => {
      expect(screen.getByText('Second Product')).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(screen.queryByTestId('showMoreButton')).not.toBeInTheDocument();
    });
  });
});
