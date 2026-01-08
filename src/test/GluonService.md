# Bem vindo ao template do Gluon Service Hub Micro Portal

## Sumário

- [O que é um Micro Portal?](#o-que-é-um-micro-portal)
- [Micro Portal utilizando Web Component](#micro-portal-utilizando-web-component)
- [Entendendo um Pouco sobre Web Components](#entendendo-um-pouco-sobre-web-components)
    - [Ciclo de Vida dos Web Components](#ciclo-de-vida-dos-web-components)
    - [Shadow DOM e Shadow Root](#shadow-dom-e-shadow-root)
- [Como Funciona o Processo de Build](#como-funciona-o-processo-de-build)
- [Como Funciona a Navegação Interna do Micro Portal](#como-funciona-a-navegação-interna-do-micro-portal)
    - [Path Context](#sobre-o-path-context)
    - [Componente Redirect](#componente-redirect)
- [Executando o Projeto](#executando-o-projeto)
    - [Ambiente Local (Desenvolvimento)](#ambiente-local-desenvolvimento)
    - [Ambiente Integrado (Build e Servidor Estático)](#ambiente-integrado-build-e-servidor-estático)
- [Entendendo o ENV VITE_PROJECT_ID](#entendendo-o-env-vite_project_id)
- [Sobre as Bibliotecas Incluídas no Projeto](#sobre-as-bibliotecas-incluídas-no-projeto)

## O que é um Micro Portal ?

Um Micro Portal é uma abordagem de arquitetura para aplicações web que divide a interface do usuário em módulos menores e independentes. Cada módulo, ou "Micro Portal", pode ser desenvolvido, testado, implantado e escalado de forma autônoma, permitindo que times diferentes trabalhem em partes distintas da aplicação sem dependências pesadas entre si. Essa separação aumenta a flexibilidade, facilita a manutenção e possibilita o uso de diferentes tecnologias em cada módulo, se necessário.

## Micro Portal utilizando Web Component

O template do Gluon Service Hub para Micro Portal utiliza uma estratégia baseada em web components. Apesar de toda a aplicação funcionar como uma aplicação web normal, durante o processo de build ela gera um web component que pode ser facilmente incorporado na aplicação core do Gluon Service Hub. No exemplo do arquivo `my-web-component.tsx`, o componente estende `HTMLElement` e utiliza o `Shadow DOM` para encapsular seu conteúdo. Durante a montagem (método connectedCallback), a aplicação React é renderizada dentro do shadow root, possibilitando a integração do Micro Portal na aplicação principal sem conflitos de estilos ou escopo.

### Entendendo um pouco sobre Web Components

Um web component é um elemento customizado que segue padrões nativos do navegador e permite a criação de componentes reutilizáveis e encapsulados. Ele é composto por três tecnologias principais:
<br>
  - **Custom Elements:** Permite definir novos elementos com um comportamento específico.
<br>
  - **Shadow DOM:** Cria um DOM "sombra" encapsulado, isolando o estilo e a marcação do componente do restante da página.
<br>
  - **HTML Templates:** Define estruturas de marcação que podem ser reutilizadas.

#### Ciclo de Vida dos Web Components

Os web components, quando definidos como classes que estendem HTMLElement, possuem métodos especiais que controlam seu ciclo de vida:
<br>
  - **constructor:** Inicializa o componente e é executado quando a instância é criada.
<br>
  - **connectedCallback:** Chamado quando o componente é inserido no DOM. Aqui é comum renderizar o conteúdo, como no exemplo onde a aplicação React é renderizada dentro do shadow root.
<br>
  - **disconnectedCallback:** Executado quando o componente é removido do DOM, permitindo limpar recursos ou desanexar listeners.
<br>
  - **adoptedCallback:** Invocado quando o elemento é movido para um novo documento, por exemplo, durante operações de iframe.

#### Shadow DOM e Shadow Root

- **Shadow DOM:** É uma tecnologia que permite criar um DOM separado e encapsulado dentro do componente. Isso significa que estilos e scripts definidos dentro do shadow DOM não afetam o documento principal e vice-versa, protegendo o componente contra conflitos de estilos.
  <br>
- **Shadow Root:** É a raiz do shadow DOM, criada geralmente com this.attachShadow({ mode: 'open' }). Toda a árvore DOM do componente fica dentro desse contexto encapsulado.
  <br>
- **Para saber mais, consulte a documentação do [MDN Web Components](https://developer.mozilla.org/pt-BR/docs/Web/Web_Components), que explica com mais detalhes cada um desses conceitos**

## Como funciona o processo de build

O build do nosso Micro Portal utiliza o [Vite](https://vitejs.dev/), uma ferramenta de build moderna e extremamente rápida, que facilita o desenvolvimento, a empacotação e a otimização da aplicação. No arquivo [vite.config.ts](#file:vite.config.ts-context) definimos as configurações necessárias, como o ponto de entrada, o nome da biblioteca, o formato de saída e o diretório onde os arquivos compilados serão gerados. Essas configurações são essenciais para que a aplicação seja construída corretamente e gere os artefatos esperados.

Os arquivos que geram o web component são:

- **[my-web-component.tsx](#file:my-web-component.tsx-context):**  
    Esse arquivo define o componente customizado, que estende `HTMLElement`. Nele, é criado um _shadow DOM_ e, no método `connectedCallback`, a aplicação React é renderizada dentro do _shadow root_. Essa estrutura permite que o Micro Portal seja encapsulado e isolado, evitando conflitos de estilos e escopo com a aplicação core.
  <br>
- **[index.tsx](#file:index.tsx-context):**  
    Esse arquivo é responsável por registrar o web component. Através do `customElements.define`, é definida a tag que será utilizada para incorporar o Micro Portal na aplicação. Nessa etapa, é utilizado um UUID gerado dinamicamente, que representa o ID de cadastro do seu Micro Portal no catálogo do Gluon Service Hub.
  <br>

### ⚠️ Atenção

**Modificar esses arquivos pode fazer com que o seu Micro Portal não funcione corretamente. Qualquer alteração indevida na configuração do Vite ou na estrutura dos arquivos que geram o web component pode comprometer a integração e o funcionamento do seu Micro Portal na aplicação core do Gluon Service Hub.**

## Como funciona a navegação interna do Micro Portal

A navegação interna do Micro Portal utiliza o React Router para gerenciar as rotas dentro do Micro Portal. Entretanto, como a aplicação core também utiliza o React Router, a navegação do Micro Portal se inicia a partir do contexto de path definido pela core. Esse contexto é passado para o Micro Portal para que a sincronização da navegação seja a mais fluida possível e a experiência do usuário seja consistente com o histórico do browser.

No arquivo [App.tsx](#file:App.tsx-context), o contexto de path é recebido via propriedade e é utilizado para configurar o React Router com as rotas internas, por exemplo:

```tsx
// filepath: src/App.tsx
import { useEffect } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { usePathState } from './context/path-context';
import { Home, Overview } from './pages';
import { Main } from './layout';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Redirect } from './layout/main/components';

const queryClient = new QueryClient();

type AppProps = {
  path: string;
};

const router = createBrowserRouter([
  {
    path: '/features/mfe/:mfeId/*',
    element: <Main />,
    children: [
      {
        path: 'home',
        element: <Home />,
      },
      {
        path: 'page',
        element: <Overview />,
      },
    ],
  },
  {
    path: '*',
    element: <Redirect />,
  },
]);

function App({ path }: AppProps) {
  const [_, setPath] = usePathState();

  useEffect(() => {
    setPath({
      currentPath: path,
    });
  }, [path, setPath]);

  return (
    <QueryClientProvider client={queryClient}>
            <RouterProvider router={router} />   {' '}
    </QueryClientProvider>
  );
}

export default App;
```

### Sobre o Path Context

O arquivo [path-context.tsx](#file:path-context.tsx-context) define um contexto do React que armazena e compartilha o estado da rota atual, ou seja, o path definido pela aplicação core. Esse contexto é fundamental para sincronizar a navegação do Micro Portal com a navegação da aplicação principal.

#### Como Funciona

- **Criação do Contexto:**  
    O `PathContext` é criado utilizando o `createContext` e gerencia um estado que contém a propriedade `currentPath`. Esse estado é iniciado com o valor `'/'`.

- **Provider:**  
    O componente `PathProvider` encapsula os componentes filhos e fornece o estado do path por meio do React Context. Assim, qualquer componente dentro dessa árvore pode acessar e modificar o path da aplicação.

- **Utilização no Micro Portal:**  
    No arquivo [my-web-component.tsx](#file:my-web-component.tsx-1-context), o `PathProvider` é utilizado para envolver o componente `App`. Dessa forma, o Micro Portal passa a ter acesso ao context path que contém a rota definida pela aplicação core. Isso auxilia, por exemplo, na sincronização da navegação interna do Micro Portal e na utilização do history do browser, garantindo uma experiência de navegação integrada entre o Micro Portal e a aplicação core.

#### Component redirect

Para garantir uma navegação integrada e fluida, foi criado o componente Redirect, definido em redirect.tsx. Esse componente é responsável por verificar em qual rota o Micro Portal se encontra, baseado na rota atual da aplicação core, e redirecionar exatamente para o componente solicitado. Dessa forma, o uso do history do browser proporciona uma experiência contínua e sem saltos inesperados:

```tsx
// filepath: src/layout/main/components/redirect/redirect.tsx
import { useMemo } from 'react';
import { usePathState } from '@/context/path-context';
import { Navigate } from 'react-router';

export const Redirect = () => {
  const [{ currentPath }] = usePathState();

  const handlerRedirect = useMemo(() => {
    if (window.location.pathname === currentPath)
      return <Navigate to={window.location.pathname} replace={true} />;
    return <></>;
  }, [currentPath]);

  return handlerRedirect;
};
```

### ⚠️ Atenção:

Modificar esses componentes, especialmente o Redirect, pode fazer com que o seu Micro Portal não navegue corretamente. Alterações indevidas podem comprometer a sincronização entre a navegação do Micro Portal e da aplicação core, afetando o uso do history do browser e o compartilhamento de links.

## Executando o Projeto

O arquivo [package.json](#file:package.json-context) define vários scripts úteis para o desenvolvimento. A seguir, explicamos como executar o projeto tanto em ambiente local (dev) quanto em ambiente integrado utilizando o script `server`.

### Ambiente Local (Desenvolvimento)

- **Comando:** `npm run dev`
- **O que faz:**  
    Inicia o Vite em modo de desenvolvimento. Esse comando levanta um servidor de desenvolvimento que roda a aplicação como uma aplicação React normal, com recarregamento automático e outras funcionalidades para facilitar o desenvolvimento.

### Ambiente Integrado (Build e Servidor Estático)

- **Comando:** `npm run server`
- **O que faz:**  
    1. Executa o comando `tsc -b` para construir os arquivos TypeScript.  
    2. Executa o comando `vite build` para realizar a compilação da aplicação e gerar os artefatos no diretório `dist`.  
    3. Utiliza o `http-server` para servir de forma estática os arquivos gerados, criando um ambiente similar ao de um servidor de aplicação (como o Nginx). Esse cenário permite visualizar a integração do Gluon Service Hub, por exemplo, através do card feature local, onde o Micro Portal é incorporado em um ambiente mais realista.

> **Dica para o ambiente Windows:**  
> Caso o script `server` apresente problemas no Windows (por conta da diferença na execução de comandos ou caminhos), uma possível solução é utilizar um pacote como o [cross-env](https://www.npmjs.com/package/cross-env) para padronizar as variáveis de ambiente ou ajustar o caminho do `http-server` conforme necessário.

### Resumo

- `npm run dev`: Subirá a aplicação em ambiente local utilizando o Vite para um desenvolvimento ágil.
- `npm run server`: Executa o build da aplicação e inicia um servidor estático (simulando um ambiente de produção, como o Nginx) para observar a integração do Gluon Service Hub em um cenário integrado.

Com esses comandos, você pode desenvolver e testar seu Micro Portal tanto isoladamente quanto dentro de um contexto mais integrado, garantindo que a navegação, build e a integração com a aplicação core do Gluon Service Hub funcionem conforme esperado.

## Entendendo o ENV VITE_PROJECT_ID

A variável de ambiente `VITE_PROJECT_ID`, definida no arquivo [`.env.production`](#file:.env.production-context), é utilizada para identificar unicamente o seu Micro Portal no catálogo do Gluon Service Hub. Esse identificador, que normalmente é um UUID (como no exemplo `7a301e9b-0e2c-4bd6-a1d2-699feaf4316e`), é empregado durante o processo de build para gerar a tag do web component.

No arquivo [index.tsx](#file:index.tsx-context), por exemplo, o valor de `VITE_PROJECT_ID` é utilizado para definir o nome da tag do componente através do `customElements.define`, garantindo um namespace único para evitar conflitos com outros Micro Portais. Isso é fundamental para que a integração com a aplicação core ocorra de forma segura e padronizada.

## Sobre as Bibliotecas Incluídas no Projeto

O arquivo [package.json](#file:package.json-context) já vem configurado com diversas bibliotecas que auxiliam no desenvolvimento do Micro Portal. Confira as principais:
<br>

- **Tailwind CSS (TW):**  
    Essa é a única dependência obrigatória para a construção dos estilos na aplicação.  
    **Documentação:** [Tailwind CSS Docs](https://tailwindcss.com/docs)
  <br>
- **Shadcn:**  
    Embora o nome "shadcn" não apareça explicitamente como um pacote no projeto, ele se refere a um conjunto de componentes de UI que podem ser utilizados para acelerar o desenvolvimento das interfaces. A utilização desses componentes é opcional e pode ser ajustada de acordo com a necessidade do desenvolvedor.  
    **Documentação (exemplo de referência):** [shadcn/ui](https://ui.shadcn.com/)
  <br>
- **React Query (@tanstack/react-query):**  
    Essa biblioteca auxilia no gerenciamento do estado assíncrono e no cache de dados oriundos de requisições API, melhorando o desempenho da aplicação.  
    **Documentação:** [TanStack Query Docs](https://tanstack.com/query/latest/docs/overview)
  <br>
- **React Store (@tanstack/react-store):**  
    Fornece uma forma leve e reativa de gerenciar o estado compartilhado na aplicação. Assim como o React Query, seu uso é opcional e pode ser removido se não for necessário para o seu fluxo de trabalho.  
    **Documentação:** [TanStack Store Docs](https://tanstack.com/store)
  <br>
