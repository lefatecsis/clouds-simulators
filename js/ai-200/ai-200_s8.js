const originalQuestions = [
    {
        id: 1,
        title: "Filtro por região e riskScore em subscription",
        domain: "M1.1 | Queue and process back-end operations with Azure Service Bus",
        prompt: "Um topic carrega eventos de todas as regiões, mas a subscription eu-risk deve receber apenas mensagens com region='EU' e riskScore acima de um limite. O que deve ser configurado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Uma subscription rule ou filter", correct: true },
            { letter: "B", text: "Um TTL no Redis", correct: false },
            { letter: "C", text: "Um label de Container Apps", correct: false },
            { letter: "D", text: "Uma queue lock duration", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Subscription filters selecionam quais mensagens do topic são copiadas para uma subscription." },
            { correct: false, text: "Incorreta. A expiração no Redis não filtra mensagens do Service Bus." },
            { correct: false, text: "Incorreta. Revision labels roteiam tráfego HTTP." },
            { correct: false, text: "Incorreta. Lock duration controla o tempo de processamento após o receive." }
        ],
        glossary: [
            "Subscription rule: filtro aplicado a uma subscription para selecionar mensagens do topic.",
            "Topic: entidade de pub/sub do Service Bus que entrega cópias a múltiplas subscriptions.",
            "Subscription: visão lógica de um topic que recebe uma cópia filtrada das mensagens.",
            "Service Bus: serviço de mensageria gerenciado do Azure para filas e pub/sub.",
            "TTL: time-to-live; tempo de vida de uma mensagem ou chave."
        ],
        generalExplanation: [
            "Use subscription rules para criar streams de pub/sub direcionados a partir de um único topic.",
            "Cada subscription mantém sua própria cópia e pode aplicar filtros SQL ou correlation.",
            "Referência oficial: Service Bus queues, topics, and subscriptions — https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-queues-topics-subscriptions"
        ],
        realWorld: [
            "Isolar consumidores por região e nível de risco sem duplicar topics.",
            "Reduzir volume entregue a consumidores sensíveis aplicando filtros na subscription."
        ]
    },
    {
        id: 2,
        title: "Pacotes nativos Linux em Function App",
        domain: "M2.2 | Configure and deploy Azure Function Apps",
        prompt: "Uma Function em Python exige pacotes nativos Linux indisponíveis no runtime gerenciado padrão. Qual abordagem de empacotamento fornece controle das dependências de SO?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Aumentar as RUs do Cosmos DB", correct: false },
            { letter: "B", text: "Enviar pacotes em cada mensagem do Service Bus", correct: false },
            { letter: "C", text: "Implantar a Function App em um custom container", correct: true },
            { letter: "D", text: "Armazenar pacotes como labels do App Configuration", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Throughput de banco de dados não instala dependências." },
            { correct: false, text: "Incorreta. Mensagens não são imagens de runtime." },
            { correct: true, text: "Correta. Um custom container define o SO base e os pacotes nativos." },
            { correct: false, text: "Incorreta. Configuration armazena valores, não pacotes de sistema operacional." }
        ],
        glossary: [
            "Custom container: imagem Docker que define SO base e dependências para a Function App.",
            "Managed runtime: runtime padrão do Azure Functions sem controle de pacotes de SO.",
            "Function App: unidade de hospedagem de funções no Azure Functions.",
            "App Configuration: serviço de configuração centralizada de chaves e valores.",
            "Cosmos DB RU: unidade de throughput do Cosmos DB."
        ],
        generalExplanation: [
            "Use um custom container de Functions quando a carga exigir dependências de sistema controladas.",
            "O container permite instalar bibliotecas nativas e fixar a versão do SO base.",
            "Referência oficial: Azure Functions Python developer guide — https://learn.microsoft.com/en-us/azure/azure-functions/functions-reference-python"
        ],
        realWorld: [
            "Executar bibliotecas nativas (ex.: drivers, binários) que não existem no runtime gerenciado.",
            "Padronizar o SO entre desenvolvimento e produção com uma imagem própria."
        ]
    },
    {
        id: 3,
        title: "Redelivery por abandon e expiração de lock",
        domain: "M1.1 | Queue and process back-end operations with Azure Service Bus",
        prompt: "Um handler PeekLock encontra uma falha transiente. Quais DOIS eventos devolvem a mensagem para outra entrega e incrementam o delivery count?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "O receiver abandona a mensagem", correct: true },
            { letter: "B", text: "O lock da mensagem expira", correct: true },
            { letter: "C", text: "O receiver completa a mensagem", correct: false },
            { letter: "D", text: "O receiver faz peek na mensagem", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Abandon libera a mensagem bloqueada para redelivery." },
            { correct: true, text: "Correta. Um lock expirado também torna a mensagem disponível novamente." },
            { correct: false, text: "Incorreta. Complete remove a mensagem com sucesso." },
            { correct: false, text: "Incorreta. Peek não recebe nem faz settle de uma mensagem." }
        ],
        glossary: [
            "PeekLock: modo de receive que bloqueia a mensagem até settle ou expiração do lock.",
            "Abandon: settlement que libera a mensagem para nova entrega.",
            "Delivery count: número de tentativas de entrega de uma mensagem.",
            "MaxDeliveryCount: limite de entregas antes do dead-letter.",
            "Dead-letter queue: subfila que armazena mensagens não processáveis."
        ],
        generalExplanation: [
            "Abandon e expiração de lock são tentativas malsucedidas que contam para o maxDeliveryCount.",
            "Ao atingir o limite, a mensagem é movida para a dead-letter queue.",
            "Referência oficial: Service Bus dead-letter queues — https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-dead-letter-queues"
        ],
        realWorld: [
            "Tratar falhas transientes com redelivery controlado antes do dead-letter.",
            "Ajustar maxDeliveryCount conforme o perfil de retry da aplicação."
        ]
    },
    {
        id: 4,
        title: "TTL vence antes do limite de tentativas",
        domain: "M1.2 | Implement event-driven workflows with Azure Event Grid",
        prompt: "Uma subscription permite 20 tentativas e define um TTL de evento de 30 minutos. O TTL expira após seis tentativas. O que acontece em seguida?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "O evento deve continuar até 20 tentativas", correct: false },
            { letter: "B", text: "A entrega para porque o primeiro limite atingido vence", correct: true },
            { letter: "C", text: "O TTL reinicia após cada tentativa", correct: false },
            { letter: "D", text: "O evento se torna uma sessão do Service Bus", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. O número máximo de tentativas não sobrepõe um TTL expirado." },
            { correct: true, text: "Correta. O Event Grid para quando o limite de tentativas ou o TTL é atingido primeiro." },
            { correct: false, text: "Incorreta. O TTL é medido ao longo do tempo de vida de entrega do evento." },
            { correct: false, text: "Incorreta. A retry policy não transforma o evento em uma message session." }
        ],
        glossary: [
            "Event Grid: serviço de roteamento de eventos do Azure.",
            "TTL: time-to-live do evento durante a entrega.",
            "Retry policy: política de novas tentativas de entrega do Event Grid.",
            "Message session: recurso do Service Bus para processamento ordenado.",
            "Subscription: assinatura de eventos que entrega a um endpoint."
        ],
        generalExplanation: [
            "Configure limites de tentativas e TTL, lembrando que o primeiro a ser atingido encerra o retry.",
            "O comportamento vale para entregas de eventos em subscriptions do Event Grid.",
            "Referência oficial: Event Grid delivery and retry — https://learn.microsoft.com/en-us/azure/event-grid/delivery-and-retry"
        ],
        realWorld: [
            "Evitar retries infinitos definindo TTL coerente com a janela de negócio.",
            "Dimensionar tentativas e TTL conforme SLA do endpoint consumidor."
        ]
    },
    {
        id: 5,
        title: "Fan-out com topic e três subscriptions",
        domain: "M1.1 | Queue and process back-end operations with Azure Service Bus",
        prompt: "Um evento de pedido deve ser tratado de forma independente pelos serviços de fraude, fulfillment e analytics. Qual topologia fornece uma cópia para cada serviço?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um topic com três subscriptions", correct: true },
            { letter: "B", text: "Uma chave Redis", correct: false },
            { letter: "C", text: "Uma subfila dead-letter", correct: false },
            { letter: "D", text: "Uma queue com três receivers", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Cada subscription recebe sua própria cópia da mensagem do topic." },
            { correct: false, text: "Incorreta. Uma chave Redis não é pub/sub do Service Bus." },
            { correct: false, text: "Incorreta. A dead-letter queue armazena mensagens com falha." },
            { correct: false, text: "Incorreta. Receivers de uma queue dividem mensagens em vez de fazer fan-out." }
        ],
        glossary: [
            "Topic: entidade de pub/sub que entrega cópias a subscriptions.",
            "Subscription: visão de um topic que recebe uma cópia das mensagens.",
            "Fan-out: padrão de entregar uma mensagem a múltiplos consumidores.",
            "Dead-letter queue: subfila de mensagens não processáveis.",
            "Receiver: consumidor que lê mensagens de uma fila ou subscription."
        ],
        generalExplanation: [
            "Topics e subscriptions implementam mensageria durável um-para-muitos.",
            "Cada subscription mantém sua própria cópia e pode ter filtros próprios.",
            "Referência oficial: Service Bus queues, topics, and subscriptions — https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-queues-topics-subscriptions"
        ],
        realWorld: [
            "Distribuir eventos de pedido para múltiplos microsserviços sem acoplamento.",
            "Adicionar novos consumidores criando novas subscriptions no mesmo topic."
        ]
    },
    {
        id: 6,
        title: "HTTP trigger para endpoint leve em Python",
        domain: "M2.1 | Build serverless APIs with Azure Functions triggers and bindings",
        prompt: "Um endpoint Python leve deve ser executado quando uma requisição HTTPS chega. Qual trigger é apropriado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "HTTP trigger", correct: true },
            { letter: "B", text: "Timer trigger", correct: false },
            { letter: "C", text: "Cosmos DB change feed lease", correct: false },
            { letter: "D", text: "ACR base-image trigger", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Um HTTP trigger invoca a função para requisições web." },
            { correct: false, text: "Incorreta. Um timer invoca conforme um agendamento." },
            { correct: false, text: "Incorreta. Um lease coordena o processamento do change feed." },
            { correct: false, text: "Incorreta. Um trigger de ACR recompila imagens." }
        ],
        glossary: [
            "HTTP trigger: trigger que invoca a função a partir de uma requisição HTTP.",
            "Timer trigger: trigger baseado em agendamento cron.",
            "Change feed: fluxo de alterações do Cosmos DB.",
            "Lease: registro de coordenação do processamento do change feed.",
            "ACR: Azure Container Registry."
        ],
        generalExplanation: [
            "Use um HTTP trigger para implementar um endpoint de API serverless.",
            "O trigger define como a função é iniciada; bindings adicionam entradas e saídas.",
            "Referência oficial: Azure Functions triggers and bindings — https://learn.microsoft.com/en-us/azure/azure-functions/functions-triggers-bindings"
        ],
        realWorld: [
            "Expor APIs leves sem provisionar servidores.",
            "Integrar webhooks diretamente a uma função Python."
        ]
    },
    {
        id: 7,
        title: "Publicar projeto com Core Tools",
        domain: "M2.2 | Configure and deploy Azure Function Apps",
        prompt: "Qual comando do Azure Functions Core Tools publica o projeto atual em uma Function App existente?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`func azure functionapp publish <APP_NAME>`", correct: true },
            { letter: "B", text: "`az acr task run function_app.py`", correct: false },
            { letter: "C", text: "`kubectl apply -f function_app.py`", correct: false },
            { letter: "D", text: "`psql PUBLISH FUNCTION APP`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. O Core Tools publica o projeto local de Functions na app informada." },
            { correct: false, text: "Incorreta. ACR Tasks executa workflows de registry." },
            { correct: false, text: "Incorreta. kubectl espera manifests Kubernetes." },
            { correct: false, text: "Incorreta. Não é sintaxe de deploy do PostgreSQL." }
        ],
        glossary: [
            "Core Tools: ferramentas de linha de comando do Azure Functions.",
            "Function App: unidade de hospedagem de funções no Azure.",
            "ACR Tasks: execução de workflows no Azure Container Registry.",
            "kubectl: CLI do Kubernetes.",
            "Deploy: processo de publicar o projeto no ambiente de destino."
        ],
        generalExplanation: [
            "Use o comando de publish do Core Tools para deploy direto do projeto em uma Function App.",
            "O comando empacota o projeto local e o envia para a app nomeada.",
            "Referência oficial: Azure Functions Python developer guide — https://learn.microsoft.com/en-us/azure/azure-functions/functions-reference-python"
        ],
        realWorld: [
            "Automatizar deploys em pipelines com o Core Tools.",
            "Publicar rapidamente uma versão de teste em uma Function App existente."
        ]
    },
    {
        id: 8,
        title: "Settlement Complete após sucesso de negócio",
        domain: "M1.1 | Queue and process back-end operations with Azure Service Bus",
        prompt: "Um receiver PeekLock concluiu com sucesso todo o trabalho de negócio. Qual settlement remove a mensagem da entidade?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Complete", correct: true },
            { letter: "B", text: "Dead-letter", correct: false },
            { letter: "C", text: "Abandon", correct: false },
            { letter: "D", text: "Deixar o lock expirar", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Complete faz o settle da mensagem como processada com sucesso." },
            { correct: false, text: "Incorreta. Dead-letter move a mensagem para a DLQ." },
            { correct: false, text: "Incorreta. Abandon a libera para outra entrega." },
            { correct: false, text: "Incorreta. A expiração do lock a torna disponível para redelivery." }
        ],
        glossary: [
            "Complete: settlement que confirma o processamento e remove a mensagem.",
            "Dead-letter: settlement que move a mensagem para a DLQ.",
            "Abandon: settlement que libera a mensagem para nova entrega.",
            "PeekLock: modo de receive com bloqueio até settle.",
            "DLQ: dead-letter queue."
        ],
        generalExplanation: [
            "Faça Complete de uma mensagem bloqueada somente após o sucesso da operação de negócio associada.",
            "O settlement correto garante at-least-once com remoção apenas quando processada.",
            "Referência oficial: Service Bus queues, topics, and subscriptions — https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-queues-topics-subscriptions"
        ],
        realWorld: [
            "Evitar perda de mensagens confirmando apenas após persistir resultados.",
            "Integrar com transações de negócio antes do Complete."
        ]
    },
    {
        id: 9,
        title: "local.settings.json não é secret store de produção",
        domain: "M2.2 | Configure and deploy Azure Function Apps",
        prompt: "Por que o local.settings.json não deve ser tratado como o armazenamento de segredos de produção de uma Function App em Python?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "É um manifest do ACR", correct: false },
            { letter: "B", text: "É a DLQ do Service Bus", correct: false },
            { letter: "C", text: "Controla índices do PostgreSQL", correct: false },
            { letter: "D", text: "Destina-se ao desenvolvimento local e não é publicado automaticamente como app settings do Azure", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. É um arquivo de configuração local de Functions, não um manifest de imagem." },
            { correct: false, text: "Incorreta. Não é uma entidade de mensageria." },
            { correct: false, text: "Incorreta. Não define índices de banco de dados." },
            { correct: true, text: "Correta. Configurações locais suportam execução local; valores de produção devem ser configurados no Azure." }
        ],
        glossary: [
            "local.settings.json: arquivo de configuração local do Azure Functions.",
            "App settings: configurações da Function App no Azure expostas como variáveis de ambiente.",
            "Secret store: armazenamento seguro de segredos.",
            "ACR: Azure Container Registry.",
            "DLQ: dead-letter queue."
        ],
        generalExplanation: [
            "Mantenha configuração local e hospedada separadas; não assuma que settings locais são implantados.",
            "Use app settings e referências seguras (ex.: Key Vault) para produção.",
            "Referência oficial: Azure Functions Python developer guide — https://learn.microsoft.com/en-us/azure/azure-functions/functions-reference-python"
        ],
        realWorld: [
            "Evitar vazamento de segredos versionando local.settings.json no repositório.",
            "Centralizar segredos de produção em Key Vault referenciado por app settings."
        ]
    },
    {
        id: 10,
        title: "Mudança de app setting reinicia a Function App",
        domain: "M2.2 | Configure and deploy Azure Function Apps",
        prompt: "Um deploy altera uma configuração da Function App usada pelo runtime. Qual comportamento operacional deve ser esperado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "A configuração é injetada em processos existentes sem restart", correct: false },
            { letter: "B", text: "O namespace do Service Bus é excluído", correct: false },
            { letter: "C", text: "A Function App reinicia para aplicar a nova configuração", correct: true },
            { letter: "D", text: "A configuração aparece somente após reconstruir o Cosmos DB", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Configurações de ambiente são aplicadas quando os processos iniciam." },
            { correct: false, text: "Incorreta. Recursos de mensageria não são excluídos." },
            { correct: true, text: "Correta. Mudanças de app setting no Azure reiniciam a app hospedada para reconstruir o ambiente." },
            { correct: false, text: "Incorreta. Rebuilds de banco de dados não têm relação." }
        ],
        glossary: [
            "App settings: configurações da Function App expostas como variáveis de ambiente.",
            "Restart: reinício do processo hospedado para aplicar nova configuração.",
            "Runtime: ambiente de execução da função.",
            "Namespace: contêiner lógico de recursos do Service Bus.",
            "Cosmos DB: banco de dados NoSQL gerenciado do Azure."
        ],
        generalExplanation: [
            "Trate mudanças de configuração hospedada como atualizações que causam restart e planeje o timing do deploy.",
            "Evite alterar app settings durante janelas críticas de processamento.",
            "Referência oficial: Azure Functions Python developer guide — https://learn.microsoft.com/en-us/azure/azure-functions/functions-reference-python"
        ],
        realWorld: [
            "Agendar mudanças de configuração fora de picos de carga.",
            "Considerar impacto de restart em funções com processamento longo."
        ]
    },
    {
        id: 11,
        title: "Retenção de mensagens na dead-letter queue",
        domain: "M1.1 | Queue and process back-end operations with Azure Service Bus",
        prompt: "A operação espera que mensagens na dead-letter queue do Service Bus desapareçam após o TTL da entidade original. Qual é a expectativa correta?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Mensagens na DLQ sempre expiram após cinco minutos", correct: false },
            { letter: "B", text: "Mensagens na DLQ permanecem até que uma aplicação explicitamente as receba e faça settle", correct: true },
            { letter: "C", text: "Mensagens na DLQ são excluídas imediatamente", correct: false },
            { letter: "D", text: "Mensagens na DLQ migram automaticamente para o ACR", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Não existe expiração universal de cinco minutos na DLQ." },
            { correct: true, text: "Correta. A subfila dead-letter não limpa mensagens automaticamente nem aplica a expiração TTL normal." },
            { correct: false, text: "Incorreta. O dead-lettering preserva mensagens para diagnóstico." },
            { correct: false, text: "Incorreta. O ACR não tem relação com mensageria." }
        ],
        glossary: [
            "Dead-letter queue: subfila que armazena mensagens não processáveis.",
            "TTL: time-to-live de uma mensagem.",
            "Settle: concluir (complete/abandon/dead-letter) uma mensagem.",
            "Subfila: fila interna associada à entidade principal.",
            "ACR: Azure Container Registry."
        ],
        generalExplanation: [
            "Uma DLQ de produção precisa de um processo explícito de inspeção, remediação e remoção.",
            "Monitore o tamanho da DLQ e trate mensagens ativamente.",
            "Referência oficial: Service Bus dead-letter queues — https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-dead-letter-queues"
        ],
        realWorld: [
            "Criar rotina de inspeção e reprocessamento da DLQ.",
            "Alertar quando a DLQ crescer acima de um limite."
        ]
    },
    {
        id: 12,
        title: "Filtro por tipo de evento no Event Grid",
        domain: "M1.2 | Implement event-driven workflows with Azure Event Grid",
        prompt: "Uma subscription deve aceitar BlobCreated e rejeitar BlobDeleted. Qual filtro deve ser usado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um cooldown do KEDA", correct: false },
            { letter: "B", text: "Uma operator class do PostgreSQL", correct: false },
            { letter: "C", text: "Included event types", correct: true },
            { letter: "D", text: "Apenas um sufixo de subject", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Cooldown de scaler não tem relação." },
            { correct: false, text: "Incorreta. Configuração de índice de banco não tem relação." },
            { correct: true, text: "Correta. O filtro por tipo de evento seleciona diretamente BlobCreated." },
            { correct: false, text: "Incorreta. Um sufixo de subject não identifica o tipo de operação de forma confiável." }
        ],
        glossary: [
            "Included event types: filtro do Event Grid por tipo de evento.",
            "Subject: campo do evento que descreve o recurso de origem.",
            "BlobCreated: evento emitido quando um blob é criado.",
            "KEDA: Kubernetes Event-driven Autoscaling.",
            "Event Grid: serviço de roteamento de eventos do Azure."
        ],
        generalExplanation: [
            "Use filtros por tipo de evento quando o tipo de operação for o critério de seleção.",
            "Combine com filtros de subject quando precisar restringir por recurso.",
            "Referência oficial: Filter events for Event Grid — https://learn.microsoft.com/en-us/azure/event-grid/how-to-filter-events"
        ],
        realWorld: [
            "Processar apenas criação de blobs ignorando exclusões.",
            "Reduzir ruído entregue a consumidores aplicando filtros de tipo."
        ]
    },
    {
        id: 13,
        title: "Output binding para Service Bus",
        domain: "M2.1 | Build serverless APIs with Azure Functions triggers and bindings",
        prompt: "Uma função HTTP deve publicar um resultado em uma queue do Service Bus sem criar plumbing de sender na lógica principal. O que deve ser usado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um output binding de Service Bus", correct: true },
            { letter: "B", text: "Um segundo trigger", correct: false },
            { letter: "C", text: "Um token de consistência do Cosmos DB", correct: false },
            { letter: "D", text: "Uma build task do ACR", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Um output binding envia declarativamente a saída da função para o Service Bus." },
            { correct: false, text: "Incorreta. Uma função suporta apenas um trigger." },
            { correct: false, text: "Incorreta. Token de consistência não envia mensagens." },
            { correct: false, text: "Incorreta. Tasks de registry constroem imagens." }
        ],
        glossary: [
            "Output binding: binding que envia dados da função para um destino declarado.",
            "Input binding: binding que fornece dados à função.",
            "Trigger: evento que inicia a função.",
            "Sender plumbing: código manual de envio de mensagens.",
            "Service Bus: serviço de mensageria gerenciado do Azure."
        ],
        generalExplanation: [
            "Bindings reduzem código de integração repetitivo para operações de entrada e saída.",
            "A função mantém um único trigger e pode ter múltiplos bindings de saída.",
            "Referência oficial: Azure Functions triggers and bindings — https://learn.microsoft.com/en-us/azure/azure-functions/functions-triggers-bindings"
        ],
        realWorld: [
            "Publicar resultados em filas sem escrever clientes de mensageria.",
            "Simplificar integrações declarando destinos via bindings."
        ]
    },
    {
        id: 14,
        title: "Retenção de falhas no Event Grid",
        domain: "M1.2 | Implement event-driven workflows with Azure Event Grid",
        prompt: "Quais DUAS configurações ajudam a reter entregas com falha do Event Grid para investigação?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Retornar HTTP 400 para forçar retries", correct: false },
            { letter: "B", text: "Retornar um código 2xx suportado somente após processamento bem-sucedido", correct: true },
            { letter: "C", text: "Configurar um destino dead-letter no Azure Storage", correct: true },
            { letter: "D", text: "Deixar o dead-lettering desabilitado esperando retenção automática", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. HTTP 400 é não retentável e não força retries." },
            { correct: true, text: "Correta. Confirmar apenas após sucesso evita aceitar silenciosamente trabalho que falhou." },
            { correct: true, text: "Correta. Um destino de storage configurado retém eventos após falha de entrega." },
            { correct: false, text: "Incorreta. O dead-lettering é opcional; subscriptions sem ele podem descartar eventos esgotados." }
        ],
        glossary: [
            "Dead-letter destination: destino de storage para eventos não entregues.",
            "HTTP 2xx: códigos de sucesso reconhecidos pelo Event Grid.",
            "Retry: nova tentativa de entrega após falha.",
            "Event Grid: serviço de roteamento de eventos do Azure.",
            "Storage: Azure Storage como destino de retenção."
        ],
        generalExplanation: [
            "Use dead-letter storage explícito e acknowledgements corretos no endpoint para preservar trabalho com falha.",
            "Sem dead-lettering, eventos esgotados podem ser descartados.",
            "Referência oficial: Event Grid delivery and retry — https://learn.microsoft.com/en-us/azure/event-grid/delivery-and-retry"
        ],
        realWorld: [
            "Investigar falhas de entrega sem perder eventos.",
            "Configurar alertas sobre o storage de dead-letter."
        ]
    },
    {
        id: 15,
        title: "Advanced filter em data.confidence",
        domain: "M1.2 | Implement event-driven workflows with Azure Event Grid",
        prompt: "Eventos customizados contêm data.confidence. Apenas eventos com confidence maior ou igual a 0.8 devem ser entregues. Qual recurso se aplica?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um receive mode do Service Bus", correct: false },
            { letter: "B", text: "Uma configuração do App Service", correct: false },
            { letter: "C", text: "Um advanced filter em data.confidence", correct: true },
            { letter: "D", text: "Um nível de consistência do Cosmos DB", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Receive modes controlam settlement do Service Bus." },
            { correct: false, text: "Incorreta. App settings configuram aplicações." },
            { correct: true, text: "Correta. Advanced filters avaliam campos suportados nos dados do evento." },
            { correct: false, text: "Incorreta. Níveis de consistência controlam leituras de banco." }
        ],
        glossary: [
            "Advanced filter: filtro do Event Grid que avalia campos do evento com operadores.",
            "data.confidence: propriedade customizada no payload do evento.",
            "Receive mode: modo de recebimento do Service Bus.",
            "Cosmos DB consistency: nível de consistência de leitura.",
            "Event Grid: serviço de roteamento de eventos do Azure."
        ],
        generalExplanation: [
            "Use advanced filters para comparações contra propriedades customizadas dos dados do evento.",
            "Filtros de subject e tipo complementam o advanced filter.",
            "Referência oficial: Filter events for Event Grid — https://learn.microsoft.com/en-us/azure/event-grid/how-to-filter-events"
        ],
        realWorld: [
            "Entregar apenas eventos acima de um limiar de confiança.",
            "Reduzir volume enviado a consumidores com filtros numéricos."
        ]
    },
    {
        id: 16,
        title: "Configuração de variável de ambiente em produção",
        domain: "M2.2 | Configure and deploy Azure Function Apps",
        prompt: "Uma Function Python implantada lê VECTOR_API_ENDPOINT com os.environ. Onde o valor de produção deve ser configurado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Application settings da Function App", correct: true },
            { letter: "B", text: "No operador vetorial do PostgreSQL", correct: false },
            { letter: "C", text: "Apenas no local.settings.json do laptop do desenvolvedor", correct: false },
            { letter: "D", text: "No delivery count do Service Bus", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. App settings da Function App são expostas como variáveis de ambiente no Azure." },
            { correct: false, text: "Incorreta. Operador vetorial não tem relação." },
            { correct: false, text: "Incorreta. Settings locais são para desenvolvimento e não são o store de produção." },
            { correct: false, text: "Incorreta. Delivery count descreve tentativas de mensagem." }
        ],
        glossary: [
            "os.environ: acesso a variáveis de ambiente em Python.",
            "Application settings: configurações da Function App expostas como env vars.",
            "local.settings.json: configuração local do Functions.",
            "VECTOR_API_ENDPOINT: variável de ambiente customizada.",
            "Function App: unidade de hospedagem de funções no Azure."
        ],
        generalExplanation: [
            "Armazene configuração de runtime de produção em app settings da Function App ou referências seguras usadas por elas.",
            "Evite depender de arquivos locais em produção.",
            "Referência oficial: Azure Functions Python developer guide — https://learn.microsoft.com/en-us/azure/azure-functions/functions-reference-python"
        ],
        realWorld: [
            "Apontar endpoints por ambiente via app settings.",
            "Usar Key Vault referenciado por app settings para segredos."
        ]
    },
    {
        id: 17,
        title: "Trigger para eventos customizados do Event Grid",
        domain: "M2.1 | Build serverless APIs with Azure Functions triggers and bindings",
        prompt: "Uma subscription do Event Grid deve invocar código sempre que um evento customizado for entregue. Qual trigger de função deve recebê-lo?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Event Grid trigger", correct: true },
            { letter: "B", text: "HTTP output binding", correct: false },
            { letter: "C", text: "Timer trigger", correct: false },
            { letter: "D", text: "Redis vector trigger", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. O trigger do Event Grid trata eventos entregues por uma subscription." },
            { correct: false, text: "Incorreta. Output binding envia dados e não inicia a função." },
            { correct: false, text: "Incorreta. Timer é baseado em agendamento." },
            { correct: false, text: "Incorreta. Não existe trigger Redis vector integrado para esse cenário." }
        ],
        glossary: [
            "Event Grid trigger: trigger que recebe eventos do Event Grid.",
            "Output binding: binding que envia dados da função.",
            "Timer trigger: trigger baseado em agendamento.",
            "Subscription: assinatura de eventos que entrega a um endpoint.",
            "Event Grid: serviço de roteamento de eventos do Azure."
        ],
        generalExplanation: [
            "Escolha o trigger que corresponde à fonte de eventos responsável por iniciar a função.",
            "O Event Grid trigger simplifica o tratamento de eventos entregues por subscriptions.",
            "Referência oficial: Azure Functions triggers and bindings — https://learn.microsoft.com/en-us/azure/azure-functions/functions-triggers-bindings"
        ],
        realWorld: [
            "Reagir a eventos customizados de aplicações em tempo quase real.",
            "Integrar pipelines orientados a eventos sem polling."
        ]
    },
    {
        id: 18,
        title: "Filtro subject-begins-with para container específico",
        domain: "M1.2 | Implement event-driven workflows with Azure Event Grid",
        prompt: "O Azure Storage envia eventos BlobCreated por um system topic do Event Grid. Entregue eventos de blobs no container review, mas não em review-archive. Qual valor usar no filtro subject-begins-with?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`/blobServices/default/containers/review/`", correct: true },
            { letter: "B", text: "`/blobServices/default/containers/review/blobs/review`", correct: false },
            { letter: "C", text: "`/blobServices/default/containers/review`", correct: false },
            { letter: "D", text: "`/containers/review/`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Corresponde ao subject documentado do Storage com o limite exato do container." },
            { correct: false, text: "Incorreta. Adiciona prefixo de nome de blob e perderia outros blobs do container review." },
            { correct: false, text: "Incorreta. Sem a barra final, o prefixo também casa com review-archive." },
            { correct: false, text: "Incorreta. Subjects do Azure Storage incluem o prefixo /blobServices/default." }
        ],
        glossary: [
            "subject-begins-with: filtro de prefixo do subject do evento.",
            "System topic: topic do Event Grid que representa um recurso do Azure.",
            "BlobCreated: evento emitido quando um blob é criado.",
            "Subject: campo que descreve o recurso de origem do evento.",
            "Container: contêiner de blobs do Azure Storage."
        ],
        generalExplanation: [
            "Azure Storage usa /blobServices/default/containers/<container>/blobs/<blob>.",
            "Mantenha a seleção por tipo de evento BlobCreated separada do filtro no prefixo exato do container.",
            "Referência oficial: https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blob-event-overview#filtering-events"
        ],
        realWorld: [
            "Processar blobs de um container sem incluir containers com nome semelhante.",
            "Evitar falsos positivos em filtros de prefixo."
        ]
    },
    {
        id: 19,
        title: "HTTP 413 é não retentável",
        domain: "M1.2 | Implement event-driven workflows with Azure Event Grid",
        prompt: "Um webhook retorna HTTP 413 para uma entrega do Event Grid. Como essa resposta é tratada?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "É enviada ao Azure Container Registry", correct: false },
            { letter: "B", text: "É tratada como entrega bem-sucedida", correct: false },
            { letter: "C", text: "É retentada para sempre", correct: false },
            { letter: "D", text: "Não é retentada; o evento vai para dead-letter se configurado, senão é descartado", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. O ACR não é fallback de eventos." },
            { correct: false, text: "Incorreta. Sucesso exige HTTP 200 a 204." },
            { correct: false, text: "Incorreta. Retries do Event Grid são limitados e esse status não é retentado." },
            { correct: true, text: "Correta. HTTP 413 é uma resposta não retentável para entrega do Event Grid." }
        ],
        glossary: [
            "HTTP 413: status de payload muito grande, não retentável pelo Event Grid.",
            "Dead-letter: destino de eventos não entregues.",
            "Retry: nova tentativa de entrega.",
            "Webhook: endpoint HTTP que recebe eventos.",
            "Event Grid: serviço de roteamento de eventos do Azure."
        ],
        generalExplanation: [
            "Respostas não retentáveis do endpoint vão direto ao destino dead-letter configurado ou são descartadas quando não há um.",
            "Ajuste o tamanho do payload ou o endpoint para evitar 413.",
            "Referência oficial: Event Grid delivery and retry — https://learn.microsoft.com/en-us/azure/event-grid/delivery-and-retry"
        ],
        realWorld: [
            "Monitorar descartes por respostas não retentáveis.",
            "Configurar dead-letter para preservar eventos rejeitados."
        ]
    },
    {
        id: 20,
        title: "Dead-letter com reason e description",
        domain: "M1.1 | Queue and process back-end operations with Azure Service Bus",
        prompt: "Um consumidor detecta uma versão de schema não suportada que nunca terá sucesso em retry. Qual ação preserva melhor o contexto de diagnóstico?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Gravar o payload em uma tag de imagem", correct: false },
            { letter: "B", text: "Renovar o lock para sempre", correct: false },
            { letter: "C", text: "Fazer Complete como sucesso", correct: false },
            { letter: "D", text: "Fazer dead-letter da mensagem com reason e description", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Tags de container não são armazenamento de diagnóstico." },
            { correct: false, text: "Incorreta. Renovação infinita do lock impede a remediação." },
            { correct: false, text: "Incorreta. Complete removeria a mensagem sem expor a falha." },
            { correct: true, text: "Correta. O dead-letter explícito registra por que a mensagem foi rejeitada." }
        ],
        glossary: [
            "Dead-letter: settlement que move a mensagem para a DLQ.",
            "Reason: motivo registrado no dead-lettering.",
            "Description: detalhe textual do motivo do dead-letter.",
            "Lock: bloqueio da mensagem durante o processamento.",
            "DLQ: dead-letter queue."
        ],
        generalExplanation: [
            "Faça dead-letter deliberado de falhas permanentes incluindo metadados de reason acionáveis.",
            "Isso preserva contexto para investigação e reprocessamento.",
            "Referência oficial: Service Bus dead-letter queues — https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-dead-letter-queues"
        ],
        realWorld: [
            "Classificar falhas permanentes vs. transientes no tratamento.",
            "Automatizar triagem da DLQ por reason."
        ]
    },
    {
        id: 21,
        title: "Um trigger e múltiplos output bindings",
        domain: "M2.1 | Build serverless APIs with Azure Functions triggers and bindings",
        prompt: "Uma função começa com uma requisição HTTP e grava tanto uma mensagem em queue quanto um item no Cosmos DB. Quais DUAS afirmações são válidas?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "A função precisa rodar no AKS", correct: false },
            { letter: "B", text: "A função pode declarar mais de um output binding", correct: true },
            { letter: "C", text: "Cada output binding se torna outro trigger", correct: false },
            { letter: "D", text: "A função continua tendo apenas um trigger", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Azure Functions não exige AKS." },
            { correct: true, text: "Correta. Múltiplos output bindings podem publicar resultados em destinos diferentes." },
            { correct: false, text: "Incorreta. Bindings não se tornam triggers." },
            { correct: true, text: "Correta. A requisição HTTP permanece como o único trigger de invocação." }
        ],
        glossary: [
            "Output binding: binding que envia dados da função para um destino.",
            "Trigger: evento que inicia a função.",
            "AKS: Azure Kubernetes Service.",
            "Cosmos DB: banco NoSQL gerenciado do Azure.",
            "Queue: fila do Service Bus ou Storage Queue."
        ],
        generalExplanation: [
            "Uma função pode combinar um único trigger com múltiplos inputs e outputs declarativos.",
            "Bindings reduzem código de integração repetitivo.",
            "Referência oficial: Azure Functions triggers and bindings — https://learn.microsoft.com/en-us/azure/azure-functions/functions-triggers-bindings"
        ],
        realWorld: [
            "Persistir em banco e publicar em fila na mesma invocação.",
            "Manter a lógica focada enquanto bindings cuidam da integração."
        ]
    },
    {
        id: 22,
        title: "Decorators no modelo Python v2",
        domain: "M2.1 | Build serverless APIs with Azure Functions triggers and bindings",
        prompt: "No modelo de programação Python v2, onde triggers e bindings são comumente declarados?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Em uma tag de imagem do ACR", correct: false },
            { letter: "B", text: "Com decorators em function_app.py", correct: true },
            { letter: "C", text: "Em uma query KQL", correct: false },
            { letter: "D", text: "Em uma política de eviction do Redis", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Tags de imagem não declaram bindings de Functions." },
            { correct: true, text: "Correta. O Python v2 usa decorators em function_app.py." },
            { correct: false, text: "Incorreta. KQL analisa telemetria." },
            { correct: false, text: "Incorreta. Políticas do Redis gerenciam memória." }
        ],
        glossary: [
            "Python v2: modelo de programação do Azure Functions para Python.",
            "Decorator: anotação Python que declara triggers e bindings.",
            "function_app.py: arquivo principal no modelo v2.",
            "KQL: Kusto Query Language.",
            "Redis eviction policy: política de remoção de chaves do Redis."
        ],
        generalExplanation: [
            "O modelo Python v2 define funções e metadados de integração via decorators no código.",
            "Isso simplifica a estrutura em relação ao modelo v1 com function.json.",
            "Referência oficial: Azure Functions Python developer guide — https://learn.microsoft.com/en-us/azure/azure-functions/functions-reference-python"
        ],
        realWorld: [
            "Organizar funções em um único arquivo com decorators legíveis.",
            "Facilitar testes e refatoração do código de integração."
        ]
    },
    {
        id: 23,
        title: "Event Grid não garante ordem de entrega",
        domain: "M1.2 | Implement event-driven workflows with Azure Event Grid",
        prompt: "Um consumidor precisa reconstruir atualizações de um recurso na ordem original. Ele pode confiar na ordem de entrega do Event Grid?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Sim, quando o dead-lettering está desabilitado", correct: false },
            { letter: "B", text: "Sim, quando o endpoint retorna 204", correct: false },
            { letter: "C", text: "Não; o consumidor deve usar dados do evento como versão ou informação de sequência", correct: true },
            { letter: "D", text: "Sim; o Event Grid garante ordem total para toda subscription", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Configuração de dead-letter não estabelece ordenação." },
            { correct: false, text: "Incorreta. Um código HTTP de sucesso não estabelece ordenação." },
            { correct: true, text: "Correta. O Event Grid não garante ordem de entrega, então o consumidor deve detectar ou reconciliar a ordenação." },
            { correct: false, text: "Incorreta. Ordem total não é fornecida." }
        ],
        glossary: [
            "Ordenação: sequência de entrega dos eventos.",
            "Sequence information: dado do evento que permite reconciliar ordem.",
            "Dead-letter: destino de eventos não entregues.",
            "Endpoint: destino HTTP da entrega.",
            "Event Grid: serviço de roteamento de eventos do Azure."
        ],
        generalExplanation: [
            "Projete consumidores do Event Grid para tolerar entrega fora de ordem e repetida.",
            "Use versionamento ou sequência nos dados do evento para reconciliar.",
            "Referência oficial: Event Grid delivery and retry — https://learn.microsoft.com/en-us/azure/event-grid/delivery-and-retry"
        ],
        realWorld: [
            "Reconciliar estado usando números de versão do recurso.",
            "Idempotência e detecção de duplicatas no consumidor."
        ]
    },
    {
        id: 24,
        title: "Input binding para ler documento do Cosmos DB",
        domain: "M2.1 | Build serverless APIs with Azure Functions triggers and bindings",
        prompt: "Uma função acionada por queue também precisa ler um documento de referência do Cosmos DB usando um id conhecido. Qual papel de binding pode fornecer o documento?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um segundo queue trigger", correct: false },
            { letter: "B", text: "Uma revision de Container Apps", correct: false },
            { letter: "C", text: "Um input binding", correct: true },
            { letter: "D", text: "Um dead-letter reason", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. A função já tem seu único trigger." },
            { correct: false, text: "Incorreta. Revision é um artefato de deploy." },
            { correct: true, text: "Correta. Um input binding pode disponibilizar dados relacionados à função." },
            { correct: false, text: "Incorreta. Metadados de DLQ não recuperam itens de banco." }
        ],
        glossary: [
            "Input binding: binding que fornece dados à função.",
            "Cosmos DB: banco NoSQL gerenciado do Azure.",
            "Queue trigger: trigger que invoca a função ao chegar mensagem.",
            "Container Apps revision: versão imutável de um app.",
            "DLQ: dead-letter queue."
        ],
        generalExplanation: [
            "Use input bindings para leituras declarativas associadas à invocação do trigger.",
            "A função mantém um trigger e adiciona inputs conforme necessário.",
            "Referência oficial: Azure Functions triggers and bindings — https://learn.microsoft.com/en-us/azure/azure-functions/functions-triggers-bindings"
        ],
        realWorld: [
            "Buscar documentos de referência sem código de cliente.",
            "Reduzir boilerplate de acesso a dados."
        ]
    },
    {
        id: 25,
        title: "Idempotência com PeekLock em competing consumers",
        domain: "M1.1 | Queue and process back-end operations with Azure Service Bus",
        prompt: "Três workers processam jobs de uma queue do Service Bus. Um worker pode falhar após salvar o resultado mas antes de confirmar a mensagem. Outros workers devem reprocessar o job sem gravar um segundo resultado. Qual abordagem atende ao requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar ReceiveAndDelete e retentar após o worker reiniciar", correct: false },
            { letter: "B", text: "Usar PeekLock e completar a mensagem antes de gravar o resultado", correct: false },
            { letter: "C", text: "Usar duplicate detection no sender e salvar cada resultado recebido normalmente", correct: false },
            { letter: "D", text: "Usar PeekLock, salvar por job ID estável e então completar a mensagem", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. O broker trata a entrega como final e não pode reenviar a mensagem em voo perdida." },
            { correct: false, text: "Incorreta. Uma falha entre o acknowledgement e a gravação pode perder o trabalho." },
            { correct: false, text: "Incorreta. Duplicate detection no sender não elimina a necessidade de idempotência no consumidor após expiração do lock." },
            { correct: true, text: "Correta. O broker pode reenviar uma mensagem não settled enquanto a gravação idempotente evita resultado duplicado." }
        ],
        glossary: [
            "PeekLock: modo de receive com bloqueio até settle.",
            "Idempotência: propriedade de repetir uma operação sem efeito duplicado.",
            "Competing consumers: padrão com múltiplos workers na mesma fila.",
            "ReceiveAndDelete: modo de receive que remove a mensagem no recebimento.",
            "Duplicate detection: recurso que descarta mensagens duplicadas no broker."
        ],
        generalExplanation: [
            "O lock se aplica a uma tentativa de entrega, não ao tempo de vida inteiro do job.",
            "Mantenha gravações de negócio idempotentes e faça Complete após o processamento bem-sucedido.",
            "Referência oficial: https://learn.microsoft.com/en-us/azure/architecture/patterns/competing-consumers"
        ],
        realWorld: [
            "Evitar resultados duplicados em pipelines com múltiplos workers.",
            "Usar chaves de idempotência baseadas no ID do job."
        ]
    },
    {
        id: 26,
        title: "MaxDeliveryCount padrão de 10",
        domain: "M1.1 | Queue and process back-end operations with Azure Service Bus",
        prompt: "Uma queue mantém seu maxDeliveryCount padrão. Após quantas entregas malsucedidas uma poison message é movida para a dead-letter queue por essa regra?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "5", correct: false },
            { letter: "B", text: "Ilimitado", correct: false },
            { letter: "C", text: "10", correct: true },
            { letter: "D", text: "1", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Cinco tentativas ficam abaixo do padrão." },
            { correct: false, text: "Incorreta. O padrão é finito." },
            { correct: true, text: "Correta. O maxDeliveryCount padrão é 10." },
            { correct: false, text: "Incorreta. Uma tentativa fica abaixo do padrão." }
        ],
        glossary: [
            "MaxDeliveryCount: número máximo de entregas antes do dead-letter.",
            "Poison message: mensagem que falha repetidamente.",
            "Dead-letter queue: subfila de mensagens não processáveis.",
            "Delivery count: contador de tentativas de entrega.",
            "Queue: fila do Service Bus."
        ],
        generalExplanation: [
            "Monitore e ajuste o maxDeliveryCount conforme o comportamento de retry e o tratamento de poison messages.",
            "O valor padrão é 10 entregas.",
            "Referência oficial: Service Bus dead-letter queues — https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-dead-letter-queues"
        ],
        realWorld: [
            "Ajustar o limite conforme a natureza transiente das falhas.",
            "Alertar sobre crescimento de DLQ por poison messages."
        ]
    },
    {
        id: 27,
        title: "Iniciar host local com func start",
        domain: "M2.2 | Configure and deploy Azure Function Apps",
        prompt: "Qual comando inicia um projeto Python de Functions localmente para teste?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`kubectl logs`", correct: false },
            { letter: "B", text: "`az servicebus queue create`", correct: false },
            { letter: "C", text: "`func start`", correct: true },
            { letter: "D", text: "`az webapp restart`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Lê logs do Kubernetes." },
            { correct: false, text: "Incorreta. Cria uma entidade de mensageria." },
            { correct: true, text: "Correta. func start inicia o host local do Functions." },
            { correct: false, text: "Incorreta. Reinicia uma app do App Service no Azure." }
        ],
        glossary: [
            "func start: comando que inicia o host local do Azure Functions.",
            "Core Tools: ferramentas de linha de comando do Functions.",
            "Host local: runtime local que executa as funções.",
            "kubectl: CLI do Kubernetes.",
            "App Service: plataforma de hospedagem de apps web do Azure."
        ],
        generalExplanation: [
            "Execute o host local do Functions antes de publicar para validar triggers e bindings.",
            "O teste local usa local.settings.json para configuração.",
            "Referência oficial: Azure Functions Python developer guide — https://learn.microsoft.com/en-us/azure/azure-functions/functions-reference-python"
        ],
        realWorld: [
            "Testar funções e bindings antes do deploy.",
            "Depurar localmente com o mesmo runtime do Azure."
        ]
    },
    {
        id: 28,
        title: "Application Insights para telemetria centralizada",
        domain: "M2.2 | Configure and deploy Azure Function Apps",
        prompt: "Uma Function App implantada executa com sucesso, mas engenheiros precisam de telemetria centralizada de requisições e exceções. Qual integração deve ser habilitada e consultada?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um filtro de subscription do Service Bus", correct: false },
            { letter: "B", text: "Uma política de untagged-manifest do ACR", correct: false },
            { letter: "C", text: "Um índice vetorial no Redis", correct: false },
            { letter: "D", text: "Application Insights via Azure Monitor", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Filtros de subscription roteiam mensagens." },
            { correct: false, text: "Incorreta. Retenção de registry não captura exceções de runtime." },
            { correct: false, text: "Incorreta. Índices vetoriais suportam busca por similaridade." },
            { correct: true, text: "Correta. Application Insights coleta telemetria de Functions e suporta diagnóstico centralizado." }
        ],
        glossary: [
            "Application Insights: serviço de telemetria e APM do Azure Monitor.",
            "Azure Monitor: plataforma de observabilidade do Azure.",
            "Telemetria: dados de requisições, exceções e métricas.",
            "Trace: rastro de execução distribuída.",
            "Span: unidade de trabalho em um trace."
        ],
        generalExplanation: [
            "Configure Azure Monitor/Application Insights para observabilidade de Function Apps em produção.",
            "Consultas e alertas centralizam requisições, exceções e dependências.",
            "Referência oficial: Azure Functions Python developer guide — https://learn.microsoft.com/en-us/azure/azure-functions/functions-reference-python"
        ],
        realWorld: [
            "Correlacionar exceções com requisições específicas.",
            "Criar alertas sobre taxa de erros da Function App."
        ]
    },
    {
        id: 29,
        title: "Exatamente um trigger por função",
        domain: "M2.1 | Build serverless APIs with Azure Functions triggers and bindings",
        prompt: "Uma função Python é executada quando uma mensagem do Service Bus chega. Quantos triggers essa declaração de função pode conter?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Nenhum, pois o Service Bus não pode acionar Functions", correct: false },
            { letter: "B", text: "Exatamente dois", correct: false },
            { letter: "C", text: "Exatamente um", correct: true },
            { letter: "D", text: "Qualquer número", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Triggers do Service Bus são suportados pela extensão." },
            { correct: false, text: "Incorreta. Uma função não pode declarar dois triggers." },
            { correct: true, text: "Correta. Toda função tem exatamente um trigger." },
            { correct: false, text: "Incorreta. Bindings podem ser vários, mas o trigger é único." }
        ],
        glossary: [
            "Trigger: evento que inicia a função.",
            "Binding: conexão declarativa de entrada ou saída.",
            "Service Bus trigger: trigger que invoca a função ao chegar mensagem.",
            "Function App: unidade de hospedagem de funções no Azure.",
            "Extensão: pacote que habilita bindings específicos."
        ],
        generalExplanation: [
            "Uma função tem um trigger e pode ter inputs ou outputs adicionais.",
            "Essa regra vale para todos os modelos de programação.",
            "Referência oficial: Azure Functions triggers and bindings — https://learn.microsoft.com/en-us/azure/azure-functions/functions-triggers-bindings"
        ],
        realWorld: [
            "Modelar uma responsabilidade por função com um único trigger.",
            "Compor fluxos usando bindings em vez de múltiplos triggers."
        ]
    },
    {
        id: 30,
        title: "ReceiveAndDelete e perda de mensagem",
        domain: "M1.1 | Queue and process back-end operations with Azure Service Bus",
        prompt: "Um consumidor ReceiveAndDelete falha imediatamente após o broker entregar uma mensagem. Qual desfecho é possível?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "A mensagem é perdida antes da conclusão do processamento de negócio", correct: true },
            { letter: "B", text: "O broker converte o receive em PeekLock", correct: false },
            { letter: "C", text: "O lock da mensagem expira e garante redelivery", correct: false },
            { letter: "D", text: "A mensagem é copiada automaticamente para todos os topics", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. ReceiveAndDelete remove a mensagem no momento do recebimento, então uma falha posterior pode perdê-la." },
            { correct: false, text: "Incorreta. O modo de receive não é alterado pelo broker." },
            { correct: false, text: "Incorreta. Redelivery baseada em lock se aplica ao PeekLock." },
            { correct: false, text: "Incorreta. Uma mensagem de fila não é distribuída automaticamente para todos os topics." }
        ],
        glossary: [
            "ReceiveAndDelete: modo de receive que remove a mensagem no recebimento.",
            "At-most-once: garantia de entrega no máximo uma vez.",
            "PeekLock: modo de receive com bloqueio até settle.",
            "Redelivery: nova entrega de uma mensagem.",
            "Topic: entidade de pub/sub do Service Bus."
        ],
        generalExplanation: [
            "ReceiveAndDelete oferece entrega at-most-once e deve ser usado apenas quando a perda de mensagem é aceitável.",
            "Prefira PeekLock quando a perda não for tolerável.",
            "Referência oficial: Service Bus queues, topics, and subscriptions — https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-queues-topics-subscriptions"
        ],
        realWorld: [
            "Evitar ReceiveAndDelete em fluxos críticos de negócio.",
            "Usar PeekLock e idempotência para maior confiabilidade."
        ]
    }
];