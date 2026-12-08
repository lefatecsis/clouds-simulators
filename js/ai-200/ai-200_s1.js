const originalQuestions = [
    {
        id: 1,
        title: "Consulta vetorial filtrada no Cosmos DB for NoSQL",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um container do Cosmos DB for NoSQL armazena chunks de suporte ao cliente com tenantId e contentVector. A consulta deve retornar os 10 chunks mais similares apenas para o tenant atual.\n\nQual formato de consulta está correto?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "SELECT TOP 10 c.id FROM c ORDER BY c.tenantId, VectorDistance(c.contentVector, @q) WHERE c.tenantId = @tenant", correct: false },
            { letter: "B", text: "SELECT TOP 10 c.id FROM c WHERE c.tenantId = @tenant ORDER BY c.contentVector", correct: false },
            { letter: "C", text: "SELECT TOP 10 c.id FROM c WHERE VectorDistance(c.contentVector, @q) = MIN(VectorDistance(c.contentVector, @q)) AND c.tenantId = @tenant", correct: false },
            { letter: "D", text: "SELECT TOP 10 c.id, VectorDistance(c.contentVector, @q) AS score FROM c WHERE c.tenantId = @tenant ORDER BY VectorDistance(c.contentVector, @q)", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. A cláusula WHERE não pode vir depois de ORDER BY nesse formato de consulta, e ordenar primeiro por tenantId não expressa o ranking de nearest-neighbor para o tenant selecionado." },
            { correct: false, text: "Incorreta. Ordenar pela propriedade vetorial bruta não executa uma busca por similaridade vetorial." },
            { correct: false, text: "Incorreta. Essa abordagem tenta uma comparação agregada estilo MIN em vez de ranquear os vetores candidatos e retornar os 10 mais próximos." },
            { correct: true, text: "Correta. O filtro de metadados restringe o tenant e VectorDistance fornece o ranking vetorial usado no ORDER BY." }
        ],
        glossary: [
            "Cosmos DB for NoSQL: API de banco de dados NoSQL do Azure Cosmos DB.",
            "VectorDistance: função do Cosmos DB que calcula a distância entre vetores para busca por similaridade.",
            "tenantId: identificador do locatário usado para isolar dados entre clientes.",
            "contentVector: propriedade que armazena o embedding vetorial do conteúdo.",
            "nearest-neighbor: vizinho mais próximo, técnica de busca por similaridade."
        ],
        generalExplanation: [
            "Uma consulta vetorial filtrada no Cosmos combina o predicado de metadados com a ordenação por <strong>VectorDistance</strong> e um limite <strong>TOP</strong>.",
            "O filtro <strong>WHERE c.tenantId = @tenant</strong> garante isolamento por tenant.",
            "O <strong>ORDER BY VectorDistance(...)</strong> aplica o ranking de similaridade.",
            "O <strong>TOP 10</strong> limita o resultado aos 10 mais similares."
        ],
        realWorld: [
            "Em um sistema de RAG multi-tenant, cada cliente deve receber apenas respostas baseadas em seus próprios documentos.",
            "A consulta com filtro por tenantId e VectorDistance garante isolamento e relevância.",
            "Isso evita vazamento de dados entre tenants e melhora a qualidade das respostas."
        ]
    },
    {
        id: 2,
        title: "Escala do Azure Container Apps com HTTP concurrency",
        domain: "Develop containerized solutions on Azure",
        prompt: "Uma API no Azure Container Apps deve escalar para zero quando ociosa e escalar horizontalmente quando a média de requisições HTTP concorrentes por réplica exceder 50. A equipe deseja no máximo 30 réplicas.\n\nQual configuração de escala atende ao requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "minReplicas: 1; maxReplicas: 30; regra HTTP com concurrentRequests: 50", correct: false },
            { letter: "B", text: "minReplicas: 0; maxReplicas: 30; regra de CPU com threshold 50", correct: false },
            { letter: "C", text: "minReplicas: 0; maxReplicas: 1; regra HTTP com concurrentRequests: 50", correct: false },
            { letter: "D", text: "minReplicas: 0; maxReplicas: 30; regra HTTP com concurrentRequests: 50", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um mínimo de uma réplica mantém uma réplica em execução e, portanto, não satisfaz o scale-to-zero." },
            { correct: false, text: "Incorreta. Uma regra de CPU usa um sinal de escala diferente e não implementa o requisito de requisições concorrentes." },
            { correct: false, text: "Incorreta. Um máximo de uma réplica impede o scale-out horizontal durante picos de tráfego." },
            { correct: true, text: "Correta. Um mínimo zero permite scale-to-zero, a regra HTTP usa a concorrência de requisições como sinal, e maxReplicas limita o scale-out em 30." }
        ],
        glossary: [
            "Azure Container Apps: serviço serverless gerenciado para executar containers e microsserviços.",
            "minReplicas: número mínimo de réplicas mantidas em execução.",
            "maxReplicas: número máximo de réplicas permitidas.",
            "concurrentRequests: número de requisições HTTP simultâneas por réplica usado como sinal de escala.",
            "scale-to-zero: capacidade de reduzir réplicas a zero quando não há demanda."
        ],
        generalExplanation: [
            "O scaling HTTP do Container Apps deve expressar diretamente o threshold de concorrência HTTP solicitado e os limites de réplica.",
            "<strong>minReplicas: 0</strong> permite scale-to-zero.",
            "<strong>maxReplicas: 30</strong> limita o scale-out.",
            "A regra <strong>HTTP com concurrentRequests: 50</strong> define o sinal de escala correto."
        ],
        realWorld: [
            "Uma API de inferência pode ficar ociosa durante a madrugada e escalar automaticamente em horários de pico.",
            "Isso reduz custos com scale-to-zero e mantém desempenho com scale-out baseado em concorrência HTTP."
        ]
    },
    {
        id: 3,
        title: "App Configuration Data Reader para leitura via SDK",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Um App Configuration store usa autenticação Microsoft Entra. Uma workload identity tem Reader no recurso Azure, mas o SDK Python retorna 403 ao chamar get_configuration_setting. O acesso de rede é válido.\n\nQual role é a correção de menor privilégio para acesso somente leitura da aplicação?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Owner", correct: false },
            { letter: "B", text: "Reader", correct: false },
            { letter: "C", text: "App Configuration Data Reader", correct: true },
            { letter: "D", text: "App Configuration Data Owner", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Owner é uma role ampla de control-plane e viola o menor privilégio para leituras simples de configuração." },
            { correct: false, text: "Incorreta. Reader é uma role de resource/control-plane e não concede o acesso a dados de key-value do App Configuration exigido pelo SDK." },
            { correct: true, text: "Correta. App Configuration Data Reader concede acesso de leitura a key-values através do data plane." },
            { correct: false, text: "Incorreta. Data Owner inclui permissões de escrita/gerenciamento de dados que excedem um requisito somente leitura." }
        ],
        glossary: [
            "App Configuration: serviço do Azure para armazenar configurações de aplicações de forma centralizada.",
            "data plane: plano de dados, camada que lida com o acesso efetivo aos dados do serviço.",
            "control plane: plano de controle, camada que gerencia recursos e configurações.",
            "workload identity: identidade gerenciada usada por uma carga de trabalho.",
            "RBAC: controle de acesso baseado em função."
        ],
        generalExplanation: [
            "É necessário distinguir roles de resource/control-plane do Azure das roles de data-plane do App Configuration exigidas pelo SDK.",
            "<strong>Reader</strong> não concede acesso aos key-values via data plane.",
            "<strong>App Configuration Data Reader</strong> é a role de menor privilégio para leitura de configurações."
        ],
        realWorld: [
            "Uma aplicação Python que lê configurações de feature flags precisa de App Configuration Data Reader.",
            "Isso garante acesso somente leitura e mantém o princípio de menor privilégio."
        ]
    },
    {
        id: 4,
        title: "Autorização da identity do Container App para o scaler do Service Bus",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um Container App usa esta regra de escala customizada do Service Bus:\n\ncustom:\n  type: azure-servicebus\n  metadata:\n    queueName: jobs\n    namespace: contoso-bus\n    messageCount: '10'\n  identity: system\n\nO app tem uma system-assigned identity. Quando as réplicas são definidas manualmente como 1, a aplicação consegue processar mensagens usando uma connection string separada. Quando minReplicas é 0, o scaler registra uma falha de autorização e nenhuma réplica inicia.\n\nO que você deve alterar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Alterar messageCount de 10 para 1 para que o scaler não precise mais autenticar.", correct: false },
            { letter: "B", text: "Conceder Azure Service Bus Data Receiver à system-assigned identity do Container App na fila jobs ou em um escopo pai apropriado.", correct: true },
            { letter: "C", text: "Conceder Azure Service Bus Data Sender à system-assigned identity.", correct: false },
            { letter: "D", text: "Definir minReplicas como 1 permanentemente porque managed identity não pode ser usada por regras de escala do Container Apps.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Alterar o threshold afeta quando o scaling ocorre, mas não remove a necessidade de o scaler se autenticar no Service Bus." },
            { correct: true, text: "Correta. A regra de escala está usando explicitamente a system identity, que precisa estar autorizada a inspecionar/receber da entidade do Service Bus usada pelo scaler." },
            { correct: false, text: "Incorreta. Sender permite enviar mensagens; o scaler precisa de permissões de leitura/receiver para o estado da fila que ele monitora." },
            { correct: false, text: "Incorreta. Regras de escala do Container Apps podem usar managed identities para recursos Azure, então uma réplica permanente não é necessária para contornar a autenticação." }
        ],
        glossary: [
            "KEDA: Kubernetes Event-driven Autoscaling, usado pelo Container Apps para scaling baseado em eventos.",
            "azure-servicebus: tipo de regra de escala KEDA para Service Bus.",
            "system-assigned identity: identidade gerenciada atribuída automaticamente a um recurso Azure.",
            "Azure Service Bus Data Receiver: role RBAC que permite receber mensagens de uma fila ou subscription.",
            "scaler: componente responsável por ajustar o número de réplicas com base em métricas."
        ],
        generalExplanation: [
            "A identity usada pela regra de escala KEDA é um limite de autenticação separado da connection string usada dentro do processo da aplicação.",
            "A system-assigned identity precisa da role <strong>Azure Service Bus Data Receiver</strong> na fila jobs.",
            "Isso permite que o scaler leia o messageCount e escale a partir de zero."
        ],
        realWorld: [
            "Um worker de processamento de jobs pode escalar de zero quando há mensagens na fila.",
            "A role Data Receiver na identity do Container App garante que o scaler consiga autenticar e monitorar a fila."
        ]
    },
    {
        id: 5,
        title: "Secret rotation no Key Vault sem versão explícita",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Uma aplicação chama get_secret('DbPassword') sem especificar uma versão. A segurança rotaciona DbPassword definindo um novo valor de secret, criando uma nova versão. Após o cache local da aplicação expirar, qual comportamento você deve esperar de uma chamada fresh de get_secret?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Ela altera o valor do secret in-place, então o Key Vault não tem versões.", correct: false },
            { letter: "B", text: "Ela sempre recupera a primeira versão já criada para aquele nome de secret.", correct: false },
            { letter: "C", text: "Ela recupera a versão habilitada mais recente porque nenhuma versão explícita foi fornecida.", correct: true },
            { letter: "D", text: "Ela falha até que todas as versões anteriores sejam excluídas.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Definir um novo valor de secret cria uma nova versão em vez de sobrescrever o histórico in-place." },
            { correct: false, text: "Incorreta. A recuperação sem versão não é fixada na versão mais antiga." },
            { correct: true, text: "Correta. Quando a versão é omitida, SecretClient get_secret resolve a versão mais recente disponível para o nome do secret." },
            { correct: false, text: "Incorreta. Versões antigas podem permanecer no Key Vault; elas não precisam ser excluídas para que a recuperação sem versão resolva a versão atual." }
        ],
        glossary: [
            "Key Vault: serviço do Azure para armazenar segredos, chaves e certificados.",
            "SecretClient: cliente do SDK Azure para acessar secrets do Key Vault.",
            "secret version: versão de um secret, criada quando um novo valor é definido.",
            "secret rotation: processo de troca periódica de segredos por segurança.",
            "versionless retrieval: recuperação de secret sem especificar versão."
        ],
        generalExplanation: [
            "A recuperação de secret sem versão suporta padrões de rotação porque uma chamada subsequente pode resolver a versão mais recente do secret.",
            "Isso permite que a aplicação obtenha automaticamente o novo valor após a rotação.",
            "O cache local deve expirar para que a nova versão seja lida."
        ],
        realWorld: [
            "Uma aplicação que lê a senha do banco do Key Vault sem versão explícita obtém automaticamente a nova senha após a rotação.",
            "Isso simplifica a gestão de credenciais e melhora a segurança."
        ]
    },
    {
        id: 6,
        title: "Correção do connection name no trigger do Service Bus",
        domain: "Connect to and consume Azure services",
        prompt: "O trigger de Service Bus de um Function App usa connection='ServiceBusConnection'. A equipe rotaciona a credencial do Service Bus e cria uma nova app setting chamada NewServiceBusConnection, mas deixa o decorator inalterado. A setting antiga é removida.\n\nQual é a correção mínima de código/configuração?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Alterar queue_name para NewServiceBusConnection porque queue_name identifica a setting de credencial.", correct: false },
            { letter: "B", text: "Alterar arg_name para NewServiceBusConnection porque arg_name resolve a app setting.", correct: false },
            { letter: "C", text: "Adicionar NewServiceBusConnection como dependência de pacote Python.", correct: false },
            { letter: "D", text: "Atualizar o valor connection do decorator para NewServiceBusConnection, ou restaurar uma setting válida sob o nome original ServiceBusConnection.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. queue_name identifica a entidade do Service Bus a monitorar, não a setting de credencial." },
            { correct: false, text: "Incorreta. arg_name controla o nome do parâmetro Python que recebe os dados do trigger; ele não localiza credenciais." },
            { correct: false, text: "Incorreta. Uma connection setting é configuração de runtime, não um pacote instalável." },
            { correct: true, text: "Correta. A propriedade connection do binding resolve a Function App setting/configuração de conexão nomeada." }
        ],
        glossary: [
            "Function App: serviço de computação serverless do Azure para executar funções.",
            "Service Bus trigger: binding que dispara uma função quando uma mensagem chega ao Service Bus.",
            "connection: propriedade do binding que referencia a app setting com a configuração de conexão.",
            "app setting: configuração de ambiente de um Function App.",
            "decorator: anotação Python que define o binding da função."
        ],
        generalExplanation: [
            "Mantenha a referência de connection do binding sincronizada com o nome da app setting que contém a configuração de conexão do Service Bus.",
            "Se a setting antiga foi removida, o decorator precisa apontar para a nova setting.",
            "Alternativamente, recrie a setting com o nome original."
        ],
        realWorld: [
            "Após rotacionar credenciais do Service Bus, a equipe deve atualizar o nome da connection setting referenciada pelo trigger.",
            "Isso garante que o Function App continue processando mensagens sem interrupção."
        ]
    },
    {
        id: 7,
        title: "Ordem de settlement no Service Bus com transação externa",
        domain: "Connect to and consume Azure services",
        prompt: "Um receiver Python processa uma mensagem do Service Bus, grava o resultado no PostgreSQL e deve remover a mensagem somente após o commit da transação.\n\nQual ordem de código está correta?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "receiver.complete_message(msg); process_and_commit(msg)", correct: false },
            { letter: "B", text: "process_and_commit(msg); receiver.complete_message(msg)", correct: true },
            { letter: "C", text: "receiver.abandon_message(msg); process_and_commit(msg); receiver.complete_message(msg)", correct: false },
            { letter: "D", text: "receiver.dead_letter_message(msg); process_and_commit(msg)", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Se a operação de banco falhar após o completion, a mensagem já foi removida e o trabalho pode ser perdido." },
            { correct: true, text: "Correta. Complete a mensagem somente após a operação de negócio durável ter sucesso." },
            { correct: false, text: "Incorreta. Abandon libera o lock e torna a mensagem elegível para outro receiver antes de este handler terminar seu trabalho." },
            { correct: false, text: "Incorreta. Dead-letter marca a mensagem como não processável e a move para fora do processamento normal antes da operação de negócio executar." }
        ],
        glossary: [
            "Peek-Lock: modo de recebimento do Service Bus em que a mensagem é bloqueada durante o processamento.",
            "complete_message: settlement que remove a mensagem da fila após processamento bem-sucedido.",
            "abandon_message: settlement que libera a mensagem para redelivery.",
            "dead_letter_message: settlement que move a mensagem para a dead-letter subqueue.",
            "idempotência: propriedade de uma operação que pode ser executada múltiplas vezes sem efeitos colaterais adicionais."
        ],
        generalExplanation: [
            "Faça o settlement de uma mensagem Peek-Lock após a operação externa ter sido commitada.",
            "Torne a operação externa idempotente para segurança em caso de redelivery.",
            "A ordem correta é processar e commitar, depois completar a mensagem."
        ],
        realWorld: [
            "Um worker que grava pedidos no PostgreSQL deve completar a mensagem somente após o commit da transação.",
            "Se o commit falhar, a mensagem não é completada e pode ser reprocessada."
        ]
    },
    {
        id: 8,
        title: "Padrão de sentinel no App Configuration provider",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Um serviço Python de longa duração carrega o Azure App Configuration uma vez na inicialização. A equipe quer que a configuração seja atualizada apenas após a automação de deployment atualizar uma chave Sentinel, em vez de verificar cada setting individual quanto a mudanças.\n\nQual configuração do provider corresponde ao design?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Desabilitar o refresh e reiniciar o serviço App Configuration sempre que o Sentinel mudar.", correct: false },
            { letter: "B", text: "Configurar refresh_on=[WatchKey('Sentinel')] e chamar o mecanismo de refresh do provider em boundaries apropriados de request/worker.", correct: true },
            { letter: "C", text: "Colocar Sentinel no Key Vault e assumir que o App Configuration recarrega sozinho sem nenhuma chamada de refresh ou atividade de refresh do provider.", correct: false },
            { letter: "D", text: "Definir startup_timeout=0 porque o startup timeout controla os triggers de refresh de configuração em runtime.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Desabilitar o refresh impede que o processo em execução observe mudanças de configuração sem restart." },
            { correct: true, text: "Correta. Uma chave sentinel observada pode atuar como o gatilho que faz o provider atualizar o conjunto de configurações carregado." },
            { correct: false, text: "Incorreta. Mover a chave não cria comportamento de refresh automático do App Configuration no processo em execução." },
            { correct: false, text: "Incorreta. startup_timeout controla por quanto tempo o carregamento inicial pode tentar novamente, não qual chave de runtime dispara um refresh." }
        ],
        glossary: [
            "sentinel key: chave usada como gatilho para refresh de configuração.",
            "refresh_on: parâmetro do provider que define quais chaves observadas disparam refresh.",
            "WatchKey: classe que representa uma chave observada para refresh.",
            "App Configuration provider: biblioteca que carrega configurações do App Configuration em uma aplicação.",
            "startup_timeout: tempo máximo de tentativa no carregamento inicial."
        ],
        generalExplanation: [
            "Um padrão de sentinel permite que o deployment atualize várias settings e então altere uma chave observada para sinalizar um refresh coerente.",
            "A configuração <strong>refresh_on=[WatchKey('Sentinel')]</strong> define a chave gatilho.",
            "O provider deve ser chamado para aplicar o refresh nos boundaries apropriados."
        ],
        realWorld: [
            "Um deployment pode atualizar dezenas de settings e então alterar a chave Sentinel.",
            "A aplicação detecta a mudança do Sentinel e recarrega toda a configuração de forma consistente."
        ]
    },
    {
        id: 9,
        title: "Dead-letter por maxDeliveryCount no Service Bus",
        domain: "Connect to and consume Azure services",
        prompt: "Uma fila tem maxDeliveryCount configurado. Uma mensagem lança repetidamente a mesma exceção de validação não transiente e é abandonada em todas as tentativas. Nenhuma chamada customizada de dead-letter é feita.\n\nO que você deve esperar após a contagem de entregas exceder o limite configurado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "O Service Bus altera automaticamente o corpo da mensagem para incluir a exceção e tenta novamente para sempre.", correct: false },
            { letter: "B", text: "O Service Bus move a mensagem para a dead-letter subqueue da fila.", correct: true },
            { letter: "C", text: "A mensagem é movida para um namespace diferente escolhido pelo Azure.", correct: false },
            { letter: "D", text: "O Service Bus exclui a mensagem permanentemente sem registro de dead-letter.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. O broker não reescreve o payload da aplicação nem tenta novamente indefinidamente após a política de delivery-count ser excedida." },
            { correct: true, text: "Correta. Entregas malsucedidas repetidas além do maxDeliveryCount fazem a mensagem ser dead-lettered para inspeção/tratamento posterior." },
            { correct: false, text: "Incorreta. O dead-lettering usa a dead-letter subqueue da entidade, não um namespace selecionado automaticamente." },
            { correct: false, text: "Incorreta. A dead-letter queue existe especificamente para reter mensagens que não podem ser entregues ou processadas normalmente sob condições configuradas." }
        ],
        glossary: [
            "maxDeliveryCount: número máximo de tentativas de entrega antes do dead-lettering.",
            "dead-letter subqueue: subfila que armazena mensagens não processáveis.",
            "abandon: settlement que libera a mensagem para redelivery.",
            "mensagem poison: mensagem que causa falha repetida no processamento.",
            "Service Bus: serviço de mensageria do Azure."
        ],
        generalExplanation: [
            "Use a dead-letter subqueue como o caminho operacional para mensagens que esgotam as tentativas normais de entrega.",
            "Após exceder o maxDeliveryCount, a mensagem é movida automaticamente para a dead-letter subqueue.",
            "Isso permite inspeção e tratamento posterior."
        ],
        realWorld: [
            "Uma mensagem com schema inválido que falha repetidamente é movida para a dead-letter queue.",
            "A equipe pode inspecionar e corrigir o problema sem bloquear o processamento da fila principal."
        ]
    },
    {
        id: 10,
        title: "KQL para p95 latency de dependências",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Você precisa identificar qual target de dependência de saída tem a pior latência p95 durante os últimos 30 minutos.\n\nQual consulta KQL responde melhor à pergunta?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "AppDependencies | where TimeGenerated > ago(30m) | summarize p95=percentile(DurationMs,95) by Target | top 1 by p95 desc", correct: true },
            { letter: "B", text: "AppRequests | where TimeGenerated > ago(30m) | summarize p95=percentile(DurationMs,95) by Name | top 1 by p95 desc", correct: false },
            { letter: "C", text: "AppDependencies | where TimeGenerated > ago(30m) | summarize p95=min(DurationMs) by Target | top 1 by p95 desc", correct: false },
            { letter: "D", text: "AppDependencies | where TimeGenerated > ago(30m) | summarize p95=avg(DurationMs) by Success | top 1 by p95 asc", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Ela calcula o percentil 95 da duração de dependências por Target e retorna o target com o maior valor de p95." },
            { correct: false, text: "Incorreta. AppRequests representa requisições de entrada, não targets de dependência de saída." },
            { correct: false, text: "Incorreta. Duração mínima não é p95 e não identificaria a cauda lenta de cada target." },
            { correct: false, text: "Incorreta. Média agrupada por Success não calcula p95 por target de dependência e a ordem ascendente priorizaria valores menores." }
        ],
        glossary: [
            "KQL: Kusto Query Language, usada no Azure Monitor e Log Analytics.",
            "AppDependencies: tabela de telemetria de dependências de saída no Application Insights.",
            "AppRequests: tabela de telemetria de requisições de entrada.",
            "percentile: função de agregação que calcula um percentil.",
            "p95: percentil 95, valor abaixo do qual estão 95% das observações."
        ],
        generalExplanation: [
            "Use <strong>percentile(DurationMs,95)</strong> agrupado por <strong>Target</strong> quando a pergunta é especificamente sobre latência p95 de dependências de saída.",
            "A tabela correta é <strong>AppDependencies</strong>.",
            "O resultado deve ser ordenado de forma descendente para identificar o pior target."
        ],
        realWorld: [
            "Uma equipe de SRE pode identificar qual dependência externa está causando lentidão.",
            "A consulta KQL com p95 por Target revela o gargalo mais crítico."
        ]
    },
    {
        id: 11,
        title: "Substituição do TrueFilter em subscription do Service Bus",
        domain: "Connect to and consume Azure services",
        prompt: "Uma subscription de tópico do Service Bus foi criada com sua regra padrão e atualmente recebe todas as mensagens. Ela deve receber apenas mensagens cuja propriedade de aplicação priority seja igual a high.\n\nQual alteração está correta?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Adicionar uma regra FalseFilter além do TrueFilter existente e da regra high-priority.", correct: false },
            { letter: "B", text: "Adicionar uma segunda regra SQL priority = 'high' e manter a regra TrueFilter padrão inalterada.", correct: false },
            { letter: "C", text: "Filtrar mensagens no consumer, mas deixar as regras da subscription inalteradas porque regras do Service Bus não podem inspecionar propriedades de aplicação.", correct: false },
            { letter: "D", text: "Substituir a regra TrueFilter padrão por uma regra de filtro SQL como priority = 'high'.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um FalseFilter não cancela um TrueFilter separado; o TrueFilter continua correspondendo a todas as mensagens." },
            { correct: false, text: "Incorreta. Regras sem actions são efetivamente combinadas com OR; manter um TrueFilter ainda permite que todas as mensagens entrem na subscription." },
            { correct: false, text: "Incorreta. Filtros SQL do Service Bus podem avaliar propriedades de aplicação, então filtragem no broker é suportada." },
            { correct: true, text: "Correta. A regra padrão corresponde a todas as mensagens, então ela deve ser removida/substituída se a subscription deve conter apenas mensagens high-priority." }
        ],
        glossary: [
            "subscription: entidade do Service Bus que recebe cópias de mensagens de um tópico.",
            "TrueFilter: regra padrão que corresponde a todas as mensagens.",
            "SQL filter: filtro que avalia expressões SQL sobre propriedades de mensagens.",
            "application property: propriedade customizada anexada a uma mensagem.",
            "tópico: entidade de publicação do Service Bus."
        ],
        generalExplanation: [
            "Uma nova subscription começa com uma regra match-all; filtragem restritiva exige substituir/remover essa regra padrão, não apenas adicionar outra regra positiva.",
            "A regra padrão <strong>TrueFilter</strong> deve ser removida ou substituída.",
            "A nova regra <strong>priority = 'high'</strong> garante que apenas mensagens high-priority sejam recebidas."
        ],
        realWorld: [
            "Uma subscription de alertas críticos deve receber apenas mensagens marcadas como high priority.",
            "Substituir a regra padrão por um SQL filter garante que mensagens de baixa prioridade não sejam entregues."
        ]
    },
    {
        id: 12,
        title: "Change feed pull model no Cosmos DB para Python",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma equipe precisa processar mudanças do Cosmos DB em Python e gerenciar o checkpoint de progresso por conta própria. O arquiteto propõe usar a biblioteca Cosmos DB Change Feed Processor exatamente como nos exemplos .NET.\n\nQual resposta é tecnicamente correta para o SDK Python atual?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar GetChangeFeedProcessorBuilder do azure.cosmos.Container em Python e armazenar leases em um lease container.", correct: false },
            { letter: "B", text: "Habilitar a consistência Strong; o Python então expõe o mesmo Change Feed Processor builder que o .NET.", correct: false },
            { letter: "C", text: "Usar o change feed pull model em Python e gerenciar o estado de continuation/checkpoint na aplicação porque a biblioteca Change Feed Processor não está disponível para Python.", correct: true },
            { letter: "D", text: "Usar Redis Streams como o checkpoint store obrigatório para o Python Change Feed Processor.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. GetChangeFeedProcessorBuilder é um padrão de API .NET e não é exposto pelo SDK Python do Cosmos." },
            { correct: false, text: "Incorreta. O nível de consistência não adiciona APIs de SDK não suportadas." },
            { correct: true, text: "Correta. A Microsoft documenta a biblioteca Change Feed Processor para .NET e Java, enquanto Python usa o change feed pull model com progresso gerenciado pela aplicação." },
            { correct: false, text: "Incorreta. Redis Streams não é um componente obrigatório do change feed pull model do Cosmos DB em Python." }
        ],
        glossary: [
            "Change Feed: feed de mudanças do Cosmos DB que registra inserções e atualizações.",
            "Change Feed Processor: biblioteca que gerencia leases e checkpoints automaticamente.",
            "pull model: modelo em que a aplicação puxa mudanças e gerencia o progresso.",
            "continuation token: token que representa a posição no change feed.",
            "lease container: container usado para armazenar leases no modelo processor."
        ],
        generalExplanation: [
            "Não copie uma implementação .NET Change Feed Processor para Python; escolha o pull model suportado pelo Python e a estratégia de checkpoint.",
            "A biblioteca Change Feed Processor está disponível para .NET e Java.",
            "Em Python, use o <strong>change feed pull model</strong> e gerencie o continuation token na aplicação."
        ],
        realWorld: [
            "Uma aplicação Python que processa mudanças no Cosmos DB deve usar o pull model.",
            "Ela armazena o continuation token em um storage próprio para retomar o processamento após restart."
        ]
    },
    {
        id: 13,
        title: "KQL para dependências acima de dois segundos",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Você consulta telemetria do Application Insights em um workspace do Log Analytics. Qual consulta KQL retorna chamadas de dependência individuais que levaram mais de dois segundos?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "AppDependencies | where DurationMs < 2000", correct: false },
            { letter: "B", text: "AppDependencies | where DurationMs > 2000", correct: true },
            { letter: "C", text: "AppDependencies | where DurationMs > 2", correct: false },
            { letter: "D", text: "AppRequests | where DurationMs > 2000", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Isso seleciona chamadas de dependência menores que dois segundos." },
            { correct: true, text: "Correta. AppDependencies contém telemetria de dependências e DurationMs é numérico em milissegundos, então dois segundos é 2000 ms." },
            { correct: false, text: "Incorreta. DurationMs é medido em milissegundos, então > 2 significa mais de dois milissegundos, não dois segundos." },
            { correct: false, text: "Incorreta. O threshold está correto, mas AppRequests contém telemetria de requisições de entrada, não chamadas de dependência." }
        ],
        glossary: [
            "AppDependencies: tabela de telemetria de dependências.",
            "DurationMs: duração em milissegundos.",
            "AppRequests: tabela de telemetria de requisições de entrada.",
            "KQL: Kusto Query Language.",
            "Application Insights: serviço de APM do Azure Monitor."
        ],
        generalExplanation: [
            "Use a tabela que representa chamadas de dependência e compare seu campo de duração em milissegundos com o threshold convertido corretamente.",
            "A tabela correta é <strong>AppDependencies</strong>.",
            "Dois segundos equivalem a <strong>2000 ms</strong>."
        ],
        realWorld: [
            "Uma equipe pode identificar chamadas de dependência lentas que impactam a experiência do usuário.",
            "A consulta KQL com DurationMs > 2000 revela dependências que excedem dois segundos."
        ]
    },
    {
        id: 14,
        title: "Autorização para resolver Key Vault reference",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Uma aplicação Python carrega uma setting do Azure App Configuration cujo conteúdo é uma referência do Key Vault. A managed identity da aplicação tem App Configuration Data Reader, mas nenhuma permissão de secret no Key Vault. O provider está configurado para resolver referências do Key Vault.\n\nQual autorização adicional é necessária?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Conceder apenas App Configuration Data Owner; o App Configuration lerá qualquer secret do Key Vault em nome da identity.", correct: false },
            { letter: "B", text: "Conceder à identity permissão para ler o secret referenciado no Key Vault, por exemplo uma role apropriada de data plane de secret do Key Vault sob o modelo de autorização do vault.", correct: true },
            { letter: "C", text: "Nenhuma permissão adicional é necessária porque uma referência do Key Vault contém o valor do secret dentro do App Configuration.", correct: false },
            { letter: "D", text: "Conceder Key Vault Reader à identity.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Permissões de dados do App Configuration não conferem automaticamente permissões de leitura de secret no Key Vault entre serviços." },
            { correct: true, text: "Correta. A referência armazena um ponteiro, e a aplicação/provider deve estar autorizada a recuperar o secret real do Key Vault." },
            { correct: false, text: "Incorreta. Uma referência do Key Vault evita armazenar o valor do secret no App Configuration; ela não embute o secret em si." },
            { correct: false, text: "Incorreta. Key Vault Reader pode ler metadados, mas não valores de secret; resolver a referência requer permissão para obter o valor do secret." }
        ],
        glossary: [
            "Key Vault reference: referência armazenada no App Configuration que aponta para um secret no Key Vault.",
            "data plane: camada de acesso efetivo aos dados.",
            "Key Vault Secrets User: role RBAC que permite ler valores de secrets.",
            "Key Vault Reader: role RBAC que permite ler metadados, mas não valores de secret.",
            "managed identity: identidade gerenciada usada por uma aplicação."
        ],
        generalExplanation: [
            "Resolver uma referência do Key Vault cruza duas fronteiras de autorização: acesso ao App Configuration e acesso ao secret no Key Vault.",
            "A identity precisa de permissão de leitura de secret no Key Vault.",
            "Isso pode ser feito com uma role de data plane apropriada, como Key Vault Secrets User."
        ],
        realWorld: [
            "Uma aplicação que lê uma connection string armazenada como Key Vault reference precisa de permissão no App Configuration e no Key Vault.",
            "Isso garante que o secret nunca seja armazenado diretamente no App Configuration."
        ]
    },
    {
        id: 15,
        title: "Filtros combinados no Event Grid",
        domain: "Connect to and consume Azure services",
        prompt: "Uma subscription do Event Grid deve aceitar apenas eventos BlobCreated cujo subject comece com /blobServices/default/containers/contracts/ e cujo data.contentLength seja maior que 1.000.000.\n\nQual configuração é necessária?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar apenas subjectBeginsWith porque filtros de subject também avaliam data.contentLength.", correct: false },
            { letter: "B", text: "Combinar um event-type filter, subjectBeginsWith e um filtro numérico avançado em data.contentLength.", correct: true },
            { letter: "C", text: "Usar um filtro SQL do Service Bus na subscription do Event Grid.", correct: false },
            { letter: "D", text: "Usar apenas um filtro avançado em data.contentLength porque ele automaticamente restringe o event type a BlobCreated.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. A filtragem de subject apenas avalia a string do subject e não aplica um predicado numérico aos dados do evento." },
            { correct: true, text: "Correta. Os três requisitos dizem respeito a três atributos independentes do evento, então configure os tipos de filtro correspondentes do Event Grid em conjunto." },
            { correct: false, text: "Incorreta. Regras SQL do Service Bus são um recurso de subscription do Service Bus, não o mecanismo de filtragem de subscription do Event Grid." },
            { correct: false, text: "Incorreta. Apenas um filtro avançado de dados não implica restrição de event type a BlobCreated nem o prefixo de subject exigido." }
        ],
        glossary: [
            "Event Grid: serviço de roteamento de eventos do Azure.",
            "subjectBeginsWith: filtro que compara o prefixo do subject do evento.",
            "advanced filter: filtro que avalia propriedades de dados do evento com operadores.",
            "BlobCreated: evento emitido quando um blob é criado.",
            "event-type filter: filtro que restringe o tipo do evento."
        ],
        generalExplanation: [
            "Filtros do Event Grid podem ser combinados para que predicados de type, subject e propriedades de dados se apliquem juntos ao conjunto de eventos entregues.",
            "Configure <strong>event-type filter</strong> para BlobCreated.",
            "Configure <strong>subjectBeginsWith</strong> para o prefixo desejado.",
            "Configure um <strong>filtro numérico avançado</strong> em data.contentLength."
        ],
        realWorld: [
            "Uma subscription pode processar apenas blobs grandes criados no container contracts.",
            "A combinação de filtros garante que apenas eventos relevantes sejam entregues."
        ]
    },
    {
        id: 16,
        title: "ACR quick build sem Docker local",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um build agent tem o código-fonte da aplicação e um Dockerfile, mas não tem Docker instalado. A imagem deve ser construída no Azure e enviada para o registry existente contosoacr como api:v2.\n\nQual comando o agent deve executar a partir do diretório de origem?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "az acr task create --registry contosoacr --name build-api --image api:v2", correct: false },
            { letter: "B", text: "az acr import --name contosoacr --source . --image api:v2", correct: false },
            { letter: "C", text: "az acr build --registry contosoacr --image api:v2 .", correct: true },
            { letter: "D", text: "az acr run --registry contosoacr --cmd 'docker push contosoacr.azurecr.io/api:v2' /dev/null", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Criar uma ACR Task define uma task mas não executa por si só o build imediato solicitado a partir do contexto de origem atual." },
            { correct: false, text: "Incorreta. az acr import copia uma imagem existente de outro registry ou origem; ele não constrói um Dockerfile a partir de um diretório de origem local." },
            { correct: true, text: "Correta. az acr build executa um ACR quick build a partir do contexto de origem fornecido e pode enviar o resultado com tag para o registry sem um Docker daemon local." },
            { correct: false, text: "Incorreta. Um comando run que apenas faz push de uma imagem assume que a imagem já existe no ambiente da task; ele não constrói a origem fornecida." }
        ],
        glossary: [
            "ACR: Azure Container Registry, registry de containers gerenciado do Azure.",
            "az acr build: comando que constrói uma imagem no ACR a partir de um contexto de origem.",
            "quick build: build executado no ACR sem necessidade de Docker local.",
            "Dockerfile: arquivo que define como construir uma imagem de container.",
            "az acr import: comando que importa imagens de outro registry."
        ],
        generalExplanation: [
            "Use um ACR quick build quando o requisito é construir a partir da origem no Azure e enviar diretamente para o ACR sem Docker local.",
            "O comando <strong>az acr build</strong> envia o contexto de origem para o ACR.",
            "A imagem é construída e armazenada no registry com a tag especificada."
        ],
        realWorld: [
            "Um pipeline de CI pode construir imagens diretamente no ACR sem precisar de Docker no agente de build.",
            "Isso simplifica a infraestrutura de build e acelera o processo."
        ]
    },
    {
        id: 17,
        title: "Inicialização do Azure Monitor OpenTelemetry",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Uma API web Python deve exportar traces, métricas e logs do OpenTelemetry para o Azure Monitor/Application Insights usando a distribuição Azure Monitor OpenTelemetry. A connection string do Application Insights é fornecida via configuração.\n\nQual inicialização é apropriada?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "from azure.servicebus import ServiceBusClient\nServiceBusClient(connection_string).enable_tracing()", correct: false },
            { letter: "B", text: "from azure.identity import DefaultAzureCredential\nDefaultAzureCredential().export_all_telemetry(connection_string)", correct: false },
            { letter: "C", text: "from azure.monitor.opentelemetry import configure_azure_monitor\nconfigure_azure_monitor(connection_string=connection_string)", correct: true },
            { letter: "D", text: "logging.basicConfig(application_insights_connection_string=connection_string)", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. ServiceBusClient é um cliente de mensageria e não inicializa a exportação OpenTelemetry da aplicação dessa forma." },
            { correct: false, text: "Incorreta. DefaultAzureCredential obtém tokens; não é uma API de exportador de telemetria." },
            { correct: true, text: "Correta. configure_azure_monitor é o ponto de entrada de configuração da distribuição Azure Monitor OpenTelemetry." },
            { correct: false, text: "Incorreta. Python logging.basicConfig não aceita uma connection string do Application Insights como configuração de exportador OpenTelemetry." }
        ],
        glossary: [
            "OpenTelemetry: padrão aberto para observabilidade com traces, métricas e logs.",
            "Azure Monitor OpenTelemetry: distribuição da Microsoft para exportar telemetria ao Azure Monitor.",
            "configure_azure_monitor: função que inicializa a exportação de telemetria para o Azure Monitor.",
            "connection string: string de conexão do Application Insights.",
            "Application Insights: serviço de APM do Azure Monitor."
        ],
        generalExplanation: [
            "Inicialize a distribuição Azure Monitor OpenTelemetry com <strong>configure_azure_monitor</strong> e a configuração de destino de telemetria apropriada.",
            "A connection string do Application Insights deve ser passada como parâmetro.",
            "Isso habilita traces, métricas e logs automaticamente."
        ],
        realWorld: [
            "Uma API Python pode exportar telemetria para o Application Insights com uma única linha de configuração.",
            "Isso simplifica a instrumentação e melhora a observabilidade."
        ]
    },
    {
        id: 18,
        title: "Propagação de contexto W3C entre produtor e consumidor",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Dois serviços exportam spans OpenTelemetry para o mesmo recurso do Application Insights. Requisições HTTP correlacionam corretamente, mas o trabalho enviado através de um wrapper customizado do Service Bus aparece como um novo trace no consumidor. Ambos os serviços estão instrumentados.\n\nQual causa você deve investigar primeiro?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "O consumidor inicia um novo root span em vez de usar um parent context extraído.", correct: false },
            { letter: "B", text: "O consumidor tem muitas réplicas; OpenTelemetry exige uma réplica para correlação de trace.", correct: false },
            { letter: "C", text: "O wrapper não está propagando o contexto W3C trace no carrier da mensagem entre produtor e consumidor.", correct: true },
            { letter: "D", text: "Ambos os serviços usam o mesmo recurso do Application Insights, o que força a divisão de traces.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Iniciar um root span explícito no consumidor tem o mesmo sintoma: a telemetria do consumidor forma um trace separado em vez de continuar o trace do produtor." },
            { correct: false, text: "Incorreta. O trace context é projetado para fluir entre serviços distribuídos e escalados e não exige uma única réplica." },
            { correct: true, text: "Correta. Um novo trace no boundary assíncrono indica fortemente que o parent trace context não foi injetado/extraído através do transporte de mensagem." },
            { correct: false, text: "Incorreta. Usar o mesmo destino de telemetria ajuda a consultar dados correlacionados e não quebra a parentage do trace por si só." }
        ],
        glossary: [
            "W3C trace context: padrão de propagação de contexto de trace entre serviços.",
            "span: unidade de trabalho em um trace OpenTelemetry.",
            "parent context: contexto do span pai usado para correlacionar traces.",
            "carrier: estrutura que transporta o contexto entre serviços.",
            "root span: span inicial de um trace."
        ],
        generalExplanation: [
            "Quebra de continuidade de trace em um boundary de transporte geralmente indica falta de propagação de contexto nesse boundary.",
            "Injete o trace context no carrier ao enviar a mensagem.",
            "Extraia o trace context no consumidor para continuar o mesmo trace."
        ],
        realWorld: [
            "Uma mensagem enviada via Service Bus deve carregar o trace context do produtor.",
            "O consumidor extrai esse contexto e inicia seu span como filho, mantendo o trace distribuído."
        ]
    },
    {
        id: 19,
        title: "Ordem de selectors e labels no App Configuration",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "O Azure App Configuration contém estes valores:\n\n(Sem label) Model:Endpoint = https://prod.example\nLabel dev Model:Endpoint = https://dev.example\n\nO provider Python carrega selectors nesta ordem:\n1. sem label\n2. dev\n\nAmbos os selectors correspondem a Model:Endpoint. Qual valor é exposto pela configuração resultante?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "https://prod.example", correct: false },
            { letter: "B", text: "Configuration load error", correct: false },
            { letter: "C", text: "Ambos os valores de label", correct: false },
            { letter: "D", text: "https://dev.example", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. O valor sem label é carregado primeiro e depois é sobrescrito pela setting com label dev carregada posteriormente." },
            { correct: false, text: "Incorreta. Usar labels para fornecer overrides específicos de ambiente é suportado e não torna o carregamento inválido." },
            { correct: false, text: "Incorreta. O provider resolve a chave carregada para um valor efetivo, em vez de retornar automaticamente todas as variantes de label como array." },
            { correct: true, text: "Correta. Quando múltiplos selectors carregam a mesma chave, o valor do selector posterior sobrescreve o anterior." }
        ],
        glossary: [
            "selector: configuração que define quais chaves e labels o provider carrega.",
            "label: rótulo que permite variantes de uma mesma chave no App Configuration.",
            "override: substituição de valor por uma configuração mais específica.",
            "provider: biblioteca que carrega configurações do App Configuration.",
            "App Configuration: serviço de configuração centralizada do Azure."
        ],
        generalExplanation: [
            "A ordenação de selectors é significativa quando labels intencionalmente sobrescrevem um valor de configuração base.",
            "O valor sem label é carregado primeiro.",
            "O valor com label dev é carregado depois e sobrescreve o anterior."
        ],
        realWorld: [
            "Uma aplicação pode usar labels para sobrescrever configurações de produção com valores específicos de ambiente.",
            "A ordem dos selectors garante que o valor correto seja exposto."
        ]
    },
    {
        id: 20,
        title: "Escolha de índice ANN no pgvector",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma tabela vetorial PostgreSQL recebe inserções contínuas. A equipe deseja um índice aproximado que possa ser criado antes da tabela ser populada e que geralmente ofereça um melhor tradeoff de velocidade de consulta/recall do que o IVFFlat, aceitando maior tempo de build e uso de memória.\n\nQual índice você deve escolher?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "IVFFlat", correct: false },
            { letter: "B", text: "Hash", correct: false },
            { letter: "C", text: "HNSW", correct: true },
            { letter: "D", text: "B-tree", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. IVFFlat requer comportamento de clustering/training e geralmente é melhor construído após o carregamento de dados representativos." },
            { correct: false, text: "Incorreta. Um índice hash é para acesso estilo igualdade e não implementa busca vetorial nearest-neighbor." },
            { correct: true, text: "Correta. HNSW não requer a etapa de training do IVFFlat e tipicamente fornece um melhor tradeoff de velocidade/recall ao custo de mais tempo de build e memória." },
            { correct: false, text: "Incorreta. Uma B-tree não fornece semântica de approximate nearest-neighbor para o operador de distância de embedding." }
        ],
        glossary: [
            "pgvector: extensão do PostgreSQL para armazenar e buscar vetores.",
            "HNSW: Hierarchical Navigable Small World, algoritmo de índice ANN.",
            "IVFFlat: índice ANN baseado em clustering invertido.",
            "ANN: Approximate Nearest Neighbor, busca aproximada por vizinhos mais próximos.",
            "recall: proporção de vizinhos verdadeiros recuperados pela busca aproximada."
        ],
        generalExplanation: [
            "HNSW é apropriado quando qualidade/desempenho de consulta é priorizado sobre memória e tempo de build do índice, especialmente quando os dados não são pré-carregados.",
            "Ele não requer a etapa de training do IVFFlat.",
            "Oferece melhor recall e velocidade de consulta."
        ],
        realWorld: [
            "Uma aplicação de RAG com inserções contínuas de embeddings pode usar HNSW para busca eficiente.",
            "O índice pode ser criado antes do carregamento completo dos dados."
        ]
    },
    {
        id: 21,
        title: "Key Vault RBAC: secret data-plane role",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Um Key Vault usa o modelo de permissão Azure RBAC. Uma managed identity tem Reader no recurso do vault, mas chamadas get_secret retornam 403. O acesso de rede já foi verificado.\n\nQual alteração é mais apropriada?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Habilitar a setting de purge-protection do Key Vault porque purge protection concede permissões de leitura de secret.", correct: false },
            { letter: "B", text: "Atribuir Key Vault Reader à identity.", correct: false },
            { letter: "C", text: "Atribuir Reader novamente no escopo da subscription porque Reader inclui valores de secret quando herdado de um escopo superior.", correct: false },
            { letter: "D", text: "Atribuir uma role de data plane de secret do Key Vault que inclua acesso de leitura de secret, como Key Vault Secrets User, no escopo mais restrito adequado.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Purge protection altera o comportamento de exclusão/recuperação e não concede a uma identity permissão para ler secrets." },
            { correct: false, text: "Incorreta. Key Vault Reader pode inspecionar metadados, mas não concede acesso a valores de secret sob o modelo de permissão Azure RBAC." },
            { correct: false, text: "Incorreta. Mover a mesma role Reader de control-plane para um escopo mais amplo não adiciona a data action de secret ausente." },
            { correct: true, text: "Correta. Reader é principalmente uma role de control-plane; valores de secret exigem uma role de data plane do Key Vault sob o modelo RBAC." }
        ],
        glossary: [
            "Key Vault Secrets User: role RBAC que permite ler valores de secrets.",
            "Key Vault Reader: role RBAC que permite ler metadados, mas não valores de secret.",
            "data plane: camada de acesso efetivo aos dados.",
            "control plane: camada de gerenciamento de recursos.",
            "purge protection: configuração que impede exclusão permanente de um vault."
        ],
        generalExplanation: [
            "Quando a rede é válida mas leituras de secret retornam 403, verifique a autorização de data plane do Key Vault da identity, não apenas a visibilidade do recurso.",
            "A role <strong>Key Vault Secrets User</strong> concede leitura de valores de secret.",
            "Ela deve ser atribuída no escopo mais restrito adequado."
        ],
        realWorld: [
            "Uma aplicação que lê secrets do Key Vault precisa de uma role de data plane, como Key Vault Secrets User.",
            "Reader sozinho não é suficiente para acessar valores de secret."
        ]
    },
    {
        id: 22,
        title: "Alteração do vector embedding policy no Cosmos DB",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um container do Cosmos DB já tem uma vector embedding policy para /contentVector usando distância cosine. A equipe agora quer o mesmo path configurado com distância dot-product.\n\nO que a equipe deve considerar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Alterar o consistency level da conta para Strong e a função de distância vetorial é atualizada automaticamente.", correct: false },
            { letter: "B", text: "A vector policy existente não pode ser editada in-place; remover a configuração relevante de vector policy/index e adicioná-la novamente com as novas settings.", correct: true },
            { letter: "C", text: "Renomear a partition key porque as settings de vector policy são derivadas da partition key.", correct: false },
            { letter: "D", text: "Atualizar apenas um parâmetro de consulta; a vector embedding policy nunca restringe a configuração de distância.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. O consistency level não tem mecanismo para alterar vector embedding/index policy settings." },
            { correct: true, text: "Correta. Vector embedding e vector-index path settings não são modificados in-place; alterá-los requer remover a configuração existente e recriá-la." },
            { correct: false, text: "Incorreta. O nome da partition key é independente da configuração de distância vetorial." },
            { correct: false, text: "Incorreta. A configuração vetorial do container importa; o texto da consulta sozinho não reescreve a policy existente." }
        ],
        glossary: [
            "vector embedding policy: configuração do Cosmos DB que define como embeddings são indexados.",
            "cosine: métrica de similaridade baseada no cosseno do ângulo entre vetores.",
            "dot-product: métrica de similaridade baseada no produto escalar.",
            "vector index: índice que acelera buscas vetoriais.",
            "partition key: chave que define a partição lógica dos dados."
        ],
        generalExplanation: [
            "Trate Cosmos vector-policy settings como configuração de indexação do container que deve ser recriada quando essas settings mudam.",
            "A policy existente não pode ser editada in-place.",
            "Remova e recrie a configuração com a nova métrica de distância."
        ],
        realWorld: [
            "Uma equipe que deseja mudar de cosine para dot-product precisa recriar a vector policy.",
            "Isso garante consistência entre o índice e a métrica de busca."
        ]
    },
    {
        id: 23,
        title: "Session consistency e propagação de session token",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um usuário cria um documento no Cosmos DB e é imediatamente redirecionado para outra instância da API que lê a mesma partição lógica. A aplicação deve fornecer comportamento read-your-writes para a sessão desse usuário, evitando os tradeoffs de custo/latência mais fortes da consistência Strong.\n\nQual abordagem de consistência melhor se encaixa?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar consistência Eventual e descartar todos os session tokens.", correct: false },
            { letter: "B", text: "Usar Session consistency e propagar o session token quando as requisições se movem entre instâncias da API.", correct: true },
            { letter: "C", text: "Usar consistência Strong para toda requisição porque session tokens não têm relação com read-your-writes.", correct: false },
            { letter: "D", text: "Usar consistência Consistent Prefix porque ela garante que a última escrita seja sempre visível para o mesmo usuário.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Consistência Eventual não garante que uma leitura imediatamente subsequente observe a escrita do usuário." },
            { correct: true, text: "Correta. Session consistency fornece read-your-writes dentro de uma sessão; propagar o session token preserva esse contexto entre instâncias stateless da API." },
            { correct: false, text: "Incorreta. Consistência Strong pode fornecer semântica mais forte, mas é desnecessária para o requisito com escopo de sessão, e a afirmação sobre session tokens está incorreta." },
            { correct: false, text: "Incorreta. Consistent Prefix preserva a ordenação, mas não fornece a mesma garantia read-your-writes com escopo de sessão." }
        ],
        glossary: [
            "Session consistency: nível de consistência que garante read-your-writes dentro de uma sessão.",
            "session token: token que representa o estado da sessão no Cosmos DB.",
            "read-your-writes: garantia de que uma escrita é visível para leituras subsequentes do mesmo cliente.",
            "Consistent Prefix: nível de consistência que garante ordem das escritas, mas não read-your-writes.",
            "Strong consistency: nível de consistência mais forte, com maior custo e latência."
        ],
        generalExplanation: [
            "Session consistency é projetada para semânticas de read-your-writes por cliente/sessão sem exigir leituras globalmente fortes.",
            "O session token deve ser propagado entre instâncias da API.",
            "Isso preserva a continuidade da sessão em ambientes stateless."
        ],
        realWorld: [
            "Uma API distribuída pode usar Session consistency e propagar o session token via header HTTP.",
            "O usuário vê suas próprias escritas imediatamente, independentemente da instância que atende a requisição."
        ]
    },
    {
        id: 24,
        title: "Consulta SQL com filtro de tenant e ranking vetorial",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma tabela PostgreSQL compartilhada armazena documentos para muitos tenants. A recuperação RAG deve retornar os cinco vetores mais próximos apenas para o tenant 42.\n\nQual consulta SQL combina corretamente filtragem de metadados com ranking vetorial cosine?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "SELECT id, text FROM docs ORDER BY tenant_id = 42 DESC, embedding <=> $1 LIMIT 5;", correct: false },
            { letter: "B", text: "SELECT id, text FROM docs WHERE tenant_id = 42 AND embedding = $1 LIMIT 5;", correct: false },
            { letter: "C", text: "SELECT id, text FROM docs WHERE tenant_id = 42 ORDER BY embedding LIMIT 5;", correct: false },
            { letter: "D", text: "SELECT id, text FROM docs WHERE tenant_id = 42 ORDER BY embedding <=> $1 LIMIT 5;", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Ordenar pelo resultado de uma expressão booleana não impõe isolamento por tenant; linhas de outros tenants ainda podem ser retornadas." },
            { correct: false, text: "Incorreta. Igualdade vetorial não é recuperação nearest-neighbor e é improvável que corresponda exatamente aos vetores de embedding." },
            { correct: false, text: "Incorreta. Ordenar pelo valor vetorial bruto não é ranking de similaridade cosine." },
            { correct: true, text: "Correta. O predicado WHERE restringe metadados e o operador vetorial ranqueia apenas as linhas qualificadas." }
        ],
        glossary: [
            "pgvector: extensão do PostgreSQL para vetores.",
            "cosine distance: distância baseada no cosseno entre vetores.",
            "operador <=>: operador pgvector para distância cosine.",
            "metadata filtering: filtragem por colunas de metadados antes do ranking vetorial.",
            "RAG: Retrieval-Augmented Generation, técnica que combina recuperação de documentos com geração."
        ],
        generalExplanation: [
            "Aplique predicados de tenant ou outros metadados como filtros e use o operador de distância vetorial para o ranking.",
            "O filtro <strong>WHERE tenant_id = 42</strong> garante isolamento.",
            "O <strong>ORDER BY embedding <=> $1</strong> aplica o ranking cosine."
        ],
        realWorld: [
            "Em um sistema RAG multi-tenant, cada tenant deve receber apenas documentos relevantes aos seus próprios dados.",
            "A consulta com filtro e ranking vetorial garante isolamento e relevância."
        ]
    },
    {
        id: 25,
        title: "Logs do container anterior no AKS",
        domain: "Develop containerized solutions on Azure",
        prompt: "Após um rollout no AKS, um Pod reinicia repetidamente com CrashLoopBackOff. O log atual do container contém apenas texto de inicialização porque o processo reiniciou segundos atrás. Você precisa da saída de erro da instância anterior do container.\n\nQual comando é mais útil?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "kubectl get service -o yaml", correct: false },
            { letter: "B", text: "kubectl rollout status deployment/", correct: false },
            { letter: "C", text: "kubectl logs --previous", correct: true },
            { letter: "D", text: "kubectl top node", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um manifesto de Service pode ajudar com problemas de roteamento, mas não recupera a saída de erro do container terminado." },
            { correct: false, text: "Incorreta. Rollout status reporta o progresso do deployment, não o stdout/stderr da instância anterior do container." },
            { correct: true, text: "Correta. --previous recupera logs da instância anterior terminada do container no Pod, útil para diagnóstico de CrashLoopBackOff." },
            { correct: false, text: "Incorreta. Métricas de recursos do node podem identificar pressão, mas não mostram os logs do processo anterior solicitados aqui." }
        ],
        glossary: [
            "AKS: Azure Kubernetes Service.",
            "CrashLoopBackOff: estado de um Pod que reinicia repetidamente após falha.",
            "kubectl logs: comando que recupera logs de um container.",
            "--previous: flag que recupera logs da instância anterior do container.",
            "Pod: menor unidade de computação no Kubernetes."
        ],
        generalExplanation: [
            "Para um container que reinicia, inspecione o log da instância anterior em vez de apenas a instância recém-iniciada.",
            "O comando <strong>kubectl logs --previous</strong> recupera os logs da execução anterior.",
            "Isso é essencial para diagnosticar CrashLoopBackOff."
        ],
        realWorld: [
            "Um Pod que falha na inicialização pode ter logs de erro na instância anterior.",
            "O comando kubectl logs --previous revela a causa da falha."
        ]
    },
    {
        id: 26,
        title: "Ajuste de hnsw.ef_search para recall",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma consulta HNSW cosine tem latência aceitável, mas o recall está abaixo do exigido. O índice já é válido e a equipe pode tolerar alguma latência adicional de consulta.\n\nQual mudança de tuning você deve testar primeiro?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Aumentar hnsw.ef_search.", correct: true },
            { letter: "B", text: "Diminuir hnsw.ef_search para 1.", correct: false },
            { letter: "C", text: "Definir max_connections como 1.", correct: false },
            { letter: "D", text: "Mudar a consulta de <=> para = sem reconstruir o índice.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Aumentar ef_search avalia um conjunto maior de candidatos, geralmente melhorando o recall ao custo de trabalho e latência adicionais de consulta." },
            { correct: false, text: "Incorreta. Reduzir ef_search estreita o conjunto de candidatos e pode reduzir ainda mais o recall." },
            { correct: false, text: "Incorreta. Concorrência de conexões não ajusta diretamente o recall da busca HNSW." },
            { correct: false, text: "Incorreta. Igualdade não substitui o ranking nearest-neighbor e não corresponderia à semântica do índice cosine." }
        ],
        glossary: [
            "hnsw.ef_search: parâmetro de busca do HNSW que controla o tamanho do conjunto de candidatos.",
            "recall: proporção de vizinhos verdadeiros recuperados.",
            "HNSW: algoritmo de índice ANN.",
            "latência: tempo de resposta de uma consulta.",
            "candidatos: vetores avaliados durante a busca."
        ],
        generalExplanation: [
            "A amplitude de candidatos na busca HNSW é um controle direto de tuning de recall/latência.",
            "Aumentar <strong>hnsw.ef_search</strong> melhora o recall.",
            "O custo é maior latência de consulta."
        ],
        realWorld: [
            "Uma aplicação que precisa de alta precisão na busca vetorial pode aumentar ef_search.",
            "Isso melhora a qualidade dos resultados com impacto aceitável na latência."
        ]
    },
    {
        id: 27,
        title: "Diagnóstico de revision unhealthy no Container Apps",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Uma nova revision do Container Apps permanece em estado unhealthy após o deployment. Você precisa determinar tanto se a plataforma falhou em iniciar/agendar a revision quanto se o processo da aplicação emitiu uma exceção de inicialização.\n\nQuais DUAS fontes de evidência você deve inspecionar?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Container console logs para stdout/stderr da aplicação.", correct: true },
            { letter: "B", text: "Apenas labels e label URLs da revision.", correct: false },
            { letter: "C", text: "Apenas métricas de CPU e memória das réplicas.", correct: false },
            { letter: "D", text: "Apenas a configuração de traffic-weight da revision.", correct: false },
            { letter: "E", text: "Container Apps system logs para eventos de plataforma/revision.", correct: true }
        ],
        explanations: [
            { correct: true, text: "Correta. Console logs expõem o stdout/stderr da própria aplicação do container, incluindo exceções de inicialização." },
            { correct: false, text: "Incorreta. Labels identificam targets de roteamento; eles não fornecem detalhes de eventos de plataforma nem stdout/stderr da aplicação para a falha de inicialização." },
            { correct: false, text: "Incorreta. Métricas de recursos podem expor pressão após uma réplica rodar, mas não fornecem os detalhes de erro de inicialização/plataforma solicitados." },
            { correct: false, text: "Incorreta. Traffic weights mostram alocação de roteamento, mas não explicam uma falha de provisionamento da plataforma nem uma exceção de inicialização da aplicação." },
            { correct: true, text: "Correta. System logs expõem eventos de plataforma e de nível de revision que podem explicar o estado de provisionamento ou inicialização." }
        ],
        glossary: [
            "revision: versão imutável de um Container App.",
            "system logs: logs de plataforma do Container Apps.",
            "console logs: logs de stdout/stderr da aplicação.",
            "unhealthy: estado indicando que a revision não está saudável.",
            "traffic-weight: peso de roteamento de tráfego entre revisions."
        ],
        generalExplanation: [
            "Diagnostique uma revision unhealthy com informações de estado/eventos de nível de plataforma e logs de nível de aplicação do container, em vez de adivinhar a partir de serviços não relacionados.",
            "Inspecione <strong>container console logs</strong> para erros da aplicação.",
            "Inspecione <strong>system logs</strong> para eventos de plataforma."
        ],
        realWorld: [
            "Uma revision que falha na inicialização pode ter erros tanto na aplicação quanto na plataforma.",
            "A combinação de console logs e system logs acelera o diagnóstico."
        ]
    },
    {
        id: 28,
        title: "Key Vault com DefaultAzureCredential e SecretClient",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Uma workload Python é executada com uma managed identity que tem permissão para ler secrets do Key Vault. A URL do vault está em KEY_VAULT_URL. Qual código usa autenticação Microsoft Entra sem embutir um client secret?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "credential = DefaultAzureCredential()\nclient = AzureAppConfigurationClient(base_url=os.environ['KEY_VAULT_URL'], credential=credential)\nvalue = client.get_configuration_setting(key='ModelApiKey').value", correct: false },
            { letter: "B", text: "client = SecretClient(vault_url=os.environ['KEY_VAULT_URL'], credential=os.environ['CLIENT_SECRET'])\nvalue = client.get_secret('ModelApiKey').value", correct: false },
            { letter: "C", text: "value = requests.get(os.environ['KEY_VAULT_URL'] + '/secrets/ModelApiKey').text", correct: false },
            { letter: "D", text: "credential = DefaultAzureCredential()\nclient = SecretClient(vault_url=os.environ['KEY_VAULT_URL'], credential=credential)\nvalue = client.get_secret('ModelApiKey').value", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. AzureAppConfigurationClient é para App Configuration, não para recuperação de secrets do Key Vault." },
            { correct: false, text: "Incorreta. SecretClient espera um objeto TokenCredential, e embutir/ler um client secret bruto dessa forma não implementa o requisito de managed identity." },
            { correct: false, text: "Incorreta. Um GET HTTP bruto não autenticado não fornece a autenticação e o tratamento de API exigidos pelo Key Vault." },
            { correct: true, text: "Correta. DefaultAzureCredential pode usar managed identity no Azure, e SecretClient é o cliente do SDK de secrets do Key Vault." }
        ],
        glossary: [
            "DefaultAzureCredential: credencial do Azure Identity que tenta múltiplos métodos de autenticação, incluindo managed identity.",
            "SecretClient: cliente do SDK Azure para acessar secrets do Key Vault.",
            "managed identity: identidade gerenciada usada por uma workload.",
            "TokenCredential: interface de credencial do Azure Identity.",
            "Key Vault: serviço de armazenamento de segredos do Azure."
        ],
        generalExplanation: [
            "Use Azure Identity com o SecretClient do Key Vault para que a aquisição de credencial possa vir de managed identity em vez de secrets armazenados.",
            "<strong>DefaultAzureCredential</strong> tenta managed identity automaticamente.",
            "<strong>SecretClient</strong> é o cliente correto para ler secrets."
        ],
        realWorld: [
            "Uma aplicação em execução no Azure pode ler secrets do Key Vault sem armazenar credenciais.",
            "A managed identity é usada automaticamente pelo DefaultAzureCredential."
        ]
    },
    {
        id: 29,
        title: "ConfigMap e Secret em variáveis de ambiente no AKS",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um Deployment no AKS precisa de uma setting não secreta MODEL_NAME do ConfigMap ai-config e de um secret API_KEY do Secret ai-secrets. Nenhum valor deve ser embutido diretamente no manifesto.\n\nQuais DUAS fontes de variável de ambiente o container deve usar?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "resourceFieldRef para MODEL_NAME.", correct: false },
            { letter: "B", text: "configMapKeyRef para MODEL_NAME.", correct: true },
            { letter: "C", text: "secretKeyRef para API_KEY.", correct: true },
            { letter: "D", text: "Uma entrada de valor literal para ambas as variáveis, com o manifesto armazenado em um repositório privado.", correct: false },
            { letter: "E", text: "fieldRef para API_KEY.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. resourceFieldRef expõe valores de recursos do container, como requests/limits de CPU ou memória, não dados de ConfigMap." },
            { correct: true, text: "Correta. configMapKeyRef lê uma chave de um ConfigMap para uma variável de ambiente." },
            { correct: true, text: "Correta. secretKeyRef lê uma chave de um Secret do Kubernetes sem colocar o valor diretamente na especificação do Pod." },
            { correct: false, text: "Incorreta. Valores literais ainda embutem os dados no manifesto; a privacidade do repositório não altera o mecanismo de configuração do Kubernetes." },
            { correct: false, text: "Incorreta. fieldRef expõe campos do Pod, como metadata ou status, não valores arbitrários de Secret." }
        ],
        glossary: [
            "ConfigMap: objeto Kubernetes para configuração não secreta.",
            "Secret: objeto Kubernetes para dados sensíveis.",
            "configMapKeyRef: referência a uma chave de ConfigMap em uma variável de ambiente.",
            "secretKeyRef: referência a uma chave de Secret em uma variável de ambiente.",
            "fieldRef: referência a um campo do Pod."
        ],
        generalExplanation: [
            "Use variáveis de ambiente baseadas em ConfigMap para configuração não secreta e referências baseadas em Secret para valores sensíveis.",
            "<strong>configMapKeyRef</strong> para MODEL_NAME.",
            "<strong>secretKeyRef</strong> para API_KEY."
        ],
        realWorld: [
            "Um Deployment pode ler configurações de um ConfigMap e secrets de um Secret sem expor valores no manifesto.",
            "Isso melhora a segurança e a manutenibilidade."
        ]
    },
    {
        id: 30,
        title: "Probes para inicialização lenta no AKS",
        domain: "Develop containerized solutions on Azure",
        prompt: "Uma API no AKS leva até quatro minutos para inicializar. Durante a inicialização, /healthz retorna 503. Após a inicialização, /healthz indica saúde do processo e /ready indica se o Pod pode receber tráfego. A liveness probe atual começa após 10 segundos e reinicia o container repetidamente antes da inicialização terminar.\n\nQuais DUAS mudanças corrigem melhor o design das probes?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Usar /ready como readinessProbe para que o Pod fique fora dos endpoints do Service até poder servir tráfego.", correct: true },
            { letter: "B", text: "Adicionar uma startupProbe que permita falhas suficientes para o período de inicialização de quatro minutos.", correct: true },
            { letter: "C", text: "Definir failureThreshold da livenessProbe como 1 e periodSeconds como 1 durante a inicialização.", correct: false },
            { letter: "D", text: "Fazer a readinessProbe reiniciar o container quando /ready falhar.", correct: false },
            { letter: "E", text: "Remover todas as probes e confiar na contagem de réplicas do Deployment.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Readiness controla elegibilidade de tráfego e deve refletir se o Pod pode servir requisições no momento." },
            { correct: true, text: "Correta. Uma startup probe impede que liveness e readiness interfiram até a inicialização ter sucesso." },
            { correct: false, text: "Incorreta. Isso torna os restarts prematuros de liveness ainda mais agressivos e piora o loop de inicialização." },
            { correct: false, text: "Incorreta. Falhas de readiness removem um Pod dos endpoints; readiness não reinicia o container." },
            { correct: false, text: "Incorreta. Remover probes elimina sinais úteis de saúde e roteamento em vez de resolver o comportamento de inicialização lenta." }
        ],
        glossary: [
            "startupProbe: probe que valida a inicialização antes de liveness e readiness entrarem em ação.",
            "livenessProbe: probe que detecta se o processo precisa ser reiniciado.",
            "readinessProbe: probe que indica se o Pod pode receber tráfego.",
            "failureThreshold: número de falhas consecutivas antes de a probe ser considerada falha.",
            "periodSeconds: intervalo entre execuções da probe."
        ],
        generalExplanation: [
            "Use uma startup probe para inicialização lenta e uma readiness probe para gating de tráfego; reserve liveness para detectar um processo que deve ser reiniciado.",
            "<strong>startupProbe</strong> cobre os quatro minutos de inicialização.",
            "<strong>readinessProbe</strong> usa /ready para controlar tráfego."
        ],
        realWorld: [
            "Uma API que carrega modelos grandes na inicialização pode levar minutos para ficar pronta.",
            "A startup probe evita restarts prematuros, e a readiness probe garante que o tráfego só chegue após a inicialização."
        ]
    },
    {
        id: 31,
        title: "HTTP trigger no Python v2 programming model",
        domain: "Connect to and consume Azure services",
        prompt: "Você está criando um novo Function App Python do Azure usando o programming model v2 recomendado. O endpoint deve responder a GET /api/status.\n\nQual formato de código está correto?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "app = func.FunctionApp()\n\n@app.route(route='status', methods=['GET'])\ndef status(req: func.HttpRequest) -> func.HttpResponse:\n return func.HttpResponse('ok')", correct: true },
            { letter: "B", text: "@app.timer_trigger(schedule='status')\ndef status(req):\n return 'ok'", correct: false },
            { letter: "C", text: "def main(req):\n return 'ok'\n# Sem decorator e sem function.json", correct: false },
            { letter: "D", text: "@app.service_bus_queue_trigger(arg_name='req', queue_name='status', connection='GET')\ndef status(req):\n return 'ok'", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Python v2 usa um FunctionApp e decorators como @app.route para declarar um HTTP trigger no código." },
            { correct: false, text: "Incorreta. timer_trigger agenda execução e não expõe uma rota HTTP." },
            { correct: false, text: "Incorreta. Isso lembra o método de função v1, mas omite a configuração obrigatória de binding no function.json; não é uma declaração v2 completa." },
            { correct: false, text: "Incorreta. Um trigger de fila do Service Bus escuta mensagens de fila e não define um endpoint HTTP GET." }
        ],
        glossary: [
            "Python v2 programming model: modelo de programação de Functions que usa decorators em function_app.py.",
            "FunctionApp: classe que representa a aplicação de Functions no modelo v2.",
            "@app.route: decorator que define um HTTP trigger e sua rota.",
            "HttpRequest: objeto que representa uma requisição HTTP recebida.",
            "HttpResponse: objeto que representa a resposta HTTP retornada."
        ],
        generalExplanation: [
            "Para Python v2 Azure Functions, declare HTTP triggers e rotas com decorators em function_app.py.",
            "O decorator <strong>@app.route</strong> define a rota e os métodos HTTP.",
            "A função recebe um <strong>func.HttpRequest</strong> e retorna um <strong>func.HttpResponse</strong>."
        ],
        realWorld: [
            "Uma API serverless em Python pode ser declarada com poucas linhas usando o modelo v2.",
            "Isso simplifica o código e elimina a necessidade de function.json."
        ]
    },
    {
        id: 32,
        title: "Injeção e extração de contexto entre produtor e consumidor",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Um produtor cria um span OpenTelemetry e envia uma mensagem através de uma biblioteca de mensageria customizada que não propaga trace context automaticamente. O consumidor deve continuar o mesmo trace distribuído ao processar a mensagem.\n\nQuais DUAS ações são necessárias?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Gerar um trace ID não relacionado no consumidor para evitar acoplamento entre serviços.", correct: false },
            { letter: "B", text: "Serializar o objeto Span completo em memória no corpo da mensagem.", correct: false },
            { letter: "C", text: "Extrair o contexto propagado no consumidor e usá-lo como parent context ao iniciar o span do consumidor.", correct: true },
            { letter: "D", text: "Escrever a connection string do Application Insights em cada mensagem para que o consumidor descubra o span pai.", correct: false },
            { letter: "E", text: "Injetar o trace context OpenTelemetry atual em metadados/propriedades de aplicação da mensagem antes do envio.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um novo trace ID não relacionado quebra deliberadamente a correlação end-to-end do trace." },
            { correct: false, text: "Incorreta. OpenTelemetry propaga contexto padronizado, não o objeto Span de runtime em si." },
            { correct: true, text: "Correta. O consumidor deve extrair aquele contexto do carrier e iniciar o processamento com ele como pai para preservar um único trace." },
            { correct: false, text: "Incorreta. Configuração de destino do exportador não identifica o span pai e não deve ser colocada em mensagens." },
            { correct: true, text: "Correta. A propagação serializa os campos de contexto em um carrier de transporte para que o código downstream descubra o parent trace context." }
        ],
        glossary: [
            "trace context: informações de correlação de trace propagadas entre serviços.",
            "inject: operação de serializar o contexto no carrier.",
            "extract: operação de desserializar o contexto do carrier.",
            "carrier: estrutura de transporte do contexto.",
            "parent span: span pai usado para correlacionar traces."
        ],
        generalExplanation: [
            "Tracing distribuído através de um transporte sem instrumentação automática exige injeção explícita de contexto no envio e extração no recebimento.",
            "Injete o contexto no carrier antes de enviar.",
            "Extraia o contexto no consumidor e use-o como parent."
        ],
        realWorld: [
            "Uma biblioteca de mensageria customizada deve propagar o trace context manualmente.",
            "Isso garante que traces distribuídos permaneçam correlacionados."
        ]
    },
    {
        id: 33,
        title: "App settings no Function App implantado",
        domain: "Connect to and consume Azure services",
        prompt: "Uma Function Python funciona localmente porque local.settings.json contém SERVICE_ENDPOINT, mas após o deployment os.environ['SERVICE_ENDPOINT'] lança KeyError. O arquivo foi intencionalmente excluído do deployment.\n\nO que você deve fazer?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Renomear a setting para host.json porque toda configuração de runtime deve ser armazenada lá.", correct: false },
            { letter: "B", text: "Commitar local.settings.json no controle de código e confiar que o Azure Functions o publicará automaticamente.", correct: false },
            { letter: "C", text: "Adicionar SERVICE_ENDPOINT ao requirements.txt.", correct: false },
            { letter: "D", text: "Criar SERVICE_ENDPOINT como application setting no Function App implantado.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. host.json configura comportamento do host/runtime e não é o armazenamento para variáveis de ambiente arbitrárias da aplicação." },
            { correct: false, text: "Incorreta. local.settings.json comumente contém secrets/settings locais e não é destinado a ser a fonte de deployment de produção." },
            { correct: false, text: "Incorreta. requirements.txt declara pacotes Python, não configuração de ambiente." },
            { correct: true, text: "Correta. Settings locais são para desenvolvimento local; configuração de produção deve ser definida nas application settings/ambiente do Function App." }
        ],
        glossary: [
            "local.settings.json: arquivo de configuração local de um Function App.",
            "application setting: configuração de ambiente no Function App implantado.",
            "host.json: arquivo de configuração do host/runtime do Functions.",
            "requirements.txt: arquivo que lista dependências Python.",
            "KeyError: exceção Python lançada quando uma chave não existe em um dicionário."
        ],
        generalExplanation: [
            "Trate local.settings.json como local-only e configure app settings equivalentes no Function App implantado.",
            "O arquivo local.settings.json não é publicado por padrão.",
            "As <strong>application settings</strong> do Function App fornecem as variáveis de ambiente em produção."
        ],
        realWorld: [
            "Uma Function que lê uma URL de serviço precisa dessa setting configurada no portal do Azure.",
            "Isso garante que o ambiente de produção tenha todas as configurações necessárias."
        ]
    },
    {
        id: 34,
        title: "EXPLAIN ANALYZE para diagnóstico de query pgvector",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma consulta pgvector tornou-se lenta após a tabela crescer de 50.000 para 20 milhões de linhas. Antes de alterar parâmetros de índice, você quer evidências mostrando se o índice ANN é usado, se ocorre sequential scan e onde tempo e leituras de buffer são gastos.\n\nQual comando é mais útil?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "EXPLAIN (ANALYZE, VERBOSE, BUFFERS) SELECT ...", correct: true },
            { letter: "B", text: "SHOW vector.index_usage FOR SELECT ...", correct: false },
            { letter: "C", text: "VACUUM FULL SELECT ...", correct: false },
            { letter: "D", text: "SET hnsw.ef_search = 1; SELECT ...", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. EXPLAIN com ANALYZE/VERBOSE/BUFFERS expõe o plano real, timing e informações de buffer necessárias para diagnosticar o caminho da consulta." },
            { correct: false, text: "Incorreta. O PostgreSQL não fornece um comando SHOW com essa sintaxe para reportar uso de índice vetorial por consulta." },
            { correct: false, text: "Incorreta. VACUUM FULL é uma operação de manutenção, não uma forma de inspecionar o plano de execução de uma consulta individual." },
            { correct: false, text: "Incorreta. Alterar ef_search antes de estabelecer o plano atual muda o comportamento sem primeiro diagnosticar se o índice pretendido é usado." }
        ],
        glossary: [
            "EXPLAIN: comando PostgreSQL que mostra o plano de execução de uma consulta.",
            "ANALYZE: opção que executa a consulta e coleta timing real.",
            "BUFFERS: opção que mostra leituras de buffer.",
            "sequential scan: varredura sequencial da tabela.",
            "ANN index: índice de busca aproximada por vizinhos mais próximos."
        ],
        generalExplanation: [
            "Investigue o plano de execução primeiro; ajuste parâmetros de índice/busca vetorial após confirmar o caminho de acesso real e o gargalo.",
            "<strong>EXPLAIN (ANALYZE, VERBOSE, BUFFERS)</strong> mostra o plano real e o custo.",
            "Isso revela se o índice ANN está sendo usado."
        ],
        realWorld: [
            "Uma equipe pode identificar se uma consulta vetorial está fazendo sequential scan em vez de usar o índice.",
            "O EXPLAIN ANALYZE revela o gargalo e orienta o tuning."
        ]
    },
    {
        id: 35,
        title: "Query parametrizada com partition key no Cosmos DB",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um container do Cosmos DB for NoSQL é particionado por /tenantId. Uma API Python deve retornar documentos ativos para um tenant. O tenant ID vem da requisição e não deve ser concatenado no texto da consulta.\n\nQual código é melhor?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "container.query_items(query='SELECT * FROM c WHERE c.tenantId = @tenant AND c.active = true', parameters=[{'name':'@tenant','value':tenant_id}], partition_key=tenant_id)", correct: true },
            { letter: "B", text: "container.query_items(query=f\"SELECT * FROM c WHERE c.tenantId = '{tenant_id}' AND c.active = true\", enable_cross_partition_query=True)", correct: false },
            { letter: "C", text: "container.read_all_items(partition_key=tenant_id, filter='active=true')", correct: false },
            { letter: "D", text: "container.query_items(query='SELECT * FROM c WHERE c.active = true', partition_key='@tenant')", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Ela parametriza a entrada do usuário e fornece a logical partition key para que a consulta seja roteada para a partição relevante." },
            { correct: false, text: "Incorreta. Interpolação de string cria risco evitável de query injection e habilitar cross-partition query é desnecessário quando a partition key do tenant é conhecida." },
            { correct: false, text: "Incorreta. read_all_items não aceita um filtro estilo SQL que a transforme nesta consulta; o código não implementa o predicado exigido." },
            { correct: false, text: "Incorreta. partition_key espera o valor real da partition key, não o nome do parâmetro SQL, e a consulta em si não filtra tenantId." }
        ],
        glossary: [
            "query_items: método do SDK Cosmos para executar consultas SQL.",
            "partition_key: valor da chave de partição lógica.",
            "logical partition: partição lógica dentro de um container Cosmos.",
            "query injection: ataque que explora concatenação de entrada em consultas.",
            "cross-partition query: consulta que abrange múltiplas partições."
        ],
        generalExplanation: [
            "Para uma partição conhecida, combine uma consulta SQL parametrizada com o valor real da partition key para evitar injeção e trabalho cross-partition desnecessário.",
            "Use <strong>parameters</strong> para o tenantId.",
            "Passe <strong>partition_key=tenant_id</strong> para rotear a consulta."
        ],
        realWorld: [
            "Uma API multi-tenant pode consultar dados de um tenant específico de forma segura e eficiente.",
            "A parametrização previne injeção SQL e a partition key otimiza o roteamento."
        ]
    },
    {
        id: 36,
        title: "KQL para série temporal de exceções",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Exceções de aplicação são armazenadas em AppExceptions. Você precisa de uma série temporal mostrando o número de exceções em buckets de cinco minutos durante a última hora.\n\nQual consulta KQL está correta?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "AppExceptions | where TimeGenerated > ago(1h) | summarize ExceptionCount=count() by bin(TimeGenerated, 5m)", correct: true },
            { letter: "B", text: "AppExceptions | where TimeGenerated > ago(5m) | summarize ExceptionCount=avg(DurationMs) by bin(TimeGenerated, 1h)", correct: false },
            { letter: "C", text: "AppExceptions | project bin(TimeGenerated, 5m), count()", correct: false },
            { letter: "D", text: "AppDependencies | where TimeGenerated > ago(1h) | summarize ExceptionCount=count() by Target", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Ela restringe a janela de uma hora e agrega linhas de exceção em bins de cinco minutos." },
            { correct: false, text: "Incorreta. Usa uma janela de origem de cinco minutos, um bin de uma hora e um campo de duração que não é a medida de contagem de exceções solicitada." },
            { correct: false, text: "Incorreta. project não agrega linhas com count() dessa forma; summarize é necessário para a contagem por bucket." },
            { correct: false, text: "Incorreta. Isso consulta telemetria de dependências e agrupa por Target em vez de eventos de exceção ao longo do tempo." }
        ],
        glossary: [
            "AppExceptions: tabela de telemetria de exceções no Application Insights.",
            "bin(): função KQL que agrupa valores em intervalos.",
            "summarize: operador KQL que agrega dados.",
            "TimeGenerated: coluna com o timestamp do evento.",
            "série temporal: sequência de valores ao longo do tempo."
        ],
        generalExplanation: [
            "Para análise de tendências ou alertas, filtre a janela de tempo e use summarize com bin() para criar buckets de duração fixa.",
            "A tabela correta é <strong>AppExceptions</strong>.",
            "O bucket de cinco minutos é criado com <strong>bin(TimeGenerated, 5m)</strong>."
        ],
        realWorld: [
            "Uma equipe pode monitorar picos de exceções ao longo do tempo.",
            "A série temporal com buckets de cinco minutos revela tendências e anomalias."
        ]
    },
    {
        id: 37,
        title: "Operador cosine no pgvector",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma tabela PostgreSQL armazena embeddings normalizados na coluna embedding vector(1536). As consultas ranqueiam linhas por distância cosine.\n\nQual operador pgvector deve aparecer no ORDER BY?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "<=>", correct: true },
            { letter: "B", text: "<->", correct: false },
            { letter: "C", text: "<+>", correct: false },
            { letter: "D", text: "<#>", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. <=> é o operador de distância cosine." },
            { correct: false, text: "Incorreta. <-> é distância euclidiana (L2), não cosine." },
            { correct: false, text: "Incorreta. <+> representa distância L1/Manhattan em versões atuais do pgvector, não cosine." },
            { correct: false, text: "Incorreta. <#> é inner product negativo, não distância cosine." }
        ],
        glossary: [
            "pgvector: extensão do PostgreSQL para vetores.",
            "cosine distance: distância baseada no cosseno entre vetores.",
            "operador <=>: operador pgvector para distância cosine.",
            "operador <->: operador pgvector para distância euclidiana.",
            "operador <#>: operador pgvector para inner product negativo."
        ],
        generalExplanation: [
            "Escolha o operador pgvector que corresponde à métrica de distância usada pelo índice e pelo design de recuperação; <strong><=></strong> é distância cosine.",
            "O índice deve usar a operator class compatível.",
            "Para cosine, use <strong>vector_cosine_ops</strong>."
        ],
        realWorld: [
            "Uma aplicação de busca semântica com embeddings normalizados usa <=> para ranking cosine.",
            "Isso garante consistência entre a consulta e o índice."
        ]
    },
    {
        id: 38,
        title: "Traffic splitting entre revisions no Container Apps",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um Container App atualmente tem a revision api--v1 servindo 100% do tráfego de produção. A revision api--v2 passou nos health checks. Você deve enviar 10% do tráfego normal da aplicação para v2 mantendo 90% em v1.\n\nQual configuração você deve usar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Desativar api--v1 e atribuir 10% de tráfego a api--v2.", correct: false },
            { letter: "B", text: "Usar multiple revision mode e definir traffic weights api--v1=90 e api--v2=10.", correct: true },
            { letter: "C", text: "Usar single revision mode e definir api--v2 com 10 réplicas mantendo api--v1 com 90 réplicas.", correct: false },
            { letter: "D", text: "Usar uma label URL para api--v2 e esperar que 10% do tráfego da URL principal da aplicação seja roteado automaticamente para essa label.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Desativar v1 remove a revision que deve continuar servindo 90% do tráfego." },
            { correct: true, text: "Correta. Multiple revision mode suporta revisions ativas simultâneas e divisão de tráfego baseada em porcentagem na URL principal da aplicação." },
            { correct: false, text: "Incorreta. Contagens de réplicas não definem percentuais de tráfego de ingress, e single revision mode não mantém ambas as revisions ativas para roteamento ponderado." },
            { correct: false, text: "Incorreta. Uma label URL direciona para uma revision específica; labels não alocam automaticamente uma porcentagem do tráfego que chega à URL principal do app." }
        ],
        glossary: [
            "revision: versão imutável de um Container App.",
            "multiple revision mode: modo que permite múltiplas revisions ativas simultaneamente.",
            "traffic weight: porcentagem de tráfego roteada para uma revision.",
            "canary deployment: estratégia de liberação gradual de tráfego.",
            "label URL: URL que aponta para uma revision específica."
        ],
        generalExplanation: [
            "Canary traffic splitting no Container Apps requer múltiplas revisions ativas com weights que somam 100%.",
            "Ative o <strong>multiple revision mode</strong>.",
            "Defina <strong>api--v1=90</strong> e <strong>api--v2=10</strong>."
        ],
        realWorld: [
            "Uma equipe pode liberar uma nova versão para 10% dos usuários e monitorar erros antes de aumentar o tráfego.",
            "Isso reduz o risco de regressões em produção."
        ]
    },
    {
        id: 39,
        title: "Índice compatível com operador cosine",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "A aplicação executa esta consulta:\n\nSELECT id\nFROM docs\nORDER BY embedding <=> $1\nLIMIT 20;\n\nQual definição de índice está alinhada com o operador de distância dessa consulta?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "CREATE INDEX ON docs USING hnsw (embedding vector_ip_ops);", correct: false },
            { letter: "B", text: "CREATE INDEX ON docs USING hnsw (embedding vector_cosine_ops);", correct: true },
            { letter: "C", text: "CREATE INDEX ON docs USING btree (embedding);", correct: false },
            { letter: "D", text: "CREATE INDEX ON docs USING hnsw (embedding vector_l2_ops);", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. vector_ip_ops é para busca por inner-product e não corresponde a <=>." },
            { correct: true, text: "Correta. <=> é distância cosine, então o índice ANN deve usar a operator class cosine." },
            { correct: false, text: "Incorreta. Uma B-tree não fornece o caminho de acesso ANN usado pelo pgvector para ordenação cosine nearest-neighbor." },
            { correct: false, text: "Incorreta. vector_l2_ops é para distância L2 e não corresponde ao operador cosine na consulta." }
        ],
        glossary: [
            "vector_cosine_ops: operator class pgvector para distância cosine.",
            "vector_l2_ops: operator class pgvector para distância L2.",
            "vector_ip_ops: operator class pgvector para inner product.",
            "HNSW: algoritmo de índice ANN.",
            "operator class: classe que define operadores suportados por um índice."
        ],
        generalExplanation: [
            "O operador da consulta e a operator class do índice pgvector devem descrever a mesma métrica de distância para o índice ser aplicável.",
            "Para <strong><=></strong>, use <strong>vector_cosine_ops</strong>.",
            "Isso garante que o índice seja usado na consulta."
        ],
        realWorld: [
            "Uma consulta cosine com índice L2 não usará o índice eficientemente.",
            "A consistência entre operador e operator class é essencial para desempenho."
        ]
    },
    {
        id: 40,
        title: "Claim-check pattern no Service Bus Standard",
        domain: "Connect to and consume Azure services",
        prompt: "Uma fila do Service Bus Standard recebe documentos AI cujo payload serializado pode chegar a 5 MB. O cliente atual envia cada documento como corpo da mensagem e recebe erros de tamanho. A aplicação deve permanecer no tier Standard.\n\nQual design é apropriado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Dividir o byte stream em mensagens arbitrárias de 256 KB sem informação de sequência ou correlação e deixar qualquer consumer processá-las independentemente.", correct: false },
            { letter: "B", text: "Mudar o sender de AMQP para HTTP porque Standard permite mensagens HTTP de 100 MB.", correct: false },
            { letter: "C", text: "Armazenar o documento no Blob Storage e enviar uma pequena mensagem do Service Bus contendo uma referência segura e metadados.", correct: true },
            { letter: "D", text: "Aumentar maximumMessageSize da fila Standard para 100 MB.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Chunking pode ser projetado deliberadamente, mas fragmentos independentes não correlacionados não reconstroem um documento lógico de forma confiável e adicionam complexidade evitável aqui." },
            { correct: false, text: "Incorreta. Mudar o protocolo não eleva o Standard para 100 MB; o Standard permanece limitado a 256 KB." },
            { correct: true, text: "Correta. O claim-check pattern mantém a mensagem do broker pequena enquanto o payload grande vive em armazenamento externo." },
            { correct: false, text: "Incorreta. Entidades Standard são limitadas a 256 KB; a setting de mensagens grandes de até 100 MB se aplica ao Premium com AMQP, não ao Standard." }
        ],
        glossary: [
            "claim-check pattern: padrão que armazena payload grande externamente e envia uma referência na mensagem.",
            "Service Bus Standard: tier do Service Bus com limite de mensagem de 256 KB.",
            "maximumMessageSize: tamanho máximo de mensagem de uma entidade.",
            "Blob Storage: serviço de armazenamento de objetos do Azure.",
            "AMQP: protocolo de mensageria avançado."
        ],
        generalExplanation: [
            "Quando payloads excedem o limite do tier Standard, envie uma referência para armazenamento externo durável em vez de tentar aumentar a quota da entidade Standard.",
            "O documento é armazenado no <strong>Blob Storage</strong>.",
            "A mensagem do Service Bus contém uma <strong>referência segura</strong> e metadados."
        ],
        realWorld: [
            "Uma fila do Service Bus pode transmitir apenas referências para documentos grandes armazenados no Blob Storage.",
            "Isso permite processar payloads grandes sem exceder os limites do broker."
        ]
    },
    {
        id: 41,
        title: "Rolling update no AKS: maxUnavailable e maxSurge",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um Deployment no AKS tem 10 réplicas. Durante uma atualização, o serviço deve manter pelo menos 9 Pods antigos-ou-novos disponíveis, mas o cluster pode temporariamente executar até 12 Pods.\n\nQuais settings de rollingUpdate satisfazem o requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "maxUnavailable: 2 e maxSurge: 1", correct: false },
            { letter: "B", text: "maxUnavailable: 0 e maxSurge: 0", correct: false },
            { letter: "C", text: "maxUnavailable: 3 e maxSurge: 3", correct: false },
            { letter: "D", text: "maxUnavailable: 1 e maxSurge: 2", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Permitir duas réplicas indisponíveis pode reduzir a disponibilidade para oito, violando o requisito." },
            { correct: false, text: "Incorreta. Um rolling update não pode progredir se não for permitido tornar um Pod indisponível nem criar um surge Pod." },
            { correct: false, text: "Incorreta. Três réplicas indisponíveis podem reduzir a disponibilidade para sete, embora o limite de surge seja maior." },
            { correct: true, text: "Correta. No máximo uma das 10 réplicas desejadas pode estar indisponível, preservando pelo menos nove; um surge de dois permite até 12 Pods durante o rollout." }
        ],
        glossary: [
            "maxUnavailable: número máximo de Pods que podem estar indisponíveis durante um rolling update.",
            "maxSurge: número máximo de Pods adicionais que podem ser criados durante um rolling update.",
            "rollingUpdate: estratégia de atualização gradual de Pods.",
            "Deployment: recurso Kubernetes que gerencia réplicas de Pods.",
            "surge Pod: Pod adicional criado durante a atualização."
        ],
        generalExplanation: [
            "Traduza as restrições de disponibilidade e capacidade temporária diretamente em maxUnavailable e maxSurge.",
            "<strong>maxUnavailable: 1</strong> preserva pelo menos 9 Pods disponíveis.",
            "<strong>maxSurge: 2</strong> permite até 12 Pods durante o rollout."
        ],
        realWorld: [
            "Uma atualização pode manter alta disponibilidade enquanto introduz novos Pods gradualmente.",
            "Os parâmetros garantem que o serviço permaneça acessível durante o rollout."
        ]
    },
    {
        id: 42,
        title: "Service Bus queue trigger no Python v2",
        domain: "Connect to and consume Azure services",
        prompt: "Uma Function Python v2 do Azure deve executar sempre que uma mensagem chegar à fila jobs. As informações de conexão do Service Bus são armazenadas em uma Function App setting chamada ServiceBusConnection.\n\nQual decorator é apropriado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "@app.route(route='jobs', connection='ServiceBusConnection')", correct: false },
            { letter: "B", text: "@app.service_bus_queue_trigger(arg_name='msg', queue_name='jobs', connection='ServiceBusConnection')", correct: true },
            { letter: "C", text: "@app.event_grid_trigger(arg_name='msg', queue_name='jobs')", correct: false },
            { letter: "D", text: "@app.timer_trigger(arg_name='msg', schedule='ServiceBusConnection')", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. route declara um HTTP trigger e não escuta uma fila do Service Bus." },
            { correct: true, text: "Correta. O decorator de queue trigger nomeia a fila e referencia a setting de conexão do Function App usada pelo binding." },
            { correct: false, text: "Incorreta. Um Event Grid trigger consome eventos do Event Grid e não aceita um queue_name do Service Bus dessa forma." },
            { correct: false, text: "Incorreta. Um timer trigger usa uma expressão de agendamento e não está conectado ao Service Bus." }
        ],
        glossary: [
            "service_bus_queue_trigger: decorator Python v2 para trigger de fila do Service Bus.",
            "queue_name: nome da fila do Service Bus.",
            "connection: nome da app setting com a configuração de conexão.",
            "arg_name: nome do parâmetro Python que recebe a mensagem.",
            "Python v2: modelo de programação de Functions baseado em decorators."
        ],
        generalExplanation: [
            "Use o decorator de queue trigger do Service Bus para Functions orientadas a mensagens no modelo Python v2.",
            "O decorator <strong>@app.service_bus_queue_trigger</strong> define o trigger.",
            "A propriedade <strong>connection</strong> referencia a app setting com a connection string."
        ],
        realWorld: [
            "Uma Function que processa jobs de uma fila do Service Bus usa o decorator de queue trigger.",
            "Isso permite escalar automaticamente com base no volume de mensagens."
        ]
    },
    {
        id: 43,
        title: "RediSearch no Azure Managed Redis",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma instância existente do Azure Managed Redis foi criada sem RediSearch. A equipe agora precisa de consultas vetoriais KNN sobre embeddings e metadados e deve permanecer no Azure Managed Redis.\n\nQuais TRÊS afirmações descrevem o caminho de provisionamento necessário?\n\nSelecione TRÊS.",
        options: [
            { letter: "A", text: "Usar a política de eviction NoEviction exigida com RediSearch no Azure Managed Redis.", correct: true },
            { letter: "B", text: "Usar a política de clustering Enterprise para a instância que usa RediSearch.", correct: true },
            { letter: "C", text: "Usar Flash Optimized porque é o único tier que suporta RediSearch.", correct: false },
            { letter: "D", text: "Habilitar RediSearch na instância existente em runtime com MODULE LOAD.", correct: false },
            { letter: "E", text: "Criar uma nova instância do Azure Managed Redis com o módulo RediSearch habilitado durante o provisionamento.", correct: true }
        ],
        explanations: [
            { correct: true, text: "Correta. RediSearch requer a política NoEviction no Azure Managed Redis." },
            { correct: true, text: "Correta. A Microsoft documenta o clustering Enterprise como necessário ao usar módulos RediSearch no Azure Managed Redis." },
            { correct: false, text: "Incorreta. Flash Optimized não suporta RediSearch; tiers in-memory suportados sim." },
            { correct: false, text: "Incorreta. O Azure Managed Redis não permite carregar módulos manualmente em um cache já provisionado." },
            { correct: true, text: "Correta. Módulos do Managed Redis devem ser selecionados quando o cache é criado; eles não podem ser adicionados depois a uma instância existente." }
        ],
        glossary: [
            "RediSearch: módulo do Redis que fornece busca vetorial e indexação.",
            "NoEviction: política de eviction que não remove chaves automaticamente.",
            "Enterprise clustering: política de clustering necessária para RediSearch.",
            "Azure Managed Redis: oferta gerenciada de Redis do Azure.",
            "KNN: K-Nearest Neighbors, busca pelos k vizinhos mais próximos."
        ],
        generalExplanation: [
            "A busca vetorial no Azure Managed Redis depende do RediSearch, que tem requisitos de módulo, clustering e política de eviction no momento do provisionamento.",
            "Use <strong>NoEviction</strong> e <strong>Enterprise clustering</strong>.",
            "Crie uma <strong>nova instância</strong> com RediSearch habilitado."
        ],
        realWorld: [
            "Uma aplicação de busca vetorial no Azure Managed Redis precisa provisionar uma instância com RediSearch.",
            "Isso garante suporte a consultas KNN sobre embeddings."
        ]
    },
    {
        id: 44,
        title: "Dimensão fixa na coluna vector do pgvector",
        domain: "Develop AI solutions based on Azure data management services",
        prompt: "Um desenvolvedor criou a coluna PostgreSQL como embedding vector sem declarar dimensões e agora recebe um erro ao criar um índice HNSW. Todo embedding produzido pelo modelo tem exatamente 1536 dimensões.\n\nQual é a mudança de schema apropriada?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Converter cada embedding para texto para que o HNSW possa inferir dimensões em tempo de consulta.", correct: false },
            { letter: "B", text: "Adicionar apenas uma CHECK constraint; um índice ANN nunca requer dimensões na coluna vetorial.", correct: false },
            { letter: "C", text: "Manter vector com dimensões não especificadas e adicionar um índice de expressão B-tree em vector_dims(embedding).", correct: false },
            { letter: "D", text: "Alterar o tipo da coluna para vector(1536) antes de criar o índice vetorial.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Texto remove o tipo vetorial exigido pelos operadores e índices nearest-neighbor do pgvector." },
            { correct: false, text: "Incorreta. Uma CHECK pode validar valores, mas não substitui a dimensão tipada exigida pelo índice vetorial." },
            { correct: false, text: "Incorreta. Uma B-tree na contagem de dimensões não transforma a coluna vetorial subjacente sem dimensões especificadas em um tipo vector indexável por ANN." },
            { correct: true, text: "Correta. A coluna vetorial indexada precisa de dimensões definidas; vector(1536) corresponde à saída do modelo." }
        ],
        glossary: [
            "vector(1536): tipo pgvector com dimensão fixa de 1536.",
            "HNSW: algoritmo de índice ANN.",
            "CHECK constraint: restrição que valida valores de uma coluna.",
            "vector_dims: função pgvector que retorna a dimensão de um vetor.",
            "ANN index: índice de busca aproximada por vizinhos mais próximos."
        ],
        generalExplanation: [
            "Defina uma dimensão vetorial fixa que corresponda ao modelo de embedding antes de criar índices ANN do pgvector.",
            "A coluna deve ser <strong>vector(1536)</strong>.",
            "Isso permite criar o índice HNSW corretamente."
        ],
        realWorld: [
            "Uma equipe que usa um modelo de embedding de 1536 dimensões deve declarar essa dimensão na coluna.",
            "Isso garante compatibilidade com o índice e evita erros."
        ]
    },
    {
        id: 45,
        title: "Retry e dead-letter no Event Grid",
        domain: "Connect to and consume Azure services",
        prompt: "Um webhook do Event Grid retorna HTTP 503 durante uma indisponibilidade transiente. A subscription de evento tem retry habilitado e um dead-letter destination configurado. Um evento malformado diferente faz o endpoint retornar HTTP 400.\n\nQuais DUAS afirmações estão corretas?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "O Event Grid garante que eventos com retry chegam na ordem original de publicação.", correct: false },
            { letter: "B", text: "A resposta 503 é elegível para retry do Event Grid conforme o schedule/policy de retry.", correct: true },
            { letter: "C", text: "Uma resposta 503 exclui permanentemente o evento na primeira tentativa mesmo com retry habilitado.", correct: false },
            { letter: "D", text: "A resposta 400 é tratada como não-retryable e pode ser dead-lettered quando o dead lettering está configurado.", correct: true },
            { letter: "E", text: "Tanto 503 quanto 400 são imediatamente tratados como entregas bem-sucedidas.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. O Event Grid não garante ordem de entrega, incluindo entre retries." },
            { correct: true, text: "Correta. Service unavailable é uma falha de entrega transiente para a qual o Event Grid faz retry." },
            { correct: false, text: "Incorreta. 503 é especificamente uma resposta transiente retryable em vez de um descarte permanente imediato." },
            { correct: true, text: "Correta. Bad Request indica que repetir a mesma entrega não corrigirá a requisição; o dead-lettering configurado preserva o evento para investigação." },
            { correct: false, text: "Incorreta. Apenas respostas de sucesso documentadas são consideradas entrega bem-sucedida; esses códigos de falha não são confirmações de sucesso." }
        ],
        glossary: [
            "Event Grid: serviço de roteamento de eventos do Azure.",
            "retry policy: política que define tentativas adicionais de entrega.",
            "dead-letter destination: destino para eventos que não puderam ser entregues.",
            "HTTP 503: Service Unavailable, indicando indisponibilidade temporária.",
            "HTTP 400: Bad Request, indicando requisição inválida."
        ],
        generalExplanation: [
            "A política de retry e o dead-lettering devem refletir se a falha do subscriber é transiente ou não-retryable; a ordem não é garantida.",
            "<strong>503</strong> é retryable.",
            "<strong>400</strong> é não-retryable e pode ser dead-lettered."
        ],
        realWorld: [
            "Uma indisponibilidade temporária do webhook pode ser resolvida com retry.",
            "Um evento malformado deve ser preservado no dead-letter storage para análise."
        ]
    },
    {
        id: 46,
        title: "Settlement de mensagens Peek-Lock no Service Bus",
        domain: "Connect to and consume Azure services",
        prompt: "Um receiver do Service Bus usa Peek-Lock mode. Para três resultados de processamento, escolha os settlements que preservam o comportamento pretendido.\n\nQuais TRÊS afirmações estão corretas?\n\nSelecione TRÊS.",
        options: [
            { letter: "A", text: "Para um schema permanentemente inválido que deve ser inspecionado depois, chamar dead_letter_message(message, reason=...).", correct: true },
            { letter: "B", text: "Após um commit bem-sucedido, chamar abandon_message(message) para evitar entrega duplicada.", correct: false },
            { letter: "C", text: "Após um timeout transiente, chamar complete_message(message) para que outro receiver possa tentar novamente.", correct: false },
            { letter: "D", text: "Para um timeout downstream transiente que deve ser retentado, chamar abandon_message(message).", correct: true },
            { letter: "E", text: "Após a transação de banco commitar com sucesso, chamar complete_message(message).", correct: true }
        ],
        explanations: [
            { correct: true, text: "Correta. Dead-lettering move uma mensagem poison/permanentemente não processável para a dead-letter subqueue para inspeção posterior." },
            { correct: false, text: "Incorreta. Abandon explicitamente torna a mensagem disponível para redelivery, o oposto de settlement de trabalho bem-sucedido." },
            { correct: false, text: "Incorreta. Completion remove a mensagem, então ela não será retentada por outro receiver." },
            { correct: true, text: "Correta. Abandon libera a mensagem bloqueada de volta para a entidade para que possa ser redelivered." },
            { correct: true, text: "Correta. Completion faz o settlement e remove a mensagem após processamento bem-sucedido." }
        ],
        glossary: [
            "Peek-Lock: modo de recebimento que bloqueia a mensagem durante o processamento.",
            "complete_message: settlement que remove a mensagem após sucesso.",
            "abandon_message: settlement que libera a mensagem para redelivery.",
            "dead_letter_message: settlement que move a mensagem para a dead-letter subqueue.",
            "mensagem poison: mensagem que falha repetidamente no processamento."
        ],
        generalExplanation: [
            "O processamento Peek-Lock deve fazer o settlement das mensagens de acordo com o resultado: complete em sucesso, abandon para falha retryable e dead-letter para mensagens poison.",
            "<strong>complete_message</strong> após sucesso.",
            "<strong>abandon_message</strong> para retry transiente.",
            "<strong>dead_letter_message</strong> para falha permanente."
        ],
        realWorld: [
            "Um worker pode completar mensagens processadas com sucesso, abandonar mensagens com falha transiente e dead-letter mensagens com schema inválido.",
            "Isso garante processamento confiável e tratamento adequado de erros."
        ]
    },
    {
        id: 47,
        title: "Advanced filter StringIn no Event Grid",
        domain: "Connect to and consume Azure services",
        prompt: "Uma subscription do Event Grid deve entregar eventos apenas quando data.priority for critical ou high. O subject e o event type do evento não são suficientes para identificar esses eventos.\n\nQual filtro você deve configurar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um filtro avançado em data.priority usando StringIn com os valores critical e high.", correct: true },
            { letter: "B", text: "Um filtro subjectBeginsWith definido como critical,high.", correct: false },
            { letter: "C", text: "Uma política de retry cujo maximum delivery count é 2.", correct: false },
            { letter: "D", text: "Um filtro de event-type chamado data.priority.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Filtros avançados avaliam propriedades de dados do evento e suportam operadores como StringIn com múltiplos valores permitidos." },
            { correct: false, text: "Incorreta. A filtragem de subject opera na string do subject do evento, não em propriedades de dados arbitrárias." },
            { correct: false, text: "Incorreta. A política de retry controla redelivery após falhas e não decide quais eventos correspondem à subscription." },
            { correct: false, text: "Incorreta. Filtros de event-type comparam tipos de evento; eles não reinterpretam uma propriedade de dados como event type." }
        ],
        glossary: [
            "advanced filter: filtro do Event Grid que avalia propriedades de dados.",
            "StringIn: operador de filtro que verifica se um valor está em uma lista.",
            "subjectBeginsWith: filtro que compara o prefixo do subject.",
            "event-type filter: filtro que restringe o tipo do evento.",
            "data.priority: propriedade customizada no payload do evento."
        ],
        generalExplanation: [
            "Use filtragem avançada do Event Grid quando a seleção depende de valores dentro do payload de dados do evento.",
            "O filtro <strong>StringIn</strong> verifica se data.priority está em [critical, high].",
            "Isso garante que apenas eventos relevantes sejam entregues."
        ],
        realWorld: [
            "Uma subscription pode processar apenas eventos marcados como critical ou high priority.",
            "O filtro avançado garante entrega seletiva baseada em propriedades de dados."
        ]
    },
    {
        id: 48,
        title: "Join por OperationId entre AppRequests e AppDependencies",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "O Application Insights armazena requisições de entrada em AppRequests e chamadas de saída em AppDependencies. Você precisa das linhas de dependência com falha que pertencem a requisições chamadas POST /chat, usando o identificador de operação de trace distribuído compartilhado.\n\nQual formato KQL é apropriado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "AppRequests | where Name == 'POST /chat' | join kind=inner (AppDependencies | where Success == false) on DurationMs", correct: false },
            { letter: "B", text: "AppRequests | where Name == 'POST /chat' | union (AppDependencies | where Success == false)", correct: false },
            { letter: "C", text: "AppRequests | where Name == 'POST /chat' | project OperationId, RequestId=Id | join kind=inner (AppDependencies | where Success == false) on OperationId", correct: true },
            { letter: "D", text: "AppDependencies | where Name == 'POST /chat' | summarize count() by Target", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Duration não é uma chave de correlação e operações não relacionadas podem ter durações idênticas." },
            { correct: false, text: "Incorreta. union anexa linhas das duas tabelas, mas não correlaciona quais linhas de dependência pertencem a qual requisição." },
            { correct: true, text: "Correta. OperationId é o campo de correlação de nível de trace usado para associar telemetria da mesma operação distribuída; o join retorna dependências com falha para requisições correspondentes." },
            { correct: false, text: "Incorreta. O nome da requisição pertence à telemetria de requisições de entrada; filtrar dependências por esse nome de requisição não estabelece o relacionamento de parent request solicitado." }
        ],
        glossary: [
            "OperationId: identificador de correlação de trace distribuído no Application Insights.",
            "AppRequests: tabela de telemetria de requisições de entrada.",
            "AppDependencies: tabela de telemetria de dependências de saída.",
            "join kind=inner: operador KQL que combina linhas de duas tabelas.",
            "trace distribuído: trace que abrange múltiplos serviços."
        ],
        generalExplanation: [
            "Use o identificador de operação distribuída como chave de join ao correlacionar telemetria de requisição e dependência através de um trace.",
            "A correlação é feita por <strong>OperationId</strong>.",
            "O join retorna dependências com falha para as requisições correspondentes."
        ],
        realWorld: [
            "Uma equipe pode identificar dependências com falha associadas a uma requisição específica.",
            "A correlação por OperationId permite análise precisa de traces distribuídos."
        ]
    },
    {
        id: 49,
        title: "Duplicate detection e idempotência no Service Bus",
        domain: "Connect to and consume Azure services",
        prompt: "Um sender faz retry após um timeout de rede e pode submeter o mesmo comando lógico duas vezes. O duplicate detection do Service Bus está habilitado com uma janela de 10 minutos e o sender reutiliza o mesmo MessageId para retries. O consumer grava em um sistema de billing externo.\n\nQual afirmação é mais precisa?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "O sender deve gerar um novo MessageId para cada retry para que o Service Bus possa identificar duplicatas.", correct: false },
            { letter: "B", text: "Duplicate detection pode suprimir enqueues duplicados dentro da janela configurada, mas a operação de billing ainda deve ser idempotente porque uma mensagem recebida pode ser redelivered se o settlement falhar.", correct: true },
            { letter: "C", text: "Duplicate detection funciona apenas quando SessionId está ausente e, portanto, não pode ser combinado com processamento ordenado.", correct: false },
            { letter: "D", text: "Duplicate detection torna todos os efeitos colaterais externos exactly-once, então o consumer nunca precisa de idempotência.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um novo MessageId impede que o duplicate detector reconheça o retry como a mesma mensagem lógica." },
            { correct: true, text: "Correta. O duplicate detection do broker lida com envios duplicados, enquanto a redelivery Peek-Lock ainda pode repetir a execução do consumer se o trabalho tiver sucesso mas o settlement não." },
            { correct: false, text: "Incorreta. Sessões e duplicate detection resolvem preocupações diferentes e não são mutuamente exclusivas dessa forma." },
            { correct: false, text: "Incorreta. O Service Bus não pode tornar uma transação externa arbitrária e o settlement de mensagem uma operação atômica exactly-once." }
        ],
        glossary: [
            "duplicate detection: recurso do Service Bus que suprime envios duplicados.",
            "MessageId: identificador da mensagem usado para detecção de duplicatas.",
            "idempotência: propriedade de uma operação que pode ser executada múltiplas vezes sem efeitos colaterais adicionais.",
            "redelivery: reentrega de uma mensagem.",
            "exactly-once: garantia de que uma operação é executada exatamente uma vez."
        ],
        generalExplanation: [
            "Distinga supressão de envio duplicado do tratamento idempotente de mensagens redelivered e efeitos colaterais externos.",
            "O <strong>duplicate detection</strong> suprime envios duplicados dentro da janela configurada.",
            "A operação de billing deve ser <strong>idempotente</strong> para lidar com redelivery."
        ],
        realWorld: [
            "Um sistema de pagamento deve usar idempotência para garantir que cobranças duplicadas não ocorram.",
            "Mesmo com duplicate detection, a redelivery pode causar processamento repetido."
        ]
    },
    {
        id: 50,
        title: "Service selector incorreto no AKS",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um deployment no AKS tem Pods com label app: embeddings-api. O manifesto do Service é:\n\nselector:\n  app: embedding-api\nports:\n- port: 80\n  targetPort: 8080\n\nOs Pods estão Ready e escutam na 8080, mas o Service não tem endpoints.\n\nQual mudança no manifesto corrige o problema?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Alterar o selector do Service para app: embeddings-api.", correct: true },
            { letter: "B", text: "Alterar a port do Service de 80 para 8080, mas manter o selector atual.", correct: false },
            { letter: "C", text: "Alterar targetPort de 8080 para 80.", correct: false },
            { letter: "D", text: "Adicionar um segundo selector ao Service app: embedding-api a cada Pod sem alterar o Deployment.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. A seleção de endpoints do Service depende de labels de Pod correspondentes; o selector atual difere do label real." },
            { correct: false, text: "Incorreta. A port client-facing do Service pode permanecer 80; a ausência de endpoints é causada pelo matching do selector, não pela port exposta do Service." },
            { correct: false, text: "Incorreta. Os Pods escutam na 8080, então targetPort 8080 já está correto." },
            { correct: false, text: "Incorreta. Alterar todos os Pods para corresponder a um selector equivocado é possível, mas altera desnecessariamente o contrato de labels da workload; corrigir o selector do Service é a correção direta." }
        ],
        glossary: [
            "Service: recurso Kubernetes que expõe um conjunto de Pods.",
            "selector: campo que define quais Pods o Service seleciona.",
            "targetPort: porta do container para a qual o Service encaminha tráfego.",
            "endpoints: conjunto de Pods selecionados por um Service.",
            "label: par chave-valor usado para identificar Pods."
        ],
        generalExplanation: [
            "Um Service do Kubernetes obtém endpoints de Pods cujos labels correspondem ao seu selector; o mapeamento de portas é avaliado após existirem Pods correspondentes.",
            "O selector deve ser <strong>app: embeddings-api</strong>.",
            "Isso garante que o Service selecione os Pods corretos."
        ],
        realWorld: [
            "Um Service sem endpoints geralmente indica mismatch entre selector e labels dos Pods.",
            "Corrigir o selector restaura a conectividade."
        ]
    },
    {
        id: 51,
        title: "Exclusão de path no indexing policy do Cosmos DB",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um container do Cosmos DB for NoSQL armazena campos id, tenantId, title, embedding e rawText. rawText é grande e nunca aparece em filtros, ordenações ou projeções que dependem de indexação. O custo de RU de escrita tornou-se significativo.\n\nQual mudança na indexing policy está mais diretamente alinhada ao requisito, preservando índices para as outras propriedades?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Excluir /tenantId/? e manter /rawText/? indexado.", correct: false },
            { letter: "B", text: "Excluir o path /rawText/? da indexing policy regular.", correct: true },
            { letter: "C", text: "Definir indexingMode como none para o container inteiro.", correct: false },
            { letter: "D", text: "Alterar o consistency level da conta para eventual.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. tenantId é uma dimensão chave de consulta e excluí-lo em vez disso não atinge o campo identificado como não utilizado para indexação." },
            { correct: true, text: "Correta. Excluir um path grande não utilizado reduz o trabalho de indexação para escritas, deixando os outros paths indexados." },
            { correct: false, text: "Incorreta. Desabilitar a indexação para o container inteiro também removeria índices úteis necessários à workload." },
            { correct: false, text: "Incorreta. Mudanças de consistência afetam semântica de leitura; elas não removem seletivamente o trabalho de indexação de rawText." }
        ],
        glossary: [
            "indexing policy: configuração do Cosmos DB que define quais paths são indexados.",
            "RU: Request Unit, unidade de custo do Cosmos DB.",
            "indexingMode: modo de indexação (consistent, lazy, none).",
            "path: caminho JSON de uma propriedade no documento.",
            "excluded path: path excluído da indexação."
        ],
        generalExplanation: [
            "Ajuste a indexação do Cosmos DB em torno dos paths de consulta reais em vez de desabilitar a indexação globalmente.",
            "Exclua o path <strong>/rawText/?</strong>.",
            "Mantenha os índices para as outras propriedades."
        ],
        realWorld: [
            "Um container com campos de texto grandes não utilizados em consultas pode excluí-los da indexação.",
            "Isso reduz o custo de RU de escrita sem impactar consultas."
        ]
    },
    {
        id: 52,
        title: "Managed identity e AcrPull para App Service",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um App Service Linux puxa a imagem contosoacr.azurecr.io/api:v3 de um Azure Container Registry privado. O registry usa o modo RBAC Registry Permissions. O web app tem uma system-assigned managed identity, e senhas de registry são proibidas.\n\nQuais DUAS configurações são necessárias para o image pull?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Atribuir Contributor no registry à managed identity do web app.", correct: false },
            { letter: "B", text: "Configurar o web app para usar sua managed identity para image pulls do ACR.", correct: true },
            { letter: "C", text: "Habilitar a conta admin do ACR e armazenar sua senha em uma setting do App Service.", correct: false },
            { letter: "D", text: "Atribuir AcrPull em contosoacr à managed identity do web app.", correct: true },
            { letter: "E", text: "Atribuir Reader no registry à managed identity do web app.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Contributor é uma role de control-plane e é mais ampla que o necessário; não é a permissão de image pull de menor privilégio." },
            { correct: true, text: "Correta. A configuração de container do App Service deve ser instruída a usar a managed identity como credencial de image pull." },
            { correct: false, text: "Incorreta. Isso reintroduz uma credencial de registry de longa duração, violando o requisito declarado e tornando a managed identity desnecessária." },
            { correct: true, text: "Correta. No modo RBAC-only do registry, AcrPull concede a permissão de data plane necessária para puxar imagens." },
            { correct: false, text: "Incorreta. Reader fornece visibilidade do recurso, mas não a permissão de data plane de repositório necessária para puxar a imagem privada." }
        ],
        glossary: [
            "AcrPull: role RBAC que permite puxar imagens de um Azure Container Registry.",
            "managed identity: identidade gerenciada usada por um recurso Azure.",
            "RBAC Registry Permissions: modo de permissão do ACR baseado em RBAC.",
            "App Service: serviço PaaS para hospedar aplicações web.",
            "image pull: operação de baixar uma imagem de container de um registry."
        ],
        generalExplanation: [
            "Para um ACR privado no modo RBAC Registry Permissions, o App Service precisa tanto de configuração de identidade de image pull quanto de AcrPull para essa identidade.",
            "Configure o web app para usar <strong>managed identity</strong>.",
            "Atribua <strong>AcrPull</strong> à identity."
        ],
        realWorld: [
            "Um App Service pode puxar imagens de um ACR privado sem armazenar senhas usando managed identity.",
            "Isso melhora a segurança e simplifica o gerenciamento de credenciais."
        ]
    },
    {
        id: 53,
        title: "targetPort incorreto no Container Apps ingress",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um container escuta na porta 8080. O ingress do Azure Container Apps está habilitado com targetPort 80. O DNS resolve corretamente e a revision está em execução, mas as requisições através do ingress falham em alcançar a aplicação.\n\nQual mudança você deve fazer primeiro?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Alterar o container para expor apenas a porta 443.", correct: false },
            { letter: "B", text: "Aumentar maxReplicas para que o ingress possa descobrir a porta do container.", correct: false },
            { letter: "C", text: "Criar uma segunda revision com a mesma imagem e targetPort 80.", correct: false },
            { letter: "D", text: "Alterar o targetPort do ingress para 8080.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Mover a aplicação para 443 seria desnecessário a menos que o container em si seja projetado intencionalmente para terminar TLS nessa porta." },
            { correct: false, text: "Incorreta. Limites de réplica controlam scaling, não o mapeamento de porta usado pelo ingress." },
            { correct: false, text: "Incorreta. Uma nova revision com o mesmo targetPort incorreto preserva o problema de conectividade." },
            { correct: true, text: "Correta. O ingress deve encaminhar para a porta na qual a aplicação está realmente escutando." }
        ],
        glossary: [
            "ingress: componente que expõe um Container App à rede.",
            "targetPort: porta do container para a qual o ingress encaminha tráfego.",
            "revision: versão imutável de um Container App.",
            "DNS: sistema de resolução de nomes.",
            "TLS: protocolo de segurança de transporte."
        ],
        generalExplanation: [
            "Quando o ingress não consegue alcançar um container saudável, verifique se targetPort corresponde à porta de escuta da aplicação.",
            "O container escuta na <strong>8080</strong>.",
            "O <strong>targetPort</strong> do ingress deve ser 8080."
        ],
        realWorld: [
            "Uma aplicação que escuta na 8080 não receberá tráfego se o ingress encaminhar para a 80.",
            "Corrigir o targetPort restaura a conectividade."
        ]
    },
    {
        id: 54,
        title: "Sessions no Service Bus para ordenação por pedido",
        domain: "Connect to and consume Azure services",
        prompt: "Um sistema de pagamento envia eventos de milhares de pedidos para uma fila do Service Bus. Mensagens do mesmo pedido devem ser processadas em ordem, enquanto pedidos diferentes ainda devem ser processados concorrentemente.\n\nQual design você deve usar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar um tópico com uma subscription por mensagem individual.", correct: false },
            { letter: "B", text: "Habilitar sessions e definir SessionId como o order ID em cada mensagem.", correct: true },
            { letter: "C", text: "Habilitar duplicate detection e definir MessageId como o order ID para cada evento do pedido.", correct: false },
            { letter: "D", text: "Definir TimeToLive com o mesmo valor para cada mensagem de um pedido.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Criar uma subscription por mensagem não é o mecanismo do Service Bus para processamento FIFO por chave." },
            { correct: true, text: "Correta. Sessions agrupam mensagens relacionadas e fornecem processamento ordenado e exclusivo dentro de uma session, permitindo que sessions diferentes sejam tratadas em paralelo." },
            { correct: false, text: "Incorreta. Duplicate detection trataria valores repetidos de MessageId como duplicatas e pode descartar eventos legítimos distintos do pedido; não é o mecanismo de ordenação." },
            { correct: false, text: "Incorreta. TTL controla expiração e não cria um grupo de processamento ordenado." }
        ],
        glossary: [
            "sessions: recurso do Service Bus que agrupa mensagens relacionadas para processamento ordenado.",
            "SessionId: identificador da session ao qual a mensagem pertence.",
            "FIFO: First In, First Out, ordem de processamento.",
            "MessageId: identificador da mensagem.",
            "TimeToLive: tempo de vida de uma mensagem."
        ],
        generalExplanation: [
            "Use sessions do Service Bus para workflows ordenados por entidade, preservando concorrência entre diferentes session IDs.",
            "O <strong>SessionId</strong> deve ser o order ID.",
            "Isso garante ordem por pedido e paralelismo entre pedidos."
        ],
        realWorld: [
            "Um sistema de pagamento pode processar eventos de um mesmo pedido em ordem enquanto processa pedidos diferentes em paralelo.",
            "Sessions garantem consistência e throughput."
        ]
    },
    {
        id: 55,
        title: "TTL e invalidação explícita no Azure Managed Redis",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma aplicação armazena summaries gerados em cache no Azure Managed Redis. Um summary deve normalmente expirar após 15 minutos, mas quando o documento de origem é atualizado, o summary stale deve ser removido imediatamente.\n\nQuais DUAS comportamentos de cache a aplicação deve implementar?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Excluir ou invalidar a chave do summary quando a atualização do documento de origem tiver sucesso.", correct: true },
            { letter: "B", text: "Armazenar o timestamp de expiração apenas dentro do valor em cache e nunca definir expiração de chave no Redis.", correct: false },
            { letter: "C", text: "Estender o TTL toda vez que qualquer usuário ler o summary, mesmo que a origem tenha mudado.", correct: false },
            { letter: "D", text: "Definir uma expiração de 15 minutos ao escrever o summary em cache.", correct: true },
            { letter: "E", text: "Não usar expiração e confiar apenas na eviction LRU para impor o requisito de freshness de 15 minutos.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Invalidação explícita lida com mudanças na origem sem esperar o TTL expirar." },
            { correct: false, text: "Incorreta. Um timestamp embutido não faz o Redis remover a chave automaticamente e exige que todo leitor reimplemente a lógica de expiração." },
            { correct: false, text: "Incorreta. Renovar o TTL em leituras pode manter dados stale vivos por mais tempo e não responde a atualizações da origem." },
            { correct: true, text: "Correta. Um TTL do Redis impõe a janela normal de freshness baseada em tempo." },
            { correct: false, text: "Incorreta. Eviction é orientada por capacidade e não garante um limite determinístico de freshness de 15 minutos." }
        ],
        glossary: [
            "TTL: Time To Live, tempo de vida de uma chave no cache.",
            "invalidação: remoção explícita de uma entrada de cache.",
            "Azure Managed Redis: oferta gerenciada de Redis do Azure.",
            "eviction: remoção de chaves por política de capacidade.",
            "LRU: Least Recently Used, política de eviction."
        ],
        generalExplanation: [
            "Combine expiração baseada em TTL com invalidação orientada a eventos quando tanto limites de tempo quanto freshness imediata a mudanças de origem importam.",
            "Use <strong>TTL de 15 minutos</strong>.",
            "Use <strong>invalidação explícita</strong> quando o documento de origem mudar."
        ],
        realWorld: [
            "Um summary em cache pode expirar automaticamente após 15 minutos.",
            "Quando o documento é atualizado, a chave é invalidada imediatamente para evitar dados stale."
        ]
    },
    {
        id: 56,
        title: "ABAC Repository Reader no ACR",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um Azure Container Registry está configurado para RBAC Registry + ABAC Repository Permissions. Uma managed identity do Container Apps deve poder puxar apenas do repositório ai-worker e não deve poder fazer push de imagens.\n\nQual atribuição de role atende melhor ao requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Container Registry Repository Reader com uma condição que restringe o acesso a ai-worker.", correct: true },
            { letter: "B", text: "Container Registry Repository Writer com uma condição que restringe o acesso a ai-worker.", correct: false },
            { letter: "C", text: "AcrPull com escopo no registry.", correct: false },
            { letter: "D", text: "Contributor com escopo no recurso do registry.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Repository Reader concede acesso de leitura/pull, e uma condição ABAC pode restringir esse acesso ao repositório nomeado." },
            { correct: false, text: "Incorreta. Repository Writer também concede capacidades de escrita, o que excede o requisito pull-only." },
            { correct: false, text: "Incorreta. AcrPull legado não é honrado para acesso de data plane a repositórios quando o registry usa o modo de permissões ABAC." },
            { correct: false, text: "Incorreta. Contributor concede permissões de gerenciamento de control-plane do registry, mas não fornece o acesso de data plane a repositórios exigido no modo ABAC." }
        ],
        glossary: [
            "ABAC: Attribute-Based Access Control, controle de acesso baseado em atributos.",
            "Container Registry Repository Reader: role RBAC que permite pull de um repositório específico.",
            "Container Registry Repository Writer: role RBAC que permite pull e push.",
            "AcrPull: role legada de pull de registry.",
            "data plane: camada de acesso efetivo aos dados."
        ],
        generalExplanation: [
            "ACR habilitado para ABAC usa roles específicas de repositório; Repository Reader é a role de pull de menor privilégio para um repositório conhecido.",
            "Use <strong>Container Registry Repository Reader</strong>.",
            "Aplique uma <strong>condição ABAC</strong> para restringir ao repositório ai-worker."
        ],
        realWorld: [
            "Uma managed identity pode puxar imagens apenas de um repositório específico sem permissão de push.",
            "Isso aplica o princípio de menor privilégio."
        ]
    },
    {
        id: 57,
        title: "PgBouncer para connection churn no PostgreSQL Flexible Server",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma API serverless abre uma nova conexão PostgreSQL para cada requisição. Picos de tráfego causam muitas conexões de curta duração e alto CPU, embora as consultas SQL individuais sejam rápidas. O Azure Database for PostgreSQL Flexible Server tem PgBouncer integrado disponível.\n\nQual mudança aborda melhor o overhead de conexão?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Aumentar max_connections o máximo possível e continuar abrindo uma conexão física de banco por requisição.", correct: false },
            { letter: "B", text: "Criar um índice HNSW em cada tabela para que o estabelecimento de conexão fique mais barato.", correct: false },
            { letter: "C", text: "Habilitar PgBouncer e apontar a aplicação para o mesmo host na porta 6432, usando um modo de pooling apropriado.", correct: true },
            { letter: "D", text: "Mover o endpoint PostgreSQL para a porta 5433 e desabilitar o pooling.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Mais conexões físicas consomem recursos adicionais do PostgreSQL e podem intensificar o problema em vez de reduzir o churn de conexões." },
            { correct: false, text: "Incorreta. Indexação vetorial afeta caminhos de acesso de consulta, não o custo de criar sessões de banco." },
            { correct: true, text: "Correta. PgBouncer reutiliza conexões de servidor e é destinado a workloads com muitas conexões de cliente de curta duração ou idle." },
            { correct: false, text: "Incorreta. Alterar apenas a porta não introduz connection pooling nem reduz o overhead de processo/sessão." }
        ],
        glossary: [
            "PgBouncer: connection pooler para PostgreSQL.",
            "connection churn: criação e destruição frequente de conexões.",
            "pooling mode: modo de reutilização de conexões (transaction, session, statement).",
            "Flexible Server: oferta gerenciada do PostgreSQL no Azure.",
            "max_connections: número máximo de conexões simultâneas do PostgreSQL."
        ],
        generalExplanation: [
            "Use o connection pooler integrado para alto churn de conexões em vez de escalar max_connections como remédio principal.",
            "Habilite o <strong>PgBouncer</strong>.",
            "Aponte a aplicação para a porta <strong>6432</strong>."
        ],
        realWorld: [
            "Uma API serverless com muitas conexões curtas pode se beneficiar do PgBouncer.",
            "O pooling reduz o overhead e melhora a escalabilidade."
        ]
    },
    {
        id: 58,
        title: "DiskANN no Cosmos DB para grandes embeddings",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um container do Cosmos DB for NoSQL armazenará 500.000 embeddings de 1.536 dimensões. A aplicação prioriza baixa latência de consulta vetorial e consumo de RU e aceita resultados approximate nearest-neighbor com alta acurácia.\n\nQual tipo de índice vetorial é o melhor encaixe?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "flat", correct: false },
            { letter: "B", text: "quantizedFlat", correct: false },
            { letter: "C", text: "Sem índice vetorial (full scan)", correct: false },
            { letter: "D", text: "diskANN", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. flat suporta apenas até 505 dimensões, então não pode indexar vetores de 1.536 dimensões neste cenário." },
            { correct: false, text: "Incorreta. quantizedFlat suporta as dimensões, mas a quantização pode reduzir ligeiramente o recall; a afirmação de que sempre fornece 100% de recall é falsa." },
            { correct: false, text: "Incorreta. Full scans aumentam latência e consumo de RU à medida que o dataset cresce e conflitam com as prioridades declaradas." },
            { correct: true, text: "Correta. DiskANN é projetado para busca vetorial aproximada eficiente e geralmente é a opção de melhor desempenho ao buscar grandes conjuntos de candidatos." }
        ],
        glossary: [
            "DiskANN: algoritmo de índice ANN baseado em disco do Cosmos DB.",
            "flat: índice vetorial exato com limite de dimensões.",
            "quantizedFlat: índice vetorial com quantização.",
            "RU: Request Unit, unidade de custo do Cosmos DB.",
            "ANN: Approximate Nearest Neighbor."
        ],
        generalExplanation: [
            "Para um corpus grande de 1.536 dimensões onde busca aproximada é aceitável, DiskANN é a escolha apropriada de índice vetorial do Cosmos.",
            "DiskANN oferece baixa latência e baixo consumo de RU.",
            "Ele suporta alta dimensionalidade."
        ],
        realWorld: [
            "Uma aplicação de busca semântica em larga escala pode usar DiskANN para consultas vetoriais eficientes.",
            "Isso equilibra latência, custo e acurácia."
        ]
    },
    {
        id: 59,
        title: "PersistentVolumeClaim para artefatos de modelo no AKS",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um serviço de inferência no AKS grava artefatos de modelo em /models. Os arquivos devem sobreviver à substituição do Pod e estar disponíveis após o Deployment criar um novo Pod. O cluster já tem uma StorageClass chamada managed-csi.\n\nQual abordagem você deve usar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Gravar os modelos na camada gravável do container e usar RollingUpdate.", correct: false },
            { letter: "B", text: "Montar um volume emptyDir em /models e aumentar o restartPolicy do Pod.", correct: false },
            { letter: "C", text: "Armazenar o caminho do modelo em um ConfigMap e manter os arquivos em /tmp.", correct: false },
            { letter: "D", text: "Criar um PersistentVolumeClaim usando managed-csi e montar o claim em /models no Pod.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. A camada gravável do container é efêmera e não é preservada quando um Pod de substituição é criado." },
            { correct: false, text: "Incorreta. emptyDir é vinculado ao ciclo de vida do Pod e é perdido quando o Pod é removido." },
            { correct: false, text: "Incorreta. Um ConfigMap pode armazenar dados de configuração, não preservar arquivos de modelo arbitrários gravados em runtime." },
            { correct: true, text: "Correta. Um PVC apoiado por uma StorageClass fornece armazenamento cujo ciclo de vida é independente de um Pod individual." }
        ],
        glossary: [
            "PersistentVolumeClaim: solicitação de armazenamento persistente no Kubernetes.",
            "StorageClass: classe de armazenamento que define o provisionamento dinâmico.",
            "emptyDir: volume efêmero vinculado ao ciclo de vida do Pod.",
            "managed-csi: StorageClass do Azure Disk CSI driver.",
            "Pod: menor unidade de computação no Kubernetes."
        ],
        generalExplanation: [
            "Dados persistentes de workload devem ser montados de armazenamento persistente em vez do filesystem efêmero do Pod.",
            "Use um <strong>PersistentVolumeClaim</strong> com managed-csi.",
            "Monte o claim em <strong>/models</strong>."
        ],
        realWorld: [
            "Artefatos de modelo que precisam sobreviver a restarts de Pod devem residir em armazenamento persistente.",
            "Um PVC garante que os arquivos estejam disponíveis após a substituição do Pod."
        ]
    },
    {
        id: 60,
        title: "Ingress interno no Container Apps environment",
        domain: "Develop containerized solutions on Azure",
        prompt: "Dois Container Apps são executados no mesmo Container Apps environment. A worker API deve ser alcançável por outros apps nesse environment, mas não deve ter um endpoint público de internet.\n\nQual configuração de ingress atende melhor ao requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Habilitar ingress e configurá-lo como internal only.", correct: true },
            { letter: "B", text: "Habilitar external ingress, mas exigir um Host header customizado.", correct: false },
            { letter: "C", text: "Habilitar external ingress e definir minReplicas como 0.", correct: false },
            { letter: "D", text: "Desabilitar ingress e chamar o worker pelo seu FQDN externo.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Internal ingress expõe o app dentro do Container Apps environment sem tornar o endpoint publicamente alcançável." },
            { correct: false, text: "Incorreta. Um Host header não converte um endpoint de ingress público em privado." },
            { correct: false, text: "Incorreta. Scaling de réplicas é independente de o endpoint de ingress ser público ou interno." },
            { correct: false, text: "Incorreta. Com ingress desabilitado, o endpoint de ingress normal do Container Apps não está disponível para chamadas HTTP serviço-a-serviço." }
        ],
        glossary: [
            "ingress: componente que expõe um Container App à rede.",
            "internal ingress: ingress acessível apenas dentro do environment.",
            "external ingress: ingress acessível publicamente pela internet.",
            "Container Apps environment: ambiente compartilhado que hospeda Container Apps.",
            "FQDN: Fully Qualified Domain Name."
        ],
        generalExplanation: [
            "Use internal ingress quando um app precisa de conectividade interna ao environment sem exposição pública.",
            "Configure o ingress como <strong>internal only</strong>.",
            "Isso permite comunicação entre apps no mesmo environment sem expor o worker à internet."
        ],
        realWorld: [
            "Um worker interno pode ser chamado por outros serviços no mesmo environment sem ser acessível externamente.",
            "Isso melhora a segurança e reduz a superfície de ataque."
        ]
    }
]