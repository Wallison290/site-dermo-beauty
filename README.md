# Dermo Beauty Estética

Landing page responsiva da Dermo Beauty Estética, pronta para publicação na Vercel.

## Pré-requisitos

- Node.js 22 ou superior
- npm

## Rodar localmente

```bash
npm install
npm run dev:vercel
```

Abra `http://localhost:3000`.

## Verificar e gerar a versão de produção

```bash
npm run lint
npm run build:vercel
npm run start:vercel
```

## Publicar na Vercel

1. Descompacte o projeto.
2. Envie a pasta para um repositório Git ou importe diretamente na Vercel.
3. A Vercel reconhece o projeto como Next.js e usa o comando definido em `vercel.json`.
4. Depois da publicação, crie a variável `NEXT_PUBLIC_SITE_URL` com a URL final, sem barra no final.

## Onde alterar

- Textos, tratamentos, avaliações e links: `app/page.tsx`
- Cores, espaçamentos e responsividade: `app/globals.css`
- SEO e compartilhamento: `app/layout.tsx`
- Fotos: `public/assets/images/`
- Fonte: `public/assets/fonts/`
- Checklist de publicação: `IMAGENS-E-REVISAO.md`

## Informações importantes

- Os botões possuem mensagens diferentes para identificar a seção de origem do contato.
- Os links de conversão estão preparados para `dataLayer`.
- O mapa, telefone, Instagram e WhatsApp já estão funcionais.
- O domínio temporário usado no JSON-LD deve ser trocado após a publicação.
