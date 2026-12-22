**Vender online no Brasil envolve três leis principais: proteção de dados, direito do consumidor e direito autoral.** Este módulo dá o mapa básico. Para decisões concretas, consulte um advogado e um contador.

### LGPD: proteção de dados pessoais

A [Lei Geral de Proteção de Dados (Lei 13.709/2018)](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm) vale para quem trata dados de pessoas no Brasil, inclusive sites pequenos.

<figure class="desenho compacto"><svg viewBox="0 0 340 290" role="img" aria-label="Um cofre com cadeado guarda o e-mail, usado para entrar, e o progresso, usado para mostrar a evolução. Fora dele, riscados, ficam o telefone e o endereço, sem uso.">
<g fill="currentColor" font-size="14">
<text x="100" y="26" text-anchor="middle" font-weight="700">Peça e proteja</text>
<text x="100" y="46" text-anchor="middle" font-size="13">tem uso claro</text>
<path d="M20 58h160v204h-160z" fill="#1f63c4" opacity="0.15"/>
<rect x="20" y="58" width="160" height="204" rx="8" fill="none" stroke="currentColor" stroke-width="4"/>
<path d="M76 78h48v32h-48z" fill="#1f63c4" opacity="0.5"/>
<path d="M76 78h48v32h-48zL100 98L124 78" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<text x="100" y="132" text-anchor="middle">e-mail: entrar</text>
<path d="M80 172h10v14h-10zM95 162h10v24h-10zM110 152h10v34h-10z" fill="#1f63c4" opacity="0.7"/>
<path d="M72 146v40h56" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<text x="100" y="210" text-anchor="middle">progresso:</text>
<text x="100" y="229" text-anchor="middle">ver a evolução</text>
<rect x="87" y="252" width="26" height="22" rx="3" fill="currentColor"/>
<path d="M92 252v-5a8 8 0 0 1 16 0v5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<text x="262" y="26" text-anchor="middle" font-weight="700">Não peça</text>
<rect x="247" y="70" width="30" height="52" rx="5" fill="none" stroke="currentColor" stroke-width="2.5"/>
<path d="M258 114h8" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M234 70L290 122" fill="none" stroke="#e8590c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
<text x="262" y="145" text-anchor="middle">telefone</text>
<path d="M236 192L262 168L288 192M243 188V218H281V188M257 218v-14h10v14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M234 168L290 220" fill="none" stroke="#e8590c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
<text x="262" y="241" text-anchor="middle">endereço</text>
<text x="262" y="46" text-anchor="middle" font-size="13">sem uso aqui</text>
</g></svg><figcaption>Sem uso claro, não peça o dado.</figcaption></figure>

| Conceito | O que significa na prática |
| --- | --- |
| Dado pessoal | Qualquer informação que identifique alguém: nome, e-mail, histórico de estudos ligado a uma conta |
| Base legal | Todo uso de dado precisa de um motivo previsto na lei, como consentimento ou execução de contrato |
| Finalidade e necessidade | Colete só o que precisa para um objetivo informado. Nada de "vai que um dia uso" |
| Direitos do titular | A pessoa pode pedir acesso, correção e exclusão dos dados |
| Segurança | Proteger os dados contra vazamento é obrigação de quem os guarda |

A ANPD, órgão que fiscaliza a lei, publicou a Resolução CD/ANPD nº 2/2022 com regras simplificadas para agentes de pequeno porte, como microempresas e startups. Mesmo assim, é preciso ter uma política de privacidade clara e um canal para o titular falar com você.

```questao
Pela LGPD, um site de estudos que pede CPF no cadastro sem precisar dele para nenhuma função fere principalmente a regra de
A) garantir a segurança dos dados guardados
*B) coletar só o necessário para a finalidade
C) atender ao pedido de correção dos dados
D) atender ao pedido de exclusão dos dados
> O princípio da necessidade limita a coleta ao mínimo indispensável para a finalidade informada.
```

### Direito do consumidor

O [Código de Defesa do Consumidor](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm) se aplica a quem vende cursos e assinaturas.

- **Direito de arrependimento (art. 49):** em compras feitas fora do estabelecimento, como pela internet, o consumidor pode desistir em até 7 dias e receber o dinheiro de volta.
- **Informação clara:** preço, o que está incluído, renovação automática e forma de cancelar precisam estar visíveis antes da compra.
- **Cancelamento:** uma boa regra é que seja tão fácil quanto assinar.

```questao
Uma pessoa assina um curso online e, 5 dias depois, desiste. Pelo art. 49 do CDC,
*A) ela tem direito de desistir e receber o valor de volta
B) só pode desistir se o curso tiver defeito
C) perde o valor pago, porque já acessou o conteúdo
D) precisa pagar uma multa de 10%
> O direito de arrependimento vale por 7 dias em compras fora do estabelecimento comercial, sem precisar justificar.
```

```pratica
tipo: criar
id: aviso-renovacao
titulo: O aviso antes do pagamento
pedido: Uma assinatura custa R$ 20 por mês e se renova sozinha. Escreva o aviso que aparece antes de a pessoa pagar.
campo: O aviso | Curto e sem letra miúda
modelo: R$ 20 por mês. Renova sozinho todo dia 10. Você cancela quando quiser, em Conta > Cancelar. Se desistir em até 7 dias, devolvemos o valor.
confira: Diz o preço e a renovação
confira: Diz como cancelar
```

```pratica
tipo: criar
id: resposta-desistencia
titulo: Responda a quem desistiu
pedido: Uma pessoa comprou o seu curso pelo site e escreve 4 dias depois: "Não gostei. Quero meu dinheiro". Escreva a resposta.
campo: Sua resposta | Curta, clara e educada
modelo: Oi! Tudo certo, você está dentro dos 7 dias. Já pedi a devolução do valor inteiro, pelo mesmo meio de pagamento. Aviso você aqui quando for concluída. Se quiser, conte o que não funcionou, mas não é obrigatório.
confira: Confirma a devolução do valor inteiro
confira: Não exige um motivo
confira: Diz o que acontece agora
```

### Direito autoral

A [Lei de Direitos Autorais (Lei 9.610/1998)](https://www.planalto.gov.br/ccivil_03/leis/l9610.htm) protege textos, apostilas, vídeos e imagens.

| Material | Situação |
| --- | --- |
| Leis, decretos e demais atos oficiais | O art. 8º, IV, exclui da proteção. Editais e normas legais podem ser usados |
| Apostilas e videoaulas de cursinhos | Protegidos. Não reproduza, nem com crédito |
| Questões de provas antigas | Tema discutido; bancas podem reivindicar direitos. Peça orientação antes de cobrar por elas |
| Normas técnicas, como as da ABNT | Protegidas e vendidas pela entidade. Explique com suas palavras e cite a norma |
| Conteúdo seu ou feito com IA e revisado por você | Pode usar. Confira se a IA não copiou trechos de terceiros |

Citar a fonte é obrigatório e é boa prática, mas **citar não autoriza copiar**.

```pratica
tipo: classificar
id: pode
titulo: Que cuidado pesa mais aqui?
pedido: É um exercício de estudo, não orientação jurídica.
grupos: Dados pessoais | Consumidor | Direito autoral
item: Pedir a data de nascimento sem usar para nada | Dados pessoais | Fere a necessidade: colete só o que tem finalidade.
item: Esconder o botão de cancelar a assinatura | Consumidor | A forma de cancelar precisa estar clara.
item: Copiar capítulos inteiros de uma apostila e citar o autor | Direito autoral | Citar não autoriza copiar.
item: Cobrar a renovação sem avisar antes da compra | Consumidor | A renovação automática precisa estar visível.
```

### Formalização

Para cobrar com regularidade, você vai precisar formalizar o negócio, pagar impostos e saber quando emitir nota. As regras de nota do MEI estão mudando para 2027: confira antes de vender. Os caminhos mais comuns são MEI e microempresa no Simples Nacional. O MEI tem limite de faturamento anual e uma lista de atividades permitidas, que mudam ao longo do tempo. Confira os valores atuais no Portal do Empreendedor e valide com um contador se a sua atividade se encaixa.

### Agora é com você

```pratica
tipo: criar
id: dados
titulo: O que você coleta e por quê
pedido: Faça a lista mínima de dados do seu produto e explique em linguagem simples.
campo: Dado e finalidade | Um por linha
campo: O que decidi não pedir | E por que não preciso
campo: Aviso para o usuário | Até três frases
modelo: E-mail: para entrar e recuperar a conta. Progresso: para mostrar a evolução.
modelo: CPF e telefone. Nenhuma função usa esses dados.
modelo: Guardamos seu e-mail e seu progresso para você continuar de onde parou. Não vendemos seus dados. Para apagar tudo, use "Excluir conta".
confira: Todo dado tem uma finalidade
confira: Uma pessoa leiga entende o aviso
```

### Em dupla

Leia a lista de dados que o seu produto pede. Para cada um, o colega pergunta: "para que você precisa disso?". Sem boa resposta, corte o dado.

Está sozinho? Faça os dois papéis em voz alta e só depois volte à aula para conferir.

### Se quiser ir além

1. Mostre a sua lista de dados a alguém e tire o que a pessoa achar desnecessário.
2. Liste os textos e imagens que você usa e anote quem é o autor de cada um.
3. Anote as perguntas para levar a um contador antes da primeira venda.
