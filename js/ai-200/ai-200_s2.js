const originalQuestions = [
    {
        id: 1,
        title: "Schema design com pgvector para RAG multi-tenant",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma tabela PostgreSQL armazenará chunks de RAG com um embedding de 1.536 dimensões, além de tenant, document ID, chunk text e creation time. As consultas filtram por tenant e depois ranqueiam por cosine distance.\n\nQual schema design é mais apropriado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Criar 1.536 colunas float separadas e calcular cosine distance com uma expressão escrita manualmente sobre todas as colunas.", correct: false },
            { letter: "B", text: "Usar colunas de metadata tipadas e uma coluna `embedding vector(1536)`, depois indexar metadata e vector search de acordo com o padrão de consulta.", correct: true },
            { letter: "C", text: "Armazenar a linha inteira, incluindo o vetor, em uma única coluna text e fazer parsing em toda consulta.", correct: false },
            { letter: "D", text: "Armazenar apenas o embedding e derivar tenant e document identifiers a partir da posição do resultado nearest-neighbor.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. É desnecessariamente complexo e não usa o pgvector como pretendido." },
            { correct: true, text: "Correta. Uma coluna vetorial dimensional mais metadata tipada normal suporta tanto operadores vetoriais quanto filtragem seletiva de metadata." },
            { correct: false, text: "Incorreta. A serialização em texto impede operadores vetoriais nativos e torna a filtragem de metadata ineficiente." },
            { correct: false, text: "Incorreta. A aplicação precisa de metadata explícita para filtragem, identidade e tratamento de resultados de RAG." }
        ],
        glossary: [
            "pgvector: extensão do PostgreSQL para armazenar e buscar vetores.",
            "embedding: representação vetorial de um conteúdo.",
            "cosine distance: distância baseada no cosseno entre vetores.",
            "metadata filtering: filtragem por colunas de metadados.",
            "RAG: Retrieval-Augmented Generation, técnica que combina recuperação de documentos com geração."
        ],
        generalExplanation: [
            "Use pgvector para o embedding e colunas relacionais comuns para metadata.",
            "A indexação pode então atender tanto às necessidades de filtro de metadata quanto de ranking vetorial.",
            "A coluna deve ser <strong>embedding vector(1536)</strong>."
        ],
        realWorld: [
            "Em um sistema RAG multi-tenant, cada tenant deve receber apenas chunks de seus próprios documentos.",
            "A combinação de metadata tipada e coluna vetorial permite isolamento por tenant e ranking por similaridade."
        ]
    },
    {
        id: 2,
        title: "Primeiro passo para ImagePullBackOff no AKS",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um Deployment no AKS referencia a imagem `contoso.azurecr.io/rag-api:2026.09.13`, mas novos Pods mostram `ImagePullBackOff`. Pods antigos continuam servindo tráfego.\n\nQual comando é o melhor primeiro passo para inspecionar a razão do pull failure no lado do Kubernetes?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`kubectl describe pod`", correct: true },
            { letter: "B", text: "`kubectl rollout status deployment/`", correct: false },
            { letter: "C", text: "`kubectl describe service `", correct: false },
            { letter: "D", text: "`kubectl logs --previous`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. `kubectl describe pod` mostra o status do Pod e eventos recentes, como autorização de registry, nome da imagem, DNS ou erros de manifest que causaram a falha de pull." },
            { correct: false, text: "Incorreta. Rollout status pode confirmar que o deployment não está progredindo, mas não fornece o evento e a razão detalhada de image-pull do Pod de forma tão direta." },
            { correct: false, text: "Incorreta. Um objeto Service não controla como o kubelet puxa uma imagem de container para um Pod." },
            { correct: false, text: "Incorreta. Se a imagem nunca iniciou, pode não haver logs de container para inspecionar; previous logs são para uma instância de container que rodou anteriormente." }
        ],
        glossary: [
            "AKS: Azure Kubernetes Service.",
            "ImagePullBackOff: estado de um Pod que não consegue baixar a imagem do container.",
            "kubectl describe: comando que mostra detalhes e eventos de um recurso Kubernetes.",
            "kubelet: agente que executa containers em um node Kubernetes.",
            "rollout: processo de atualização gradual de um Deployment."
        ],
        generalExplanation: [
            "Para ImagePullBackOff, inspecione o Pod afetado e seus eventos primeiro.",
            "`kubectl describe pod` comumente expõe o erro de registry/image pull que determina o próximo passo de troubleshooting.",
            "A correção pode envolver credenciais, nome da imagem ou DNS."
        ],
        realWorld: [
            "Um Pod que não consegue puxar a imagem pode ter um erro de autorização no ACR.",
            "O comando kubectl describe pod revela a causa exata do ImagePullBackOff."
        ]
    },
    {
        id: 3,
        title: "Limite de retry e TTL no Event Grid",
        domain: "Connect to and consume Azure services",
        prompt: "Uma subscription do Event Grid tem tanto um limite máximo de delivery attempts quanto um event time-to-live configurado, além de um dead-letter destination. O endpoint retorna consistentemente HTTP 503, então a falha é retryable.\n\nQuando o Event Grid para a entrega normal?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Quando qualquer um dos limites de retry configurados for atingido; o evento é então dead-lettered se o dead-lettering estiver configurado.", correct: true },
            { letter: "B", text: "Somente quando o endpoint retorna HTTP 200.", correct: false },
            { letter: "C", text: "Somente depois que tanto o attempt count quanto o TTL forem excedidos simultaneamente.", correct: false },
            { letter: "D", text: "Nunca; o Event Grid tenta novamente eventos falhos indefinidamente quando existe um dead-letter destination.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. O Event Grid usa ambos os limites e para quando o attempt count ou o event TTL é atingido." },
            { correct: false, text: "Incorreta. Uma resposta de sucesso encerra o retry porque a entrega teve sucesso, não porque um limite de retry foi atingido." },
            { correct: false, text: "Incorreta. Os limites são condições de parada independentes, não um requisito de que ambos expirem juntos." },
            { correct: false, text: "Incorreta. O retry é limitado pela delivery policy configurada." }
        ],
        glossary: [
            "Event Grid: serviço de roteamento de eventos do Azure.",
            "delivery attempts: número de tentativas de entrega de um evento.",
            "event time-to-live: tempo máximo de vida de um evento para entrega.",
            "dead-letter destination: destino para eventos que não puderam ser entregues.",
            "HTTP 503: Service Unavailable, indicando indisponibilidade temporária."
        ],
        generalExplanation: [
            "A retry policy do Event Grid é limitada tanto pelo máximo de attempts quanto pelo event TTL.",
            "Atingir qualquer um dos limites encerra os retries normais e pode rotear o evento para dead-letter storage.",
            "O evento é preservado para investigação posterior."
        ],
        realWorld: [
            "Uma indisponibilidade temporária do webhook pode ser resolvida com retry.",
            "Se o endpoint permanecer indisponível, o evento é dead-lettered para análise."
        ]
    },
    {
        id: 4,
        title: "HNSW e RediSearch no Azure Managed Redis",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma instância do Azure Managed Redis está sendo projetada para 3 milhões de embeddings. A aplicação precisa de low-latency approximate nearest-neighbor search e pode aceitar um pequeno trade-off de recall.\n\nQuais DUAS design choices atendem ao requisito?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Usar um HNSW vector index em vez de um brute-force FLAT index para esta workload ANN grande e de baixa latência.", correct: true },
            { letter: "B", text: "Habilitar a capability RediSearch ao criar a instância do Azure Managed Redis.", correct: true },
            { letter: "C", text: "Usar apenas um sorted set normal do Redis com chave pela primeira dimensão do vetor.", correct: false },
            { letter: "D", text: "Escolher FLAT especificamente porque é sempre a opção de menor latência para milhões de vetores.", correct: false },
            { letter: "E", text: "Desabilitar RediSearch e calcular cosine distance na aplicação baixando todos os vetores em cada consulta.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. HNSW é destinado a approximate nearest-neighbor search e escala melhor para esse tipo de workload grande e focada em latência." },
            { correct: true, text: "Correta. RediSearch fornece vector indexing e KNN search no Azure Managed Redis." },
            { correct: false, text: "Incorreta. Um sorted set escalar não representa corretamente a distância vetorial de alta dimensionalidade." },
            { correct: false, text: "Incorreta. FLAT realiza comparação exaustiva e geralmente não é a escolha preferida de baixa latência em larga escala." },
            { correct: false, text: "Incorreta. Transferir todos os vetores para a aplicação derrota o propósito do vector indexing no servidor e não é escalável." }
        ],
        glossary: [
            "Azure Managed Redis: oferta gerenciada de Redis do Azure.",
            "RediSearch: módulo do Redis que fornece busca vetorial e indexação.",
            "HNSW: Hierarchical Navigable Small World, algoritmo de índice ANN.",
            "FLAT: índice vetorial de força bruta (exhaustive search).",
            "KNN: K-Nearest Neighbors, busca pelos k vizinhos mais próximos."
        ],
        generalExplanation: [
            "O vector search do Azure Managed Redis requer RediSearch.",
            "Para um dataset grande onde baixa latência é mais importante que recall exato, HNSW é a estratégia ANN apropriada.",
            "O trade-off de recall é aceitável para o requisito."
        ],
        realWorld: [
            "Uma aplicação de busca vetorial em larga escala pode usar RediSearch com HNSW no Azure Managed Redis.",
            "Isso equilibra latência, custo e acurácia."
        ]
    },
    {
        id: 5,
        title: "Partition key no Cosmos DB para evitar cross-partition fan-out",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma API Python consulta um container do Cosmos DB particionado por `/tenantId`. Toda requisição é para exatamente um tenant, mas a chamada atual do SDK deixa a consulta fazer fan-out por todas as partições.\n\nQual mudança reduz mais diretamente o trabalho cross-partition desnecessário?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar consistência Strong para a consulta enquanto mantém o cross-partition fan-out habilitado.", correct: false },
            { letter: "B", text: "Adicionar `ORDER BY c.tenantId`, mas não passar uma partition key para a chamada do SDK.", correct: false },
            { letter: "C", text: "Executar a consulta em todas as partições e depois descartar linhas de outros tenants em Python.", correct: false },
            { letter: "D", text: "Passar `partition_key=tenant_id` para a consulta e manter o predicado de tenant parametrizado.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Consistência controla garantias de leitura, não se a consulta é roteada para uma logical partition conhecida." },
            { correct: false, text: "Incorreta. Ordenar por tenant não restringe a consulta a uma partição e, portanto, não remove o fan-out." },
            { correct: false, text: "Incorreta. Filtragem no lado da aplicação ainda paga o custo de RU e latência de consultar partições não relacionadas." },
            { correct: true, text: "Correta. Fornecer a partition key conhecida limita a consulta do SDK à partição do tenant e evita fan-out desnecessário." }
        ],
        glossary: [
            "Cosmos DB: banco de dados NoSQL distribuído do Azure.",
            "partition key: chave que define a partição lógica dos dados.",
            "logical partition: partição lógica dentro de um container Cosmos.",
            "cross-partition query: consulta que abrange múltiplas partições.",
            "fan-out: dispersão da consulta por múltiplas partições."
        ],
        generalExplanation: [
            "Use a partition key conhecida no nível do SDK para consultas de tenant único.",
            "Isso limita a consulta à logical partition relevante.",
            "O predicado de tenant deve permanecer parametrizado."
        ],
        realWorld: [
            "Uma API multi-tenant pode consultar dados de um tenant específico de forma eficiente.",
            "A partition key otimiza o roteamento e reduz o custo de RU."
        ]
    },
    {
        id: 6,
        title: "Deferral no Service Bus para pré-requisito ausente",
        domain: "Connect to and consume Azure services",
        prompt: "Um workflow recebe uma mensagem do Service Bus para o pedido 42, mas um evento predecessor obrigatório ainda não chegou. O worker quer manter a mensagem na fila sem redelivered imediatamente, e depois recuperar essa mensagem exata quando o pré-requisito existir.\n\nQual ação de settlement ele deve usar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Abandonar a mensagem e armazenar seu lock token.", correct: false },
            { letter: "B", text: "Completar a mensagem e enviar seu corpo para a dead-letter queue manualmente.", correct: false },
            { letter: "C", text: "Fazer peek da mensagem e depois renovar seu lock indefinidamente.", correct: false },
            { letter: "D", text: "Deferir a mensagem e persistir seu sequence number para recuperação posterior.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Abandon torna a mensagem disponível para redelivery normal; não a separa para recuperação posterior direcionada." },
            { correct: false, text: "Incorreta. Completar remove a mensagem original; isso não é deferral." },
            { correct: false, text: "Incorreta. Peek não bloqueia nem faz settlement de uma mensagem e não é um mecanismo de deferral de workflow." },
            { correct: true, text: "Correta. Mensagens deferidas permanecem na entidade principal, mas devem ser recebidas explicitamente depois pelo sequence number." }
        ],
        glossary: [
            "Service Bus: serviço de mensageria do Azure.",
            "deferral: ação que separa uma mensagem para recuperação posterior por sequence number.",
            "sequence number: identificador único de uma mensagem no Service Bus.",
            "lock token: token que representa o lock de uma mensagem em Peek-Lock.",
            "dead-letter queue: subfila para mensagens não processáveis."
        ],
        generalExplanation: [
            "O deferral do Service Bus é projetado para separar temporariamente uma mensagem, mantendo-a disponível para recuperação explícita posterior por sequence number.",
            "A mensagem permanece na entidade principal.",
            "O sequence number deve ser persistido para recuperação."
        ],
        realWorld: [
            "Um workflow pode deferir uma mensagem até que um evento predecessor chegue.",
            "O sequence number permite recuperar a mensagem exata quando o pré-requisito existir."
        ]
    },
    {
        id: 7,
        title: "AutoLockRenewer no Service Bus Peek-Lock",
        domain: "Connect to and consume Azure services",
        prompt: "Uma fila do Service Bus tem lock duration de 60 segundos. Um worker Python às vezes leva três minutos para processar uma mensagem, mas o processamento deve permanecer Peek-Lock para que um crash possa causar redelivery.\n\nQual implementação é mais apropriada?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar `AutoLockRenewer` durante o processamento e completar a mensagem somente após sucesso.", correct: true },
            { letter: "B", text: "Completar a mensagem imediatamente e depois continuar processando pelo tempo restante.", correct: false },
            { letter: "C", text: "Mudar o receiver para RECEIVE_AND_DELETE antes de iniciar o trabalho longo.", correct: false },
            { letter: "D", text: "Deixar o lock expirar e confiar na entrega duplicada como fluxo de controle normal.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. A renovação automática de lock mantém o Peek-Lock válido para processamento longo, preservando o settlement após trabalho bem-sucedido." },
            { correct: false, text: "Incorreta. Completar antes do sucesso do trabalho de negócio pode perder a mensagem se o worker falhar depois." },
            { correct: false, text: "Incorreta. Receive-and-delete remove a proteção de redelivery do broker se o worker falhar durante o processamento." },
            { correct: false, text: "Incorreta. Perda deliberada de lock causa redelivery evitável e não fornece processamento longo controlado." }
        ],
        glossary: [
            "AutoLockRenewer: mecanismo do SDK que renova automaticamente o lock de mensagens.",
            "Peek-Lock: modo de recebimento que bloqueia a mensagem durante o processamento.",
            "lock duration: tempo durante o qual uma mensagem fica bloqueada.",
            "RECEIVE_AND_DELETE: modo que remove a mensagem imediatamente após o recebimento.",
            "settlement: ação de completar, abandonar ou dead-letter uma mensagem."
        ],
        generalExplanation: [
            "Mantenha Peek-Lock e renove o lock para processamento longo.",
            "Faça o settlement da mensagem somente após o trabalho ter sucesso.",
            "Isso garante redelivery em caso de crash."
        ],
        realWorld: [
            "Um worker que processa mensagens lentas pode usar AutoLockRenewer para evitar redelivery prematuro.",
            "A mensagem só é completada após o processamento bem-sucedido."
        ]
    },
    {
        id: 8,
        title: "service.name no OpenTelemetry para Application Map",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Dois serviços Python enviam dados OpenTelemetry para o mesmo recurso do Application Insights. O Application Map agrupa ambos sob um nome de serviço genérico, dificultando distinguir a API do worker.\n\nQual metadata de telemetria deve ser definida de forma diferente para os dois processos?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "O span attribute `http.request.method` em toda operação.", correct: false },
            { letter: "B", text: "A connection string do Application Insights, necessariamente usando dois recursos diferentes.", correct: false },
            { letter: "C", text: "O resource attribute `service.name` do OpenTelemetry.", correct: true },
            { letter: "D", text: "O prefixo do trace ID.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. HTTP method descreve uma requisição individual e não fornece identidade estável de serviço para operações não HTTP." },
            { correct: false, text: "Incorreta. Recursos separados não são necessários apenas para distinguir serviços; resource attributes podem identificá-los dentro de um único backend de telemetria." },
            { correct: true, text: "Correta. `service.name` descreve o serviço/processo emissor e é usado para identidade de serviço e experiências de topologia." },
            { correct: false, text: "Incorreta. Trace IDs identificam traces e não devem ser particionados manualmente para representar nomes de serviço." }
        ],
        glossary: [
            "OpenTelemetry: padrão aberto para observabilidade.",
            "Application Map: visualização de topologia de serviços no Application Insights.",
            "resource attribute: atributo que descreve o processo/serviço emissor.",
            "span attribute: atributo que descreve uma operação individual.",
            "trace ID: identificador de um trace distribuído."
        ],
        generalExplanation: [
            "Use resource attributes para identidade de processo/serviço.",
            "`service.name` deve distinguir serviços implantados independentemente que exportam para o mesmo backend.",
            "Isso permite que o Application Map separe corretamente os serviços."
        ],
        realWorld: [
            "Dois serviços que exportam para o mesmo Application Insights podem ser distinguidos por service.name.",
            "O Application Map mostra a topologia correta com serviços separados."
        ]
    },
    {
        id: 9,
        title: "Span attributes para operação específica de embedding",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Um trace distribuído contém um custom span para uma chamada de embedding cara. A equipe quer que o span carregue o model name e o token count apenas para essa operação, enquanto a identidade geral do serviço permanece inalterada.\n\nOnde esses valores devem ser registrados?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Na connection string do Application Insights.", correct: false },
            { letter: "B", text: "Gerando um novo trace ID para cada valor de atributo.", correct: false },
            { letter: "C", text: "Como attributes no span da operação de embedding.", correct: true },
            { letter: "D", text: "Como o resource attribute global `service.name`.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. A connection string configura o destino de exportação e não é metadata de payload de telemetria." },
            { correct: false, text: "Incorreta. Trace IDs fornecem correlação, não armazenamento de metadata da aplicação." },
            { correct: true, text: "Correta. Span attributes descrevem propriedades de uma operação e são apropriados para model name e token count dessa chamada." },
            { correct: false, text: "Incorreta. service.name identifica o serviço/processo e não deve variar a cada chamada de embedding." }
        ],
        glossary: [
            "span: unidade de trabalho em um trace OpenTelemetry.",
            "span attribute: atributo que descreve uma operação individual.",
            "resource attribute: atributo que descreve o processo/serviço emissor.",
            "service.name: atributo que identifica o serviço.",
            "trace distribuído: trace que abrange múltiplos serviços."
        ],
        generalExplanation: [
            "Use span attributes para dimensões específicas de operação.",
            "Mantenha resource attributes para identidade de serviço/processo.",
            "Isso permite análise granular sem alterar a identidade do serviço."
        ],
        realWorld: [
            "Uma operação de embedding pode registrar model name e token count como span attributes.",
            "Isso permite analisar custo e desempenho por operação sem afetar a identidade do serviço."
        ]
    },
    {
        id: 10,
        title: "VectorDistance no Cosmos DB para top 5 por cosine",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um container do Cosmos DB tem vector search habilitado para `c.embedding`. Você precisa dos cinco itens mais próximos de um query vector `@q` por cosine distance.\n\nQual formato de consulta está correto?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`SELECT TOP 5 * FROM c ORDER BY VectorDistance(c.embedding, @q)`", correct: true },
            { letter: "B", text: "`SELECT TOP 5 * FROM c ORDER BY c.embedding`", correct: false },
            { letter: "C", text: "`SELECT TOP 5 * FROM c WHERE c.embedding = @q`", correct: false },
            { letter: "D", text: "`SELECT TOP 5 * FROM c ORDER BY ARRAY_LENGTH(c.embedding)`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. VectorDistance é a função de similaridade vetorial e ordenar pela distância retorna os itens mais próximos primeiro para uma métrica de distância como cosine." },
            { correct: false, text: "Incorreta. Um array vetorial não pode ser ranqueado de forma significativa como um campo escalar para recuperação nearest-neighbor." },
            { correct: false, text: "Incorreta. Igualdade exata de array não é busca semântica por similaridade vetorial." },
            { correct: false, text: "Incorreta. O comprimento do vetor não é a similaridade entre o embedding armazenado e o query vector." }
        ],
        glossary: [
            "Cosmos DB: banco de dados NoSQL distribuído do Azure.",
            "VectorDistance: função do Cosmos DB que calcula a distância entre vetores.",
            "cosine distance: distância baseada no cosseno entre vetores.",
            "nearest-neighbor: vizinho mais próximo.",
            "TOP: cláusula que limita o número de resultados."
        ],
        generalExplanation: [
            "O vector search do Cosmos DB usa `VectorDistance` para comparar o embedding armazenado com o query vector e ranquear os resultados mais próximos.",
            "A ordenação deve ser por <strong>VectorDistance</strong>.",
            "O <strong>TOP 5</strong> limita aos cinco mais similares."
        ],
        realWorld: [
            "Uma aplicação de busca semântica no Cosmos DB usa VectorDistance para ranking cosine.",
            "Isso garante resultados relevantes e eficientes."
        ]
    },
    {
        id: 11,
        title: "Key Vault reference no App Service com managed identity",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um custom-container App Service deve ler `DbPassword` do Azure Key Vault. A senha não deve ser armazenada na imagem nem commitada no source control, e rotações futuras não devem exigir mudança de código.\n\nQuais DUAS ações são apropriadas?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Escrever a senha atual em uma instrução `ENV` no Dockerfile.", correct: false },
            { letter: "B", text: "Habilitar uma managed identity para o App Service e conceder permissão para ler o secret necessário.", correct: true },
            { letter: "C", text: "Configurar a setting do App Service como uma Key Vault reference para `DbPassword`.", correct: true },
            { letter: "D", text: "Armazenar a senha em um atributo de repositório do ACR e lê-la na inicialização do container.", correct: false },
            { letter: "E", text: "Colocar a senha em um exemplo público de connection-string do App Service e sobrescrevê-la apenas no desenvolvimento local.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Isso embute o secret na imagem e derrota o requisito de segurança." },
            { correct: true, text: "Correta. O app precisa de uma identidade Azure autorizada a recuperar o secret." },
            { correct: true, text: "Correta. Uma Key Vault reference permite que a aplicação consuma o secret via configuração sem embutir o valor do secret." },
            { correct: false, text: "Incorreta. Metadata de repositório do ACR não é um mecanismo de secret-management para credenciais de aplicação." },
            { correct: false, text: "Incorreta. Secrets de produção não devem ser expostos em configuração pública ou exemplos versionados." }
        ],
        glossary: [
            "Key Vault: serviço de armazenamento de segredos do Azure.",
            "Key Vault reference: referência a um secret do Key Vault armazenada em configuração.",
            "managed identity: identidade gerenciada usada por um recurso Azure.",
            "App Service: serviço PaaS para hospedar aplicações web.",
            "secret rotation: processo de troca periódica de segredos."
        ],
        generalExplanation: [
            "Managed identity mais uma setting baseada em Key Vault mantém o secret fora da imagem e do source, permitindo rotação sem mudança de código.",
            "A identity precisa de permissão de leitura do secret.",
            "A setting do App Service referencia o secret."
        ],
        realWorld: [
            "Um App Service pode ler uma senha do Key Vault sem armazená-la na imagem.",
            "A rotação do secret não exige alteração de código."
        ]
    },
    {
        id: 12,
        title: "Rollback exato com tag única e digest no ACR",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um release pipeline deve suportar rollback exato para a imagem de container produzida por um run específico do ACR Task, mesmo que alguém depois re-taggeie `latest`.\n\nQual abordagem é mais confiável?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Fazer deploy de `latest` e armazenar apenas o horário em que o deployment aconteceu.", correct: false },
            { letter: "B", text: "Reutilizar a mesma tag semântica para todo hotfix naquela linha de release.", correct: false },
            { letter: "C", text: "Armazenar apenas o commit ID do Dockerfile e rebuildar a imagem durante o rollback.", correct: false },
            { letter: "D", text: "Taguear cada build com uma tag única do run e registrar o digest da imagem pushed usada pelo deployment.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Uma tag mutável pode depois referenciar conteúdo diferente, tornando o rollback exato não confiável." },
            { correct: false, text: "Incorreta. Reutilizar uma tag mutável destrói o mapeamento um-para-um entre release e conteúdo da imagem." },
            { correct: false, text: "Incorreta. Um rebuild pode produzir layers diferentes porque imagens base e repositórios de pacotes podem ter mudado." },
            { correct: true, text: "Correta. Uma tag única mais o content digest identifica o conteúdo imutável exato da imagem usado para aquele release." }
        ],
        glossary: [
            "ACR: Azure Container Registry.",
            "ACR Task: tarefa de build automatizada do ACR.",
            "image digest: hash imutável que identifica o conteúdo exato de uma imagem.",
            "tag: rótulo mutável que aponta para uma imagem.",
            "rollback: reversão para uma versão anterior."
        ],
        generalExplanation: [
            "Para rollback exato, preserve a identidade do artefato construído.",
            "Tags únicas ajudam humanos; o digest do registry identifica o conteúdo exato da imagem.",
            "O digest é imutável e confiável."
        ],
        realWorld: [
            "Um pipeline pode fazer rollback para o digest exato de uma imagem anterior.",
            "Isso garante que o conteúdo seja idêntico ao release original."
        ]
    },
    {
        id: 13,
        title: "Query shape para usar índice HNSW no pgvector",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma tabela PostgreSQL tem um HNSW index em `embedding vector_cosine_ops`. A aplicação pede as dez linhas mais similares com:\n\n`ORDER BY 1 - (embedding <=> %s) DESC LIMIT 10`\n\n`EXPLAIN` mostra que o approximate vector index não está sendo usado. Qual query shape é a melhor correção quando o objetivo é usar o distance index do pgvector?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`WHERE 1 - (embedding <=> %s) > 0.8` sem `ORDER BY` ou `LIMIT`", correct: false },
            { letter: "B", text: "`ORDER BY embedding <=> %s ASC LIMIT 10`", correct: true },
            { letter: "C", text: "`ORDER BY embedding <=> %s DESC LIMIT 10`", correct: false },
            { letter: "D", text: "`ORDER BY 1 - (embedding <=> %s) DESC LIMIT 10`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um threshold de similaridade sem o padrão nearest-neighbor ORDER BY/LIMIT não expressa a busca top-ten indexada solicitada." },
            { correct: true, text: "Correta. Approximate indexes do pgvector podem ser usados quando ORDER BY é diretamente o distance operator em ordem ascendente e a query inclui LIMIT." },
            { correct: false, text: "Incorreta. Cosine distance descendente coloca vetores mais distantes primeiro e não corresponde ao requisito de index scan ascendente por distância." },
            { correct: false, text: "Incorreta. Embora expresse cosine similarity, o ORDER BY é uma expressão em vez do resultado do indexed distance operator, então não tem a query shape index-friendly para ANN." }
        ],
        glossary: [
            "pgvector: extensão do PostgreSQL para vetores.",
            "HNSW: algoritmo de índice ANN.",
            "distance operator: operador que calcula a distância entre vetores.",
            "index scan: uso de um índice para executar uma consulta.",
            "EXPLAIN: comando PostgreSQL que mostra o plano de execução."
        ],
        generalExplanation: [
            "Para index scans ANN do pgvector, ordene diretamente pelo distance operator em ordem ascendente e use LIMIT.",
            "Calcule `1 - distance` depois se a aplicação precisar de um valor de cosine similarity para exibição.",
            "A query shape deve ser <strong>ORDER BY embedding <=> %s ASC LIMIT 10</strong>."
        ],
        realWorld: [
            "Uma consulta que usa uma expressão no ORDER BY pode não usar o índice HNSW.",
            "Ordenar diretamente pelo operador de distância garante que o índice seja usado."
        ]
    },
    {
        id: 14,
        title: "minReplicas no Container Apps para evitar cold start",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um Container App processa mensagens do Service Bus. O tempo médio de processamento é curto, mas o requisito de negócio diz que um worker warm deve estar sempre disponível para evitar cold-start latency quando a primeira mensagem chegar.\n\nQual configuração de scaling satisfaz diretamente esse requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Aumentar o scale polling interval.", correct: false },
            { letter: "B", text: "Definir o Service Bus message-count threshold como 0.", correct: false },
            { letter: "C", text: "Definir `maxReplicas` como 1.", correct: false },
            { letter: "D", text: "Definir `minReplicas` como 1 ou mais.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. A frequência de polling afeta a responsividade a eventos, não o número mínimo de réplicas em execução." },
            { correct: false, text: "Incorreta. Um threshold zero não é a forma suportada de garantir uma réplica sempre em execução." },
            { correct: false, text: "Incorreta. Um máximo de uma limita o scale-out, mas não previne scale-to-zero." },
            { correct: true, text: "Correta. Um minimum replica count positivo previne que a revision escale até zero." }
        ],
        glossary: [
            "Container Apps: serviço serverless gerenciado para containers do Azure.",
            "minReplicas: número mínimo de réplicas mantidas em execução.",
            "maxReplicas: número máximo de réplicas permitidas.",
            "scale-to-zero: capacidade de reduzir réplicas a zero quando não há demanda.",
            "cold start: latência adicional quando uma réplica é iniciada do zero."
        ],
        generalExplanation: [
            "Use o minimum replica count para garantir capacidade baseline.",
            "Regras event-driven escalam acima dessa baseline conforme necessário.",
            "<strong>minReplicas: 1</strong> mantém um worker warm sempre disponível."
        ],
        realWorld: [
            "Um worker que processa mensagens do Service Bus pode manter uma réplica warm para evitar cold start.",
            "O scaling event-driven ajusta acima dessa baseline conforme a demanda."
        ]
    },
    {
        id: 15,
        title: "App settings no App Service para variável de ambiente",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um App Service Linux roda um custom container que lê `MODEL_ENDPOINT` do environment do processo. O endpoint deve ser alterado em produção sem rebuildar a imagem.\n\nQual padrão de comando você deve usar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`az webapp config container set ... --docker-custom-image-name MODEL_ENDPOINT=https://new-endpoint`", correct: false },
            { letter: "B", text: "Adicionar `ARG MODEL_ENDPOINT` ao Dockerfile e redeployar a mesma imagem existente.", correct: false },
            { letter: "C", text: "Definir `DOCKER_REGISTRY_SERVER_URL` como o model endpoint.", correct: false },
            { letter: "D", text: "`az webapp config appsettings set ... --settings MODEL_ENDPOINT=https://new-endpoint`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Container configuration seleciona a imagem e settings de registry; não é o mecanismo para definir variáveis de ambiente da aplicação." },
            { correct: false, text: "Incorreta. Docker build arguments afetam a criação da imagem e não podem modificar uma imagem já construída." },
            { correct: false, text: "Incorreta. Essa setting reservada é para acesso ao container registry, não para configuração da aplicação." },
            { correct: true, text: "Correta. App settings do App Service são injetadas no custom container como variáveis de ambiente em runtime." }
        ],
        glossary: [
            "App Service: serviço PaaS para hospedar aplicações web.",
            "app settings: configurações de ambiente de um App Service.",
            "custom container: container fornecido pelo usuário em vez de uma runtime gerenciada.",
            "environment variable: variável de ambiente do processo.",
            "ARG: instrução do Dockerfile para build arguments."
        ],
        generalExplanation: [
            "Use App Service app settings para configuração de runtime.",
            "Elas são disponibilizadas para Linux custom containers como variáveis de ambiente.",
            "A alteração não exige rebuild da imagem."
        ],
        realWorld: [
            "Um App Service pode ter seu endpoint alterado sem rebuildar a imagem.",
            "As app settings são injetadas como variáveis de ambiente no container."
        ]
    },
    {
        id: 16,
        title: "Persistent storage no App Service para arquivos de modelo",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um Linux custom container no App Service grava arquivos de modelo gerados em `/tmp/models`. Os arquivos desaparecem após restart do app. Os arquivos devem persistir entre restarts e ser visíveis para instâncias scaled-out.\n\nQual mudança melhor atende ao requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Habilitar persistent storage do App Service e gravar os arquivos em `/home` ou em um caminho de Azure Storage montado.", correct: true },
            { letter: "B", text: "Definir `WEBSITES_CONTAINER_STOP_TIME_LIMIT` como 120 segundos.", correct: false },
            { letter: "C", text: "Gravar os arquivos em `/usr/local` porque faz parte do filesystem da imagem do container.", correct: false },
            { letter: "D", text: "Aumentar o tamanho da imagem do container para que `/tmp` tenha mais capacidade.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Para Linux custom containers, `/home` pode usar persistent shared storage do App Service; caminhos como `/tmp` fazem parte do filesystem não persistente do container/host." },
            { correct: false, text: "Incorreta. A setting de stop-time controla tempo de shutdown gracioso, não persistência." },
            { correct: false, text: "Incorreta. Gravações fora dos caminhos persistentes suportados não se tornam duráveis apenas porque o diretório está dentro do filesystem da imagem." },
            { correct: false, text: "Incorreta. Mais espaço na camada gravável não torna `/tmp` persistente entre restarts." }
        ],
        glossary: [
            "App Service: serviço PaaS para hospedar aplicações web.",
            "persistent storage: armazenamento que sobrevive a restarts.",
            "/home: caminho persistente suportado no App Service Linux.",
            "/tmp: diretório temporário não persistente.",
            "scaled-out: múltiplas instâncias em execução."
        ],
        generalExplanation: [
            "Custom containers do App Service devem gravar arquivos duráveis e compartilhados no caminho persistente suportado pela plataforma, como `/home`.",
            "Persistent storage deve ser habilitado quando necessário.",
            "Isso garante visibilidade entre instâncias scaled-out."
        ],
        realWorld: [
            "Arquivos de modelo que precisam sobreviver a restarts devem residir em /home.",
            "Isso garante persistência e visibilidade entre instâncias."
        ]
    },
    {
        id: 17,
        title: "Aumento de ivfflat.probes para recall",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma workload PostgreSQL pgvector usa um índice IVFFlat. O recall está abaixo do exigido, enquanto CPU e latência ainda têm folga.\n\nQual mudança de tuning você deve testar primeiro?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Diminuir `ivfflat.probes` para 1.", correct: false },
            { letter: "B", text: "Aumentar `ivfflat.probes` para a query session.", correct: true },
            { letter: "C", text: "Definir `hnsw.ef_search` mais alto sem mudar o tipo de índice.", correct: false },
            { letter: "D", text: "Mudar a coluna vetorial para text.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Buscar menos listas geralmente reduz o trabalho, mas pode reduzir ainda mais o recall." },
            { correct: true, text: "Correta. Buscar mais listas do IVFFlat tipicamente aumenta o recall ao custo de mais trabalho e latência." },
            { correct: false, text: "Incorreta. `hnsw.ef_search` se aplica a HNSW, não a um índice IVFFlat." },
            { correct: false, text: "Incorreta. Armazenamento em texto removeria operações de distância nativas do pgvector em vez de ajustar recall." }
        ],
        glossary: [
            "pgvector: extensão do PostgreSQL para vetores.",
            "IVFFlat: índice ANN baseado em clustering invertido.",
            "ivfflat.probes: número de listas buscadas em uma consulta IVFFlat.",
            "recall: proporção de vizinhos verdadeiros recuperados.",
            "ANN: Approximate Nearest Neighbor."
        ],
        generalExplanation: [
            "O recall do IVFFlat pode ser trocado por trabalho de consulta ajustando quantas listas são buscadas.",
            "Aumente probes quando o recall precisa melhorar e o orçamento de latência permite.",
            "Isso melhora a qualidade dos resultados."
        ],
        realWorld: [
            "Uma aplicação que precisa de alta precisão pode aumentar ivfflat.probes.",
            "Isso melhora o recall com impacto aceitável na latência."
        ]
    },
    {
        id: 18,
        title: "Refresh do App Configuration provider em Python",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Um serviço Python usa Azure App Configuration com:\n\n`refresh_on=[WatchKey(\"Sentinel\")]`\n`refresh_interval=60`\n\nA equipe atualiza application settings e depois altera `Sentinel`, mas o processo em execução nunca vê os novos valores. O código nunca chama `config.refresh()`.\n\nQual é o passo faltante?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Chamar `config.refresh()` de um caminho de atividade da aplicação após o refresh interval poder transcorrer.", correct: true },
            { letter: "B", text: "Substituir a watched key por uma versão de secret do Key Vault.", correct: false },
            { letter: "C", text: "Recriar o App Configuration store a cada 60 segundos.", correct: false },
            { letter: "D", text: "Mudar o timezone do processo para que o timer de refresh rode em UTC.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Watch keys e refresh intervals definem quando valores são elegíveis para refresh, mas o provider Python ainda precisa que o caminho de refresh seja invocado." },
            { correct: false, text: "Incorreta. Versionamento de secret do Key Vault não substitui o comportamento de refresh do App Configuration." },
            { correct: false, text: "Incorreta. O store não precisa ser recriado para refresh de configuração client-side." },
            { correct: false, text: "Incorreta. O mecanismo de refresh não é corrigido mudando o timezone da aplicação." }
        ],
        glossary: [
            "App Configuration: serviço de configuração centralizada do Azure.",
            "refresh_on: parâmetro que define quais chaves observadas disparam refresh.",
            "WatchKey: classe que representa uma chave observada para refresh.",
            "refresh_interval: intervalo mínimo entre verificações de refresh.",
            "Sentinel key: chave usada como gatilho para refresh de configuração."
        ],
        generalExplanation: [
            "`refresh_on` define o que observar, mas o provider Python ainda precisa que `refresh()` seja invocado.",
            "O intervalo limita a frequência com que uma verificação de refresh remoto pode ocorrer.",
            "A chamada deve ser feita em boundaries apropriados."
        ],
        realWorld: [
            "Uma aplicação Python pode atualizar configurações quando o Sentinel muda.",
            "A chamada a config.refresh() deve ocorrer em pontos apropriados do fluxo da aplicação."
        ]
    },
    {
        id: 19,
        title: "Versionless secret retrieval e cache bounded no Key Vault",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Uma aplicação com Key Vault-backed usa managed identity. A equipe de segurança rotaciona um secret mensalmente. A aplicação deve pegar a versão mais recente após a rotação, mas um cache curto é permitido para reduzir chamadas ao Key Vault.\n\nQual design é mais apropriado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Listar todas as versões históricas em cada requisição e escolher o version ID lexicograficamente maior.", correct: false },
            { letter: "B", text: "Copiar o primeiro valor recuperado para a imagem do container e reutilizá-lo em deployments futuros.", correct: false },
            { letter: "C", text: "Fazer cache do valor por um intervalo bounded; após expirar, chamar `get_secret(\"ModelApiKey\")` sem versão para que uma lookup posterior possa seguir a rotação.", correct: true },
            { letter: "D", text: "Fixar V1 permanentemente e esperar que a rotação do Key Vault modifique essa versão in-place.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Version IDs não são destinados a serem ordenados pela aplicação para determinar a versão mais recente, e consultar todas as versões por requisição é desnecessário." },
            { correct: false, text: "Incorreta. Embutir um secret rotativo em uma imagem o transforma em configuração estática de longa duração e derrota a rotação centralizada." },
            { correct: true, text: "Correta. Um cache bounded reduz chamadas ao Key Vault, enquanto a recuperação sem versão pode obter a versão mais recente após o cache expirar." },
            { correct: false, text: "Incorreta. Versões de secret são imutáveis; fixar uma versão impede a aplicação de seguir rotações futuras." }
        ],
        glossary: [
            "Key Vault: serviço de armazenamento de segredos do Azure.",
            "versionless retrieval: recuperação de secret sem especificar versão.",
            "secret version: versão imutável de um secret.",
            "managed identity: identidade gerenciada usada por uma aplicação.",
            "bounded cache: cache com tempo de vida limitado."
        ],
        generalExplanation: [
            "Use versionless secret retrieval quando a aplicação deve seguir a rotação.",
            "Combine com um cache bounded se a redução de chamadas for necessária.",
            "O cache deve expirar para que a nova versão seja lida."
        ],
        realWorld: [
            "Uma aplicação pode usar cache curto para reduzir chamadas ao Key Vault.",
            "Após a expiração, a versão mais recente do secret é obtida."
        ]
    },
    {
        id: 20,
        title: "maintenance_work_mem no build do HNSW index",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um build de HNSW index no Azure Database for PostgreSQL está muito mais lento do que o esperado. O output do build avisa que o grafo HNSW não cabe mais em `maintenance_work_mem`, e o servidor tem memória não utilizada disponível durante a maintenance window.\n\nQual mudança é mais diretamente relevante?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Aumentar `ivfflat.probes` durante o build do HNSW index.", correct: false },
            { letter: "B", text: "Aumentar `maintenance_work_mem` para um valor seguro para o build do HNSW.", correct: true },
            { letter: "C", text: "Aumentar o client connection-pool size durante o index build.", correct: false },
            { letter: "D", text: "Aumentar o query `work_mem` enquanto mantém `maintenance_work_mem` inalterado.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. `ivfflat.probes` é uma setting de query-time do IVFFlat e não aborda memória de build do HNSW." },
            { correct: true, text: "Correta. A criação do HNSW index pode ser mais rápida quando o grafo cabe em `maintenance_work_mem`, assumindo que o servidor tem headroom de memória." },
            { correct: false, text: "Incorreta. Mais conexões de cliente não fazem o grafo HNSW caber na memória alocada para index maintenance." },
            { correct: false, text: "Incorreta. O aviso identifica especificamente a maintenance memory usada pela criação do índice, não a memória de consulta comum." }
        ],
        glossary: [
            "HNSW: algoritmo de índice ANN.",
            "maintenance_work_mem: memória alocada para operações de manutenção, incluindo criação de índices.",
            "work_mem: memória alocada para operações de consulta.",
            "index build: processo de construção de um índice.",
            "maintenance window: janela de manutenção do servidor."
        ],
        generalExplanation: [
            "Memória de index-build e tuning de query-time são preocupações diferentes.",
            "O aviso aponta especificamente para `maintenance_work_mem` para o build do HNSW.",
            "Aumentar esse valor acelera o build quando há memória disponível."
        ],
        realWorld: [
            "Um build de HNSW index pode ser acelerado aumentando maintenance_work_mem.",
            "Isso permite que o grafo caiba na memória durante o build."
        ]
    },
    {
        id: 21,
        title: "KQL para dependências com falha correlacionadas a requests",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Você precisa investigar chamadas de dependência de saída que pertencem a requisições de entrada com falha. AppRequests e AppDependencies compartilham `OperationId` para telemetria correlacionada.\n\nQuais DUAS etapas KQL são necessárias?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Descartar `OperationId` e correlacionar por timestamp arredondado para uma hora.", correct: false },
            { letter: "B", text: "Fazer join das requests filtradas com `AppDependencies` em `OperationId`.", correct: true },
            { letter: "C", text: "Fazer join em `DurationMs` porque durações iguais indicam o mesmo trace.", correct: false },
            { letter: "D", text: "Fazer join apenas em `ResultCode` porque requests e dependencies falhas compartilham o mesmo código.", correct: false },
            { letter: "E", text: "Filtrar `AppRequests` para requisições com falha e projetar os `OperationId` relevantes.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Proximidade temporal não é um mecanismo confiável de correlação parent/trace." },
            { correct: true, text: "Correta. O join no correlation ID traz as linhas de dependência de saída da mesma operação distribuída para o resultado." },
            { correct: false, text: "Incorreta. Valores de latência não são chaves de correlação únicas e podem corresponder a operações não relacionadas." },
            { correct: false, text: "Incorreta. Result codes de request e dependency podem diferir, e result code não é um trace identifier." },
            { correct: true, text: "Correta. Isso identifica as operações de trace cuja requisição de entrada falhou." }
        ],
        glossary: [
            "OperationId: identificador de correlação de trace distribuído.",
            "AppRequests: tabela de telemetria de requisições de entrada.",
            "AppDependencies: tabela de telemetria de dependências de saída.",
            "join: operador KQL que combina linhas de duas tabelas.",
            "trace distribuído: trace que abrange múltiplos serviços."
        ],
        generalExplanation: [
            "Use o distributed operation identifier para correlacionar tabelas.",
            "Filtre as requisições com falha primeiro, depois faça join dos OperationIds com dependency telemetry.",
            "A correlação é feita por <strong>OperationId</strong>."
        ],
        realWorld: [
            "Uma equipe pode identificar dependências com falha associadas a requisições específicas.",
            "A correlação por OperationId permite análise precisa."
        ]
    },
    {
        id: 22,
        title: "Query parametrizada com pgvector adapter em psycopg",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma API Python de RAG usa psycopg com o pgvector adapter registrado. O código atual constrói SQL com f-string:\n\n`sql = f\"SELECT id, content FROM chunks WHERE tenant_id = '{tenant}' ORDER BY embedding <=> '{query_vector}' LIMIT {k}\"`\n`cur.execute(sql)`\n\nA consulta deve permanecer um tenant-filtered cosine-distance search, mas valores controlados pelo usuário não devem ser concatenados no SQL. Qual rewrite é melhor?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`cur.execute(\"SELECT id, content FROM chunks WHERE tenant_id = %s ORDER BY embedding <=> %s LIMIT %s\", (tenant, query_vector, k))`", correct: true },
            { letter: "B", text: "`cur.execute((\"SELECT id, content FROM chunks WHERE tenant_id = '%s' ORDER BY embedding <=> '%s' LIMIT %s\") % (tenant, query_vector, k))`", correct: false },
            { letter: "C", text: "Escapar single quotes em `tenant` manualmente e continuar interpolando `query_vector` e `k` na f-string.", correct: false },
            { letter: "D", text: "`cur.execute(\"SELECT id, content FROM chunks WHERE tenant_id = %s ORDER BY embedding <=> \" + str(query_vector) + \" LIMIT \" + str(k), (tenant,))`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Parameter binding do psycopg mantém valores de runtime separados do texto SQL, preservando o tenant predicate, a ordem por pgvector distance e o limit." },
            { correct: false, text: "Incorreta. Formatação de string em Python roda antes da execução no banco, então isso ainda é SQL construído por string em vez de parameter binding do driver." },
            { correct: false, text: "Incorreta. Escaping manual é incompleto e ainda deixa outros valores de runtime concatenados no SQL." },
            { correct: false, text: "Incorreta. Apenas o tenant é parametrizado; o vetor e o limit ainda são montados no texto SQL." }
        ],
        glossary: [
            "psycopg: driver PostgreSQL para Python.",
            "pgvector adapter: adaptador que permite usar tipos vetoriais do pgvector no psycopg.",
            "parameter binding: técnica de separar valores de runtime do texto SQL.",
            "SQL injection: ataque que explora concatenação de entrada em consultas.",
            "cosine distance: distância baseada no cosseno entre vetores."
        ],
        generalExplanation: [
            "Use parameter binding do driver de banco para valores de runtime.",
            "Isso preserva a consulta pgvector enquanto evita construção de SQL a partir de strings controladas pelo usuário.",
            "O código deve usar <strong>%s</strong> e uma tupla de parâmetros."
        ],
        realWorld: [
            "Uma API que usa psycopg deve usar parameter binding para evitar SQL injection.",
            "Isso mantém a consulta segura e funcional."
        ]
    },
    {
        id: 23,
        title: "DNS cross-namespace no AKS",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um namespace `rag` do AKS contém um Service chamado `vector-api`. Um Pod no namespace `frontend` deve chamar o service sem expô-lo fora do cluster.\n\nQual DNS name é o cross-namespace target mais explícito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`rag.vector-api.cluster.local`", correct: false },
            { letter: "B", text: "`vector-api.frontend.svc.cluster.local`", correct: false },
            { letter: "C", text: "`vector-api.azurewebsites.net`", correct: false },
            { letter: "D", text: "`vector-api.rag.svc.cluster.local`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Os componentes service e namespace estão invertidos e o componente `svc` está faltando." },
            { correct: false, text: "Incorreta. Esse nome procura o service no namespace frontend, onde ele não existe." },
            { correct: false, text: "Incorreta. O DNS do cluster AKS não publica um hostname de App Service para um Service interno do Kubernetes." },
            { correct: true, text: "Correta. O FQDN do service Kubernetes inclui o service name, o namespace, `svc` e o cluster domain." }
        ],
        glossary: [
            "AKS: Azure Kubernetes Service.",
            "namespace: divisão lógica de recursos no Kubernetes.",
            "Service: recurso Kubernetes que expõe um conjunto de Pods.",
            "FQDN: Fully Qualified Domain Name.",
            "cluster.local: domínio DNS padrão do cluster Kubernetes."
        ],
        generalExplanation: [
            "O service discovery cross-namespace do Kubernetes pode usar o nome DNS completo `service.namespace.svc.cluster.local`.",
            "O service está no namespace <strong>rag</strong>.",
            "O nome é <strong>vector-api.rag.svc.cluster.local</strong>."
        ],
        realWorld: [
            "Um Pod no namespace frontend pode chamar um service no namespace rag usando o FQDN completo.",
            "Isso permite comunicação interna sem exposição externa."
        ]
    },
    {
        id: 24,
        title: "Sampling-aware failure percentage por dependency Target",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "A dependency telemetry do Application Insights pode ser sampled. Você precisa de uma failure percentage sampling-aware para cada outbound dependency `Target` durante os últimos 30 minutos. `Success` é Boolean e `ItemCount` é o sampling weight.\n\nQual consulta KQL é mais apropriada?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`AppDependencies | where TimeGenerated > ago(30m) | summarize FailurePct=avg(DurationMs) by Target`", correct: false },
            { letter: "B", text: "`AppDependencies | where TimeGenerated > ago(30m) and Success == false | summarize FailurePct=sum(ItemCount) by Target`", correct: false },
            { letter: "C", text: "`AppDependencies | where TimeGenerated > ago(30m) | summarize Failed=countif(Success == false), Total=count() by Target | extend FailurePct=100.0 * Failed / Total`", correct: false },
            { letter: "D", text: "`AppDependencies | where TimeGenerated > ago(30m) | summarize Failed=sumif(ItemCount, Success == false), Total=sum(ItemCount) by Target | extend FailurePct=100.0 * Failed / Total`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Duração média de dependência é uma métrica de latência, não uma failure percentage." },
            { correct: false, text: "Incorreta. Isso fornece um weighted failed-call count, mas não tem denominador total-call, então não é uma percentage." },
            { correct: false, text: "Incorreta. Raw row counts ignoram ItemCount, então não são a agregação sampling-aware solicitada." },
            { correct: true, text: "Correta. Isso usa sampling weights tanto para chamadas falhas quanto totais e deriva a percentage solicitada por target." }
        ],
        glossary: [
            "Application Insights: serviço de APM do Azure Monitor.",
            "sampling: redução do volume de telemetria coletada.",
            "ItemCount: peso de amostragem que representa quantos itens originais uma linha representa.",
            "KQL: Kusto Query Language.",
            "Target: destino de uma dependência de saída."
        ],
        generalExplanation: [
            "Use `ItemCount` como sampling weight.",
            "Some failed weights e total weights por dependency target.",
            "Divida para obter a sampling-aware failure percentage."
        ],
        realWorld: [
            "Uma equipe pode calcular a taxa de falha real de dependências mesmo com sampling.",
            "A agregação por ItemCount fornece uma estimativa precisa."
        ]
    },
    {
        id: 25,
        title: "sum(ItemCount) para estimar volume original com sampling",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Um ambiente do Application Insights usa fixed-percentage sampling. Um dashboard KQL conta raw rows e parece subestimar o número de requests. A tabela inclui um campo `ItemCount` que representa o sampling weight.\n\nQual agregação estima melhor o volume original de requests?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`AppRequests | summarize EstimatedRequests=count()`", correct: false },
            { letter: "B", text: "`AppRequests | summarize EstimatedRequests=sum(ItemCount)`", correct: true },
            { letter: "C", text: "`AppRequests | summarize EstimatedRequests=dcount(OperationId)`", correct: false },
            { letter: "D", text: "`AppRequests | summarize EstimatedRequests=max(DurationMs)`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. count() retorna o número de linhas retidas, que pode ser menor que o número original de eventos quando sampling está ativo." },
            { correct: true, text: "Correta. Linhas de telemetria sampling-aware podem representar múltiplos itens originais; somar o sampling weight estima melhor o volume original do que contar linhas armazenadas." },
            { correct: false, text: "Incorreta. Traces distintos também são afetados por sampling e não são uma reconstrução direta do volume de requests." },
            { correct: false, text: "Incorreta. Duração máxima mede latência, não volume de eventos." }
        ],
        glossary: [
            "sampling: redução do volume de telemetria coletada.",
            "ItemCount: peso de amostragem de uma linha de telemetria.",
            "AppRequests: tabela de telemetria de requisições de entrada.",
            "count(): função KQL que conta linhas.",
            "sum(): função KQL que soma valores."
        ],
        generalExplanation: [
            "Quando a telemetria sampled do Application Insights carrega sampling weights, use `ItemCount` em agregações do tipo count.",
            "Não trate cada linha retida como exatamente um evento original.",
            "A soma dos pesos estima o volume original."
        ],
        realWorld: [
            "Um dashboard pode estimar o volume real de requests mesmo com sampling.",
            "A soma de ItemCount fornece uma estimativa precisa."
        ]
    },
    {
        id: 26,
        title: "Dead-letter com reason e description no Service Bus",
        domain: "Connect to and consume Azure services",
        prompt: "Um worker de validação recebe uma mensagem do Service Bus cujo schema é permanentemente inválido. Operations quer que a DLQ mostre por que a mensagem foi rejeitada.\n\nQual ação é melhor?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Deferir a mensagem para sempre sem armazenar o sequence number.", correct: false },
            { letter: "B", text: "Completar a mensagem e logar o validation error apenas na memória do processo.", correct: false },
            { letter: "C", text: "Fazer dead-letter da mensagem e fornecer um dead-letter reason e error description descritivos.", correct: true },
            { letter: "D", text: "Abandonar a mensagem sem metadata até MaxDeliveryCount ser excedido.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. A mensagem se torna difícil de recuperar e não comunica claramente uma falha permanente de validação." },
            { correct: false, text: "Incorreta. Completar remove a mensagem do broker e torna a inspeção broker-side impossível." },
            { correct: true, text: "Correta. Dead-lettering remove explicitamente a poison message da entrega normal e pode registrar metadata de diagnóstico para operations." },
            { correct: false, text: "Incorreta. Isso eventualmente dead-lettera a mensagem, mas causa retries desnecessários e perde a oportunidade de registrar a razão de rejeição específica da aplicação diretamente." }
        ],
        glossary: [
            "Service Bus: serviço de mensageria do Azure.",
            "dead-letter: ação que move uma mensagem para a dead-letter subqueue.",
            "dead-letter reason: razão registrada para o dead-lettering.",
            "error description: descrição detalhada do erro.",
            "poison message: mensagem que falha repetidamente no processamento."
        ],
        generalExplanation: [
            "Para uma poison message permanentemente conhecida, faça dead-letter explicitamente com reason/description úteis em vez de desperdiçar retries.",
            "A dead-letter subqueue preserva a mensagem para inspeção.",
            "O reason e a description facilitam o diagnóstico."
        ],
        realWorld: [
            "Uma mensagem com schema inválido é dead-lettered com reason descritivo.",
            "Operations pode inspecionar a DLQ e entender a causa da rejeição."
        ]
    },
    {
        id: 27,
        title: "Nova revision ao alterar environment variable no Container Apps",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um Container App está rodando a revision `api--a1`. Você altera a environment variable `MODEL_NAME` no container template de `v1` para `v2`.\n\nQual é o comportamento esperado do deployment?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "A mudança é ignorada até o Container Apps environment ser recriado.", correct: false },
            { letter: "B", text: "A mudança atualiza apenas o KEDA scaler e não as réplicas da aplicação.", correct: false },
            { letter: "C", text: "A mudança no template cria uma nova revision.", correct: true },
            { letter: "D", text: "A plataforma edita `api--a1` in-place porque environment variables são settings de nível de aplicação.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Uma nova app revision é suficiente; o environment não precisa ser recriado." },
            { correct: false, text: "Incorreta. A environment variable pertence ao container template, não apenas a metadata de scale rule." },
            { correct: true, text: "Correta. Mudanças no container template, como environment variables, são revision-scoped e resultam em uma nova revision imutável." },
            { correct: false, text: "Incorreta. Revisions existentes são imutáveis; mudanças de template não são aplicadas in-place." }
        ],
        glossary: [
            "Container Apps: serviço serverless gerenciado para containers do Azure.",
            "revision: versão imutável de um Container App.",
            "container template: definição do container em uma revision.",
            "environment variable: variável de ambiente do container.",
            "KEDA scaler: componente de scaling baseado em eventos."
        ],
        generalExplanation: [
            "Revisions do Container Apps são snapshots imutáveis do template.",
            "Alterar uma environment variable do container produz uma nova revision.",
            "A revision antiga permanece disponível até ser desativada."
        ],
        realWorld: [
            "Uma equipe pode alterar configurações de container sem recriar o environment.",
            "A nova revision é criada automaticamente com as mudanças."
        ]
    },
    {
        id: 28,
        title: "Vector index e indexing policy no Cosmos DB",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um container do Cosmos DB armazena um vetor de 1.536 dimensões em `/embedding`. O vector search está configurado para esse path. A aplicação nunca filtra ou ordena pelos valores brutos do embedding fora de consultas de similaridade vetorial.\n\nQuais DUAS escolhas de indexação são apropriadas?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Criar um composite scalar index sobre todas as dimensões do vetor.", correct: false },
            { letter: "B", text: "Configurar um vector index para `/embedding` que corresponda à vector embedding policy.", correct: true },
            { letter: "C", text: "Excluir `/embedding/*` da indexing policy regular quando não é usado para filtros ou sorts escalares.", correct: true },
            { letter: "D", text: "Desabilitar toda a indexação do container, incluindo o vector index.", correct: false },
            { letter: "E", text: "Armazenar o vetor como uma string comma-separated para que o índice de range normal possa ranqueá-lo.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. O vector search do Cosmos DB não requer um composite scalar index sobre os elementos do vetor." },
            { correct: true, text: "Correta. Vector similarity search requer uma configuração de vector index/policy compatível no embedding path." },
            { correct: true, text: "Correta. Evitar indexação regular desnecessária de um payload vetorial grande pode reduzir overhead de indexação enquanto o vector indexing cuida da busca por similaridade." },
            { correct: false, text: "Incorreta. Desabilitar o vector index impede a aceleração e a capability de vector search pretendidas." },
            { correct: false, text: "Incorreta. Vector similarity requer uma representação vetorial e uma configuração de vector search, não ordenação lexical de string." }
        ],
        glossary: [
            "Cosmos DB: banco de dados NoSQL distribuído do Azure.",
            "vector index: índice que acelera buscas vetoriais.",
            "indexing policy: configuração que define quais paths são indexados.",
            "vector embedding policy: configuração que define como embeddings são indexados.",
            "scalar index: índice para campos escalares."
        ],
        generalExplanation: [
            "O Cosmos DB trata vector indexing separadamente do scalar indexing comum.",
            "Configure o vector path corretamente e evite trabalho de indexação regular que a aplicação não precisa.",
            "Isso reduz overhead de indexação."
        ],
        realWorld: [
            "Um container com vetores grandes pode excluir o path do vetor da indexação regular.",
            "O vector index cuida da busca por similaridade."
        ]
    },
    {
        id: 29,
        title: "Base-image trigger com imagem pública no ACR Task",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um ACR Task tem base-image triggering habilitado e já completou um build inicial. Seu Dockerfile começa com:\n\nFROM mcr.microsoft.com/dotnet/aspnet:8.0\n\nA Microsoft publica uma imagem patched sob a mesma tag 8.0. A base image está no MCR, não no seu ACR. O que você deve esperar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "O task pode ser triggered após o ACR detectar a atualização da public base-image durante sua verificação periódica.", correct: true },
            { letter: "B", text: "O task não pode reagir porque base-image triggers funcionam apenas para imagens armazenadas no mesmo ACR.", correct: false },
            { letter: "C", text: "O task roda imediatamente no exato momento em que o MCR publica a imagem patched.", correct: false },
            { letter: "D", text: "O task roda apenas após um commit de source-code porque uma tag update é ignorada.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Para registries públicos como o MCR, o ACR Tasks verifica atualizações de base-image periodicamente em vez de receber uma notificação imediata do mesmo registry." },
            { correct: false, text: "Incorreta. Base-image triggers podem rastrear public base images bem como imagens hospedadas no ACR." },
            { correct: false, text: "Incorreta. Trigger imediato se aplica quando o ACR pode receber a atualização de registry relevante diretamente; imagens públicas são verificadas em um intervalo." },
            { correct: false, text: "Incorreta. Uma tag estável de base-image pode triggerar um task dependente quando a imagem por trás dessa tag muda." }
        ],
        glossary: [
            "ACR: Azure Container Registry.",
            "ACR Task: tarefa de build automatizada do ACR.",
            "base-image trigger: gatilho que dispara rebuild quando a imagem base muda.",
            "MCR: Microsoft Container Registry.",
            "tag: rótulo mutável que aponta para uma imagem."
        ],
        generalExplanation: [
            "Uma tag estável de base-image pode triggerar rebuilds.",
            "Para repositórios públicos, a detecção é periódica.",
            "Base images hospedadas no ACR podem triggerar de forma mais direta."
        ],
        realWorld: [
            "Um ACR Task pode rebuildar automaticamente quando a imagem base muda.",
            "Para imagens públicas, a detecção ocorre em intervalos."
        ]
    },
    {
        id: 30,
        title: "CloudEvents schema no Event Grid para portabilidade",
        domain: "Connect to and consume Azure services",
        prompt: "Um custom Event Grid publisher integra sistemas de múltiplos vendors. Os consumers já entendem a especificação CNCF CloudEvents, e a equipe quer que o event envelope permaneça portável entre plataformas de eventing.\n\nQual publishing schema melhor atende ao requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Custom vendor JSON schema.", correct: false },
            { letter: "B", text: "AMQP message-body schema.", correct: false },
            { letter: "C", text: "Event Grid event schema.", correct: false },
            { letter: "D", text: "CloudEvents v1.0 schema.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um custom vendor schema aumenta o acoplamento e exige que consumers entendam um envelope não padronizado." },
            { correct: false, text: "Incorreta. Um AMQP message body não é um publishing schema do Event Grid e não fornece interoperabilidade CloudEvents." },
            { correct: false, text: "Incorreta. O schema nativo do Event Grid é suportado, mas é específico do Azure, então não atende ao requisito de portabilidade de forma tão direta." },
            { correct: true, text: "Correta. CloudEvents é o padrão vendor-neutral solicitado e é projetado para metadata de evento portátil." }
        ],
        glossary: [
            "Event Grid: serviço de roteamento de eventos do Azure.",
            "CloudEvents: especificação CNCF para eventos portáveis.",
            "event envelope: estrutura que envolve os dados do evento.",
            "CNCF: Cloud Native Computing Foundation.",
            "publishing schema: formato usado para publicar eventos."
        ],
        generalExplanation: [
            "Quando consumers já suportam CloudEvents e portabilidade é um requisito, use o schema CloudEvents em vez de um envelope específico do Azure ou custom.",
            "CloudEvents é vendor-neutral e amplamente suportado.",
            "Isso garante interoperabilidade entre plataformas."
        ],
        realWorld: [
            "Uma equipe pode publicar eventos no Event Grid usando CloudEvents.",
            "Consumers em outras plataformas podem processar os mesmos eventos."
        ]
    },
    {
        id: 31,
        title: "Timer trigger no Python v2 programming model",
        domain: "Connect to and consume Azure services",
        prompt: "Um novo Function App Python v2 do Azure deve rodar a cada 10 minutos. Qual decorator é uma definição válida de timer-trigger em `function_app.py`?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`@app.queue_trigger(arg_name=\"timer\", queue_name=\"0 */10 * * * *\", connection=\"AzureWebJobsStorage\")`", correct: false },
            { letter: "B", text: "`@app.timer_trigger(schedule=\"0 */10 * * * *\", arg_name=\"timer\")`", correct: true },
            { letter: "C", text: "`@app.schedule(cron=\"0 */10 * * * *\", output_name=\"timer\")`", correct: false },
            { letter: "D", text: "`@app.route(route=\"0 */10 * * * *\", methods=[\"TIMER\"])`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um queue trigger escuta Azure Queue Storage e não interpreta um queue name como timer schedule." },
            { correct: true, text: "Correta. O Python v2 programming model suporta um timer-trigger decorator com um schedule NCRONTAB e trigger argument name." },
            { correct: false, text: "Incorreta. Essa forma de argumento não é a declaração suportada de timer-trigger; use o schedule e o argument name documentados." },
            { correct: false, text: "Incorreta. O route decorator define um HTTP trigger; uma expressão NCRONTAB não é uma rota HTTP." }
        ],
        glossary: [
            "Python v2 programming model: modelo de programação de Functions baseado em decorators.",
            "timer trigger: binding que dispara uma função em um agendamento.",
            "NCRONTAB: formato de expressão cron usado pelo Azure Functions.",
            "queue trigger: binding que dispara uma função quando uma mensagem chega a uma fila.",
            "route: caminho HTTP de uma função."
        ],
        generalExplanation: [
            "Python v2 Functions define triggers com decorators em `function_app.py`.",
            "Um timer pode ser declarado com `@app.timer_trigger` e um schedule NCRONTAB.",
            "O <strong>arg_name</strong> define o parâmetro que recebe o timer."
        ],
        realWorld: [
            "Uma função agendada pode ser declarada com poucas linhas usando o modelo v2.",
            "O schedule NCRONTAB define a frequência de execução."
        ]
    },
    {
        id: 32,
        title: "Source trigger vs base-image trigger no ACR Task",
        domain: "Develop containerized solutions on Azure",
        prompt: "Uma equipe quer que um ACR Task faça build a partir da main branch sempre que houver commit de código. Eles explicitamente não querem rebuilds causados apenas por uma base-image update.\n\nQual configuração de task melhor atende ao requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Desabilitar o source trigger e manter apenas o base-image trigger habilitado.", correct: false },
            { letter: "B", text: "Habilitar um source-code commit trigger para main e desabilitar o base-image trigger.", correct: true },
            { letter: "C", text: "Habilitar ambos os triggers source e base-image e confiar em image tags para suprimir runs indesejados.", correct: false },
            { letter: "D", text: "Usar apenas execuções manuais `az acr run` e não habilitar nenhum trigger automatizado.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Isso faz o oposto do requisito." },
            { correct: true, text: "Correta. Isso implementa diretamente o trigger requerido e previne rebuilds apenas por base-image." },
            { correct: false, text: "Incorreta. Ambos os triggers permaneceriam ativos, então atualizações de base-image ainda poderiam causar runs." },
            { correct: false, text: "Incorreta. Runs manuais não satisfazem builds automáticos em commits da main branch." }
        ],
        glossary: [
            "ACR: Azure Container Registry.",
            "ACR Task: tarefa de build automatizada do ACR.",
            "source trigger: gatilho que dispara build em commit de código.",
            "base-image trigger: gatilho que dispara build em atualização da imagem base.",
            "main branch: branch principal do repositório."
        ],
        generalExplanation: [
            "ACR Tasks suporta triggers source e base-image independentes.",
            "Habilite apenas o comportamento de trigger que corresponde à deployment policy.",
            "O source trigger para main atende ao requisito."
        ],
        realWorld: [
            "Uma equipe pode configurar builds automáticos apenas em commits da main.",
            "Atualizações de base-image não disparam rebuilds indesejados."
        ]
    },
    {
        id: 33,
        title: "NumberGreaterThanOrEquals e StringIn no Event Grid",
        domain: "Connect to and consume Azure services",
        prompt: "Um custom Event Grid topic publica model-evaluation events cujo data contém `confidence` como número e `stage` como string. Uma subscription deve entregar apenas eventos onde `confidence >= 0.8` E `stage` é exatamente `production` ou `canary`.\n\nQuais DOIS advanced filters implementam o requisito?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "`NumberGreaterThanOrEquals` em `data.confidence` com value `0.8`.", correct: true },
            { letter: "B", text: "`StringIn` em `data.stage` com values `production` e `canary`.", correct: true },
            { letter: "C", text: "Um subject-ends-with filter com value `production`.", correct: false },
            { letter: "D", text: "`StringContains` em `data.stage` com value `prod`.", correct: false },
            { letter: "E", text: "`NumberLessThanOrEquals` em `data.confidence` com value `0.8`.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Este numeric advanced filter aceita valores de confidence no ou acima do threshold exigido." },
            { correct: true, text: "Correta. StringIn faz matching exato contra os valores de stage permitidos." },
            { correct: false, text: "Incorreta. O requisito se aplica a um campo no event data, não ao event subject." },
            { correct: false, text: "Incorreta. StringContains é mais amplo que o matching exato de stage e poderia aceitar valores não intencionais contendo a substring." },
            { correct: false, text: "Incorreta. Isso inverte o threshold e aceitaria eventos de baixa confidence em vez do conjunto exigido." }
        ],
        glossary: [
            "Event Grid: serviço de roteamento de eventos do Azure.",
            "advanced filter: filtro que avalia propriedades de dados do evento.",
            "NumberGreaterThanOrEquals: operador de filtro numérico.",
            "StringIn: operador de filtro que verifica se um valor está em uma lista.",
            "event data: payload de dados do evento."
        ],
        generalExplanation: [
            "Advanced filters do Event Grid podem combinar condições numéricas e de string.",
            "Filtros avançados diferentes são combinados com AND.",
            "Use um numeric threshold em `data.confidence` e StringIn em `data.stage`."
        ],
        realWorld: [
            "Uma subscription pode processar apenas eventos de alta confidence em stages específicos.",
            "A combinação de filtros garante entrega seletiva."
        ]
    },
    {
        id: 34,
        title: "Continuation token no Cosmos DB change feed pull model",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um worker Python consome Cosmos DB change feed usando o pull model. Ele processa todas as mudanças atualmente disponíveis e então desliga. No restart, ele deve continuar da última posição processada em vez de reler desde o início.\n\nO que a aplicação deve persistir?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Persistir o change-feed continuation token e retomar com esse token.", correct: true },
            { letter: "B", text: "Persistir o ID do último item alterado e rebuildar o iterator a partir desse ID.", correct: false },
            { letter: "C", text: "Persistir a account throughput setting junto com o último timestamp.", correct: false },
            { letter: "D", text: "Persistir o container ETag e usá-lo como change-feed cursor.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. O continuation token representa a posição no feed e permite que o próximo iterator retome daquele ponto." },
            { correct: false, text: "Incorreta. Um item ID não representa a posição no feed através de todas as mudanças e partições." },
            { correct: false, text: "Incorreta. Provisioned throughput e um timestamp não substituem o estado de continuation do SDK." },
            { correct: false, text: "Incorreta. O container resource ETag não é o estado de continuation para um pull-model change-feed iterator." }
        ],
        glossary: [
            "Cosmos DB: banco de dados NoSQL distribuído do Azure.",
            "change feed: feed de mudanças do Cosmos DB.",
            "pull model: modelo em que a aplicação puxa mudanças.",
            "continuation token: token que representa a posição no change feed.",
            "checkpoint: estado persistido de progresso."
        ],
        generalExplanation: [
            "Para o pull model, persista o continuation token como checkpoint.",
            "Reutilize-o no próximo change-feed read.",
            "Isso permite retomar do ponto correto após restart."
        ],
        realWorld: [
            "Um worker Python pode processar mudanças do Cosmos DB de forma incremental.",
            "O continuation token persistido garante que o processamento continue do ponto correto."
        ]
    },
    {
        id: 35,
        title: "Receiver da dead-letter subqueue no Service Bus",
        domain: "Connect to and consume Azure services",
        prompt: "Operations quer inspecionar mensagens que já foram movidas para a dead-letter subqueue de uma fila do Service Bus. O receiver normal da fila não retorna essas mensagens.\n\nO que a ferramenta de diagnóstico deve fazer?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Aumentar MaxDeliveryCount até que as dead-letter messages voltem para a active queue.", correct: false },
            { letter: "B", text: "Criar um receiver direcionado à dead-letter subqueue da fila.", correct: true },
            { letter: "C", text: "Mudar o sender para RECEIVE_AND_DELETE mode.", correct: false },
            { letter: "D", text: "Usar `peek_messages` na active queue e esperar que ele mescle active e dead-lettered messages.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Mudar MaxDeliveryCount não move automaticamente mensagens existentes da DLQ de volta para a active queue." },
            { correct: true, text: "Correta. A DLQ é uma subqueue e deve ser endereçada explicitamente por um receiver configurado para a dead-letter subqueue." },
            { correct: false, text: "Incorreta. Receive mode é uma setting de receiver e não expõe a DLQ." },
            { correct: false, text: "Incorreta. A active entity e a dead-letter subqueue são caminhos de recebimento separados." }
        ],
        glossary: [
            "Service Bus: serviço de mensageria do Azure.",
            "dead-letter subqueue: subfila que armazena mensagens não processáveis.",
            "receiver: componente que recebe mensagens de uma entidade.",
            "MaxDeliveryCount: número máximo de tentativas de entrega.",
            "peek_messages: operação que inspeciona mensagens sem bloqueá-las."
        ],
        generalExplanation: [
            "Mensagens dead-letter permanecem em uma subqueue dedicada.",
            "Ferramentas devem explicitamente receber dessa subqueue para inspecionar ou replay.",
            "O receiver normal da fila não acessa a DLQ."
        ],
        realWorld: [
            "Operations pode inspecionar mensagens dead-lettered usando um receiver da DLQ.",
            "Isso permite análise e correção de problemas."
        ]
    },
    {
        id: 36,
        title: "Dependências paralelas e dependentes no ACR Task",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um ACR Task constrói duas imagens. Um security scanner container deve rodar somente após ambas as imagens serem construídas, e o final push step deve aguardar o scanner.\n\nQual dependency graph está correto?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Rodar ambos os build steps em paralelo com `when: [\"-\"]`; definir o scanner `when` para ambos os build IDs; definir push `when` para o scanner ID.", correct: true },
            { letter: "B", text: "Remover todas as propriedades `when` e colocar o scanner primeiro no arquivo YAML.", correct: false },
            { letter: "C", text: "Rodar o scanner com `when: [\"-\"]` e fazer ambos os builds dependerem do scanner.", correct: false },
            { letter: "D", text: "Fazer o push depender apenas do primeiro build e rodar o scanner após o push.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Isso permite que builds independentes rodem concorrentemente, aguarda ambos antes do scan e gateia o push no scan bem-sucedido." },
            { correct: false, text: "Incorreta. Execução sequencial padrão segue a ordem do arquivo; colocar o scanner primeiro ainda o executaria antes das imagens serem construídas." },
            { correct: false, text: "Incorreta. O scanner iniciaria antes das imagens existirem e a direção da dependência está invertida." },
            { correct: false, text: "Incorreta. Isso pode publicar imagens antes do security scan terminar." }
        ],
        glossary: [
            "ACR: Azure Container Registry.",
            "ACR Task: tarefa de build automatizada do ACR.",
            "when: propriedade que define dependências entre steps.",
            "step ID: identificador de um step em uma task.",
            "dependency graph: grafo de dependências entre steps."
        ],
        generalExplanation: [
            "ACR Tasks podem combinar steps independentes em paralelo com dependências explícitas.",
            "O scanner deve aguardar ambos os builds.",
            "O push deve aguardar o scanner."
        ],
        realWorld: [
            "Um pipeline pode construir múltiplas imagens em paralelo e escanear antes do push.",
            "Isso acelera o build e garante segurança."
        ]
    },
    {
        id: 37,
        title: "Registro de Blueprint no Python v2 Function App",
        domain: "Connect to and consume Azure services",
        prompt: "Um Function App Python v2 grande é dividido em módulos. Um desenvolvedor define funções em um `Blueprint` em `orders.py`, mas nenhuma dessas funções aparece após o deployment. O `function_app.py` raiz cria `FunctionApp()`, mas nunca referencia o blueprint.\n\nO que está faltando?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Adicionar um Service Bus trigger ao blueprint mesmo que as funções sejam HTTP.", correct: false },
            { letter: "B", text: "Importar e registrar o blueprint com o `FunctionApp` raiz.", correct: true },
            { letter: "C", text: "Adicionar o nome do módulo blueprint ao `requirements.txt`.", correct: false },
            { letter: "D", text: "Mover todas as funções de volta para `__init__.py` e criar um function.json por função.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. O trigger type não tem relação com se o blueprint é registrado e descoberto." },
            { correct: true, text: "Correta. Funções de blueprint são descobertas através do registro com o application object." },
            { correct: false, text: "Incorreta. requirements.txt declara pacotes, não registro de módulo de aplicação." },
            { correct: false, text: "Incorreta. Isso reverte para a estrutura v1 mais antiga e não é necessário para apps v2 modulares." }
        ],
        glossary: [
            "Python v2 programming model: modelo de programação de Functions baseado em decorators.",
            "Blueprint: classe que permite organizar funções em módulos.",
            "FunctionApp: classe que representa a aplicação de Functions.",
            "register_blueprint: método que registra um blueprint na aplicação.",
            "function.json: arquivo de configuração de binding no modelo v1."
        ],
        generalExplanation: [
            "Blueprints suportam Function Apps Python v2 modulares.",
            "O FunctionApp raiz deve registrá-los para que o runtime descubra as funções.",
            "Use <strong>app.register_blueprint(bp)</strong> no function_app.py."
        ],
        realWorld: [
            "Uma equipe pode organizar funções em módulos separados usando blueprints.",
            "O registro no FunctionApp raiz garante que as funções sejam descobertas."
        ]
    },
    {
        id: 38,
        title: "Métricas vs trace sampling para alertas",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Uma equipe adicionou fixed-percentage OpenTelemetry sampling e agora um dashboard de troubleshooting construído a partir de raw trace rows mostra menos operações. Eles ainda precisam de um alerta que não seja distorcido por trace sampling.\n\nQual fonte de telemetria é a melhor base quando uma métrica OpenTelemetry equivalente está disponível?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar a métrica OpenTelemetry equivalente para o alerta.", correct: true },
            { letter: "B", text: "Usar container restart count como proxy para operation volume.", correct: false },
            { letter: "C", text: "Desabilitar todo o monitoring quando trace sampling está habilitado.", correct: false },
            { letter: "D", text: "Usar raw retained trace-row count como total operation count.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Métricas não são reduzidas por trace sampling da mesma forma que sampled span rows, então uma métrica equivalente evita a distorção de trace-row." },
            { correct: false, text: "Incorreta. Container restarts não medem request ou operation volume." },
            { correct: false, text: "Incorreta. Sampling não torna o monitoring inutilizável; escolha telemetria que corresponda ao requisito de medição." },
            { correct: false, text: "Incorreta. Sampling intencionalmente reduz retained trace rows, então sua contagem bruta pode subestimar total operations." }
        ],
        glossary: [
            "OpenTelemetry: padrão aberto para observabilidade.",
            "sampling: redução do volume de telemetria coletada.",
            "métrica: tipo de telemetria que representa medições agregadas.",
            "trace: tipo de telemetria que representa operações distribuídas.",
            "alert: notificação baseada em condição configurada."
        ],
        generalExplanation: [
            "Quando um alerta pode ser expresso como métrica, prefira a métrica em vez de uma contagem bruta de sampled trace rows.",
            "Métricas não são afetadas por trace sampling da mesma forma.",
            "Isso garante alertas precisos."
        ],
        realWorld: [
            "Um alerta de volume de operações deve usar métricas em vez de trace rows.",
            "Métricas fornecem uma visão mais precisa do volume real."
        ]
    },
    {
        id: 39,
        title: "Dependências entre steps no ACR Task",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um ACR multi-step task constrói uma imagem, roda integration tests em um container e faz push da imagem somente se os testes tiverem sucesso. O YAML relevante usa step IDs build e tests.\n\nQuais DUAS dependency settings satisfazem o requisito?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Definir `when: [\"build\"]` no step tests.", correct: true },
            { letter: "B", text: "Definir `when: [\"tests\"]` no step push.", correct: true },
            { letter: "C", text: "Definir `when: [\"build\"]` no step push.", correct: false },
            { letter: "D", text: "Definir `repeat: 1` no step push.", correct: false },
            { letter: "E", text: "Definir `when: [\"-\"]` no step tests.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Isso faz os tests aguardarem o build step terminar com sucesso." },
            { correct: true, text: "Correta. Isso faz o push aguardar o tests step completar com sucesso." },
            { correct: false, text: "Incorreta. Isso permitiria o push após o build mesmo se os tests não tiverem completado." },
            { correct: false, text: "Incorreta. repeat controla retries de um step; não cria dependência de sucesso dos tests." },
            { correct: false, text: "Incorreta. Um dash remove dependências, então tests poderiam iniciar antes do image build estar pronto." }
        ],
        glossary: [
            "ACR: Azure Container Registry.",
            "ACR Task: tarefa de build automatizada do ACR.",
            "when: propriedade que define dependências entre steps.",
            "step ID: identificador de um step em uma task.",
            "integration tests: testes que validam a integração entre componentes."
        ],
        generalExplanation: [
            "ACR Tasks usa step IDs e a propriedade `when` para expressar dependências.",
            "O test step deve depender do build.",
            "O push deve depender dos tests."
        ],
        realWorld: [
            "Um pipeline pode construir, testar e só então fazer push da imagem.",
            "Isso garante que apenas imagens validadas sejam publicadas."
        ]
    },
    {
        id: 40,
        title: "Correlation filter no Service Bus para igualdade exata",
        domain: "Connect to and consume Azure services",
        prompt: "Uma subscription de tópico do Service Bus deve aceitar mensagens onde as application properties são `tenant = \"contoso\"` e `type = \"invoice\"`. Apenas igualdade exata de propriedades é requerida.\n\nQual filter style é o melhor encaixe?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar message deferral como subscription filter.", correct: false },
            { letter: "B", text: "Usar um FalseFilter e confiar em retry para fazer mensagens correspondentes aparecerem.", correct: false },
            { letter: "C", text: "Usar um TrueFilter e descartar mensagens não correspondentes no consumer.", correct: false },
            { letter: "D", text: "Usar um correlation filter configurado com os valores de application-property requeridos.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Deferral é uma ação de settlement do receiver, não um mecanismo de filtragem de subscription de tópico." },
            { correct: false, text: "Incorreta. FalseFilter não corresponde a nada, independentemente do comportamento de retry." },
            { correct: false, text: "Incorreta. Isso entrega todas as mensagens à subscription e transfere trabalho de filtragem evitável para a aplicação." },
            { correct: true, text: "Correta. Correlation filters são projetados para matching exato eficiente em system e application properties." }
        ],
        glossary: [
            "Service Bus: serviço de mensageria do Azure.",
            "correlation filter: filtro que faz matching exato de propriedades.",
            "TrueFilter: filtro que corresponde a todas as mensagens.",
            "FalseFilter: filtro que não corresponde a nenhuma mensagem.",
            "application property: propriedade customizada de uma mensagem."
        ],
        generalExplanation: [
            "Quando o requisito é igualdade exata em propriedades conhecidas, um correlation filter é uma escolha natural de subscription filter do Service Bus.",
            "Ele é eficiente para matching exato.",
            "Evita filtragem desnecessária no consumer."
        ],
        realWorld: [
            "Uma subscription pode receber apenas mensagens de um tenant e tipo específicos.",
            "O correlation filter garante matching exato."
        ]
    },
    {
        id: 41,
        title: "Módulo RediSearch no Azure Managed Redis",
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
            "KNN: K-Nearest Neighbors."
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
        id: 42,
        title: "Query items com partition key no Cosmos DB Python",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um container do Cosmos DB for NoSQL é particionado por `/tenantId`. Uma API Python deve retornar documentos ativos para um tenant. O tenant ID vem da requisição e não deve ser concatenado no texto da consulta.\n\nQual código é melhor?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`container.query_items(query='SELECT * FROM c WHERE c.tenantId = @tenant AND c.active = true', parameters=[{'name':'@tenant','value':tenant_id}], partition_key=tenant_id)`", correct: true },
            { letter: "B", text: "`container.query_items(query=f\"SELECT * FROM c WHERE c.tenantId = '{tenant_id}' AND c.active = true\", enable_cross_partition_query=True)`", correct: false },
            { letter: "C", text: "`container.read_all_items(partition_key=tenant_id, filter='active=true')`", correct: false },
            { letter: "D", text: "`container.query_items(query='SELECT * FROM c WHERE c.active = true', partition_key='@tenant')`", correct: false }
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
            "Para uma partição conhecida, combine uma consulta SQL parametrizada com o valor real da partition key.",
            "Isso evita injeção e trabalho cross-partition desnecessário.",
            "Use <strong>parameters</strong> e <strong>partition_key=tenant_id</strong>."
        ],
        realWorld: [
            "Uma API multi-tenant pode consultar dados de um tenant específico de forma segura e eficiente.",
            "A parametrização previne injeção SQL e a partition key otimiza o roteamento."
        ]
    },
    {
        id: 43,
        title: "EXPLAIN ANALYZE para diagnóstico de query pgvector",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma consulta pgvector tornou-se lenta após a tabela crescer de 50.000 para 20 milhões de linhas. Antes de alterar parâmetros de índice, você quer evidências mostrando se o índice ANN é usado, se ocorre sequential scan e onde tempo e leituras de buffer são gastos.\n\nQual comando é mais útil?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`EXPLAIN (ANALYZE, VERBOSE, BUFFERS) SELECT ...`", correct: true },
            { letter: "B", text: "`SHOW vector.index_usage FOR SELECT ...`", correct: false },
            { letter: "C", text: "`VACUUM FULL SELECT ...`", correct: false },
            { letter: "D", text: "`SET hnsw.ef_search = 1; SELECT ...`", correct: false }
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
        id: 44,
        title: "Série temporal de exceções com bin no KQL",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Exceções de aplicação são armazenadas em AppExceptions. Você precisa de uma série temporal mostrando o número de exceções em buckets de cinco minutos durante a última hora.\n\nQual consulta KQL está correta?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`AppExceptions | where TimeGenerated > ago(1h) | summarize ExceptionCount=count() by bin(TimeGenerated, 5m)`", correct: true },
            { letter: "B", text: "`AppExceptions | where TimeGenerated > ago(5m) | summarize ExceptionCount=avg(DurationMs) by bin(TimeGenerated, 1h)`", correct: false },
            { letter: "C", text: "`AppExceptions | project bin(TimeGenerated, 5m), count()`", correct: false },
            { letter: "D", text: "`AppDependencies | where TimeGenerated > ago(1h) | summarize ExceptionCount=count() by Target`", correct: false }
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
        id: 45,
        title: "Operador cosine <=> no pgvector",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma tabela PostgreSQL armazena embeddings normalizados na coluna embedding vector(1536). As consultas ranqueiam linhas por distância cosine.\n\nQual operador pgvector deve aparecer no ORDER BY?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`<=>`", correct: true },
            { letter: "B", text: "`<->`", correct: false },
            { letter: "C", text: "`<+>`", correct: false },
            { letter: "D", text: "`<#>`", correct: false }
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
        id: 46,
        title: "Traffic weights entre revisions no Container Apps",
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
            "Container Apps: serviço serverless gerenciado para containers do Azure.",
            "revision: versão imutável de um Container App.",
            "multiple revision mode: modo que permite múltiplas revisions ativas simultaneamente.",
            "traffic weight: porcentagem de tráfego roteada para uma revision.",
            "canary deployment: estratégia de liberação gradual de tráfego."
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
        id: 47,
        title: "Índice HNSW com vector_cosine_ops",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "A aplicação executa esta consulta:\n\nSELECT id\nFROM docs\nORDER BY embedding <=> $1\nLIMIT 20;\n\nQual definição de índice está alinhada com o operador de distância dessa consulta?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`CREATE INDEX ON docs USING hnsw (embedding vector_ip_ops);`", correct: false },
            { letter: "B", text: "`CREATE INDEX ON docs USING hnsw (embedding vector_cosine_ops);`", correct: true },
            { letter: "C", text: "`CREATE INDEX ON docs USING btree (embedding);`", correct: false },
            { letter: "D", text: "`CREATE INDEX ON docs USING hnsw (embedding vector_l2_ops);`", correct: false }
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
        id: 48,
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
        id: 49,
        title: "maxUnavailable e maxSurge no rolling update do AKS",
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
        id: 50,
        title: "service_bus_queue_trigger no Python v2",
        domain: "Connect to and consume Azure services",
        prompt: "Uma Function Python v2 do Azure deve executar sempre que uma mensagem chegar à fila jobs. As informações de conexão do Service Bus são armazenadas em uma Function App setting chamada ServiceBusConnection.\n\nQual decorator é apropriado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`@app.route(route='jobs', connection='ServiceBusConnection')`", correct: false },
            { letter: "B", text: "`@app.service_bus_queue_trigger(arg_name='msg', queue_name='jobs', connection='ServiceBusConnection')`", correct: true },
            { letter: "C", text: "`@app.event_grid_trigger(arg_name='msg', queue_name='jobs')`", correct: false },
            { letter: "D", text: "`@app.timer_trigger(arg_name='msg', schedule='ServiceBusConnection')`", correct: false }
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
        id: 51,
        title: "Dimensão fixa na coluna vector do pgvector",
        domain: "Develop AI solutions by using Azure data management services",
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
        id: 52,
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
        id: 53,
        title: "Settlement de mensagens Peek-Lock no Service Bus",
        domain: "Connect to and consume Azure services",
        prompt: "Um receiver do Service Bus usa Peek-Lock mode. Para três resultados de processamento, escolha os settlements que preservam o comportamento pretendido.\n\nQuais TRÊS afirmações estão corretas?\n\nSelecione TRÊS.",
        options: [
            { letter: "A", text: "Para um schema permanentemente inválido que deve ser inspecionado depois, chamar `dead_letter_message(message, reason=...)`.", correct: true },
            { letter: "B", text: "Após um commit bem-sucedido, chamar `abandon_message(message)` para evitar entrega duplicada.", correct: false },
            { letter: "C", text: "Após um timeout transiente, chamar `complete_message(message)` para que outro receiver possa tentar novamente.", correct: false },
            { letter: "D", text: "Para um timeout downstream transiente que deve ser retentado, chamar `abandon_message(message)`.", correct: true },
            { letter: "E", text: "Após a transação de banco commitar com sucesso, chamar `complete_message(message)`.", correct: true }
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
        id: 54,
        title: "StringIn advanced filter no Event Grid",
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
        id: 55,
        title: "Join por OperationId entre AppRequests e AppDependencies",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "O Application Insights armazena requisições de entrada em AppRequests e chamadas de saída em AppDependencies. Você precisa das linhas de dependência com falha que pertencem a requisições chamadas POST /chat, usando o identificador de operação de trace distribuído compartilhado.\n\nQual formato KQL é apropriado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`AppRequests | where Name == 'POST /chat' | join kind=inner (AppDependencies | where Success == false) on DurationMs`", correct: false },
            { letter: "B", text: "`AppRequests | where Name == 'POST /chat' | union (AppDependencies | where Success == false)`", correct: false },
            { letter: "C", text: "`AppRequests | where Name == 'POST /chat' | project OperationId, RequestId=Id | join kind=inner (AppDependencies | where Success == false) on OperationId`", correct: true },
            { letter: "D", text: "`AppDependencies | where Name == 'POST /chat' | summarize count() by Target`", correct: false }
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
        id: 56,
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
        id: 57,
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
        id: 58,
        title: "Indexing policy exclude de path no Cosmos DB",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um container do Cosmos DB for NoSQL armazena campos id, tenantId, title, embedding e rawText. rawText é grande e nunca aparece em filtros, ordenações ou projeções que dependem de indexação. O custo de RU de escrita tornou-se significativo.\n\nQual mudança na indexing policy está mais diretamente alinhada ao requisito, preservando índices para as outras propriedades?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Excluir `/tenantId/?` e manter `/rawText/?` indexado.", correct: false },
            { letter: "B", text: "Excluir o path `/rawText/?` da indexing policy regular.", correct: true },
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
        id: 59,
        title: "Managed identity e AcrPull no App Service",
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
        id: 60,
        title: "targetPort incorreto no ingress do Container Apps",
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
    }
]