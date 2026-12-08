const originalQuestions = [
    {
        id: 1,
        title: "Configuração de App Service reinicia o app",
        domain: "C1.3 | Deploy containers to Azure App Service and supply env",
        prompt: "Uma equipe altera uma application setting de um App Service que executa um container customizado. Qual comportamento da plataforma ela deve esperar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "A setting é ignorada até que o nome DNS mude", correct: false },
            { letter: "B", text: "A setting muda somente após a imagem do ACR ser reconstruída", correct: false },
            { letter: "C", text: "O processo existente recebe o valor sem reiniciar", correct: false },
            { letter: "D", text: "O aplicativo reinicia para que o novo valor de ambiente seja injetado", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Mudanças de DNS não são necessárias." },
            { correct: false, text: "Incorreta. Application settings são configuração de runtime, independentes da reconstrução da imagem." },
            { correct: false, text: "Incorreta. Variáveis de ambiente são estabelecidas quando o processo inicia." },
            { correct: true, text: "Correta. Mudanças de configuração do App Service reiniciam o app." }
        ],
        glossary: [
            "App Service: plataforma PaaS da Azure para hospedar aplicações web e containers.",
            "Application setting: par de chave-valor injetado como variável de ambiente no processo do app.",
            "Container customizado: imagem Docker fornecida pela equipe em vez do runtime padrão.",
            "ACR: Azure Container Registry, repositório privado de imagens de container.",
            "DNS: sistema de nomes que resolve nomes para endereços IP."
        ],
        generalExplanation: [
            "No App Service, application settings são expostas ao processo como variáveis de ambiente no momento da inicialização do container.",
            "Por isso, qualquer alteração nessas settings força a plataforma a reciclar o processo para injetar os novos valores, independentemente de a imagem ter sido reconstruída ou não.",
            "Referência oficial: Configure an App Service app — https://learn.microsoft.com/en-us/azure/app-service/configure-common (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Ao trocar a string de conexão de um container em produção, espere um breve restart e planeje health checks e janelas de manutenção.",
            "Use deployment slots para validar novas application settings antes de trocar o slot em produção, evitando indisponibilidade."
        ]
    },
    {
        id: 2,
        title: "RediSearch é escolha de criação no Azure Managed Redis",
        domain: "D3.2 | Implement vector indexing in Azure Managed Redis",
        prompt: "Uma instância existente do Azure Managed Redis foi criada sem o módulo RediSearch. A equipe agora quer índices nativos de similaridade vetorial. Qual limitação ela deve considerar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "A busca vetorial exige o modo receive-and-delete", correct: false },
            { letter: "B", text: "A busca vetorial funciona apenas após alterar o TTL das chaves de cache", correct: false },
            { letter: "C", text: "O módulo deve ser habilitado na criação da instância e não pode ser adicionado depois", correct: true },
            { letter: "D", text: "O módulo é instalado executando `CREATE EXTENSION vector`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Receive-and-delete é um modo do Service Bus." },
            { correct: false, text: "Incorreta. TTL não instala módulos." },
            { correct: true, text: "Correta. A seleção do módulo RediSearch é uma escolha feita no momento da criação da instância." },
            { correct: false, text: "Incorreta. `CREATE EXTENSION vector` é sintaxe do PostgreSQL." }
        ],
        glossary: [
            "RediSearch: módulo do Redis que adiciona índices secundários e busca vetorial.",
            "Azure Managed Redis: oferta gerenciada de Redis na Azure com suporte a módulos.",
            "Vector similarity search: busca por vizinhos mais próximos em embeddings.",
            "TTL: time-to-live, tempo de expiração de uma chave.",
            "Receive-and-delete: modo de recebimento do Service Bus que remove a mensagem ao receber."
        ],
        generalExplanation: [
            "No Azure Managed Redis, a habilitação de módulos como o RediSearch é definida no provisionamento da instância.",
            "Não há suporte para adicionar o módulo RediSearch a uma instância já criada sem ele; é necessário recriar a instância com o módulo habilitado.",
            "Referência oficial: Vector similarity search in Azure Managed Redis — https://learn.microsoft.com/en-us/azure/redis/overview-vector-similarity (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Antes de provisionar um cache para RAG, confirme o requisito de busca vetorial para não precisar recriar a instância depois.",
            "Automatize o provisionamento via IaC incluindo o módulo RediSearch desde o primeiro deploy."
        ]
    },
    {
        id: 3,
        title: "Delivery count aumenta com abandon e expiração de lock",
        domain: "M1.1 | Queue and process back-end operations with Azure Serv",
        prompt: "Um handler em PeekLock não consegue processar uma mensagem que falha transitoriamente. Quais DOIS eventos incrementam seu delivery count e a tornam elegível para nova entrega?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "O receiver completa a mensagem", correct: false },
            { letter: "B", text: "O lock da mensagem expira", correct: true },
            { letter: "C", text: "O receiver faz peek sem lock", correct: false },
            { letter: "D", text: "O receiver abandona a mensagem", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Complete remove a mensagem com sucesso." },
            { correct: true, text: "Correta. A expiração do lock devolve a mensagem e incrementa o delivery count." },
            { correct: false, text: "Incorreta. Peek inspeciona sem receber ou alterar o estado de entrega." },
            { correct: true, text: "Correta. Abandon libera a mensagem e incrementa o delivery count." }
        ],
        glossary: [
            "PeekLock: modo de recebimento do Service Bus que trava a mensagem durante o processamento.",
            "Delivery count: contador de quantas vezes uma mensagem foi entregue.",
            "Abandon: libera a mensagem para nova entrega e incrementa o delivery count.",
            "Complete: remove a mensagem da fila após processamento bem-sucedido.",
            "Lock: trava temporária que impede outros consumidores de receberem a mensagem."
        ],
        generalExplanation: [
            "No Service Bus, o delivery count é incrementado sempre que a mensagem volta a ficar disponível para entrega.",
            "Abandon e a expiração do lock são os eventos que devolvem a mensagem à fila, elevando o contador e tornando-a elegível para nova entrega.",
            "Referência oficial: Service Bus dead-letter queues — https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-dead-letter-queues (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Configure maxDeliveryCount para mover mensagens problemáticas ao dead-letter após poucas tentativas.",
            "Monitore o delivery count para identificar handlers com falhas transitórias recorrentes."
        ]
    },
    {
        id: 4,
        title: "Container customizado controla dependências de SO",
        domain: "M2.2 | Configure and deploy Azure Function Apps",
        prompt: "Uma função Python exige pacotes nativos de sistema operacional indisponíveis no ambiente hospedado padrão. Qual abordagem de deploy dá à equipe controle sobre essas dependências?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Armazenar os pacotes como labels do App Configuration", correct: false },
            { letter: "B", text: "Habilitar consistência forte no Cosmos DB", correct: false },
            { letter: "C", text: "Colocar os pacotes em uma mensagem do Service Bus", correct: false },
            { letter: "D", text: "Empacotar a função em uma imagem de container customizada", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. App Configuration armazena settings, não pacotes de sistema." },
            { correct: false, text: "Incorreta. Consistência de banco não instala dependências." },
            { correct: false, text: "Incorreta. Mensageria não é uma imagem de runtime." },
            { correct: true, text: "Correta. Um container customizado permite à equipe definir dependências em nível de SO." }
        ],
        glossary: [
            "Azure Functions: serviço serverless de execução de código sob demanda.",
            "Container customizado: imagem que empacota runtime, bibliotecas e dependências de SO.",
            "Pacote nativo: biblioteca compilada dependente de bibliotecas do sistema operacional.",
            "App Configuration: serviço de configuração centralizada de aplicações.",
            "Runtime: ambiente de execução do código da função."
        ],
        generalExplanation: [
            "O ambiente hospedado padrão do Azure Functions oferece um conjunto fixo de dependências.",
            "Quando a função precisa de bibliotecas nativas de SO, o caminho é empacotar tudo em uma imagem de container customizada e publicá-la.",
            "Referência oficial: Azure Functions Python developer guide — https://learn.microsoft.com/en-us/azure/azure-functions/functions-reference-python (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use containers customizados quando a função depende de binários como GDAL, OpenCV ou drivers ODBC.",
            "Automatize o build da imagem no CI para garantir dependências reproduzíveis entre ambientes."
        ]
    },
    {
        id: 5,
        title: "OTEL_SERVICE_NAME define o service.name",
        domain: "S2.1 | Trace distributed systems with OpenTelemetry SDKs",
        prompt: "Qual variável de ambiente define diretamente o `service.name` do OpenTelemetry usado como cloud role name de um serviço Python?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`AZURE_CLIENT_ID_ONLY`", correct: false },
            { letter: "B", text: "`WEBSITES_PORT`", correct: false },
            { letter: "C", text: "`OTEL_SERVICE_NAME`", correct: true },
            { letter: "D", text: "`KEDA_POLLING_INTERVAL`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Não é a variável padrão de nome de serviço." },
            { correct: false, text: "Incorreta. `WEBSITES_PORT` relaciona-se à exposição de porta de container no App Service." },
            { correct: true, text: "Correta. `OTEL_SERVICE_NAME` define o atributo de recurso `service.name`." },
            { correct: false, text: "Incorreta. O polling do KEDA controla verificações de scaling." }
        ],
        glossary: [
            "OpenTelemetry: padrão aberto de instrumentação de traces, métricas e logs.",
            "service.name: atributo de recurso que identifica o serviço nos traces.",
            "Cloud role name: nome exibido no Application Insights para o serviço.",
            "KEDA: Kubernetes Event-driven Autoscaling, usado para scaling orientado a eventos.",
            "WEBSITES_PORT: setting do App Service que indica a porta do container."
        ],
        generalExplanation: [
            "O SDK do OpenTelemetry lê variáveis de ambiente padrão para configurar atributos de recurso.",
            "`OTEL_SERVICE_NAME` define o `service.name`, que aparece como cloud role name no Application Insights.",
            "Referência oficial: Configure Azure Monitor OpenTelemetry — https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-configuration (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Padronize `OTEL_SERVICE_NAME` por serviço para facilitar filtros e dashboards no Application Insights.",
            "Defina a variável no pipeline de deploy para manter consistência entre ambientes."
        ]
    },
    {
        id: 6,
        title: "Selector do Service deve casar com labels dos pods",
        domain: "C2.4 | Monitor and troubleshoot AKS and Container Apps",
        prompt: "Um Service no AKS tem ClusterIP, mas sua lista de Endpoints está vazia. Os pods estão em Running. Qual configuração deve ser verificada primeiro?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Se o selector do Service corresponde às labels dos pods", correct: true },
            { letter: "B", text: "Se a tag do ACR é estável", correct: false },
            { letter: "C", text: "Se o Redis usa HNSW", correct: false },
            { letter: "D", text: "Se o TTL de retry do Event Grid é 24 horas", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Um descasamento de selector impede o Service de descobrir endpoints dos pods." },
            { correct: false, text: "Incorreta. Estratégia de tag não popula endpoints do Service." },
            { correct: false, text: "Incorreta. Indexação no Redis não tem relação." },
            { correct: false, text: "Incorreta. Configurações do Event Grid não têm relação." }
        ],
        glossary: [
            "AKS: Azure Kubernetes Service, cluster gerenciado de Kubernetes.",
            "ClusterIP: IP virtual interno de um Service no Kubernetes.",
            "Endpoints: lista de pods saudáveis associados a um Service.",
            "Selector: seletor de labels usado pelo Service para encontrar pods.",
            "Label: par chave-valor anexado a objetos do Kubernetes."
        ],
        generalExplanation: [
            "Um Service do Kubernetes descobre pods por meio do selector de labels.",
            "Se o selector não casar com as labels dos pods, o Service não popula Endpoints, mesmo com pods em Running.",
            "Referência oficial: Troubleshoot connectivity issues in AKS — https://learn.microsoft.com/en-us/troubleshoot/azure/azure-kubernetes/connectivity/connection-issues-application-hosted-aks-cluster (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Padronize labels via Helm charts para reduzir descasamentos entre Service e Deployment.",
            "Use `kubectl get endpoints` para confirmar rapidamente se o selector está funcionando."
        ]
    },
    {
        id: 7,
        title: "APPLICATIONINSIGHTS_CONNECTION_STRING no configure_azure_monitor",
        domain: "S2.1 | Trace distributed systems with OpenTelemetry SDKs",
        prompt: "Um app Python hospedado usa `configure_azure_monitor` sem passar connection string no código. Qual setting de ambiente deve fornecer o destino do Application Insights?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`AZURE_ACR_IMAGE_TAG`", correct: false },
            { letter: "B", text: "`APPLICATIONINSIGHTS_CONNECTION_STRING`", correct: true },
            { letter: "C", text: "`PGVECTOR_PROBES`", correct: false },
            { letter: "D", text: "`SERVICEBUS_MAX_DELIVERY`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Uma tag de imagem não identifica o Application Insights." },
            { correct: true, text: "Correta. A distribuição do Azure Monitor lê `APPLICATIONINSIGHTS_CONNECTION_STRING`." },
            { correct: false, text: "Incorreta. Tuning de pgvector não tem relação." },
            { correct: false, text: "Incorreta. Settings de entrega do Service Bus não têm relação." }
        ],
        glossary: [
            "configure_azure_monitor: função da distribuição Azure Monitor para OpenTelemetry em Python.",
            "Connection string: cadeia que contém endpoint e chave de ingestão do Application Insights.",
            "Application Insights: serviço de APM da Azure Monitor.",
            "OpenTelemetry: padrão de instrumentação de telemetria.",
            "Distribuição Azure Monitor: pacote que integra OpenTelemetry ao Azure Monitor."
        ],
        generalExplanation: [
            "Ao usar a distribuição do Azure Monitor para OpenTelemetry em Python, a connection string pode vir de variável de ambiente.",
            "`APPLICATIONINSIGHTS_CONNECTION_STRING` é a variável lida por padrão quando nenhuma é passada no código.",
            "Referência oficial: Enable Azure Monitor OpenTelemetry — https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-enable (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Armazene a connection string em App Configuration ou Key Vault e injete como variável de ambiente.",
            "Evite hardcode da connection string no código para permitir rotação e ambientes distintos."
        ]
    },
    {
        id: 8,
        title: "HTTP trigger para endpoint sob demanda",
        domain: "M2.1 | Build serverless APIs with Azure Functions triggers a",
        prompt: "Um endpoint leve deve executar Python somente quando uma requisição HTTPS chegar e escalar como Azure Function. Qual trigger é apropriado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "HTTP trigger", correct: true },
            { letter: "B", text: "ACR scheduled task", correct: false },
            { letter: "C", text: "Cosmos DB change feed lease", correct: false },
            { letter: "D", text: "Timer trigger", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Um HTTP trigger invoca a função para requisições web." },
            { correct: false, text: "Incorreta. Uma task agendada do ACR constrói artefatos de container." },
            { correct: false, text: "Incorreta. Um lease coordena o processamento do Cosmos DB." },
            { correct: false, text: "Incorreta. Um timer trigger invoca por agendamento." }
        ],
        glossary: [
            "HTTP trigger: gatilho que executa a função ao receber requisição HTTP.",
            "Timer trigger: gatilho baseado em agendamento cron.",
            "Change feed: fluxo de alterações de um container do Cosmos DB.",
            "ACR Task: tarefa do Azure Container Registry para builds e execuções.",
            "Serverless: modelo em que a infraestrutura é gerenciada pela plataforma."
        ],
        generalExplanation: [
            "O HTTP trigger é o gatilho indicado quando a função deve responder a requisições web sob demanda.",
            "Ele integra-se ao scaling automático do plano de hospedagem, sem necessidade de agendamento.",
            "Referência oficial: Azure Functions triggers and bindings — https://learn.microsoft.com/en-us/azure/azure-functions/functions-triggers-bindings (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use HTTP trigger para endpoints de API leves que escalam com a demanda.",
            "Combine com API Management para autenticação, throttling e versionamento."
        ]
    },
    {
        id: 9,
        title: "App Configuration para settings e Key Vault para segredos",
        domain: "S1.2 | Store and retrieve application configuration with Azu",
        prompt: "Um serviço precisa de um endpoint público de modelo, um threshold de feature e uma chave de assinatura privada. Qual design separa melhor as responsabilidades?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Armazenar a chave de assinatura em uma tag do ACR e o restante em uma DLQ", correct: false },
            { letter: "B", text: "Armazenar os três como labels de pods do Kubernetes", correct: false },
            { letter: "C", text: "Armazenar endpoint e threshold no App Configuration; armazenar a chave de assinatura no Key Vault", correct: true },
            { letter: "D", text: "Armazenar os três no stdout do container", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Tags e DLQs não são armazenamentos apropriados." },
            { correct: false, text: "Incorreta. Labels são metadados visíveis e não um cofre de segredos." },
            { correct: true, text: "Correta. O App Configuration centraliza settings não secretos, enquanto o Key Vault protege segredos." },
            { correct: false, text: "Incorreta. Logs não são armazenamento de configuração ou segredo." }
        ],
        glossary: [
            "App Configuration: serviço de configuração centralizada com versionamento e labels.",
            "Key Vault: cofre gerenciado para segredos, chaves e certificados.",
            "Threshold: valor limite usado em decisões de feature.",
            "DLQ: dead-letter queue, fila de mensagens não processáveis.",
            "Label: metadado chave-valor em objetos do Kubernetes."
        ],
        generalExplanation: [
            "Separar configuração não secreta de segredos reduz a superfície de exposição.",
            "App Configuration centraliza settings versionados, e o Key Vault protege credenciais e chaves com controle de acesso próprio.",
            "Referência oficial: Azure App Configuration Python quickstart — https://learn.microsoft.com/en-us/azure/azure-app-configuration/quickstart-python (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use referências do App Configuration para Key Vault, evitando duplicar segredos.",
            "Aplique RBAC distinto: leitura ampla para settings e restrita para segredos."
        ]
    },
    {
        id: 10,
        title: "Managed identity para scaler do Container Apps",
        domain: "C2.2 | Implement event-driven scaling with KEDA in Azure Con",
        prompt: "Um Container App escala a partir de uma fila do Azure Service Bus. A organização quer evitar armazenar uma connection string como segredo do scaler. Qual abordagem de autenticação deve escolher quando suportada?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um revision label", correct: false },
            { letter: "B", text: "Acesso anônimo", correct: false },
            { letter: "C", text: "Managed identity", correct: true },
            { letter: "D", text: "Um Docker content digest", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Labels roteiam tráfego." },
            { correct: false, text: "Incorreta. O Service Bus não deve ser tornado anônimo." },
            { correct: true, text: "Correta. Scalers do Container Apps podem usar managed identity e evitar credenciais armazenadas." },
            { correct: false, text: "Incorreta. Um digest identifica conteúdo de imagem." }
        ],
        glossary: [
            "KEDA: Kubernetes Event-driven Autoscaling, base do scaling do Container Apps.",
            "Managed identity: identidade gerenciada pelo Entra ID para recursos Azure.",
            "Scaler: componente que lê uma fonte de eventos para decidir réplicas.",
            "Revision label: rótulo usado para rotear tráfego entre revisões.",
            "Digest: hash imutável que identifica uma imagem de container."
        ],
        generalExplanation: [
            "Scalers do Azure Container Apps suportam autenticação via managed identity em fontes como o Service Bus.",
            "Isso elimina a necessidade de armazenar connection strings como segredos do scaler.",
            "Referência oficial: Set scaling rules in Azure Container Apps — https://learn.microsoft.com/en-us/azure/container-apps/scale-app (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Atribua a role Azure Service Bus Data Receiver à managed identity do Container App.",
            "Prefira managed identity em pipelines para reduzir rotação de segredos."
        ]
    },
    {
        id: 11,
        title: "Single-revision mantém tráfego na revisão saudável anterior",
        domain: "C2.1 | Deploy applications to Azure Container Apps and manag",
        prompt: "A Cobalt Research usa single-revision mode. Uma nova revisão de imagem falha nos readiness checks. O que acontece com o tráfego de produção?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "O tráfego é dividido igualmente entre as duas revisões", correct: false },
            { letter: "B", text: "O tráfego permanece na revisão saudável anterior", correct: true },
            { letter: "C", text: "Todo o tráfego é enviado para a revisão com falha", correct: false },
            { letter: "D", text: "O ambiente do Container Apps é excluído", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Traffic splitting exige multiple-revision mode." },
            { correct: true, text: "Correta. Em single-revision mode, a revisão antiga permanece ativa se a nova nunca ficar pronta." },
            { correct: false, text: "Incorreta. Uma revisão com falha não assume o tráfego de produção." },
            { correct: false, text: "Incorreta. Falha de revisão não exclui o ambiente." }
        ],
        glossary: [
            "Single-revision mode: modo em que apenas uma revisão recebe tráfego por vez.",
            "Readiness check: verificação que indica se a revisão está pronta para receber tráfego.",
            "Revision: instância imutável de um Container App com imagem e configuração.",
            "Traffic splitting: divisão de tráfego entre revisões, disponível em multiple-revision mode.",
            "Container Apps environment: limite de isolamento compartilhado por apps."
        ],
        generalExplanation: [
            "No modo single-revision, a plataforma mantém a revisão anterior ativa enquanto a nova não passa nos readiness checks.",
            "Assim, o tráfego de produção não é direcionado a uma revisão não saudável.",
            "Referência oficial: Revisions in Azure Container Apps — https://learn.microsoft.com/en-us/azure/container-apps/revisions (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use readiness probes robustas para evitar promoção de revisões defeituosas.",
            "Ative multiple-revision mode para canary releases graduais."
        ]
    },
    {
        id: 12,
        title: "Cache-aside: Redis, PostgreSQL, popular e retornar",
        domain: "D3.1 | Implement Azure Managed Redis caching, expiration, an",
        prompt: "Uma API lê features de produto do PostgreSQL e pode tolerar cache misses. Qual sequência de cache-aside é correta?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Aguardar o Event Grid criar uma entrada de cache para cada leitura", correct: false },
            { letter: "B", text: "Escrever apenas no Redis e tratá-lo como sistema de registro", correct: false },
            { letter: "C", text: "Consultar o PostgreSQL e nunca popular o Redis", correct: false },
            { letter: "D", text: "Ler do Redis; em miss, ler do PostgreSQL, popular o Redis e retornar o valor", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. O Event Grid não é necessário para leituras comuns de cache-aside." },
            { correct: false, text: "Incorreta. Um cache não deve se tornar a única cópia autoritativa." },
            { correct: false, text: "Incorreta. Isso nunca obtém benefício de cache." },
            { correct: true, text: "Correta. Cache-aside carrega dados do armazenamento autoritativo apenas quando o cache falha." }
        ],
        glossary: [
            "Cache-aside: padrão em que o app consulta o cache e, em miss, busca na fonte e popula o cache.",
            "Cache miss: ausência da chave no cache.",
            "System of record: armazenamento autoritativo dos dados.",
            "TTL: tempo de expiração de uma entrada de cache.",
            "Redis: armazenamento em memória usado como cache."
        ],
        generalExplanation: [
            "No cache-aside, o app consulta primeiro o cache e, em caso de miss, busca na fonte autoritativa.",
            "Após a leitura na fonte, o valor é gravado no cache com TTL adequado para reduzir leituras futuras.",
            "Referência oficial: Caching guidance — https://learn.microsoft.com/en-us/azure/architecture/best-practices/caching (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Defina TTLs por tipo de dado para equilibrar frescor e carga no PostgreSQL.",
            "Invalide o cache em escritas para evitar dados obsoletos em cenários de consistência crítica."
        ]
    },
    {
        id: 13,
        title: "Índice flat para busca exata de embeddings",
        domain: "D1.3 | Store embeddings and execute vector similarity search",
        prompt: "Um container pequeno armazena embeddings de 256 dimensões. A aplicação exige resultados exatos de vizinho mais próximo e aceita custo de varredura linear. Qual tipo de índice vetorial se encaixa?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`quantizedFlat`", correct: false },
            { letter: "B", text: "DiskANN", correct: false },
            { letter: "C", text: "`flat`", correct: true },
            { letter: "D", text: "HNSW", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. `quantizedFlat` comprime vetores e pode trocar um pouco de recall por eficiência." },
            { correct: false, text: "Incorreta. DiskANN é um índice aproximado otimizado para cargas maiores." },
            { correct: true, text: "Correta. O índice `flat` realiza busca vetorial exata e suporta essa dimensão." },
            { correct: false, text: "Incorreta. HNSW não é o tipo de índice vetorial do Cosmos DB descrito para esta escolha." }
        ],
        glossary: [
            "Embedding: representação vetorial densa de um item.",
            "Índice flat: índice que compara o vetor de consulta com todos os vetores, dando resultado exato.",
            "quantizedFlat: índice que quantiza vetores para reduzir custo, com possível perda de recall.",
            "DiskANN: índice aproximado baseado em disco para grandes volumes.",
            "Recall: proporção de vizinhos relevantes recuperados."
        ],
        generalExplanation: [
            "O índice `flat` executa comparação exata com todos os vetores do container.",
            "Ele é indicado para coleções pequenas e requisitos de exatidão, aceitando o custo de varredura linear.",
            "Referência oficial: Indexing policies in Azure Cosmos DB — https://learn.microsoft.com/en-us/azure/cosmos-db/index-policy (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use `flat` para conjuntos pequenos onde exatidão é obrigatória, como catálogos internos.",
            "Migre para DiskANN ou quantizedFlat quando o volume crescer e a latência importar."
        ]
    },
    {
        id: 14,
        title: "Tags estáveis para runtime e únicas para deploy",
        domain: "C1.1 | Build, store, version, and manage container images by",
        prompt: "A Fable Health publica uma imagem compartilhada de runtime Python e, separadamente, imagens de API implantáveis. Quais DUAS escolhas de tagging seguem a orientação da Microsoft?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Usar uma tag única para cada imagem de API implantável", correct: true },
            { letter: "B", text: "Usar uma tag estável como único identificador para todo deploy de API em produção", correct: false },
            { letter: "C", text: "Usar uma tag estável para a linha de runtime compartilhada que consumidores acompanham intencionalmente", correct: true },
            { letter: "D", text: "Sobrescrever uma tag de produção bloqueada sempre que um hotfix for construído", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Tags únicas de deploy identificam um build exato." },
            { correct: false, text: "Incorreta. Deploys precisam de tags únicas para rollback e auditoria confiáveis." },
            { correct: true, text: "Correta. Tags estáveis são apropriadas quando consumidores devem receber atualizações da imagem base." },
            { correct: false, text: "Incorreta. Uma tag bloqueada é intencionalmente protegida contra sobrescrita." }
        ],
        glossary: [
            "Tag: rótulo mutável aplicado a uma imagem de container.",
            "Tag estável: rótulo reutilizado para indicar uma linha de versão acompanhada.",
            "Tag única: rótulo imutável que identifica um build específico.",
            "Locked tag: tag protegida contra sobrescrita no ACR.",
            "Rollback: retorno a uma versão anterior em caso de falha."
        ],
        generalExplanation: [
            "Tags estáveis servem para linhas de runtime que consumidores acompanham intencionalmente.",
            "Já imagens de deploy devem usar tags únicas para permitir rollback e auditoria precisos.",
            "Referência oficial: Recommendations for tagging and versioning container images — https://learn.microsoft.com/en-us/azure/container-registry/container-registry-image-tag-version (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Adote SemVer ou SHA do commit como tag única de deploy.",
            "Use locked tags no ACR para impedir sobrescrita acidental em produção."
        ]
    },
    {
        id: 15,
        title: "Advanced filter no Event Grid sobre data.priority",
        domain: "M1.2 | Implement event-driven workflows with Azure Event Gri",
        prompt: "Eventos customizados contêm `data.priority`. Apenas eventos com priority maior que 7 devem ser entregues. Qual recurso do Event Grid deve ser usado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um advanced filter na propriedade `data`", correct: true },
            { letter: "B", text: "Uma application setting do App Service", correct: false },
            { letter: "C", text: "Um point read no Cosmos DB", correct: false },
            { letter: "D", text: "Um session lock do Service Bus", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Advanced filters avaliam campos de dados de evento suportados e operadores." },
            { correct: false, text: "Incorreta. App settings configuram aplicações." },
            { correct: false, text: "Incorreta. Um point read recupera um item do banco." },
            { correct: false, text: "Incorreta. Session locks coordenam processamento ordenado no Service Bus." }
        ],
        glossary: [
            "Advanced filter: filtro do Event Grid que avalia campos de dados com operadores.",
            "Event Grid: serviço de roteamento de eventos da Azure.",
            "data.priority: campo de dados customizado em um evento.",
            "Point read: leitura de um único item por chave no Cosmos DB.",
            "Session lock: mecanismo de ordenação e exclusividade do Service Bus."
        ],
        generalExplanation: [
            "O Event Grid oferece filtros de assunto, de tipo e advanced filters sobre propriedades de dados.",
            "Para condições numéricas como priority maior que 7, o advanced filter é o recurso indicado.",
            "Referência oficial: Filter events for Event Grid — https://learn.microsoft.com/en-us/azure/event-grid/how-to-filter-events (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use advanced filters para rotear apenas eventos críticos a assinaturas dedicadas.",
            "Combine filtros de assunto e advanced filters para reduzir ruído em subscribers."
        ]
    },
    {
        id: 16,
        title: "Dead-letter explícito preserva diagnóstico",
        domain: "M1.1 | Queue and process back-end operations with Azure Serv",
        prompt: "Um handler determina que uma mensagem tem schema não suportado e não deve ser reprocessada. Qual ação melhor preserva uma explicação diagnóstica?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Renovar o lock indefinidamente", correct: false },
            { letter: "B", text: "Converter a mensagem em uma tag de imagem do ACR", correct: false },
            { letter: "C", text: "Completar e descartar o contexto", correct: false },
            { letter: "D", text: "Enviar explicitamente ao dead-letter com reason e description", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Renovação infinita impede a resolução." },
            { correct: false, text: "Incorreta. Tags de container não têm relação." },
            { correct: false, text: "Incorreta. Completar remove a mensagem como sucesso." },
            { correct: true, text: "Correta. Dead-lettering explícito pode anexar reason e description para investigação." }
        ],
        glossary: [
            "Dead-letter: subfila onde ficam mensagens não processáveis.",
            "Reason: motivo registrado ao enviar ao dead-letter.",
            "Description: detalhe textual anexado à mensagem no dead-letter.",
            "Lock: trava temporária do PeekLock.",
            "Schema: estrutura esperada do payload da mensagem."
        ],
        generalExplanation: [
            "Mensagens que não devem ser reprocessadas devem ir ao dead-letter, não à entrega normal.",
            "O dead-lettering explícito permite anexar reason e description, preservando contexto para diagnóstico.",
            "Referência oficial: Service Bus dead-letter queues — https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-dead-letter-queues (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use reason e description padronizados para facilitar triagem automatizada.",
            "Monitore a DLQ e alerte quando o volume crescer além do esperado."
        ]
    },
    {
        id: 17,
        title: "TTL curto reduz efetividade do cache",
        domain: "D3.1 | Implement Azure Managed Redis caching, expiration, an",
        prompt: "Um TTL de Redis é reduzido de uma hora para cinco segundos. O frescor dos dados melhora, mas o tráfego no banco aumenta acentuadamente. Qual princípio explica o resultado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Expiração muito curta reduz a efetividade do cache", correct: true },
            { letter: "B", text: "O Redis se torna o armazenamento autoritativo", correct: false },
            { letter: "C", text: "TTL curto habilita indexação vetorial", correct: false },
            { letter: "D", text: "A expiração altera o schema do PostgreSQL", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Entradas expiram antes de serem reutilizadas, gerando mais cache misses e leituras na fonte." },
            { correct: false, text: "Incorreta. TTL não torna um cache autoritativo." },
            { correct: false, text: "Incorreta. Indexação vetorial é configurada separadamente." },
            { correct: false, text: "Incorreta. Expiração no Redis não modifica o schema do PostgreSQL." }
        ],
        glossary: [
            "TTL: time-to-live, tempo até a expiração de uma chave.",
            "Cache hit: chave encontrada no cache.",
            "Cache miss: chave ausente no cache, exigindo leitura na fonte.",
            "Frescor: grau de atualidade dos dados servidos.",
            "System of record: armazenamento autoritativo."
        ],
        generalExplanation: [
            "O TTL define por quanto tempo uma entrada permanece válida no cache.",
            "TTLs muito curtos fazem as entradas expirarem antes de serem reutilizadas, elevando misses e carga na fonte.",
            "Referência oficial: Caching guidance — https://learn.microsoft.com/en-us/azure/architecture/best-practices/caching (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Ajuste TTL por tipo de dado, equilibrando frescor e carga no banco.",
            "Use invalidação por evento quando o frescor for crítico, em vez de TTLs muito curtos."
        ]
    },
    {
        id: 18,
        title: "Incluir /tenantId quando a raiz é excluída",
        domain: "D1.2 | Optimize Cosmos DB query performance and RU consumpti",
        prompt: "Uma policy do Cosmos DB exclui o caminho raiz e inclui seletivamente apenas propriedades consultadas. As consultas filtram frequentemente por `/tenantId`, a partition key. O que a policy deve incluir explicitamente?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "O id do container de lease do change feed", correct: false },
            { letter: "B", text: "O caminho `/tenantId`", correct: true },
            { letter: "C", text: "Todos os elementos de array de todos os documentos", correct: false },
            { letter: "D", text: "Apenas o timestamp do sistema", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Metadados de lease são armazenados em outro lugar." },
            { correct: true, text: "Correta. Quando a raiz é excluída, indexar explicitamente a partition key apoia filtros eficientes." },
            { correct: false, text: "Incorreta. Indexar todos os arrays anula o objetivo da policy seletiva." },
            { correct: false, text: "Incorreta. O timestamp não substitui o caminho da partition key." }
        ],
        glossary: [
            "Indexing policy: definição de quais caminhos são indexados no Cosmos DB.",
            "Partition key: chave que distribui itens entre partições lógicas.",
            "Caminho raiz (`/`): ponto de partida da árvore de propriedades de um documento.",
            "RU: Request Unit, unidade de custo de operações no Cosmos DB.",
            "Change feed lease: registro de coordenação do processamento de alterações."
        ],
        generalExplanation: [
            "Quando a policy exclui a raiz e inclui caminhos seletivos, é preciso listar explicitamente os caminhos usados em filtros.",
            "Como `/tenantId` é a partition key e aparece em filtros frequentes, deve ser incluído para evitar scans custosos.",
            "Referência oficial: Indexing policies in Azure Cosmos DB — https://learn.microsoft.com/en-us/azure/cosmos-db/index-policy (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Revise a indexing policy periodicamente com base nas consultas mais custosas.",
            "Inclua a partition key para reduzir RUs em consultas com filtro por tenant."
        ]
    },
    {
        id: 19,
        title: "Spans correlacionados mostram o caminho ponta a ponta",
        domain: "S2.1 | Trace distributed systems with OpenTelemetry SDKs",
        prompt: "Uma API HTTP chama um serviço worker, que por sua vez consulta o PostgreSQL. Qual resultado de observabilidade torna o OpenTelemetry mais útil nesse caminho?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Spans correlacionados mostram a requisição atravessando fronteiras de serviço e banco", correct: true },
            { letter: "B", text: "Cada chamada é convertida em um tópico do Service Bus", correct: false },
            { letter: "C", text: "O schema do banco é alterado automaticamente", correct: false },
            { letter: "D", text: "As tags de imagem de container são rotacionadas", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Traces distribuídos conectam spans para analisar latência e falha ponta a ponta." },
            { correct: false, text: "Incorreta. Telemetria não reescreve chamadas como mensagens." },
            { correct: false, text: "Incorreta. Instrumentação não altera schemas." },
            { correct: false, text: "Incorreta. Tracing não gerencia versões de imagem." }
        ],
        glossary: [
            "Span: unidade de trabalho em um trace.",
            "Trace: conjunto de spans correlacionados de uma requisição.",
            "Correlação: vínculo entre spans por trace id e span id.",
            "Instrumentação: adição de telemetria ao código ou runtime.",
            "OpenTelemetry: padrão aberto de instrumentação."
        ],
        generalExplanation: [
            "Traces distribuídos conectam spans entre serviços e bancos por meio de contexto propagado.",
            "Isso permite analisar latência e falhas do caminho ponta a ponta, identificando o gargalo.",
            "Referência oficial: Enable Azure Monitor OpenTelemetry — https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-enable (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Instrumente chamadas HTTP e de banco para ver o caminho completo API → worker → PostgreSQL.",
            "Use trace id em logs para correlacionar investigações entre serviços."
        ]
    },
    {
        id: 20,
        title: "Sentinel key para release atômico no App Configuration",
        domain: "S1.2 | Store and retrieve application configuration with Azu",
        prompt: "Cinco valores relacionados do App Configuration devem mudar como um único release lógico. O app Python deve evitar refresh após apenas parte dos valores ser atualizada. Qual padrão deve ser usado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar `ReceiveAndDelete` do Service Bus", correct: false },
            { letter: "B", text: "Não monitorar nenhuma chave e reiniciar o store", correct: false },
            { letter: "C", text: "Armazenar cada setting em um registry ACR separado", correct: false },
            { letter: "D", text: "Atualizar os cinco valores e, em seguida, atualizar uma sentinel key monitorada", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Modo de recebimento de mensageria não tem relação." },
            { correct: false, text: "Incorreta. Sem uma chave monitorada, o refresh dinâmico não detecta o release." },
            { correct: false, text: "Incorreta. O ACR não armazena configuração de aplicação." },
            { correct: true, text: "Correta. Atualizar a sentinel key por último permite ao app atualizar o conjunto completo de uma vez." }
        ],
        glossary: [
            "Sentinel key: chave monitorada que sinaliza a conclusão de um conjunto de mudanças.",
            "Dynamic refresh: recarga de configuração em runtime sem restart.",
            "Release lógico: conjunto de mudanças aplicadas como uma unidade.",
            "App Configuration: serviço de configuração centralizada.",
            "ReceiveAndDelete: modo de recebimento que remove a mensagem ao ler."
        ],
        generalExplanation: [
            "O refresh dinâmico do App Configuration é disparado por mudanças em chaves monitoradas.",
            "Atualizar os cinco valores e, por último, a sentinel key garante que o app só recarregue após o conjunto completo estar consistente.",
            "Referência oficial: Use dynamic configuration in Python — https://learn.microsoft.com/en-us/azure/azure-app-configuration/enable-dynamic-configuration-python (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use uma sentinel key por feature flag group para evitar estados intermediários.",
            "Automatize a ordem de atualização no pipeline para garantir atomicidade lógica."
        ]
    },
    {
        id: 21,
        title: "Refresh por nome sem pin de versão e cache limitado",
        domain: "S1.1 | Secure Key Vault secrets, including rotation and retr",
        prompt: "Um worker lê uma credencial de serviço com o `SecretClient` do Key Vault para Python. A operação rotaciona a credencial criando uma nova versão sob o mesmo nome. O app deve adotar a nova versão sem restart, evitar chamada ao vault por requisição e nunca colocar o segredo em logs. Qual design atende aos requisitos?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Atualizar apenas `list_properties_of_secret_versions` e tratar os metadados de versão como a nova credencial.", correct: false },
            { letter: "B", text: "Usar intervalo de refresh limitado, mas fixar cada requisição na versão inicial.", correct: false },
            { letter: "C", text: "Cachear o valor inicial por toda a vida do processo e manter a redação de log atual.", correct: false },
            { letter: "D", text: "Atualizar periodicamente chamando `get_secret` com o nome e sem versão fixada, manter cache em memória limitado e redigir o resultado dos logs.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Metadados de versão não incluem o valor do segredo." },
            { correct: false, text: "Incorreta. Fixar a versão inicial impede que o refresh adote o valor rotacionado." },
            { correct: false, text: "Incorreta. Cache vitalício mantém o valor antigo até o restart." },
            { correct: true, text: "Correta. Leitura apenas por nome obtém a versão atual; refresh limitado evita lookup por requisição e restart em rotações rotineiras." }
        ],
        glossary: [
            "SecretClient: cliente do SDK do Key Vault para operações com segredos.",
            "Rotation: troca periódica de credenciais.",
            "Cache em memória: armazenamento temporário no processo.",
            "Redaction: remoção ou mascaramento de dados sensíveis em logs.",
            "Version pinning: fixar uma versão específica de um segredo."
        ],
        generalExplanation: [
            "Ler o segredo por nome, sem fixar versão, faz o cliente obter a versão atual a cada refresh.",
            "Um cache limitado reduz chamadas ao vault por requisição, e a redação evita vazamento em logs.",
            "Referência oficial: https://learn.microsoft.com/en-us/python/api/overview/azure/keyvault-secrets-readme"
        ],
        realWorld: [
            "Coordene a janela de sobreposição de credenciais com o intervalo de refresh do cache.",
            "Defina política de falha explícita caso o vault esteja indisponível durante o refresh."
        ]
    },
    {
        id: 22,
        title: "DefaultAzureCredential para ambientes distintos",
        domain: "D1.1 | Connect to Azure Cosmos DB for NoSQL by using the SDK",
        prompt: "A Mosaic Field roda localmente com Azure CLI sign-in e, na Azure, com managed identity. Qual padrão de autenticação em Python permite o mesmo código criar um `CosmosClient` nos dois ambientes?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Requisições HTTP anônimas ao endpoint de dados", correct: false },
            { letter: "B", text: "`DefaultAzureCredential` com o endpoint da conta", correct: true },
            { letter: "C", text: "Uma ServiceAccount do Kubernetes sem identidade Azure", correct: false },
            { letter: "D", text: "Uma chave primária hardcoded no controle de código", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Operações de dados no Cosmos DB exigem autenticação." },
            { correct: true, text: "Correta. `DefaultAzureCredential` seleciona credenciais adequadas de desenvolvedor e hospedadas em cada ambiente." },
            { correct: false, text: "Incorreta. Uma identidade Kubernetes pura não é automaticamente credencial do Cosmos." },
            { correct: false, text: "Incorreta. Chaves hardcoded são inseguras e desnecessárias." }
        ],
        glossary: [
            "DefaultAzureCredential: cadeia de credenciais do SDK que tenta fontes em ordem.",
            "Managed identity: identidade gerenciada pelo Entra ID para recursos Azure.",
            "CosmosClient: cliente do SDK do Cosmos DB.",
            "Azure CLI sign-in: autenticação de desenvolvedor via `az login`.",
            "ServiceAccount: identidade de pod no Kubernetes."
        ],
        generalExplanation: [
            "`DefaultAzureCredential` tenta credenciais de desenvolvedor e, depois, identidades hospedadas como managed identity.",
            "Isso permite o mesmo código funcionar localmente e na Azure sem alterações.",
            "Referência oficial: Azure Cosmos DB for NoSQL Python quickstart — https://learn.microsoft.com/en-us/azure/cosmos-db/quickstart-python (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Atribua a role Cosmos DB Data Contributor à managed identity do recurso hospedado.",
            "Evite chaves primárias em código e prefira RBAC baseado em Entra ID."
        ]
    },
    {
        id: 23,
        title: "Fila do Service Bus desacopla produtor e consumidor",
        domain: "M1.1 | Queue and process back-end operations with Azure Serv",
        prompt: "Um produtor deve continuar aceitando trabalho enquanto todos os workers estão brevemente offline. Qual propriedade do Service Bus suporta isso?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "A fila armazena mensagens de forma durável até consumidores estarem disponíveis", correct: true },
            { letter: "B", text: "O produtor abre um socket síncrono direto para cada worker", correct: false },
            { letter: "C", text: "A fila exige consumidores online antes do envio", correct: false },
            { letter: "D", text: "A fila converte mensagens em imagens de container", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. O armazenamento em fila desacopla a disponibilidade de produtor e consumidor." },
            { correct: false, text: "Incorreta. Sockets diretos removem o desacoplamento temporal." },
            { correct: false, text: "Incorreta. O Service Bus aceita mensagens mesmo com consumidores offline." },
            { correct: false, text: "Incorreta. Mensageria não constrói imagens." }
        ],
        glossary: [
            "Service Bus: serviço de mensageria corporativa da Azure.",
            "Queue: entidade ponto a ponto que armazena mensagens até o consumo.",
            "Desacoplamento temporal: independência entre disponibilidade de produtor e consumidor.",
            "Worker: processo consumidor que processa mensagens.",
            "Durável: persistido de forma que sobrevive a indisponibilidades."
        ],
        generalExplanation: [
            "Filas do Service Bus armazenam mensagens de forma durável até que consumidores estejam prontos.",
            "Isso permite que o produtor continue enviando mesmo com workers offline.",
            "Referência oficial: Service Bus queues, topics, and subscriptions — https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-queues-topics-subscriptions (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use filas para absorver picos de carga e desacoplar picos de processamento.",
            "Configure autoscaling de workers pela profundidade da fila."
        ]
    },
    {
        id: 24,
        title: "Traffic weights devem somar 100",
        domain: "C2.1 | Deploy applications to Azure Container Apps and manag",
        prompt: "Três revisões ativas do Container Apps recebem pesos 70, 20 e 20. Por que a configuração é inválida?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Pesos são permitidos apenas em single-revision mode", correct: false },
            { letter: "B", text: "Os pesos de tráfego devem somar 100", correct: true },
            { letter: "C", text: "Toda revisão deve receber o mesmo peso", correct: false },
            { letter: "D", text: "Apenas duas revisões podem estar ativas", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Traffic splitting é um recurso de multiple-revision mode." },
            { correct: true, text: "Correta. Percentuais de tráfego configurados entre revisões devem somar 100." },
            { correct: false, text: "Incorreta. Pesos podem diferir." },
            { correct: false, text: "Incorreta. Múltiplas revisões ativas são suportadas." }
        ],
        glossary: [
            "Revision weight: percentual de tráfego atribuído a uma revisão.",
            "Traffic splitting: divisão de tráfego entre revisões.",
            "Multiple-revision mode: modo com várias revisões ativas simultâneas.",
            "Single-revision mode: modo com apenas uma revisão ativa por vez.",
            "Container Apps: serviço serverless de containers da Azure."
        ],
        generalExplanation: [
            "No traffic splitting do Container Apps, os percentuais atribuídos às revisões devem totalizar 100.",
            "Pesos 70, 20 e 20 somam 110 e, portanto, são inválidos.",
            "Referência oficial: Traffic splitting in Azure Container Apps — https://learn.microsoft.com/en-us/azure/container-apps/traffic-splitting (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use 90/10 para canary e evolua para 50/50 antes de promover.",
            "Valide a soma dos pesos no pipeline antes do deploy."
        ]
    },
    {
        id: 25,
        title: "Decorators no function_app.py no Python v2",
        domain: "M2.1 | Build serverless APIs with Azure Functions triggers a",
        prompt: "No modelo de programação Python v2, onde triggers e bindings de função são comumente declarados?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Em uma tag de imagem Docker", correct: false },
            { letter: "B", text: "Em uma consulta KQL", correct: false },
            { letter: "C", text: "Como decorators em `function_app.py`", correct: true },
            { letter: "D", text: "Em um reason de DLQ do Service Bus", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Tags identificam imagens." },
            { correct: false, text: "Incorreta. KQL analisa telemetria." },
            { correct: true, text: "Correta. O modelo Python v2 usa decorators em `function_app.py`." },
            { correct: false, text: "Incorreta. Metadados de DLQ descrevem mensagens com falha." }
        ],
        glossary: [
            "Python v2: modelo de programação do Azure Functions com decorators.",
            "Decorator: anotação Python que modifica a função.",
            "function_app.py: arquivo principal no modelo v2.",
            "Trigger: gatilho que dispara a função.",
            "Binding: ligação declarativa a recursos externos."
        ],
        generalExplanation: [
            "No modelo Python v2, triggers e bindings são declarados como decorators em `function_app.py`.",
            "Isso simplifica a estrutura em relação ao modelo clássico com `function.json`.",
            "Referência oficial: Azure Functions Python developer guide — https://learn.microsoft.com/en-us/azure/azure-functions/functions-reference-python (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Mantenha o `function_app.py` enxuto e mova a lógica para módulos separados.",
            "Use decorators para declarar bindings de fila e Cosmos DB de forma declarativa."
        ]
    },
    {
        id: 26,
        title: "Consistência forte reduz throughput de leitura",
        domain: "D1.2 | Optimize Cosmos DB query performance and RU consumpti",
        prompt: "Uma carga globalmente distribuída e read-heavy muda de consistência session para strong sem adicionar RUs. Qual efeito de capacidade a equipe deve esperar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "A partition key é removida", correct: false },
            { letter: "B", text: "O throughput máximo de leitura é aproximadamente reduzido pela metade", correct: true },
            { letter: "C", text: "O throughput de escrita dobra automaticamente", correct: false },
            { letter: "D", text: "A indexação é desabilitada", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Consistência não altera a partition key." },
            { correct: true, text: "Correta. Leituras strong e bounded-staleness consomem duas réplicas, reduzindo pela metade o throughput de leitura com os mesmos RUs." },
            { correct: false, text: "Incorreta. O serviço não dobra automaticamente a capacidade de escrita." },
            { correct: false, text: "Incorreta. Mudanças de consistência não desabilitam índices." }
        ],
        glossary: [
            "Strong consistency: nível de consistência que garante leituras sempre atualizadas.",
            "Session consistency: consistência por sessão do cliente.",
            "RU: Request Unit, unidade de custo do Cosmos DB.",
            "Bounded staleness: consistência com atraso máximo definido.",
            "Read-heavy: carga predominante de leituras."
        ],
        generalExplanation: [
            "Níveis de consistência mais fortes exigem leitura de mais réplicas.",
            "Com strong, as leituras consomem duas réplicas, reduzindo pela metade o throughput de leitura para os mesmos RUs.",
            "Referência oficial: Consistency levels in Azure Cosmos DB — https://learn.microsoft.com/en-us/azure/cosmos-db/consistency-levels (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Avalie bounded staleness como alternativa para equilibrar consistência e throughput.",
            "Monitore RUs por operação ao mudar o nível de consistência."
        ]
    },
    {
        id: 27,
        title: "Aumentar probes melhora recall no IVFFlat",
        domain: "D2.3 | Optimize pgvector indexes for latency and compute",
        prompt: "Uma consulta IVFFlat em PostgreSQL precisa de melhor recall, e a equipe pode aceitar maior latência. Qual ajuste de tuning ela deve testar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Aumentar `probes`", correct: true },
            { letter: "B", text: "Converter a coluna para `text`", correct: false },
            { letter: "C", text: "Remover o `ORDER BY`", correct: false },
            { letter: "D", text: "Reduzir `probes` para zero", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Buscar mais listas com `probes` maior melhora o recall a custo adicional." },
            { correct: false, text: "Incorreta. Texto não substitui a representação vetorial." },
            { correct: false, text: "Incorreta. A busca por vizinho mais próximo exige ordenação por distância." },
            { correct: false, text: "Incorreta. `probes` menor busca menos listas e geralmente reduz o recall." }
        ],
        glossary: [
            "IVFFlat: índice vetorial que particiona vetores em listas invertidas.",
            "probes: número de listas consultadas em uma busca IVFFlat.",
            "Recall: proporção de vizinhos relevantes recuperados.",
            "pgvector: extensão vetorial do PostgreSQL.",
            "Latência: tempo de resposta da consulta."
        ],
        generalExplanation: [
            "No IVFFlat, `probes` define quantas listas são consultadas por busca.",
            "Aumentar `probes` melhora o recall ao custo de maior latência.",
            "Referência oficial: Optimize pgvector performance — https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-optimize-performance-pgvector (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Ajuste `probes` empiricamente medindo recall e latência com dados representativos.",
            "Use `SET LOCAL` para ajustar `probes` por sessão em consultas críticas."
        ]
    },
    {
        id: 28,
        title: "maintenance_work_mem governa CREATE INDEX",
        domain: "D2.4 | Configure compute, memory, and storage for PostgreSQL",
        prompt: "O build de um índice vetorial no PostgreSQL é limitado pela memória disponível para `CREATE INDEX`. Qual parâmetro governa a memória para operações de manutenção como `CREATE INDEX`?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`maintenance_work_mem`", correct: true },
            { letter: "B", text: "`maxDeliveryCount`", correct: false },
            { letter: "C", text: "`KEDA_POLLING_INTERVAL`", correct: false },
            { letter: "D", text: "`APPLICATIONINSIGHTS_CONNECTION_STRING`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. `maintenance_work_mem` controla a memória para operações de manutenção, incluindo `CREATE INDEX`." },
            { correct: false, text: "Incorreta. `maxDeliveryCount` é setting de retry do Service Bus." },
            { correct: false, text: "Incorreta. O intervalo do KEDA controla polling de scaler." },
            { correct: false, text: "Incorreta. Essa connection string seleciona um destino do Application Insights." }
        ],
        glossary: [
            "maintenance_work_mem: memória alocada para operações de manutenção como VACUUM e CREATE INDEX.",
            "CREATE INDEX: comando que constrói um índice.",
            "work_mem: memória por operação de ordenação/hash em consultas.",
            "pgvector: extensão vetorial do PostgreSQL.",
            "Parâmetro: configuração de servidor ou sessão no PostgreSQL."
        ],
        generalExplanation: [
            "`maintenance_work_mem` define o teto de memória para operações de manutenção, incluindo a construção de índices.",
            "Elevá-lo pode acelerar o build de índices vetoriais, mas consome mais RAM.",
            "Referência oficial: Azure Database for PostgreSQL resource usage and memory — https://learn.microsoft.com/en-us/azure/postgresql/parameters/parameters-resource-usage-memory (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Aumente `maintenance_work_mem` temporariamente durante builds de índices grandes.",
            "Evite valores altos permanentes que concorram com a memória de consultas."
        ]
    },
    {
        id: 29,
        title: "Operador where filtra linhas em KQL",
        domain: "S2.2 | Write KQL queries to analyze logs and metrics",
        prompt: "Qual operador KQL remove linhas que não atendem a uma condição como `SeverityLevel >= 3`?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`project`", correct: false },
            { letter: "B", text: "`summarize`", correct: false },
            { letter: "C", text: "`where`", correct: true },
            { letter: "D", text: "`render`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. `project` seleciona ou computa colunas." },
            { correct: false, text: "Incorreta. `summarize` agrega linhas." },
            { correct: true, text: "Correta. `where` filtra linhas por uma condição booleana." },
            { correct: false, text: "Incorreta. `render` seleciona uma visualização." }
        ],
        glossary: [
            "KQL: Kusto Query Language, usada no Azure Monitor e Data Explorer.",
            "where: operador que filtra linhas por predicado.",
            "project: operador que seleciona ou calcula colunas.",
            "summarize: operador de agregação.",
            "render: operador que define a visualização do resultado."
        ],
        generalExplanation: [
            "No KQL, `where` aplica um predicado booleano e mantém apenas as linhas que o satisfazem.",
            "É o operador padrão para filtrar por condições como `SeverityLevel >= 3`.",
            "Referência oficial: Get started with Azure Monitor log queries — https://learn.microsoft.com/en-us/azure/azure-monitor/logs/get-started-queries (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Combine `where` com `summarize` para contar erros por período.",
            "Use `where` no início da consulta para reduzir volume processado."
        ]
    },
    {
        id: 30,
        title: "Consulta parametrizada no Cosmos DB",
        domain: "D1.1 | Connect to Azure Cosmos DB for NoSQL by using the SDK",
        prompt: "Uma API consulta itens por uma categoria fornecida pelo usuário. Qual implementação é preferível?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Colocar a consulta na indexing policy do container", correct: false },
            { letter: "B", text: "Converter a categoria na definição de partition key em runtime", correct: false },
            { letter: "C", text: "Usar uma consulta parametrizada com um parâmetro nomeado", correct: true },
            { letter: "D", text: "Concatenar o valor diretamente no texto SQL", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. A indexing policy define caminhos indexados, não o texto da consulta." },
            { correct: false, text: "Incorreta. Definições de partition key são schema do container, não configuração por requisição." },
            { correct: true, text: "Correta. O SDK do Cosmos suporta valores de consulta parametrizados." },
            { correct: false, text: "Incorreta. Concatenação de string é mais difícil de validar e manter." }
        ],
        glossary: [
            "Consulta parametrizada: consulta com placeholders preenchidos por parâmetros.",
            "Named parameter: parâmetro identificado por nome.",
            "Partition key: chave que distribui itens entre partições lógicas.",
            "Indexing policy: definição de caminhos indexados.",
            "SQL injection: ataque por injeção de SQL via entrada não validada."
        ],
        generalExplanation: [
            "Consultas parametrizadas separam o texto da consulta dos valores fornecidos pelo usuário.",
            "Isso melhora a validação, evita injeção e reduz problemas de cache de plano.",
            "Referência oficial: Azure Cosmos DB for NoSQL Python quickstart — https://learn.microsoft.com/en-us/azure/cosmos-db/quickstart-python (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use `query_items` com `parameters` em vez de interpolar strings.",
            "Valide e limite entradas do usuário mesmo com parametrização."
        ]
    },
    {
        id: 31,
        title: "Cada função tem exatamente um trigger",
        domain: "M2.1 | Build serverless APIs with Azure Functions triggers a",
        prompt: "Uma Azure Function em Python deve executar quando uma fila do Service Bus recebe uma mensagem. Quantos triggers essa declaração de função pode ter?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Exatamente um", correct: true },
            { letter: "B", text: "Nenhum, porque triggers são apenas para HTTP", correct: false },
            { letter: "C", text: "Exatamente dois", correct: false },
            { letter: "D", text: "Qualquer número", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Toda função tem exatamente um trigger." },
            { correct: false, text: "Incorreta. Service Bus é um trigger suportado via sua extensão." },
            { correct: false, text: "Incorreta. Uma função não pode declarar dois triggers." },
            { correct: false, text: "Incorreta. Bindings podem ser múltiplos, mas o trigger é singular." }
        ],
        glossary: [
            "Trigger: evento que dispara a função.",
            "Binding: ligação declarativa a recursos externos.",
            "Service Bus: serviço de mensageria da Azure.",
            "Extensão: pacote que adiciona suporte a bindings e triggers.",
            "Function App: unidade de hospedagem de funções."
        ],
        generalExplanation: [
            "No Azure Functions, cada função possui exatamente um trigger.",
            "Bindings de entrada e saída podem ser múltiplos, mas o gatilho de execução é único.",
            "Referência oficial: Azure Functions triggers and bindings — https://learn.microsoft.com/en-us/azure/azure-functions/functions-triggers-bindings (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Separe funções por gatilho para manter responsabilidades claras.",
            "Use bindings adicionais para ler e escrever em outros recursos."
        ]
    },
    {
        id: 32,
        title: "Zero réplicas sem trigger não acorda",
        domain: "C2.2 | Implement event-driven scaling with KEDA in Azure Con",
        prompt: "Um Container App em background tem ingress desabilitado, `minReplicas` em 0 e nenhuma regra de scaling customizada. Depois de atingir zero réplicas, qual é o risco operacional?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Ele cria um node pool do AKS", correct: false },
            { letter: "B", text: "Ele não tem trigger capaz de acordá-lo", correct: true },
            { letter: "C", text: "Ele recebe automaticamente a regra padrão de scaling HTTP", correct: false },
            { letter: "D", text: "Ele começa a fazer polling no Cosmos DB sem configuração", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Container Apps não cria node pools do AKS." },
            { correct: true, text: "Correta. Sem ingress e sem scaler, um app com zero réplicas não tem fonte de ativação." },
            { correct: false, text: "Incorreta. A regra HTTP padrão não ajuda com ingress desabilitado." },
            { correct: false, text: "Incorreta. Nenhuma fonte de dados é consultada sem regra configurada." }
        ],
        glossary: [
            "KEDA: Kubernetes Event-driven Autoscaling.",
            "minReplicas: número mínimo de réplicas mantidas.",
            "Ingress: exposição HTTP do Container App.",
            "Scaler: componente que lê uma fonte de eventos para escalar.",
            "Scale to zero: redução para zero réplicas quando ocioso."
        ],
        generalExplanation: [
            "Com ingress desabilitado e sem regra de scaling, um Container App em zero réplicas não tem gatilho para acordar.",
            "Isso pode deixar o processamento em background parado indefinidamente.",
            "Referência oficial: Set scaling rules in Azure Container Apps — https://learn.microsoft.com/en-us/azure/container-apps/scale-app (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Configure um scaler de fila ou cron para reativar workloads em background.",
            "Evite `minReplicas: 0` em workers sem gatilho de ativação."
        ]
    },
    {
        id: 33,
        title: "SecretClient para obter segredos do Key Vault",
        domain: "S1.1 | Secure Key Vault secrets, including rotation and retr",
        prompt: "Um serviço Python precisa recuperar o valor mais recente do segredo `ModelApiKey` de um vault. Qual cliente deve criar após obter uma credencial?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`RedisVectorClient`", correct: false },
            { letter: "B", text: "`SecretClient`", correct: true },
            { letter: "C", text: "`CosmosClient`", correct: false },
            { letter: "D", text: "`ServiceBusSender`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Não é o cliente documentado do Key Vault." },
            { correct: true, text: "Correta. `azure-keyvault-secrets` fornece o `SecretClient` para operações com segredos." },
            { correct: false, text: "Incorreta. `CosmosClient` acessa o Cosmos DB." },
            { correct: false, text: "Incorreta. `ServiceBusSender` publica mensagens." }
        ],
        glossary: [
            "SecretClient: cliente do SDK para operações com segredos no Key Vault.",
            "Key Vault: serviço de cofre de segredos da Azure.",
            "Credencial: objeto de autenticação usado pelo SDK.",
            "CosmosClient: cliente do Cosmos DB.",
            "ServiceBusSender: cliente de envio do Service Bus."
        ],
        generalExplanation: [
            "O pacote `azure-keyvault-secrets` fornece o `SecretClient` para ler, criar e gerenciar segredos.",
            "Após obter uma credencial como `DefaultAzureCredential`, instancie o `SecretClient` com a URL do vault.",
            "Referência oficial: Azure Key Vault secrets Python quickstart — https://learn.microsoft.com/en-us/azure/key-vault/secrets/quick-create-python (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use `SecretClient` com `DefaultAzureCredential` para evitar segredos no código.",
            "Prefira ler segredos por nome para obter a versão atual após rotações."
        ]
    },
    {
        id: 34,
        title: "Rotação precisa atualizar o sistema dependente",
        domain: "S1.1 | Secure Key Vault secrets, including rotation and retr",
        prompt: "Uma função cria uma nova versão de segredo no Key Vault, mas não atualiza a conta de banco de dados que valida a credencial. Qual é o resultado provável?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "A versão antiga é sempre excluída imediatamente", correct: false },
            { letter: "B", text: "O Key Vault altera automaticamente toda conta externa", correct: false },
            { letter: "C", text: "O banco converte o segredo em managed identity", correct: false },
            { letter: "D", text: "Consumidores recuperam um valor que o sistema downstream não aceita", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Criar uma nova versão preserva as versões anteriores." },
            { correct: false, text: "Incorreta. O Key Vault não reescreve credenciais arbitrárias downstream." },
            { correct: false, text: "Incorreta. Rotação de segredo não converte modelos de autenticação." },
            { correct: true, text: "Correta. A rotação deve atualizar tanto o cofre quanto a credencial no sistema dependente." }
        ],
        glossary: [
            "Rotação: troca periódica de credenciais.",
            "Segredo: valor sensível armazenado no Key Vault.",
            "Downstream: sistema que consome a credencial.",
            "Versão: instância numerada de um segredo.",
            "Managed identity: identidade gerenciada pelo Entra ID."
        ],
        generalExplanation: [
            "Rotacionar apenas no Key Vault não basta se o sistema que valida a credencial não for atualizado.",
            "É preciso atualizar a credencial no sistema dependente para evitar rejeições.",
            "Referência oficial: Automate secret rotation in Key Vault — https://learn.microsoft.com/en-us/azure/key-vault/secrets/tutorial-rotation (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Automatize a rotação em duas fases: atualizar no downstream e depois no Key Vault.",
            "Monitore falhas de autenticação após rotações para detectar descompassos."
        ]
    },
    {
        id: 35,
        title: "Application settings injetam variáveis no container",
        domain: "C1.3 | Deploy containers to Azure App Service and supply env",
        prompt: "A Orchid Ledger executa um container Linux customizado no App Service. A aplicação lê `MODEL_ENDPOINT` do ambiente do processo. Onde a equipe deve definir o valor?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Em um namespace do Kubernetes", correct: false },
            { letter: "B", text: "Em uma tag de repositório do ACR", correct: false },
            { letter: "C", text: "Em uma regra de subscription do Service Bus", correct: false },
            { letter: "D", text: "Nas application settings do App Service", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. A carga está no App Service, não no AKS." },
            { correct: false, text: "Incorreta. Tags identificam imagens e não configuram o processo em execução." },
            { correct: false, text: "Incorreta. Regras de subscription filtram mensagens do Service Bus." },
            { correct: true, text: "Correta. O App Service injeta application settings como variáveis de ambiente na inicialização do container." }
        ],
        glossary: [
            "Application setting: par chave-valor injetado como variável de ambiente.",
            "Container customizado: imagem fornecida pela equipe.",
            "Namespace: agrupamento lógico no Kubernetes.",
            "Subscription rule: filtro de mensagens no Service Bus.",
            "Variável de ambiente: valor disponível ao processo em execução."
        ],
        generalExplanation: [
            "O App Service injeta application settings como variáveis de ambiente no container em execução.",
            "Definir `MODEL_ENDPOINT` nas settings garante que o processo a leia corretamente.",
            "Referência oficial: Configure an App Service app — https://learn.microsoft.com/en-us/azure/app-service/configure-common (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Separe settings por slot para validar valores antes de trocar para produção.",
            "Use Key Vault references para valores sensíveis em application settings."
        ]
    },
    {
        id: 36,
        title: "ContainerAppConsoleLogs_CL para stderr",
        domain: "S2.2 | Write KQL queries to analyze logs and metrics",
        prompt: "Qual tabela KQL é o ponto de partida correto para exceções escritas por um Container App em stderr?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`ContainerAppSystemLogs_CL`", correct: false },
            { letter: "B", text: "`AcrManifestLogs_CL`", correct: false },
            { letter: "C", text: "`ConfigurationData_CL`", correct: false },
            { letter: "D", text: "`ContainerAppConsoleLogs_CL`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Logs de sistema contêm eventos de plataforma." },
            { correct: false, text: "Incorreta. Não é a tabela documentada para stderr de app." },
            { correct: false, text: "Incorreta. Não é a tabela documentada de logs de aplicação do Container Apps." },
            { correct: true, text: "Correta. Logs de console contêm stdout e stderr da aplicação." }
        ],
        glossary: [
            "stderr: fluxo padrão de erros de um processo.",
            "stdout: fluxo padrão de saída de um processo.",
            "KQL: Kusto Query Language.",
            "Container App: workload serverless de containers da Azure.",
            "Tabela de logs: destino estruturado de telemetria no Log Analytics."
        ],
        generalExplanation: [
            "Em Container Apps, a saída padrão e de erro da aplicação vai para os logs de console.",
            "A tabela `ContainerAppConsoleLogs_CL` é o ponto de partida para analisar exceções de aplicação.",
            "Referência oficial: Log monitoring in Azure Container Apps — https://learn.microsoft.com/en-us/azure/container-apps/log-monitoring (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Padronize logs em JSON para facilitar consultas por campos específicos.",
            "Crie alertas sobre contagens de ERROR em `ContainerAppConsoleLogs_CL`."
        ]
    },
    {
        id: 37,
        title: "Paralelismo limitado pelo número de leases",
        domain: "D1.4 | Implement a Cosmos DB change feed processor",
        prompt: "Um deploy de change feed tem quatro leases atuais e oito instâncias de worker saudáveis com o mesmo prefixo de lease. Qual é o resultado provável?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "O container de origem cria quatro partições físicas adicionais imediatamente", correct: false },
            { letter: "B", text: "O prefixo de lease desabilita o load balancing", correct: false },
            { letter: "C", text: "Todas as oito instâncias processam cada alteração", correct: false },
            { letter: "D", text: "No máximo quatro instâncias possuem um lease ativo", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Adicionar workers não força a criação de partições físicas." },
            { correct: false, text: "Incorreta. Um prefixo compartilhado identifica membros do mesmo deployment do processor." },
            { correct: false, text: "Incorreta. Leases distribuem a propriedade em vez de transmitir todas as alterações." },
            { correct: true, text: "Correta. O paralelismo útil é limitado pelos leases disponíveis; instâncias extras podem ficar ociosas." }
        ],
        glossary: [
            "Change feed: fluxo de alterações de um container do Cosmos DB.",
            "Lease: registro que atribui uma faixa do feed a um worker.",
            "Lease prefix: prefixo que identifica membros de um deployment.",
            "Feed range: faixa do feed atribuída a um lease.",
            "Worker: instância do processor que consome alterações."
        ],
        generalExplanation: [
            "No change feed processor, o paralelismo é limitado pelo número de leases disponíveis.",
            "Com quatro leases e oito workers, no máximo quatro instâncias processam alterações; as demais ficam ociosas.",
            "Referência oficial: Change feed processor in Azure Cosmos DB — https://learn.microsoft.com/en-us/azure/cosmos-db/change-feed-processor (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Dimensione o número de leases conforme a carga e o número de partições físicas.",
            "Monitore leases ociosos para ajustar o número de workers."
        ]
    },
    {
        id: 38,
        title: "AzureAppConfigurationClient com DefaultAzureCredential",
        domain: "S1.2 | Store and retrieve application configuration with Azu",
        prompt: "Um app Python deve autenticar em um endpoint do App Configuration com Microsoft Entra ID. Qual padrão de construtor é apropriado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`CosmosClient(endpoint, credential=None)`", correct: false },
            { letter: "B", text: "`Redis.from_url(endpoint, anonymous=True)`", correct: false },
            { letter: "C", text: "`SecretClient(vault_url=endpoint, credential=None)`", correct: false },
            { letter: "D", text: "`AzureAppConfigurationClient(base_url=endpoint, credential=DefaultAzureCredential())`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. `CosmosClient` é do Cosmos DB e ainda exige autenticação válida." },
            { correct: false, text: "Incorreta. Acesso anônimo ao Redis não é o padrão do SDK do App Configuration." },
            { correct: false, text: "Incorreta. `SecretClient` é do Key Vault." },
            { correct: true, text: "Correta. O cliente do App Configuration aceita o endpoint do store e uma credencial de token." }
        ],
        glossary: [
            "AzureAppConfigurationClient: cliente do SDK do App Configuration.",
            "DefaultAzureCredential: cadeia de credenciais do SDK.",
            "base_url: endpoint do store do App Configuration.",
            "Token credential: credencial baseada em token do Entra ID.",
            "Endpoint: URL de acesso ao serviço."
        ],
        generalExplanation: [
            "O cliente `AzureAppConfigurationClient` recebe o endpoint do store e uma credencial de token.",
            "Usar `DefaultAzureCredential` permite autenticação via Entra ID em ambientes distintos.",
            "Referência oficial: Azure App Configuration Python quickstart — https://learn.microsoft.com/en-us/azure/azure-app-configuration/quickstart-python (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Atribua a role App Configuration Data Reader à identidade do app.",
            "Evite connection strings em código quando Entra ID estiver disponível."
        ]
    },
    {
        id: 39,
        title: "get_configuration_setting recupera por chave",
        domain: "S1.2 | Store and retrieve application configuration with Azu",
        prompt: "Qual método de cliente Python recupera a chave `TestApp:Settings:Message`?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`read_item(id=\"TestApp:Settings:Message\")`", correct: false },
            { letter: "B", text: "`get_secret(\"TestApp:Settings:Message\")`", correct: false },
            { letter: "C", text: "`get_configuration_setting(key=\"TestApp:Settings:Message\")`", correct: true },
            { letter: "D", text: "`complete_message(\"TestApp:Settings:Message\")`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. `read_item` é operação do Cosmos DB." },
            { correct: false, text: "Incorreta. `get_secret` é operação do Key Vault." },
            { correct: true, text: "Correta. O cliente do App Configuration recupera uma setting por chave com `get_configuration_setting`." },
            { correct: false, text: "Incorreta. `complete_message` finaliza mensagens do Service Bus." }
        ],
        glossary: [
            "get_configuration_setting: método do cliente do App Configuration.",
            "Chave: identificador de uma setting.",
            "read_item: operação de leitura do Cosmos DB.",
            "get_secret: operação de leitura do Key Vault.",
            "complete_message: operação que finaliza mensagem do Service Bus."
        ],
        generalExplanation: [
            "O cliente do App Configuration recupera settings por chave com `get_configuration_setting`.",
            "Esse método retorna o valor e metadados da setting solicitada.",
            "Referência oficial: Azure App Configuration Python quickstart — https://learn.microsoft.com/en-us/azure/azure-app-configuration/quickstart-python (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use labels para separar valores por ambiente com a mesma chave.",
            "Cacheie settings lidas com frequência para reduzir chamadas ao serviço."
        ]
    },
    {
        id: 40,
        title: "SecretNearExpiry via Event Grid dispara rotação",
        domain: "S1.1 | Secure Key Vault secrets, including rotation and retr",
        prompt: "Uma organização quer que uma função inicie quando uma credencial armazenada se aproximar da expiração. Qual caminho orientado a eventos segue a orientação da Microsoft?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Evento `SecretNearExpiry` do Key Vault via Event Grid para uma Azure Function", correct: true },
            { letter: "B", text: "Expiração de chave do Redis diretamente para ACR Tasks", correct: false },
            { letter: "C", text: "Um point read no Cosmos para uma DLQ do Service Bus", correct: false },
            { letter: "D", text: "Falha de readiness no AKS para pgvector", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. O Key Vault pode emitir eventos de proximidade de expiração ao Event Grid, que dispara lógica de rotação." },
            { correct: false, text: "Incorreta. Expiração no Redis não tem relação com rotação no Key Vault." },
            { correct: false, text: "Incorreta. Uma leitura de banco não sinaliza expiração de segredo." },
            { correct: false, text: "Incorreta. Readiness de pod e indexação vetorial não têm relação." }
        ],
        glossary: [
            "SecretNearExpiry: evento emitido quando um segredo se aproxima da expiração.",
            "Event Grid: serviço de roteamento de eventos.",
            "Azure Function: serviço serverless que pode reagir a eventos.",
            "Rotação: troca periódica de credenciais.",
            "Key Vault: cofre de segredos da Azure."
        ],
        generalExplanation: [
            "O Key Vault emite eventos como `SecretNearExpiry` ao Event Grid.",
            "Uma Azure Function inscrita nesse evento pode disparar a lógica de rotação automaticamente.",
            "Referência oficial: Automate secret rotation in Key Vault — https://learn.microsoft.com/en-us/azure/key-vault/secrets/tutorial-rotation (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Inscreva uma função no evento `SecretNearExpiry` para rotação proativa.",
            "Combine com alertas para monitorar falhas no fluxo de rotação."
        ]
    },
    {
        id: 41,
        title: "az acr build constrói na Azure sem Docker local",
        domain: "C1.1 | Build, store, version, and manage container images by",
        prompt: "A Northstar Robotics tem um Dockerfile no diretório atual. A equipe deve construir a imagem na Azure sem rodar um daemon Docker local e enviá-la ao registry `northstaracr` com a tag `scorer:1.4`. Qual comando deve usar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`az acr build --registry northstaracr --image scorer:1.4 .`", correct: true },
            { letter: "B", text: "`kubectl apply -f Dockerfile`", correct: false },
            { letter: "C", text: "`docker build -t northstaracr/scorer:1.4 .`", correct: false },
            { letter: "D", text: "`az containerapp up --image scorer:1.4`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. ACR quick tasks constroem na Azure e enviam o resultado ao registry nomeado." },
            { correct: false, text: "Incorreta. `kubectl` aplica manifests do Kubernetes, não Dockerfiles." },
            { correct: false, text: "Incorreta. Isso constrói localmente e não envia ao ACR por si só." },
            { correct: false, text: "Incorreta. Isso faz deploy de um Container App; não é o comando direto de build no ACR." }
        ],
        glossary: [
            "ACR quick task: build executado na Azure pelo ACR.",
            "Registry: repositório de imagens de container.",
            "Dockerfile: arquivo que define a construção de uma imagem.",
            "Daemon Docker: serviço local que executa builds.",
            "Tag: rótulo aplicado à imagem."
        ],
        generalExplanation: [
            "O comando `az acr build` executa o build na Azure e envia a imagem ao registry especificado.",
            "Isso dispensa um daemon Docker local e automatiza o push.",
            "Referência oficial: ACR Tasks overview — https://learn.microsoft.com/en-us/azure/container-registry/container-registry-tasks-overview (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use `az acr build` em pipelines sem agentes com Docker.",
            "Automatize builds com ACR Tasks para reduzir dependências locais."
        ]
    },
    {
        id: 42,
        title: "Operador <=> para distância de cosseno no pgvector",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RA",
        prompt: "Uma consulta pgvector deve ordenar linhas pela distância de cosseno a partir de um embedding de consulta. Qual operador pertence ao `ORDER BY`?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`<=>`", correct: true },
            { letter: "B", text: "O operador de igualdade (`=`)", correct: false },
            { letter: "C", text: "`<->`", correct: false },
            { letter: "D", text: "`@@`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. O pgvector usa `<=>` para distância de cosseno." },
            { correct: false, text: "Incorreta. Igualdade não ordena por similaridade." },
            { correct: false, text: "Incorreta. `<->` calcula distância L2." },
            { correct: false, text: "Incorreta. `@@` não é o operador documentado de distância de cosseno aqui." }
        ],
        glossary: [
            "Distância de cosseno: medida de dissimilaridade entre vetores.",
            "ORDER BY: cláusula SQL de ordenação.",
            "pgvector: extensão vetorial do PostgreSQL.",
            "Embedding: representação vetorial densa.",
            "L2: distância euclidiana."
        ],
        generalExplanation: [
            "O pgvector define operadores específicos para cada métrica de distância.",
            "Para distância de cosseno, o operador é `<=>`, usado no `ORDER BY`.",
            "Referência oficial: Use pgvector in Azure Database for PostgreSQL — https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-use-pgvector (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Crie o índice com `vector_cosine_ops` para acelerar buscas por cosseno.",
            "Padronize a métrica de distância entre indexação e consulta."
        ]
    },
    {
        id: 43,
        title: "Restart ou nova revisão aplica novo segredo",
        domain: "C2.1 | Deploy applications to Azure Container Apps and manag",
        prompt: "O valor de um segredo do Container Apps é atualizado, mas réplicas em execução ainda usam o valor anterior via referência de variável de ambiente. O que a equipe deve fazer em seguida?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Adicionar um índice composto no Cosmos DB", correct: false },
            { letter: "B", text: "Apenas retaggear o mesmo manifest do ACR", correct: false },
            { letter: "C", text: "Alterar um TTL do Event Grid", correct: false },
            { letter: "D", text: "Reiniciar a revisão afetada ou criar uma nova revisão", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Indexação do Cosmos não tem relação." },
            { correct: false, text: "Incorreta. Retaggear uma imagem não atualiza o segredo em execução." },
            { correct: false, text: "Incorreta. Settings de entrega do Event Grid não têm relação." },
            { correct: true, text: "Correta. Alterar um segredo app-scoped sozinho não reinicia réplicas; restart ou nova revisão aplica o valor." }
        ],
        glossary: [
            "Secret: valor sensível referenciado por variável de ambiente.",
            "Revision: instância imutável do Container App.",
            "Restart: reinício das réplicas.",
            "App-scoped: escopo de configuração do app.",
            "Manifest: descrição de imagem e configuração."
        ],
        generalExplanation: [
            "Segredos referenciados por variável de ambiente só são aplicados a novas réplicas.",
            "É preciso reiniciar a revisão ou criar uma nova para adotar o valor atualizado.",
            "Referência oficial: Revisions in Azure Container Apps — https://learn.microsoft.com/en-us/azure/container-apps/revisions (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Automatize restart após rotação de segredos em pipelines.",
            "Prefira novas revisões para manter trilha de auditoria."
        ]
    },
    {
        id: 44,
        title: "Subject prefix filtra eventos do Blob",
        domain: "M1.2 | Implement event-driven workflows with Azure Event Gri",
        prompt: "Uma subscription do Event Grid deve receber eventos `BlobCreated` apenas para subjects sob `/blobServices/default/containers/incoming/`. Qual filtro é mais direto?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Uma cláusula `summarize` do KQL", correct: false },
            { letter: "B", text: "Um prefixo de tag do ACR", correct: false },
            { letter: "C", text: "`maxDeliveryCount` do Service Bus", correct: false },
            { letter: "D", text: "Subject começando com o caminho do container incoming", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. KQL analisa logs após a ingestão." },
            { correct: false, text: "Incorreta. Tags de imagem não filtram o Event Grid." },
            { correct: false, text: "Incorreta. Delivery count é setting do Service Bus." },
            { correct: true, text: "Correta. Filtro por prefixo de subject restringe eventos ao caminho desejado." }
        ],
        glossary: [
            "Event Grid: serviço de roteamento de eventos da Azure.",
            "Subject: campo do evento que identifica o recurso de origem.",
            "Subject prefix filter: filtro por prefixo do subject.",
            "BlobCreated: evento emitido quando um blob é criado.",
            "Subscription: inscrição que recebe eventos filtrados."
        ],
        generalExplanation: [
            "O Event Grid permite filtrar eventos por prefixo ou sufixo de subject.",
            "Para restringir a eventos de um container específico, use subject começando com o caminho do container.",
            "Referência oficial: Filter events for Event Grid — https://learn.microsoft.com/en-us/azure/event-grid/how-to-filter-events (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Combine prefixo de subject com tipo de evento para filtros precisos.",
            "Use filtros para reduzir custo e ruído em subscribers."
        ]
    },
    {
        id: 45,
        title: "KQL com has e bin de 5 minutos",
        domain: "S2.2 | Write KQL queries to analyze logs and metrics",
        prompt: "Um ambiente do Azure Container Apps usa logging resource-specific do Azure Monitor. A equipe precisa de entradas de console contendo `ERROR` como termo inteiro, agrupadas em buckets de cinco minutos. Qual consulta KQL atende ao requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`ContainerAppSystemLogs | where Log has \"ERROR\" | summarize Errors=count() by bin(TimeGenerated, 5m)`", correct: false },
            { letter: "B", text: "`ContainerAppConsoleLogs | where Log has \"ERROR\" | summarize Errors=count() by bin(TimeGenerated, 1m)`", correct: false },
            { letter: "C", text: "`ContainerAppConsoleLogs | where Log contains \"ERROR\" | summarize Errors=count() by bin(TimeGenerated, 5m)`", correct: false },
            { letter: "D", text: "`ContainerAppConsoleLogs | where Log has \"ERROR\" | summarize Errors=count() by bin(TimeGenerated, 5m)`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. A tabela de sistema registra eventos de plataforma, não saída de console da aplicação." },
            { correct: false, text: "Incorreta. A consulta usa a tabela e o termo corretos, mas o bucket de tempo errado." },
            { correct: false, text: "Incorreta. `contains` permite substrings além de termos inteiros." },
            { correct: true, text: "Correta. Seleciona a tabela console resource-specific, usa term match e agrupa o timestamp em cinco minutos." }
        ],
        glossary: [
            "has: operador KQL que casa termos inteiros.",
            "contains: operador KQL que casa substrings.",
            "bin: função KQL que agrupa timestamps em buckets.",
            "Resource-specific logs: modo de logging do Azure Monitor por recurso.",
            "TimeGenerated: coluna de timestamp do log."
        ],
        generalExplanation: [
            "Para logs de console em Container Apps, use `ContainerAppConsoleLogs`.",
            "`has` casa termos inteiros, e `bin(TimeGenerated, 5m)` agrupa em intervalos de cinco minutos.",
            "Referência oficial: https://learn.microsoft.com/en-us/azure/container-apps/migrate-logs-azure-monitor#change-the-logging-destination"
        ],
        realWorld: [
            "Prefira `has` a `contains` para reduzir falsos positivos em buscas por termos.",
            "Use `bin` com granularidade alinhada ao painel de monitoramento."
        ]
    },
    {
        id: 46,
        title: "Source-code commit trigger do ACR Tasks",
        domain: "C1.2 | Build and run images by using Azure Container Registr",
        prompt: "A Pine Arc quer uma imagem reconstruída sempre que código for commitado em seu repositório Git. Qual recurso do ACR Tasks a equipe deve configurar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um subject suffix filter do Event Grid", correct: false },
            { letter: "B", text: "Um source-code commit trigger", correct: true },
            { letter: "C", text: "Um traffic label do Container Apps", correct: false },
            { letter: "D", text: "Um readiness probe do Kubernetes", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Filtragem do Event Grid não configura build a partir de código-fonte." },
            { correct: true, text: "Correta. ACR Tasks suporta builds disparados por commits no código-fonte." },
            { correct: false, text: "Incorreta. Traffic labels roteiam para revisões do Container Apps." },
            { correct: false, text: "Incorreta. Readiness probes controlam prontidão de pod, não builds de imagem." }
        ],
        glossary: [
            "ACR Tasks: recurso de builds e execuções automatizadas no ACR.",
            "Commit trigger: gatilho que dispara build ao detectar commit.",
            "Git repository: repositório de código versionado.",
            "Readiness probe: verificação de prontidão de pod.",
            "Traffic label: rótulo de roteamento de tráfego."
        ],
        generalExplanation: [
            "O ACR Tasks oferece triggers baseados em commits de código-fonte.",
            "Ao configurar o source-code commit trigger, um novo commit dispara o build da imagem automaticamente.",
            "Referência oficial: ACR Tasks overview — https://learn.microsoft.com/en-us/azure/container-registry/container-registry-tasks-overview (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Configure o trigger no repositório principal para builds contínuos.",
            "Combine com testes automatizados para bloquear imagens defeituosas."
        ]
    },
    {
        id: 47,
        title: "bin(TimeGenerated, 5m) agrupa em intervalos",
        domain: "S2.2 | Write KQL queries to analyze logs and metrics",
        prompt: "Um gráfico precisa do número de falhas em intervalos de cinco minutos. Qual expressão de agrupamento deve ser usada com `summarize`?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`project TimeGenerated`", correct: false },
            { letter: "B", text: "`bin(TimeGenerated, 5m)`", correct: true },
            { letter: "C", text: "`distinct 5m`", correct: false },
            { letter: "D", text: "`TimeGenerated == 5m`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. `project` seleciona a coluna bruta de timestamp." },
            { correct: true, text: "Correta. `bin` agrupa timestamps em buckets regulares de cinco minutos." },
            { correct: false, text: "Incorreta. `distinct` não define intervalos de tempo dessa forma." },
            { correct: false, text: "Incorreta. Isso não agrupa timestamps." }
        ],
        glossary: [
            "summarize: operador KQL de agregação.",
            "bin: função que arredonda valores para buckets.",
            "TimeGenerated: coluna de timestamp.",
            "project: operador que seleciona colunas.",
            "distinct: operador que retorna valores únicos."
        ],
        generalExplanation: [
            "A função `bin(TimeGenerated, 5m)` agrupa timestamps em intervalos regulares de cinco minutos.",
            "Usada com `summarize`, permite contar falhas por bucket de tempo.",
            "Referência oficial: Get started with Azure Monitor log queries — https://learn.microsoft.com/en-us/azure/azure-monitor/logs/get-started-queries (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use `bin` com granularidade alinhada ao painel para evitar distorções visuais.",
            "Combine `bin` com `count()` para séries temporais de erros."
        ]
    },
    {
        id: 48,
        title: "Multi-step ACR task em YAML",
        domain: "C1.2 | Build and run images by using Azure Container Registr",
        prompt: "A Solstice Maps precisa de uma tarefa de nuvem que construa uma imagem, execute seus testes e só publique se os testes passarem. Qual artefato deve definir o workflow?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um objeto Service do Kubernetes", correct: false },
            { letter: "B", text: "Um índice vetorial do Redis", correct: false },
            { letter: "C", text: "Um arquivo YAML de multi-step ACR task", correct: true },
            { letter: "D", text: "Um workbook KQL", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um Service expõe acesso de rede a pods." },
            { correct: false, text: "Incorreta. Um índice vetorial suporta busca por similaridade." },
            { correct: true, text: "Correta. Multi-step ACR Tasks usam YAML para compor build, teste e outras etapas de container." },
            { correct: false, text: "Incorreta. KQL analisa telemetria." }
        ],
        glossary: [
            "Multi-step task: tarefa do ACR com várias etapas em YAML.",
            "Workflow: sequência de etapas automatizadas.",
            "Build: etapa de construção de imagem.",
            "Publish: etapa de envio da imagem ao registry.",
            "KQL workbook: painel de consultas KQL."
        ],
        generalExplanation: [
            "Multi-step ACR Tasks definem etapas como build, teste e push em um arquivo YAML.",
            "Isso permite publicar a imagem apenas se os testes passarem.",
            "Referência oficial: ACR Tasks overview — https://learn.microsoft.com/en-us/azure/container-registry/container-registry-tasks-overview (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use multi-step tasks para gates de qualidade antes do push.",
            "Versione o YAML da task junto ao código da aplicação."
        ]
    },
    {
        id: 49,
        title: "HNSW para velocidade e recall com maior custo",
        domain: "D2.3 | Optimize pgvector indexes for latency and compute",
        prompt: "Uma aplicação prioriza velocidade de consulta e recall e pode arcar com maior tempo de build e memória do índice. Qual índice pgvector é a escolha inicial mais forte?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Uma B-tree na coluna vetorial", correct: false },
            { letter: "B", text: "Nenhum índice em todos os tamanhos de dados", correct: false },
            { letter: "C", text: "HNSW", correct: true },
            { letter: "D", text: "IVFFlat", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Uma B-tree não fornece busca por vizinhos vetoriais." },
            { correct: false, text: "Incorreta. Cargas grandes de busca aproximada podem se beneficiar de índices ANN." },
            { correct: true, text: "Correta. HNSW geralmente oferece melhor tradeoff velocidade/recall a maior custo de build e memória." },
            { correct: false, text: "Incorreta. IVFFlat constrói mais rápido e usa menos memória, mas costuma trocar desempenho/recall." }
        ],
        glossary: [
            "HNSW: índice ANN baseado em grafos hierárquicos.",
            "IVFFlat: índice ANN com listas invertidas.",
            "ANN: approximate nearest neighbor.",
            "Recall: proporção de vizinhos relevantes recuperados.",
            "B-tree: índice para predicados escalares."
        ],
        generalExplanation: [
            "HNSW costuma oferecer melhor relação velocidade/recall em buscas vetoriais.",
            "O custo maior fica no tempo de build e no uso de memória.",
            "Referência oficial: Optimize pgvector performance — https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-optimize-performance-pgvector (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use HNSW quando latência e recall forem prioritários e houver memória disponível.",
            "Avalie IVFFlat quando o custo de build e memória for restritivo."
        ]
    },
    {
        id: 50,
        title: "targetPort deve casar com a porta do pod",
        domain: "C2.4 | Monitor and troubleshoot AKS and Container Apps",
        prompt: "Um Service no AKS descobre endpoints saudáveis dos pods, mas conexões ao Service expiram. O container escuta na porta 8080, enquanto o `targetPort` do Service é 80. Qual é a correção mais direta?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Alterar `targetPort` para 8080", correct: true },
            { letter: "B", text: "Definir `maxDeliveryCount` para 8080", correct: false },
            { letter: "C", text: "Alterar o selector do Service", correct: false },
            { letter: "D", text: "Habilitar pull anônimo no ACR", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. `targetPort` deve rotear para a porta em que o pod aceita tráfego." },
            { correct: false, text: "Incorreta. Delivery count do Service Bus não tem relação." },
            { correct: false, text: "Incorreta. Endpoints já existem, então o selector está funcionando." },
            { correct: false, text: "Incorreta. Acesso de pull à imagem não corrige roteamento de porta em runtime." }
        ],
        glossary: [
            "targetPort: porta no pod para a qual o Service encaminha tráfego.",
            "port: porta exposta pelo Service.",
            "Endpoints: pods saudáveis associados ao Service.",
            "Selector: seletor de labels do Service.",
            "Pod: menor unidade executável no Kubernetes."
        ],
        generalExplanation: [
            "O `targetPort` do Service deve corresponder à porta em que o container escuta.",
            "Com o container em 8080 e `targetPort` em 80, as conexões falham por timeout.",
            "Referência oficial: Troubleshoot connectivity issues in AKS — https://learn.microsoft.com/en-us/troubleshoot/azure/azure-kubernetes/connectivity/connection-issues-application-hosted-aks-cluster (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Padronize portas entre container e Service em charts Helm.",
            "Use `kubectl port-forward` para validar a porta do pod antes de ajustar o Service."
        ]
    },
    {
        id: 51,
        title: "DiskANN como índice ANN escalável no PostgreSQL",
        domain: "D2.2 | Model PostgreSQL schemas and choose data types and in",
        prompt: "Uma carga vetorial grande no Azure Database for PostgreSQL Flexible Server precisa de um índice aproximado com alto recall, baixa latência de consulta e desempenho eficiente em escala. Qual tipo de índice atualmente documentado a equipe deve avaliar ao lado de IVFFlat e HNSW?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "DiskANN", correct: true },
            { letter: "B", text: "BRIN", correct: false },
            { letter: "C", text: "B-tree", correct: false },
            { letter: "D", text: "GiST", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. A Microsoft documenta DiskANN como índice ANN escalável com alto recall, alto QPS e baixa latência." },
            { correct: false, text: "Incorreta. BRIN resume intervalos de blocos ordenados e não é a escolha ANN documentada." },
            { correct: false, text: "Incorreta. B-tree serve predicados escalares convencionais, não indexação vetorial aproximada." },
            { correct: false, text: "Incorreta. GiST não é um dos três tipos de índice vetorial listados na página de performance do pgvector." }
        ],
        glossary: [
            "DiskANN: índice ANN baseado em disco para grandes volumes.",
            "BRIN: índice de blocos para dados ordenados.",
            "GiST: índice generalizado para tipos de dados complexos.",
            "QPS: queries por segundo.",
            "ANN: approximate nearest neighbor."
        ],
        generalExplanation: [
            "Índices vetoriais HNSW e IVFFlat padrão documentam no máximo 2.000 dimensões.",
            "Para cargas grandes com alto recall e baixa latência, o DiskANN é a alternativa documentada.",
            "Referência oficial: Optimize pgvector performance — https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-optimize-performance-pgvector (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Avalie DiskANN quando o volume vetorial crescer além do que HNSW comporta com boa latência.",
            "Compare recall e QPS entre DiskANN, HNSW e IVFFlat com dados reais."
        ]
    },
    {
        id: 52,
        title: "Event Grid para no primeiro limite atingido",
        domain: "M1.2 | Implement event-driven workflows with Azure Event Gri",
        prompt: "Uma subscription do Event Grid tem máximo de 30 tentativas e TTL de evento de 60 minutos. Um evento ainda falha quando o TTL expira após oito tentativas. O que acontece?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "As tentativas param porque o primeiro limite atingido encerra a entrega", correct: true },
            { letter: "B", text: "O TTL é reiniciado a cada tentativa", correct: false },
            { letter: "C", text: "As tentativas continuam até exatamente 30 tentativas", correct: false },
            { letter: "D", text: "O evento se torna uma sessão do Service Bus", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. O Event Grid para quando o limite de tentativas ou o TTL é atingido primeiro." },
            { correct: false, text: "Incorreta. O TTL não é reiniciado por tentativa." },
            { correct: false, text: "Incorreta. O teto de tentativas não é obrigatório se o TTL for atingido antes." },
            { correct: false, text: "Incorreta. Configuração de retry não altera o tipo do evento." }
        ],
        glossary: [
            "TTL: time-to-live do evento na fila de entrega.",
            "Retry: nova tentativa de entrega após falha.",
            "Subscription: inscrição que recebe eventos.",
            "Delivery: tentativa de entregar o evento ao destino.",
            "Service Bus session: agrupamento ordenado de mensagens."
        ],
        generalExplanation: [
            "O Event Grid interrompe tentativas quando o limite de retries ou o TTL do evento é atingido, o que ocorrer primeiro.",
            "Por isso, um TTL curto pode encerrar a entrega antes do teto de tentativas.",
            "Referência oficial: Event Grid delivery and retry — https://learn.microsoft.com/en-us/azure/event-grid/delivery-and-retry (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Ajuste TTL e máximo de tentativas conforme a criticidade do evento.",
            "Configure dead-letter para preservar eventos que falharam após retries."
        ]
    },
    {
        id: 53,
        title: "Diagnóstico inside-out no AKS",
        domain: "C2.4 | Monitor and troubleshoot AKS and Container Apps",
        prompt: "Clientes externos não conseguem alcançar uma API no AKS. Qual sequência de diagnóstico é mais eficiente?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Reconstruir a imagem antes de examinar o cluster", correct: false },
            { letter: "B", text: "Excluir e recriar o cluster imediatamente", correct: false },
            { letter: "C", text: "Aumentar as RUs do Cosmos DB e tentar novamente", correct: false },
            { letter: "D", text: "Verificar status/logs do pod, depois IP do pod, ClusterIP e, por fim, alcançabilidade do LoadBalancer", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Reconstruir a imagem é prematuro sem evidência de problema de imagem." },
            { correct: false, text: "Incorreta. Recriar o cluster é destrutivo e pula o diagnóstico." },
            { correct: false, text: "Incorreta. Throughput do Cosmos não explica alcançabilidade de rede." },
            { correct: true, text: "Correta. Verificações inside-out isolam camadas de aplicação, pod, service e roteamento externo progressivamente." }
        ],
        glossary: [
            "Pod IP: endereço IP do pod.",
            "ClusterIP: IP virtual interno do Service.",
            "LoadBalancer: tipo de Service que expõe IP público.",
            "Inside-out: abordagem que começa na camada interna e avança para a externa.",
            "Endpoint: destino de rede de um serviço."
        ],
        generalExplanation: [
            "Diagnósticos inside-out isolam progressivamente aplicação, pod, service e roteamento externo.",
            "Isso evita ações destrutivas prematuras e identifica a camada com falha.",
            "Referência oficial: Troubleshoot connectivity issues in AKS — https://learn.microsoft.com/en-us/troubleshoot/azure/azure-kubernetes/connectivity/connection-issues-application-hosted-aks-cluster (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use `kubectl logs` e `kubectl describe` antes de mudanças maiores.",
            "Valide ClusterIP e LoadBalancer separadamente para isolar a camada com falha."
        ]
    },
    {
        id: 54,
        title: "DiskANN para 3.072 dimensões no Cosmos DB",
        domain: "D1.3 | Store embeddings and execute vector similarity search",
        prompt: "Uma coleção vetorial grande precisa de busca aproximada por similaridade com baixa latência e consumo de RU em 3.072 dimensões. Qual índice vetorial do Cosmos DB é projetado para esse padrão?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um índice escalar composto", correct: false },
            { letter: "B", text: "Um índice de lease do change feed", correct: false },
            { letter: "C", text: "`flat`", correct: false },
            { letter: "D", text: "DiskANN", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Índices compostos otimizam padrões de consulta escalar." },
            { correct: false, text: "Incorreta. Containers de lease coordenam o processamento do change feed." },
            { correct: false, text: "Incorreta. `flat` é exato e limitado a dimensões menores." },
            { correct: true, text: "Correta. DiskANN é o índice vetorial aproximado para cargas grandes e eficientes, até 4.096 dimensões." }
        ],
        glossary: [
            "DiskANN: índice vetorial aproximado do Cosmos DB para grandes volumes.",
            "RU: Request Unit, unidade de custo do Cosmos DB.",
            "Dimensão: tamanho do vetor de embedding.",
            "Índice composto: índice escalar para múltiplos campos.",
            "Change feed lease: registro de coordenação do change feed."
        ],
        generalExplanation: [
            "O DiskANN é o índice vetorial aproximado do Cosmos DB indicado para grandes coleções e baixa latência.",
            "Ele suporta embeddings de até 4.096 dimensões, cobrindo o caso de 3.072.",
            "Referência oficial: Indexing policies in Azure Cosmos DB — https://learn.microsoft.com/en-us/azure/cosmos-db/index-policy (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use DiskANN quando o volume crescer e a busca exata ficar custosa.",
            "Monitore RUs por consulta vetorial para ajustar o índice."
        ]
    },
    {
        id: 55,
        title: "Queue para competing consumers",
        domain: "M1.1 | Queue and process back-end operations with Azure Serv",
        prompt: "A Vale Works envia cada job de processamento de documento para uma entidade do Service Bus. Vários workers competem, mas cada job deve ser tratado por apenas um worker. Qual entidade se encaixa?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Uma queue", correct: true },
            { letter: "B", text: "Um domain do Event Grid", correct: false },
            { letter: "C", text: "Um store do App Configuration", correct: false },
            { letter: "D", text: "Um topic com uma subscription por worker", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Uma queue suporta entrega ponto a ponto com competing consumers." },
            { correct: false, text: "Incorreta. O Event Grid roteia eventos, não implementa esse padrão de fila de trabalho." },
            { correct: false, text: "Incorreta. O App Configuration armazena settings." },
            { correct: false, text: "Incorreta. Subscriptions separadas em um topic copiariam cada mensagem para cada subscription." }
        ],
        glossary: [
            "Queue: entidade ponto a ponto do Service Bus.",
            "Competing consumers: múltiplos consumidores disputando mensagens da mesma fila.",
            "Topic: entidade pub/sub do Service Bus.",
            "Subscription: inscrição em um topic.",
            "Event Grid domain: agrupamento de tópicos de eventos."
        ],
        generalExplanation: [
            "Queues do Service Bus entregam cada mensagem a apenas um consumidor, mesmo com vários workers.",
            "Isso implementa o padrão de competing consumers para distribuição de trabalho.",
            "Referência oficial: Service Bus queues, topics, and subscriptions — https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-queues-topics-subscriptions (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use queues para distribuir jobs entre workers com escala horizontal.",
            "Ajuste o número de workers pela profundidade da fila."
        ]
    },
    {
        id: 56,
        title: "Dead-letter destination no Azure Storage",
        domain: "M1.2 | Implement event-driven workflows with Azure Event Gri",
        prompt: "Uma equipe precisa reter eventos falhos do Event Grid para inspeção posterior após esgotar as tentativas. O que ela deve configurar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um readiness probe do AKS", correct: false },
            { letter: "B", text: "Um índice FLAT do Redis", correct: false },
            { letter: "C", text: "Um dead-letter destination no Azure Storage", correct: true },
            { letter: "D", text: "Apenas as settings padrão da subscription", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Readiness probes monitoram pods." },
            { correct: false, text: "Incorreta. Um índice vetorial não retém eventos." },
            { correct: true, text: "Correta. O dead-lettering do Event Grid é opcional e usa um destino de storage configurado." },
            { correct: false, text: "Incorreta. Sem dead-lettering, eventos esgotados podem ser descartados." }
        ],
        glossary: [
            "Dead-letter destination: destino de armazenamento para eventos não entregues.",
            "Event Grid: serviço de roteamento de eventos.",
            "Storage account: conta de armazenamento da Azure.",
            "Retry: nova tentativa de entrega.",
            "Subscription: inscrição que recebe eventos."
        ],
        generalExplanation: [
            "O dead-lettering do Event Grid é opcional e precisa ser configurado com um destino no Azure Storage.",
            "Sem essa configuração, eventos que esgotam as tentativas podem ser descartados.",
            "Referência oficial: Event Grid delivery and retry — https://learn.microsoft.com/en-us/azure/event-grid/delivery-and-retry (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Configure dead-letter para auditoria e reprocessamento de eventos.",
            "Monitore o volume no dead-letter para detectar falhas sistêmicas."
        ]
    },
    {
        id: 57,
        title: "Complete remove a mensagem processada",
        domain: "M1.1 | Queue and process back-end operations with Azure Serv",
        prompt: "Um worker recebe uma mensagem em PeekLock, conclui a atualização do banco com sucesso e quer que a mensagem seja removida. O que ele deve fazer?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Deixar o lock expirar", correct: false },
            { letter: "B", text: "Abandonar a mensagem", correct: false },
            { letter: "C", text: "Enviar ao dead-letter", correct: false },
            { letter: "D", text: "Completar a mensagem", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. A expiração do lock também a torna disponível novamente." },
            { correct: false, text: "Incorreta. Abandonar libera a mensagem para reentrega." },
            { correct: false, text: "Incorreta. Dead-letter move uma mensagem que não deve ser reprocessada normalmente." },
            { correct: true, text: "Correta. Complete finaliza e remove uma mensagem travada processada com sucesso." }
        ],
        glossary: [
            "PeekLock: modo de recebimento com trava.",
            "Complete: finaliza e remove a mensagem.",
            "Abandon: libera a mensagem para reentrega.",
            "Dead-letter: subfila de mensagens não processáveis.",
            "Lock: trava temporária da mensagem."
        ],
        generalExplanation: [
            "Após processar a mensagem com sucesso, o worker deve chamar Complete para removê-la da fila.",
            "Isso evita reentrega e confirma o processamento.",
            "Referência oficial: Service Bus queues, topics, and subscriptions — https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-queues-topics-subscriptions (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Chame Complete somente após confirmar a persistência no banco.",
            "Trate falhas entre o commit e o Complete com idempotência."
        ]
    },
    {
        id: 58,
        title: "Continuation token do pull model por feed range",
        domain: "D1.4 | Implement a Cosmos DB change feed processor",
        prompt: "Um serviço Python usa o pull model do change feed do Cosmos DB for NoSQL. Após reiniciar, ele deve retomar um feed range a partir da última página processada com sucesso. O que deve persistir?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um lease mantido pelo change-feed processor embutido no SDK Python.", correct: false },
            { letter: "B", text: "A versão do índice vetorial da página.", correct: false },
            { letter: "C", text: "O continuation token do pull model para aquele feed range após o processamento bem-sucedido.", correct: true },
            { letter: "D", text: "O timestamp do último item atualizado antes do início do processamento.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. O change-feed processor embutido não está disponível no SDK Python." },
            { correct: false, text: "Incorreta. A versão do índice vetorial não identifica uma posição no feed." },
            { correct: true, text: "Correta. Persistir o token após o sucesso permite retomar; processe de forma idempotente em caso de replay." },
            { correct: false, text: "Incorreta. Um timestamp não é a posição opaca, e salvar antes do sucesso pode pular trabalho." }
        ],
        glossary: [
            "Pull model: modelo em que o cliente puxa alterações do change feed.",
            "Continuation token: marcador opaco de posição no feed.",
            "Feed range: faixa do feed atribuída a um consumidor.",
            "Idempotência: propriedade que permite reprocessar sem efeitos colaterais.",
            "Change feed: fluxo de alterações do container."
        ],
        generalExplanation: [
            "No pull model do change feed, o cliente gerencia o estado de continuação por feed range.",
            "O token deve ser salvo após o processamento bem-sucedido, com processamento idempotente.",
            "Referência oficial: https://learn.microsoft.com/en-us/azure/cosmos-db/change-feed-pull-model#work-with-the-pull-model"
        ],
        realWorld: [
            "Persista tokens em armazenamento durável por feed range.",
            "Projete handlers idempotentes para tolerar replays após falhas."
        ]
    },
    {
        id: 59,
        title: "DLQ não expira automaticamente",
        domain: "M1.1 | Queue and process back-end operations with Azure Serv",
        prompt: "A operação assume que mensagens no dead-letter vão expirar e desaparecer após o TTL da entidade. Por que essa suposição é insegura?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "A DLQ é armazenada no ACR", correct: false },
            { letter: "B", text: "A DLQ sempre encaminha para o Event Grid", correct: false },
            { letter: "C", text: "A dead-letter queue não limpa mensagens automaticamente e suas mensagens não observam o TTL", correct: true },
            { letter: "D", text: "A DLQ exclui mensagens imediatamente", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. A DLQ faz parte do Service Bus." },
            { correct: false, text: "Incorreta. Encaminhamento é configuração opcional, não comportamento automático do Event Grid." },
            { correct: true, text: "Correta. Mensagens na DLQ permanecem até serem explicitamente recebidas e completadas ou removidas." },
            { correct: false, text: "Incorreta. Dead-lettering preserva mensagens para diagnóstico." }
        ],
        glossary: [
            "DLQ: dead-letter queue do Service Bus.",
            "TTL: time-to-live de mensagens.",
            "Dead-lettering: movimentação de mensagens não processáveis para a DLQ.",
            "Complete: operação que remove a mensagem.",
            "Entidade: fila ou tópico do Service Bus."
        ],
        generalExplanation: [
            "Mensagens na dead-letter queue não observam o TTL da entidade principal.",
            "Elas permanecem até serem explicitamente recebidas e completadas ou removidas.",
            "Referência oficial: Service Bus dead-letter queues — https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-dead-letter-queues (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Monitore e limpe a DLQ com processos dedicados.",
            "Automatize o reprocessamento de mensagens da DLQ após correções."
        ]
    },
    {
        id: 60,
        title: "PgBouncer para conexões curtas e ociosas",
        domain: "D2.6 | Optimize PostgreSQL connections for throughput and la",
        prompt: "Centenas de requisições curtas de API abrem conexões PostgreSQL repetidamente, causando overhead de conexão e muitas sessões ociosas. Qual recurso de servidor deve ser avaliado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Geo-replicação do ACR", correct: false },
            { letter: "B", text: "Connection pooling com PgBouncer", correct: true },
            { letter: "C", text: "Dead-lettering do Event Grid", correct: false },
            { letter: "D", text: "Change feed do Cosmos DB", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Replicação de registry distribui imagens." },
            { correct: true, text: "Correta. O PgBouncer reutiliza conexões de backend e é adequado a muitas conexões curtas ou ociosas." },
            { correct: false, text: "Incorreta. Dead-lettering trata falhas de entrega de eventos." },
            { correct: false, text: "Incorreta. Change feed processa alterações do Cosmos DB." }
        ],
        glossary: [
            "PgBouncer: pooler de conexões para PostgreSQL.",
            "Connection pool: conjunto reutilizável de conexões.",
            "Sessão ociosa: conexão aberta sem atividade.",
            "Overhead: custo adicional de abrir e fechar conexões.",
            "Throughput: taxa de processamento."
        ],
        generalExplanation: [
            "O PgBouncer reutiliza conexões de backend, reduzindo overhead e sessões ociosas.",
            "Ele é indicado para cargas com muitas conexões curtas, como APIs.",
            "Referência oficial: PgBouncer in Azure Database for PostgreSQL — https://learn.microsoft.com/en-us/azure/postgresql/connectivity/concepts-pgbouncer (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Habilite PgBouncer em modo transaction para APIs com conexões curtas.",
            "Ajuste o tamanho do pool conforme a concorrência e os limites do servidor."
        ]
    }
];