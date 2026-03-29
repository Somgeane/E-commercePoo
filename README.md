#  Projeto E-commerce com POO em TypeScript

##  Descrição
Este projeto consiste no desenvolvimento de um sistema básico de e-commerce utilizando TypeScript, com foco na aplicação de conceitos de Programação Orientada a Objetos (POO) e tipagem estática.

A aplicação simula funcionalidades essenciais como gerenciamento de produtos, usuários e carrinho de compras.


## Tecnologias utilizadas
- TypeScript
- Node.js


##  Estrutura do Projeto
ecommerce-poo/
 ├── src/
 │    └── index.ts
 ├── dist/
 │    └── index.js
 ├── package.json
 ├── tsconfig.json
 └── README.md 


##  Funcionalidades

###  Produtos e Categorias
- Definição de Product e Category com tipagem forte
- Associação de produtos a categorias

###  Usuários
- Classe User com controle de permissões
- Uso de Enum para garantir roles válidas:
  - ADMIN
  - CUSTOMER

###  Carrinho de Compras
- Adição de produtos ao carrinho
- Atualização de quantidade sem duplicar itens
- Cálculo automático de:
  - Total de itens
  - Valor total da compra


##  Conceitos aplicados
- Programação Orientada a Objetos (POO)
- Tipagem estática com TypeScript
- Enum para controle de permissões
- High-Order Functions:
  - .some()
  - .reduce()


##  Como executar o projeto

1. Instale as dependências:
```bash
npm install