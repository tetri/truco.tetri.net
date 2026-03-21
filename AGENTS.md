# AGENTS.md - truco.tetri.net

Instruções e diretrizes para agentes de IA que trabalham no projeto **truco.tetri.net**.

## Visão Geral

Aplicação web para o jogo de cartas Truco, focada em animações fluidas e interface interativa.

## Stack Técnica

- **Frontend:** React 19 + TypeScript.
- **Animações:** Framer Motion.
- **CSS:** Tailwind CSS v4.
- **Build Tool:** Vite.
- **Hospedagem:** Netlify.

## Rodapé Padrão (Obrigatório)

Todas as páginas externas devem conter o seguinte link de rodapé para a marca tetri.net:

```html
<a href="/" class="group flex items-center gap-2">
    <span class="text-xl font-extrabold font-sans tracking-tighter text-white transition-all group-hover:tracking-normal">
        tetri<span class="text-blue-400">.</span>net
    </span>
</a>
```

## Regras para Agentes

1. **Performance de Animação:** Utilize Framer Motion de forma eficiente para garantir 60fps em dispositivos móveis.
2. **Estado do Jogo:** Mantenha a lógica do jogo separada da interface sempre que possível.
3. **PWA:** O projeto utiliza `vite-plugin-pwa`, garanta que as atualizações mantenham a compatibilidade offline.
4. **Build:** Validar alterações com `npm run build`.
