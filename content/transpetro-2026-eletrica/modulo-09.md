Estas regras existem para quem mexe com eletricidade voltar para casa inteiro.

Este módulo cobre os itens 6 e 10 do edital e valeu 3 questões em 2023. São questões de definição: leia o texto da NR-10 pelo menos uma vez.

**Atenção:** esta aula segue o texto que vale até 31/05/2027. A [nova NR-10 (Portaria MTE 737/2026)](https://www.guiatrabalhista.com.br/legislacao/nr/nr10.htm) vale a partir de 01/06/2027 e muda a ordem da desenergização e a regra do prontuário. Em um próximo concurso, veja qual texto o edital pede.

### Perigo e risco

Perigo é a fonte ou situação com potencial de causar dano. Risco é a combinação da probabilidade de o dano acontecer com a sua gravidade. A higiene ocupacional avalia agentes físicos, químicos e biológicos; a segurança do trabalho busca prevenir acidentes.

### Medidas de controle da NR-10

1. **Proteção coletiva:** é a prioridade e compreende, antes de tudo, a desenergização.
2. **Tensão de segurança:** quando a desenergização não for possível.
3. **Outras medidas coletivas:** isolação, barreiras, sinalização, seccionamento automático e bloqueio de religamento.
4. **Proteção individual:** quando as coletivas forem insuficientes ou inviáveis.

As vestimentas de trabalho devem considerar condutibilidade, inflamabilidade e influências eletromagnéticas.

```questao
Pela NR-10, quando as medidas de proteção coletiva forem tecnicamente inviáveis ou insuficientes, devem ser adotados
A) avisos e placas de advertência no local
*B) equipamentos de proteção individual específicos
C) trabalhos sempre em dupla, sem outra medida
D) liberações verbais dadas pelo encarregado
> A proteção coletiva vem primeiro. O EPI específico e adequado à atividade entra quando ela não basta.
```

### Desenergização, nesta ordem

1. Seccionamento: separar o circuito da fonte.
2. Impedimento de reenergização: travar, por exemplo com cadeado, para ninguém religar.
3. Constatação da ausência de tensão: medir para confirmar.
4. Instalação de aterramento temporário com equipotencialização: ligar os condutores entre si e à terra.
5. Proteção dos elementos energizados na zona controlada: cobrir ou isolar o que continua ligado por perto.
6. Instalação da sinalização de impedimento de reenergização: avisar que não pode religar.

```questao
Na desenergização pela NR-10, depois do seccionamento e do impedimento de reenergização, o próximo passo é
A) instalar a sinalização de impedimento
*B) constatar a ausência de tensão
C) instalar o aterramento temporário
D) liberar o serviço
> A ordem é seccionar, impedir a reenergização, constatar a ausência de tensão, aterrar com equipotencialização, proteger os elementos energizados próximos e sinalizar.
```

```pratica
tipo: ordenar
id: desenergizar
titulo: Desenergização pela NR-10
pedido: Toque nos passos na ordem da NR-10 válida até 31/05/2027.
passo: Seccionamento
passo: Impedimento de reenergização
passo: Constatação da ausência de tensão
passo: Aterramento temporário com equipotencialização
passo: Proteção dos elementos energizados na zona controlada
passo: Sinalização de impedimento de reenergização
```

```pratica
tipo: criar
id: responder-novato
titulo: Responda ao apressado
pedido: Alguém quer pular a constatação da ausência de tensão: "Já desliguei a chave, está seguro." Escreva a sua resposta.
campo: Minha resposta | Curta e com o motivo
modelo: A chave pode ser a errada, ou o fio pode receber energia de outro circuito. Só a medição mostra que não há tensão. Ninguém começa antes dela.
confira: Dei um motivo concreto
confira: A medição continua obrigatória
```

### Documentação e pessoas

- **Prontuário de Instalações Elétricas:** obrigatório para carga instalada acima de 75 kW. A prova de 2023 escreveu 75 kVA e manteve o prontuário como resposta.
- **Esquemas unifilares atualizados:** obrigatórios em todos os estabelecimentos.
- **Qualificado:** tem curso na área elétrica reconhecido pelo sistema oficial de ensino.
- **Habilitado:** qualificado e com registro no conselho de classe.
- **Capacitado:** treinado sob orientação e responsabilidade de profissional habilitado e autorizado.
- **Autorizado:** qualificado, habilitado ou capacitado, com anuência formal da empresa.
- **Treinamento básico:** 40 horas, com reciclagem bienal; o complementar para o Sistema Elétrico de Potência tem mais 40 horas.

Zonas em torno de partes energizadas: zona de risco (só profissionais autorizados, com técnicas e ferramentas apropriadas), zona controlada e zona livre.

```pratica
tipo: classificar
id: pessoas
titulo: Quem é quem na NR-10?
pedido: Escolha a melhor classificação para cada pessoa.
grupos: Qualificado | Habilitado | Capacitado | Autorizado
item: Concluiu curso técnico reconhecido na área elétrica | Qualificado | O curso reconhecido qualifica.
item: Tem o curso e o registro no conselho de classe | Habilitado | Qualificado mais registro.
item: Foi treinado sob orientação de profissional habilitado e autorizado | Capacitado | Vale nas condições em que foi capacitado.
item: Tem a condição exigida e a anuência formal da empresa | Autorizado | A anuência formal é a marca.
```

### Manutenção elétrica

| Tipo | Quando atua | Exemplo |
| --- | --- | --- |
| Corretiva | Depois da falha | Trocar um disjuntor queimado |
| Preventiva | Em intervalos definidos | Reaperto de conexões e limpeza de painéis |
| Preditiva | Pela condição monitorada | Termografia, análise de óleo de transformador e de vibração |

Ferramentas para trabalho perto de partes energizadas devem ter isolação certificada, em geral para 1.000 V. Use sempre um detector de tensão testado antes e depois da medição.

### Armadilhas de prova

- Dizer que o EPI vem antes da proteção coletiva.
- Confundir perigo com risco.
- Esquecer o teste de ausência de tensão antes do aterramento temporário.

### Agora é com você

```pratica
tipo: criar
id: risco
titulo: Perigo, risco e controle
pedido: Escolha uma situação da casa ou do trabalho e separe as três ideias. É só um exercício de análise.
campo: O perigo | A fonte do dano
campo: O risco | Probabilidade e gravidade
campo: O controle | O coletivo vem antes do EPI
modelo: Extensão com o fio descascado.
modelo: Alguém encosta e leva um choque. É provável, porque fica no corredor, e pode ser grave.
modelo: Desligar o disjuntor, tirar da tomada sem encostar no trecho descascado e trocar a extensão. Só colocar um aviso não basta.
confira: Não confundi perigo com risco
confira: Comecei por eliminar o risco
```

### Em dupla

Um diz os passos da desenergização e pula um de propósito. O outro descobre qual faltou e o que poderia acontecer. É só um jogo de memória, longe de qualquer instalação.

Está sozinho? Escreva cada passo em um papel, embaralhe e tire um sem olhar. Ponha os outros em ordem e descubra qual faltou.
