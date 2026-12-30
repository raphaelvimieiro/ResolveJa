# Especificação do Projeto

Nesta seção, serão apresentados os principais perfis que utilizarão o sistema e suas respectivas necessidades.

## Perfis de Usuários


<table>
<tbody>
<tr align=center>
<th colspan="2">Cliente </th>
</tr>
<tr>
<td width="150px"><b>Descrição</b></td>
<td width="600px">Pessoas que necessitam de mão de obra para o seu serviço</td>
</tr>
<tr>
<td><b>Necessidades</b></td>
<td>


1. Avaliar o portifólio do trabalhador antes de contratá-lo para ver se o profissional irá atender as suas necessidades.
2. Encontrar de maneira rápida e prática um trabalhador que realize determinado serviço.
3. Ter segurança no serviço/trabalhador que irá contratar.
4. Ver avaliação e experiência de outros clientes.
5. Comparar diferentes profissionais para escolher aquele que melhor atende às suas necessidades.
6. Entrar em contato com o profissional para solicitar o serviço.


</td>
</tr>
</tbody>
</table>

<table>
<tbody>
<tr align=center>
<th colspan="2">Perfil Nome </th>
</tr>
<tr>
<td width="150px"><b>Descrição</b></td>
<td width="600px">Trabalhador pronto para ofertar o seu serviço</td>
</tr>
<tr>
<td><b>Necessidades</b></td>
<td>


1. Criar um perfil profissional.
2. Apresentar seu portfólio e os serviços que realiza.
3. Divulgar seus trabalhos para novos clientes.
4. Receber novas oportunidades de trabalho.
5. Ter mais visibilidade dentro da plataforma.
6. Facilitar o contato com pessoas interessadas em contratar seus serviços.


</td>
</tr>
</tbody>
</table>

A partir dos perfis identificados, foram definidas as principais necessidades e objetivos dos usuários do sistema.

## Histórias de Usuários

|EU COMO   | QUERO/PRECISO |PARA                |
|--------------------|---------------------------|----------------------------------|
| Cliente  | Visualizar o portfólio e as avaliações dos profissionais.  |  Para conhecer melhor o trabalho do profissional e ter mais segurança antes de contratá-lo.  |
| Cliente |  Encontrar rapidamente profissionais que realizem o serviço que preciso.  |  Para contratar um profissional adequado sem precisar depender apenas de indicações de amigos ou familiares. |
| Cliente |  Comparar diferentes profissionais e serviços. |  Para escolher aquele que melhor atende às minhas necessidades. |
| Profissional | Divulgar meus serviços e apresentar meu portfólio. |  Para mostrar meu trabalho e aumentar chances de conseguir novos clientes. | 
|Profissional | Receber solicitações de clientes interessados nos meus serviços. |  Para aumentar minhas oportunidades de trabalho e conseguir novas demandas. |
| Profissional | Receber avalições dos clientes após realizar um serviço.  |  Para construir uma boa reputação na plataforma e transmitir mais confiança para futuros clientes. |
| Cliente/Profissional | Entrar em contato com a equipe de suporte  |  Para resolver eventuais problemas durante a navegação. |
| Cliente | Editar meus dados cadastrais e alterar minha senha  |  Manter minhas informações atualizadas. |

## Requisitos do Projeto

### Requisitos Funcionais

|ID | Descrição | Prioridade |
|---|---|---|
|RF‑01|Criação de conta de usuário para o perfil Cliente.|ALTA| 
|RF‑02|Criação de conta de usuário para o perfil Profissional.|ALTA|
|RF‑03|Login na conta de usuário para o perfil Cliente.|ALTA|
|RF‑04|Login na conta de usuário para o perfil Profissional.|ALTA|
|RF‑05|Usuário do perfil Cliente deve poder recuperar sua senha.|MÉDIA|
|RF‑06|Usuário do perfil Profissional deve poder recuperar sua senha.|MÉDIA|
|RF‑07|Usuário do perfil Cliente deve poder apagar sua conta.|BAIXA|
|RF‑08|Usuário do perfil Profissional deve poder apagar sua conta.|BAIXA|
|RF‑09|O usuário do perfil Profissional deverá poder criar e editar seu portfólio.|ALTA|
|RF‑10|O usuário do perfil Cliente deverá poder solicitar um orçamento a um perfil Profissional.|ALTA|
|RF‑11|Usuário do perfil Cliente deve avaliar o usuário do perfil Profissional contratado para realização do serviço, com observações opcionais.|ALTA|
|RF‑12|Usuário do perfil Profissional deve poder avaliar o usuário Cliente contratante do serviço com observações obrigatórias.|MÉDIA|
|RF‑13|Usuário do perfil Profissional deve poder mandar mensagem para o usuário do perfil Cliente.|MÉDIA|
|RF‑14|O usuário do perfil Cliente poderá acessar uma lista/painel de usuários de perfil Profissional.|ALTA|
|RF‑15|O usuário do perfil Cliente deverá poder filtrar a lista/painel de usuários do perfil Profissional de acordo com as suas necessidades.|ALTA|
|RF‑16|O usuário do perfil Profissional deverá poder adicionar até 10 fotos ao seu portfólio.|ALTA|
|RF‑17|O usuário do perfil Cliente deve poder favoritar um ou mais usuários do perfil Profissional.|BAIXA|
|RF-18|Os usuários de ambos os perfils devem poder entrar em contato com a equipe de suporte. |MÉDIA| 
|RF-19|O usuário do perfil profissional deve poder visualizar todas as suas avaliações recebidas em uma interface própria. |MÉDIA|    
|RF-20|O usuário do perfil Cliente deve poder editar seus dados pessoais, de endereço e de contato, e alterar sua senha. |MÉDIA|

**Prioridade: Alta / Média / Baixa. 

Os requisitos não funcionais definem as características de qualidade e desempenho que o sistema deve apresentar durante sua utilização.

### Requisitos não Funcionais

|ID      | Descrição               |Prioridade |
|--------|-------------------------|----|
|RNF‑01|O sistema deverá suportar o armazenamento e exibição de até 10 imagens por portfólio, com tamanho máximo de 5 MB por imagem.|ALTA| 
|RNF‑02|A página inicial deve carregar em menos de 1.5 segundos.|MÉDIA| 
|RNF‑03|O sistema deve estar disponível 24h por 7 dias.|MÉDIA| 
|RNF‑04|A solução deve ser responsiva, adaptando-se a diferentes tamanhos de telas.|ALTA| 
|RNF‑05|O sistema deverá ser compatível com as versões atuais dos principais navegadores, como Google Chrome, Mozilla Firefox, Microsoft Edge e Safari.|MÉDIA| 
|RNF‑06|O sistema deverá utilizar autentificação segura, protegendo as credenciais dos usuários contra acesso não autorizado.|ALTA| 
|RNF‑07|A interface deverá apresentar mensagens de erro claras e compreensíveis aos usuários.|MÉDIA| 
|RNF‑08|O sistema deverá apresentar navegação simples e consistente entre suas páginas e funcionalidades.|MÉDIA| 
|RNF‑09|O sistema deve respeitar a preferência de 'prefers-reduced-motion', eliminando animações.|ALTA| 
|RNF‑10|O sistema deverá aceitar imagens nos formatos: JPG, JPEG, PNG e WebP.|MÉDIA| 


**Prioridade: Alta / Média / Baixa. 

