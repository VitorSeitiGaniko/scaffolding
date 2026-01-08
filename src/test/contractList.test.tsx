import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { expectBeInTheDocumentByTestId, getByContentAndTestId } from '@/utils/testHelpers';

import { ContractList } from './ContractList';

const mockUser = { idToken: 'mock-test-token' };
localStorage.setItem('active_user', JSON.stringify(mockUser));

const mockResponses: Record<string, any> = {
  'name=Nonexistent': { total: 0, items: [] },
  'name=Test01': {
    total: 1,
    items: [
      {
        id: '1',
        schemaId: 'schema-1',
        name: 'Test01',
        description: 'Descrição teste 1',
        createdDateTime: '2024-01-01',
        updatedDateTime: '2024-01-02',
        tags: [],
      },
    ],
  },
  '/tag-categories/': {
    items: [
      {
        id: '550e8400-e29b-41d4-a716-446655440001',
        name: 'typology',
        description: 'Data typology classification for data contracts',
        createdDateTime: '2025-08-11T14:39:44Z',
        updatedDateTime: '2025-08-11T14:39:44Z',
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440002',
        name: 'layer',
        description: 'Data layer classification in the architecture',
        createdDateTime: '2025-08-11T14:39:44Z',
        updatedDateTime: '2025-08-11T14:39:44Z',
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440003',
        name: 'status',
        description: 'Status classification for data contracts lifecycle',
        createdDateTime: '2025-08-11T14:39:44Z',
        updatedDateTime: '2025-08-11T14:39:44Z',
      },
    ],
    total: 3,
    offset: 0,
    limit: 20,
    hasMore: false,
  },
  '550e8400-e29b-41d4-a716-446655440001/tag-values': {
    category_id: '550e8400-e29b-41d4-a716-446655440001',
    name: 'typology',
    description: 'Data typology classification for data contracts',
    tagValues: [
      {
        id: '660e8400-e29b-41d4-a716-446655440001',
        category_id: '550e8400-e29b-41d4-a716-446655440001',
        value: 'ingestion',
        description: 'Data in raw format as received from source systems',
        createdDateTime: '2025-08-11T14:40:01.855980Z',
        updatedDateTime: '2025-08-11T14:40:01.855980Z',
      },
    ],
  },
  '550e8400-e29b-41d4-a716-446655440002/tag-values': {
    category_id: '550e8400-e29b-41d4-a716-446655440002',
    name: 'layer',
    description: 'Data layer classification in the architecture',
    tagValues: [
      {
        id: '660e8400-e29b-41d4-a716-446655440002',
        category_id: '550e8400-e29b-41d4-a716-446655440002',
        value: 'prata',
        description: 'Data in raw format as received from source systems',
        createdDateTime: '2025-08-11T14:40:01.855980Z',
        updatedDateTime: '2025-08-11T14:40:01.855980Z',
      },
      {
        id: '660e8400-e29b-41d4-a716-446655440004',
        category_id: '550e8400-e29b-41d4-a716-446655440002',
        value: 'ouro',
        description: 'Data in raw format as received from source systems',
        createdDateTime: '2025-08-11T14:42:59.222512Z',
        updatedDateTime: '2025-08-11T14:42:59.222512Z',
      },
      {
        id: '660e8400-e29b-41d4-a716-446655440006',
        category_id: '550e8400-e29b-41d4-a716-446655440002',
        value: 'raw',
        description: 'Data in raw format as received from source systems',
        createdDateTime: '2025-08-11T14:44:13.582191Z',
        updatedDateTime: '2025-08-11T14:44:13.582191Z',
      },
      {
        id: '660e8400-e29b-41d4-a716-446655440007',
        category_id: '550e8400-e29b-41d4-a716-446655440002',
        value: 'bronze',
        description: 'Data in bronze layer with basic cleansing and validation',
        createdDateTime: '2025-08-11T14:44:13.582191Z',
        updatedDateTime: '2025-08-11T14:44:13.582191Z',
      },
    ],
  },
  '550e8400-e29b-41d4-a716-446655440003/tag-values': {
    category_id: '550e8400-e29b-41d4-a716-446655440003',
    name: 'status',
    description: 'Status classification for data contracts lifecycle',
    tagValues: [
      {
        id: '660e8400-e29b-41d4-a716-446655440003',
        category_id: '550e8400-e29b-41d4-a716-446655440003',
        value: 'draft',
        description: 'Data in raw format as received from source systems',
        createdDateTime: '2025-08-11T14:40:01.855980Z',
        updatedDateTime: '2025-08-11T14:40:01.855980Z',
      },
      {
        id: '660e8400-e29b-41d4-a716-446655440005',
        category_id: '550e8400-e29b-41d4-a716-446655440003',
        value: 'published',
        description: 'Data in raw format as received from source systems',
        createdDateTime: '2025-08-11T14:42:59.222512Z',
        updatedDateTime: '2025-08-11T14:42:59.222512Z',
      },
    ],
  },
  'tag_value_ids=660e8400-e29b-41d4-a716-446655440001': {
    items: [
      {
        id: '087d9578-02dc-434e-9962-17516bc4e050',
        name: 'Number of clients',
        schemaId: '223e4567-e89b-12d3-a456-426614174001',
        description: 'This contract defines the terms for a bronze database.',
        tags: [
          {
            categoryId: '550e8400-e29b-41d4-a716-446655440001',
            categoryName: 'typology',
            valueId: '660e8400-e29b-41d4-a716-446655440001',
            value: 'ingestion',
            description: 'Data in raw format as received from source systems',
          },
          {
            categoryId: '550e8400-e29b-41d4-a716-446655440002',
            categoryName: 'layer',
            valueId: '660e8400-e29b-41d4-a716-446655440007',
            value: 'bronze',
            description: 'Data in bronze layer with basic cleansing and validation',
          },
          {
            categoryId: '550e8400-e29b-41d4-a716-446655440003',
            categoryName: 'status',
            valueId: '660e8400-e29b-41d4-a716-446655440005',
            value: 'published',
            description: 'Data in raw format as received from source systems',
          },
        ],
        createdDateTime: '2025-08-11T17:38:25Z',
        updatedDateTime: '2025-08-11T20:14:05Z',
      },
      {
        id: '11493986-668d-4b36-b47c-40c5dd33edce',
        name: 'Transaction contract',
        schemaId: '223e4567-e89b-12d3-a456-426614174001',
        description: 'This contract defines the terms for a bronze database.',
        tags: [
          {
            categoryId: '550e8400-e29b-41d4-a716-446655440001',
            categoryName: 'typology',
            valueId: '660e8400-e29b-41d4-a716-446655440001',
            value: 'ingestion',
            description: 'Data in raw format as received from source systems',
          },
          {
            categoryId: '550e8400-e29b-41d4-a716-446655440002',
            categoryName: 'layer',
            valueId: '660e8400-e29b-41d4-a716-446655440007',
            value: 'bronze',
            description: 'Data in bronze layer with basic cleansing and validation',
          },
          {
            categoryId: '550e8400-e29b-41d4-a716-446655440003',
            categoryName: 'status',
            valueId: '660e8400-e29b-41d4-a716-446655440005',
            value: 'published',
            description: 'Data in raw format as received from source systems',
          },
        ],
        createdDateTime: '2025-08-11T17:32:10Z',
        updatedDateTime: '2025-08-12T13:40:43Z',
      },
      {
        id: 'fece9bf5-7667-428f-a9ef-9a30b8e0a3a9',
        name: 'Marketing Campaigns',
        schemaId: '223e4567-e89b-12d3-a456-426614174001',
        description: 'This contract defines the terms for a bronze database.',
        tags: [
          {
            categoryId: '550e8400-e29b-41d4-a716-446655440001',
            categoryName: 'typology',
            valueId: '660e8400-e29b-41d4-a716-446655440001',
            value: 'ingestion',
            description: 'Data in raw format as received from source systems',
          },
          {
            categoryId: '550e8400-e29b-41d4-a716-446655440002',
            categoryName: 'layer',
            valueId: '660e8400-e29b-41d4-a716-446655440007',
            value: 'bronze',
            description: 'Data in bronze layer with basic cleansing and validation',
          },
          {
            categoryId: '550e8400-e29b-41d4-a716-446655440003',
            categoryName: 'status',
            valueId: '660e8400-e29b-41d4-a716-446655440003',
            value: 'draft',
            description: 'Data in raw format as received from source systems',
          },
        ],
        createdDateTime: '2025-08-11T17:45:42Z',
        updatedDateTime: '2025-08-12T13:43:01Z',
      },
    ],
    total: 3,
    offset: 0,
    limit: 9,
    hasMore: false,
  },
  'tag_value_ids=660e8400-e29b-41d4-a716-446655440007': {
    items: [
      {
        id: '087d9578-02dc-434e-9962-17516bc4e050',
        name: 'Number of clients',
        schemaId: '223e4567-e89b-12d3-a456-426614174001',
        description: 'This contract defines the terms for a bronze database.',
        tags: [
          {
            categoryId: '550e8400-e29b-41d4-a716-446655440001',
            categoryName: 'typology',
            valueId: '660e8400-e29b-41d4-a716-446655440001',
            value: 'ingestion',
            description: 'Data in raw format as received from source systems',
          },
          {
            categoryId: '550e8400-e29b-41d4-a716-446655440002',
            categoryName: 'layer',
            valueId: '660e8400-e29b-41d4-a716-446655440007',
            value: 'bronze',
            description: 'Data in bronze layer with basic cleansing and validation',
          },
          {
            categoryId: '550e8400-e29b-41d4-a716-446655440003',
            categoryName: 'status',
            valueId: '660e8400-e29b-41d4-a716-446655440005',
            value: 'published',
            description: 'Data in raw format as received from source systems',
          },
        ],
        createdDateTime: '2025-08-11T17:38:25Z',
        updatedDateTime: '2025-08-11T20:14:05Z',
      },
      {
        id: '11493986-668d-4b36-b47c-40c5dd33edce',
        name: 'Transaction contract',
        schemaId: '223e4567-e89b-12d3-a456-426614174001',
        description: 'This contract defines the terms for a bronze database.',
        tags: [
          {
            categoryId: '550e8400-e29b-41d4-a716-446655440001',
            categoryName: 'typology',
            valueId: '660e8400-e29b-41d4-a716-446655440001',
            value: 'ingestion',
            description: 'Data in raw format as received from source systems',
          },
          {
            categoryId: '550e8400-e29b-41d4-a716-446655440002',
            categoryName: 'layer',
            valueId: '660e8400-e29b-41d4-a716-446655440007',
            value: 'bronze',
            description: 'Data in bronze layer with basic cleansing and validation',
          },
          {
            categoryId: '550e8400-e29b-41d4-a716-446655440003',
            categoryName: 'status',
            valueId: '660e8400-e29b-41d4-a716-446655440005',
            value: 'published',
            description: 'Data in raw format as received from source systems',
          },
        ],
        createdDateTime: '2025-08-11T17:32:10Z',
        updatedDateTime: '2025-08-12T13:40:43Z',
      },
      {
        id: 'fece9bf5-7667-428f-a9ef-9a30b8e0a3a9',
        name: 'Marketing Campaigns',
        schemaId: '223e4567-e89b-12d3-a456-426614174001',
        description: 'This contract defines the terms for a bronze database.',
        tags: [
          {
            categoryId: '550e8400-e29b-41d4-a716-446655440001',
            categoryName: 'typology',
            valueId: '660e8400-e29b-41d4-a716-446655440001',
            value: 'ingestion',
            description: 'Data in raw format as received from source systems',
          },
          {
            categoryId: '550e8400-e29b-41d4-a716-446655440002',
            categoryName: 'layer',
            valueId: '660e8400-e29b-41d4-a716-446655440007',
            value: 'bronze',
            description: 'Data in bronze layer with basic cleansing and validation',
          },
          {
            categoryId: '550e8400-e29b-41d4-a716-446655440003',
            categoryName: 'status',
            valueId: '660e8400-e29b-41d4-a716-446655440003',
            value: 'draft',
            description: 'Data in raw format as received from source systems',
          },
        ],
        createdDateTime: '2025-08-11T17:45:42Z',
        updatedDateTime: '2025-08-12T13:43:01Z',
      },
    ],
    total: 3,
    offset: 0,
    limit: 9,
    hasMore: false,
  },
  'tag_value_ids=660e8400-e29b-41d4-a716-446655440005': {
    items: [
      {
        id: '087d9578-02dc-434e-9962-17516bc4e050',
        name: 'Number of clients',
        schemaId: '223e4567-e89b-12d3-a456-426614174001',
        description: 'This contract defines the terms for a bronze database.',
        tags: [
          {
            categoryId: '550e8400-e29b-41d4-a716-446655440001',
            categoryName: 'typology',
            valueId: '660e8400-e29b-41d4-a716-446655440001',
            value: 'ingestion',
            description: 'Data in raw format as received from source systems',
          },
          {
            categoryId: '550e8400-e29b-41d4-a716-446655440002',
            categoryName: 'layer',
            valueId: '660e8400-e29b-41d4-a716-446655440007',
            value: 'bronze',
            description: 'Data in bronze layer with basic cleansing and validation',
          },
          {
            categoryId: '550e8400-e29b-41d4-a716-446655440003',
            categoryName: 'status',
            valueId: '660e8400-e29b-41d4-a716-446655440005',
            value: 'published',
            description: 'Data in raw format as received from source systems',
          },
        ],
        createdDateTime: '2025-08-11T17:38:25Z',
        updatedDateTime: '2025-08-11T20:14:05Z',
      },
      {
        id: '11493986-668d-4b36-b47c-40c5dd33edce',
        name: 'Transaction contract',
        schemaId: '223e4567-e89b-12d3-a456-426614174001',
        description: 'This contract defines the terms for a bronze database.',
        tags: [
          {
            categoryId: '550e8400-e29b-41d4-a716-446655440001',
            categoryName: 'typology',
            valueId: '660e8400-e29b-41d4-a716-446655440001',
            value: 'ingestion',
            description: 'Data in raw format as received from source systems',
          },
          {
            categoryId: '550e8400-e29b-41d4-a716-446655440002',
            categoryName: 'layer',
            valueId: '660e8400-e29b-41d4-a716-446655440007',
            value: 'bronze',
            description: 'Data in bronze layer with basic cleansing and validation',
          },
          {
            categoryId: '550e8400-e29b-41d4-a716-446655440003',
            categoryName: 'status',
            valueId: '660e8400-e29b-41d4-a716-446655440005',
            value: 'published',
            description: 'Data in raw format as received from source systems',
          },
        ],
        createdDateTime: '2025-08-11T17:32:10Z',
        updatedDateTime: '2025-08-12T13:40:43Z',
      },
    ],
    total: 2,
    offset: 0,
    limit: 9,
    hasMore: false,
  },
};

function getFetchMock(url: string) {
  const keys = Object.keys(mockResponses).sort((a, b) => b.length - a.length);
  for (const key of keys) {
    if (url.endsWith(key)) return Promise.resolve(mockResponses[key]);
  }

  const items = Array.from({ length: 30 }, (_, i) => ({
    id: `${i + 1}`,
    schemaId: `schema-${i + 1}`,
    name: `Contrato Teste ${i + 1}`,
    description: `Descrição teste ${i + 1}`,
    createdDateTime: '2024-01-01',
    updatedDateTime: '2024-01-02',
    tags: [],
  }));
  return Promise.resolve({
    total: 30,
    items,
  });
}

vi.mock('@/services', async () => {
  const actual = await vi.importActual('@/services');
  return {
    ...actual,
    getFetch: vi.fn().mockImplementation(getFetchMock),
  };
});

async function renderComponent() {
  const queryClient = new QueryClient();

  render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <ContractList />
      </MemoryRouter>
    </QueryClientProvider>
  );
}

async function verifyTagsOptionsPresence(buttonTestId: string, buttonOptionTestId: string) {
  const btn = screen.getByTestId(buttonTestId);
  fireEvent.click(btn);

  await waitFor(() => {
    const resultsOptions = screen.getAllByTestId(buttonOptionTestId);
    expect(resultsOptions.length).toBeGreaterThan(0);
  });
}

async function verifyTagsPresence(
  buttonTestId: string,
  buttonOptionTestId: string,
  tagValue: string,
  TagTestId: string,
  quantity: number
) {
  const tagButton = expectBeInTheDocumentByTestId(buttonTestId);
  fireEvent.click(tagButton);

  await waitFor(() => {
    const tagOptions = screen.getAllByTestId(buttonOptionTestId);
    const resultOption = tagOptions.find((option) => option.textContent?.toLowerCase().includes(tagValue));

    if (resultOption) {
      fireEvent.click(resultOption);
    } else {
      throw new Error(`Option with value "${tagValue}" not found`);
    }
  });

  await waitFor(() => {
    const filteredContracts = screen.getAllByTestId(TagTestId);
    const resultTags = filteredContracts.filter((option) =>
      option.textContent?.toLowerCase().includes(tagValue)
    );

    expect(resultTags.length).toBe(quantity);
    resultTags.forEach((tag) => {
      expect(tag.textContent?.toLowerCase()).toBe(tagValue);
    });
  });
}

describe('ContractList Component', () => {
  beforeEach(async () => {
    await renderComponent();

    await waitFor(() => {
      expect(screen.queryByTestId('loading')).not.toBeInTheDocument();
    });
  });

  afterEach(() => {
    cleanup();
  });

  it('should be render search bar', () => {
    expect(screen.getByPlaceholderText('Pesquisar contratos...')).toBeInTheDocument();
  });

  it('should find contracts based on the search term', async () => {
    const searchInput = expectBeInTheDocumentByTestId('contractInputSearch');
    fireEvent.change(searchInput, { target: { value: 'Test01' } });

    const form = screen.getByTestId('formInputSearch');
    fireEvent.submit(form);

    await waitFor(() => {
      const filteredContracts = screen.getAllByTestId('contractCardName');
      expect(filteredContracts.length).toBe(1);
      expect(filteredContracts[0]).toHaveTextContent('Test01');
    });
  });

  it('should show a message when the search returns no contracts and render all contracts after clicking the message', async () => {
    const searchInput = expectBeInTheDocumentByTestId('contractInputSearch');
    fireEvent.change(searchInput, { target: { value: 'Nonexistent' } });

    const form = screen.getByTestId('formInputSearch');
    fireEvent.submit(form);

    const noContractsMessage = await screen.findByText('Limpar busca');
    expect(noContractsMessage).toBeInTheDocument();
    fireEvent.click(noContractsMessage);

    await waitFor(() => {
      const filteredContracts = screen.getAllByTestId('contractCardName');
      expect(filteredContracts.length).toBe(30);
    });
  });

  it('should render all contracts if no term search is provided', async () => {
    const searchInput = expectBeInTheDocumentByTestId('contractInputSearch');
    fireEvent.change(searchInput, { target: { value: '' } });

    const form = screen.getByTestId('formInputSearch');
    fireEvent.submit(form);

    await waitFor(() => {
      const filteredContracts = screen.getAllByTestId('contractCardName');
      expect(filteredContracts.length).toBe(30);
    });
  });

  it('should click on previous button and apply style on page button number 1', async () => {
    const page2 = getByContentAndTestId('2', 'buttonNumberPage');
    fireEvent.click(page2);

    await waitFor(() => {
      const page2Active = getByContentAndTestId('2', 'buttonNumberPage');
      expect(page2Active).toHaveAttribute('aria-current', 'page');
    });

    const previousButton = expectBeInTheDocumentByTestId('buttonPreviousPage');
    const paginationLink = previousButton.querySelector('a');
    fireEvent.click(paginationLink!);

    await waitFor(() => {
      const page1Active = getByContentAndTestId('1', 'buttonNumberPage');
      expect(page1Active).toHaveAttribute('aria-current', 'page');
    });
  });

  it('should go to first page and apply style on page button number 1', async () => {
    const page2 = getByContentAndTestId('2', 'buttonNumberPage');
    fireEvent.click(page2);

    await waitFor(() => {
      const page2Active = getByContentAndTestId('2', 'buttonNumberPage');
      expect(page2Active).toHaveAttribute('aria-current', 'page');
    });

    const firstButton = expectBeInTheDocumentByTestId('buttonFirstPage');
    const paginationLink = firstButton.querySelector('a');
    fireEvent.click(paginationLink!);

    await waitFor(() => {
      const page1Active = getByContentAndTestId('1', 'buttonNumberPage');
      expect(page1Active).toHaveAttribute('aria-current', 'page');
    });
  });

  it('should go to last page and apply style on last page button number', async () => {
    const lastButton = expectBeInTheDocumentByTestId('buttonLastPage');
    const paginationLink = lastButton.querySelector('a');
    fireEvent.click(paginationLink!);

    await waitFor(() => {
      const lastPageButton = getByContentAndTestId('4', 'buttonNumberPage');

      expect(lastPageButton).toHaveAttribute('aria-current', 'page');
    });
  });

  it('should click on next button and apply style on page button number 2', async () => {
    const lastButton = expectBeInTheDocumentByTestId('buttonNextPage');
    const paginationLink = lastButton.querySelector('a');
    fireEvent.click(paginationLink!);

    await waitFor(() => {
      const page2 = getByContentAndTestId('2', 'buttonNumberPage');
      expect(page2).toHaveAttribute('aria-current', 'page');
    });
  });

  it('should display typology filter options when the filter button is clicked', async () => {
    verifyTagsOptionsPresence('buttonTypologyFilter', 'buttonTypologyFilterOption');
  });

  it('should display layer filter options when the filter button is clicked', async () => {
    verifyTagsOptionsPresence('buttonLayerFilter', 'buttonLayerFilterOption');
  });

  it('should display status filter options when the filter button is clicked', async () => {
    verifyTagsOptionsPresence('buttonStatusFilter', 'buttonStatusFilterOption');
  });

  it("should show 'Limpar Filtros' button when filters are applied", async () => {
    const cleanFiltersSection = expectBeInTheDocumentByTestId('sectionCleanFilters');
    expect(cleanFiltersSection).toHaveClass('hidden');

    const typologyButton = expectBeInTheDocumentByTestId('buttonTypologyFilter');
    fireEvent.click(typologyButton);

    await waitFor(() => {
      const typologyOption = screen.getAllByTestId('buttonTypologyFilterOption')[0];
      fireEvent.click(typologyOption);
    });

    expect(cleanFiltersSection).not.toHaveClass('hidden');

    await waitFor(() => {
      const cleanFiltersButton = expectBeInTheDocumentByTestId('buttonCleanFilters');
      fireEvent.click(cleanFiltersButton);
    });

    const filtersSection = await screen.findByTestId('sectionCleanFilters');
    expect(filtersSection).toHaveClass('hidden');
  });

  it('should filter contracts by typology "ingestion" and display 4 results', async () => {
    await verifyTagsPresence(
      'buttonTypologyFilter',
      'buttonTypologyFilterOption',
      'ingestion',
      'typologyTag',
      4
    );
  });

  it('should filter contracts by layer "bronze" and display 4 results', async () => {
    await verifyTagsPresence('buttonLayerFilter', 'buttonLayerFilterOption', 'bronze', 'layerTag', 4);
  });

  it('should filter contracts by status "published" and display 3 results', async () => {
    await verifyTagsPresence('buttonStatusFilter', 'buttonStatusFilterOption', 'published', 'statusTag', 3);
  });
});
