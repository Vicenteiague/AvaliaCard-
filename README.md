# Google Review Card — Landing Page

Landing page desenvolvida em **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion (`motion`)** e **Lucide React** para apresentar o **Google Review Card** (cartão físico e digital com tecnologia NFC e QR Code para coleta de avaliações no Google).

## Stack Utilizada

- **React 19** + **TypeScript**
- **Vite** + **Tailwind CSS v4**
- **motion** (`motion/react`, Framer Motion v12)
- **lucide-react** para ícones minimalistas

## Estrutura do Projeto

```text
├── index.html
├── package.json
├── README.md
└── src
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── data
    │   └── reviewCardData.ts
    └── components
        ├── CustomBrandStudio.tsx
        ├── Navbar.tsx
        ├── NfcLuxuryCard3D.tsx
        ├── RequestCardModal.tsx
        ├── SmartphoneDemo.tsx
        └── SpotlightSurface.tsx
```

## Como Executar Localmente

1. Instale as dependências:

```bash
npm install
```

2. Inicie o servidor de desenvolvimento na porta `3000`:

```bash
npm run dev
```

3. Para gerar a versão de produção:

```bash
npm run build
```

4. Para verificar tipagem TypeScript:

```bash
npm run lint
```
