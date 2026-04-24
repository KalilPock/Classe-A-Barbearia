# AI Agent Instructions - Classe-A-Barbearia

## Contexto Geral
Este repositório contém o código-fonte de um protótipo de aplicativo de agendamento de barbearia. É um monorepo que consiste em duas partes:
1. **api**: Uma API Node.js utilizando Express e SQLite (que posteriormente será migrado para PostgreSQL).
2. **mobile**: Um aplicativo React Native criado com Expo.

## Regras de Desenvolvimento

1. **Separação de Arquitetura**:
   - Todo código de backend (rotas, banco de dados, lógica de negócio) deve ir exclusivamente para a pasta `/api`.
   - Todo código de frontend mobile (telas, componentes, navegação) deve ir exclusivamente para a pasta `/mobile`.

2. **Backend (`/api`)**:
   - Utilize Node.js com Express.
   - O banco de dados atual é SQLite. Scripts de inicialização (`seed`) são recomendados para popular o banco de dados com dados de teste (ex: barbeiros e serviços padrão).
   - Use rotas RESTful para comunicação com o aplicativo.
   - Configure o CORS adequadamente.

3. **Frontend Mobile (`/mobile`)**:
   - Utilize React Native com Expo.
   - Utilize `React Navigation` para roteamento entre as telas.
   - Utilize `Axios` para conectar-se com a API.
   - Mantenha o design claro e objetivo (foco em MVP para validação).
   - Separe claramente os fluxos de interface do `Cliente` e do `Barbeiro`.

4. **Ambiente e Execução**:
   - Como agente, se precisar testar a integração, lembre-se de rodar o backend (`cd api && npm start`) em background enquanto testa o frontend.
   - Se testar comunicação de rede do app Expo para a API local, configure o IP corretamente no app.

5. **Práticas Gerais**:
   - Sempre verifique o que foi criado lendo os arquivos.
   - Não edite artefatos de build; modifique a fonte diretamente.
   - Resolva problemas de dependência lendo os logs de erro atentamente antes de tentar reinstalações aleatórias.
