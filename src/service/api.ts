/**
 * Função centralizada para realizar chamadas GET para a API.
 * @param url - A URL completa para a requisição (ex: 'https://api.example.com/products').
 * @returns Uma Promise que resolve com os dados da resposta em formato JSON.
 */
export async function apiGet<T>(url: string): Promise<T> {
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('An error occurred during the GET request:', error);
    throw new Error('An error occurred during the GET request');
  }
}
