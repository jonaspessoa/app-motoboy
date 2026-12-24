# Revisão estática — protótipo Expo Moto Radar

**Data:** 24/12/2026  
**Revisor:** ChatGPT  
**Branch revisada:** `feat/prototipo-expo-nativo`  
**Commit-base conhecido:** `160bd04`  
**Escopo:** leitura estática dos arquivos publicados em `mobile/`. Não houve execução local, instalação de dependências, typecheck, build ou teste em dispositivo. Esta revisão não altera a implementação da Muse.

## Resultado executivo

O protótipo tem uma base organizada e comunica corretamente que demanda e localização são simuladas. A separação inicial entre telas, componentes, contexto, dados, serviços e tokens é adequada para continuar evoluindo.

**Status: aprovado como protótipo demonstrativo inicial; não aprovado como versão funcional próxima de produção.** O mapa ainda é ilustrativo, localização é fixa, login/cadastro não autenticam, tema claro não existe e várias preferências são apenas visuais.

## Achados

### R1 — [P1 antes de produção] Login e cadastro não autenticam nem persistem sessão

**Arquivos:** `mobile/src/app/login.tsx`, `mobile/src/app/cadastro.tsx`, `mobile/src/context/AuthContext.tsx`

Os formulários validam apenas presença de `@` e comprimento mínimo de senha. Em seguida, chamam `signIn(nome, email)`, que apenas atualiza estado React em memória. Qualquer combinação que passe pela validação entra; a senha não é enviada nem verificada. Ao reiniciar o app, a sessão desaparece.

Isso está comentado como demonstrativo e é aceitável no protótipo, mas não pode ser confundido com autenticação real. Antes de produção, integrar backend, validação server-side, tratamento de sessão/token em armazenamento seguro, estados de carregamento/erro e recuperação de senha.

### R2 — [P1 para o requisito atual] O mapa e a posição do entregador são ilustrativos

**Arquivos:** `mobile/src/components/DemandMap.tsx`, `mobile/src/services/location.ts`, `mobile/package.json`

O componente desenha uma grade, ruas e marcadores sobre um `View`; não usa SDK cartográfico. `REFERENCE_LOCATION` é uma coordenada fixa na Sé/SP, e `getUserLocation()` sempre devolve esse valor. Não há dependência `expo-location` nem solicitação de permissão.

O README reconhece isso, portanto não é um defeito escondido, mas é bloqueador para chamar a experiência de mapa/localização real. Integrar um SDK nativo compatível com Expo, obter permissão em contexto, tratar negada/restrita/indisponível, mostrar precisão e nunca apresentar a coordenada de referência como GPS do usuário.

### R3 — [P2] O estado de “região salva” não salva nada

**Arquivo:** `mobile/src/app/regiao/[id].tsx`

O botão “Ir para esta região” só executa `setSaved(true)` e altera o rótulo para “Região salva”. Não há persistência, lista de favoritos nem navegação/rota. O texto induz a uma ação que não acontece.

Renomear para ação demonstrativa explícita ou implementar a funcionalidade (persistência local/API e destino real). Enquanto não existir, evitar afirmar que salvou.

### R4 — [P2] Preferências do perfil são elementos estáticos

**Arquivo:** `mobile/src/app/(tabs)/perfil.tsx`

Tema “Escuro”, alertas “Em breve”, localização “Simulada” e região favorita “Sé” são exibidos como chips/linhas, sem controles ou persistência. Não há alternância de tema nem gerenciamento de alertas/favoritos.

O estado deve permanecer claramente informativo até a implementação. O tema claro é requisito conhecido e ainda está pendente.

### R5 — [P2] Links de termos e privacidade não existem no cadastro

**Arquivo:** `mobile/src/app/cadastro.tsx`

O texto diz “Ao continuar, você concorda com os termos de uso e a política de privacidade”, mas não há links nem telas/URLs acessíveis. Para um cadastro real, disponibilizar os documentos e registrar a versão aceita; no protótipo, identificar o texto como placeholder ou remover a afirmação de consentimento.

### R6 — [P2] A tela inicial assume que sempre haverá regiões

**Arquivo:** `mobile/src/app/(tabs)/inicio.tsx`

A tela usa `const top = regions[0]` e acessa `top.id`, `top.nome` e outras propriedades sem estado vazio. Hoje o mock contém dez itens, mas uma resposta vazia da futura API causará erro de renderização. Criar estados explícitos de carregamento, vazio e falha antes de conectar a fonte remota.

### R7 — [P3] Instruções de execução podem induzir a executar npm no diretório errado

**Arquivo:** `mobile/README.md`

O README mostra `npm install` e `npx expo start`, mas não explicita que os comandos devem ser executados dentro de `mobile/` quando o clone é feito na raiz do repositório. Acrescentar `cd mobile` para evitar instalação no pacote web da raiz.

### R8 — [P3] Nome do pacote diverge entre package.json e package-lock.json

**Arquivos:** `mobile/package.json`, `mobile/package-lock.json`

O `package.json` declara `name: app-motoboy`, enquanto a raiz do lockfile declara `app-motoboy-expo`. Padronizar o nome e regenerar o lockfile com a versão de npm usada no projeto. Não foi executado `npm ci`, portanto não afirmo que isso atualmente bloqueia a instalação.

## Pontos positivos

- Demanda simulada explicitamente documentada no README, nos dados e em componentes visuais.
- O serviço de demanda está isolado do componente de tela.
- Tokens de design e fontes estão centralizados.
- Há tratamento de região inexistente na tela de detalhe.
- O projeto usa TypeScript estrito e possui script de typecheck.
- A tela de login/cadastro é transparente quanto ao caráter demonstrativo no comentário do código.

## Verificações não realizadas

- `npm ci`
- `npm run typecheck`
- `npx expo-doctor`
- `npx expo export` / build nativo
- Testes em Android/iOS, acessibilidade, navegação e comportamento offline
- Comparação visual tela a tela com o Figma

Essas verificações exigem checkout/execução do projeto e não foram possíveis nesta revisão estática via leitura dos arquivos publicados.

## Ordem recomendada de correção

1. Confirmar com a implementação da Muse o escopo exato do mapa nativo e da geolocalização real; não duplicar trabalho.
2. Adicionar estados de carregamento/vazio/erro para a fonte de demanda.
3. Corrigir a semântica de “salvar região” e das preferências estáticas.
4. Fechar termos/privacidade antes de qualquer cadastro real.
5. Ajustar README e consistência do lockfile.
6. Executar typecheck, Expo Doctor, export/build e testes em dispositivo após sincronizar a versão integrada.

**Conclusão:** a estrutura é promissora para prototipagem, mas a próxima revisão deve ser feita sobre a versão completa de 25 telas e os serviços reais quando a Muse publicar sua branch/PR. Nenhuma alteração foi feita nos arquivos de implementação da Muse.
