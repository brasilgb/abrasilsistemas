### Prompt para o Claude — Finalizar os ajustes comerciais e fazer push

Conclua os ajustes no projeto da **ABrasil Sistemas** a partir das alterações locais já feitas.

1. **VetorSmart e VetorFlex**  
   Ambos estão **prontos e em revisão antes da liberação comercial**. Use o selo **“Em revisão”** em todas as exibições de status. No VetorSmart, substitua “Em demonstração”. Se o VetorFlex ainda estiver fora do catálogo, inclua-o na grade existente com as informações confirmadas no projeto. Mantenha “Solicitar demonstração” onde a demonstração estiver disponível.

2. **Acompanhamento**  
   Use exatamente este texto:

   > As condições de suporte e as revisões após a implantação ficam definidas na proposta.

   Ajuste os trechos que prometem acompanhamento nas primeiras semanas ou suporte direto com a equipe que desenvolveu. Preserve o exemplo prático da assistência técnica.

3. **Validação final**  
   Execute os testes direcionados do site público, `npx tsc --noEmit` e `npm run build`. Confira os dois selos na home e nas páginas correspondentes, o texto de acompanhamento e os destinos dos CTAs. Se houver navegador disponível, confira a primeira dobra em desktop e celular. Caso contrário, valide pelo HTML gerado e registre a pendência visual. Trabalhe localmente, sem containers e sem deploy na VPS.

4. **Commit e push autorizados**  
   Revise `git status` e o diff. Inclua no commit as alterações comerciais desta etapa e o `public/build/` regenerado, pois ele é versionado. Preserve as alterações alheias ao escopo. Faça o push para a branch de entrega no remoto do projeto, sem `--force`, e confirme que o SHA remoto corresponde ao commit enviado. Se a ABrasil for um submódulo do `infra-abrasil`, publique primeiro o commit da aplicação e só então atualize e publique o ponteiro no repositório principal, caso ele faça parte desta entrega.

Atualize o `executed.md` e informe os testes executados, a branch, o hash do commit, o resultado do push e qualquer pendência. **A entrega termina com o push verificado.**
