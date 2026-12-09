# StockMain

Sistema de gestão de estoque desenvolvido com React, JavaScript e Vite.

## Funcionalidades
- Cadastro, edição, consulta e exclusão de produtos.
- Entradas, saídas, alertas de estoque e histórico.
- Relatórios e exportação CSV.
- Cadastro e login locais.
- Interface responsiva para desktop e dispositivos móveis.
- Tema claro e escuro.

## Armazenamento
O StockMain não utiliza banco de dados nem Google Drive. Contas, produtos, movimentações e preferências são armazenados no LocalStorage do navegador. Cada navegador/dispositivo possui seus próprios dados; não existe sincronização entre aparelhos. Limpar os dados do navegador pode apagar o estoque. Exporte cópias de segurança regularmente.

**Limitação importante:** autenticação e permissões armazenadas no navegador não são segurança real. Não utilize esta versão para dados confidenciais nem considere os perfis locais uma barreira contra usuários que tenham acesso ao dispositivo.

## Desenvolvimento
```bash
npm install
npm run dev
npm run build
npm test
```

A publicação é feita pela Vercel a partir do repositório GitHub.
