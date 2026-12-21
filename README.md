# brazil-kit

Validação e formatação dos dados que todo sistema brasileiro precisa: **CPF, CNPJ (inclusive o novo alfanumérico), telefone, CEP, chave Pix e valores em reais.**
TypeScript, **zero dependências**, ESM e CommonJS, com testes e cobertura de 100% das linhas.

[![CI](https://github.com/asafedev-br/brazil-kit/actions/workflows/ci.yml/badge.svg)](https://github.com/asafedev-br/brazil-kit/actions/workflows/ci.yml)
![license](https://img.shields.io/badge/license-MIT-14B8C6)
![deps](https://img.shields.io/badge/dependencies-0-brightgreen)

> English summary: dependency-free TypeScript helpers to validate and format Brazilian tax IDs (CPF, numeric and alphanumeric CNPJ), phone numbers, postal codes, Pix keys and BRL amounts.

## Por que existe

- Desde **julho de 2026** a Receita Federal emite **CNPJ alfanumérico** (letras de A a Z nas 12 primeiras posições). Muita biblioteca ainda só aceita números e passa a rejeitar empresas reais. Aqui o cálculo dos dígitos já segue a regra nova.
- Dinheiro em ponto flutuante dá erro de centavos. As funções de valores trabalham em **centavos inteiros** e dividem parcelas sem perder nenhum centavo.
- Links de WhatsApp e telefones aceitam as variações que o usuário digita de verdade: `+55`, `0` antes do DDD, máscara, espaços.

## Instalação

```bash
npm install brazil-kit
```

## Uso

```ts
import {
  isValidCpf, formatCpf,
  isValidCnpj, formatCnpj,
  parsePhone, whatsappLink,
  detectPixKey,
  formatBrl, parseBrlToCents, splitCents,
} from "brazil-kit";

isValidCpf("529.982.247-25");        // true
formatCpf("52998224725");            // "529.982.247-25"

isValidCnpj("11.222.333/0001-81");   // true (numérico)
isValidCnpj("12.ABC.345/01DE-35");   // true (alfanumérico)

parsePhone("+55 83 98831-9799");
// { ddd: "83", kind: "mobile", formatted: "(83) 98831-9799", whatsapp: "5583988319799", ... }

whatsappLink("(83) 98831-9799", "Olá! Quero agendar.");
// "https://wa.me/5583988319799?text=Ol%C3%A1!%20Quero%20agendar."

detectPixKey("contato@exemplo.com.br"); // "email"
detectPixKey("+5583988319799");         // "phone"

formatBrl(1234.5);                   // "R$ 1.234,50"
parseBrlToCents("R$ 1.234,50");      // 123450
splitCents(10000, 3);                // [3334, 3333, 3333]
```

## API

| Função | O que faz |
|---|---|
| `isValidCpf`, `formatCpf`, `generateCpf` | Valida, formata e gera CPF (o gerador aceita um `random` injetado, bom para testes determinísticos) |
| `isValidCnpj`, `formatCnpj`, `cnpjCheckDigits`, `cleanCnpj` | CNPJ numérico e alfanumérico |
| `parsePhone`, `isValidPhone`, `whatsappLink` | Telefone BR (DDD real, celular com 9, fixo), link `wa.me` |
| `isValidCep`, `formatCep` | CEP, sem consulta externa |
| `detectPixKey`, `isValidPixKey` | Descobre o tipo da chave: `cpf`, `cnpj`, `email`, `phone`, `random` |
| `formatBrl`, `parseBrlToCents`, `splitCents` | Reais, centavos inteiros e divisão de parcelas |

## Decisões de projeto

- **Funções puras, sem estado e sem efeitos.** Fáceis de testar e de usar no navegador, no Node ou em edge functions.
- **Entrada suja é normal.** Tudo aceita máscara e espaços; a validação decide só depois de limpar.
- **Rejeita o que "passa na conta" mas não existe**, como `111.111.111-11`.
- **Sem consulta de rede.** CEP e CNPJ são validados só pelo formato e pelos dígitos. Existência na base da Receita ou dos Correios é outro assunto.
- **Cobertura mínima exigida no CI** (linhas 95%, ramos 90%), em Node 18, 20 e 22.

## Desenvolvimento

```bash
npm install
npm run typecheck
npm test
npm run test:coverage
npm run build
```

## Licença

MIT. Feito por [Asafe](https://asafeweb.com.br).
