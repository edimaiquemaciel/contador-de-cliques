# 📊 Contador React Simples

Uma aplicação básica em React que demonstra o uso do hook `useState` para criar um contador interativo. O projeto serve como exemplo prático de gerenciamento de estado, componentização e boas práticas de atualização de estado em React.

## 🚀 Tecnologias Utilizadas

- [React](https://react.dev/) (18+)
- JavaScript (ES6+)
- [Vite](https://vitejs.dev/) ou [Create React App](https://create-react-app.dev/) *(ajuste conforme seu bundler)*

## 📁 Estrutura do Projeto
src/
├── App.js # Componente raiz que renderiza o Contador
└── Contador.js # Componente com a lógica e interface do contador


## ⚡ Funcionalidades

- Exibição dinâmica e reativa do valor do contador
- Botão para incrementar o valor
- Uso do padrão de atualização funcional do `useState` (`setCount(prev => prev + 1)`) para garantir segurança em atualizações assíncronas
- Componentização simples e desacoplada

## 🛠️ Como Executar

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/[seu-usuario]/[nome-do-repo].git
   cd [nome-do-repo]
