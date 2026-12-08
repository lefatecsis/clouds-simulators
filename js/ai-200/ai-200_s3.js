const originalQuestions = [
    {
        id: 1,
        title: "Function Python v2 com HTTP trigger e output binding para Service Bus",
        domain: "Connect to and consume Azure services",
        prompt: "Uma Function Python v2 com HTTP trigger deve retornar uma resposta HTTP e também enfileirar o request ID na fila `audit` do Service Bus por meio de um output binding.\n\nQuais DUAS peças são necessárias na definição da function?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Um decorator `service_bus_queue_output` cujo `arg_name` corresponde a um parâmetro `Out[...]` na assinatura da function.", correct: true },
            { letter: "B", text: "Um timer trigger que periodicamente faz flush da resposta HTTP.", correct: false },
            { letter: "C", text: "Um segundo Service Bus queue trigger na mesma function.", correct: false },
            { letter: "D", text: "Um decorator de HTTP route trigger para a requisição de entrada.", correct: true },
            { letter: "E", text: "Um objeto Kubernetes Service para a Function.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. O output binding do Service Bus é definido pelo decorator e populado por meio do parâmetro de output correspondente." },
            { correct: false, text: "Incorreta. A resposta é retornada pela invocação HTTP; um timer não tem relação com o requisito de output binding." },
            { correct: false, text: "Incorreta. Um queue trigger adicionaria outro input trigger em vez de definir o output necessário." },
            { correct: true, text: "Correta. A requisição HTTP deve ser representada por um HTTP trigger/binding." },
            { correct: false, text: "Incorreta. Bindings do Azure Functions não exigem um objeto Kubernetes Service." }
        ],
        glossary: [
            "HTTP trigger: binding que dispara uma function a partir de uma requisição HTTP.",
            "Output binding: binding que envia dados de uma function para um serviço externo.",
            "Service Bus queue: fila de mensagens do Azure Service Bus.",
            "arg_name: nome do parâmetro Python que recebe os dados do binding.",
            "Python v2 programming model: modelo de programação de Functions baseado em decorators."
        ],
        generalExplanation: [
            "A Function precisa de seu HTTP trigger e de um output binding de fila do Service Bus.",
            "No Python v2, o decorator de output e o parâmetro de output correspondente definem a escrita adicional no Service Bus.",
            "A resposta HTTP é retornada pela própria invocação do HTTP trigger."
        ],
        realWorld: [
            "Uma API serverless pode responder ao cliente e, ao mesmo tempo, registrar o request ID em uma fila de auditoria.",
            "Isso desacopla a resposta HTTP do processamento assíncrono de auditoria."
        ]
    },
    {
        id: 2,
        title: "Rotação de secret versionless no Key Vault com Container App",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um Container App referencia o secret `ModelKey` do Key Vault com uma URI versionless. A user-assigned identity tem permissão para ler o secret. Uma nova versão habilitada é criada no Key Vault e nenhuma configuração da aplicação é alterada.\n\nQual comportamento você deve esperar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "O Container App precisa ser excluído e recriado porque referências do Key Vault não podem rotacionar.", correct: false },
            { letter: "B", text: "A aplicação recebe tanto o valor antigo quanto o novo do secret em duas variáveis de ambiente.", correct: false },
            { letter: "C", text: "A aplicação recupera automaticamente a versão mais nova dentro da janela de refresh documentada, e revisions ativas que a usam como variável de ambiente são reiniciadas para capturá-la.", correct: true },
            { letter: "D", text: "A referência permanece permanentemente fixada na versão que existia quando o Container App foi criado.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Referências versionless do Key Vault suportam acompanhar novas versões do secret sem recriar a aplicação." },
            { correct: false, text: "Incorreta. Uma única referência de secret resolve para um valor atual; o Container Apps não injeta todas as versões do secret." },
            { correct: true, text: "Correta. Referências versionless de secret do Key Vault são periodicamente atualizadas e revisions ativas que usam o secret via variáveis de ambiente são reiniciadas quando o valor mais novo é resolvido." },
            { correct: false, text: "Incorreta. Uma referência versionless do Key Vault é projetada para acompanhar a versão mais recente em vez de fixar uma versão para sempre." }
        ],
        glossary: [
            "versionless URI: URI de secret do Key Vault sem versão explícita.",
            "user-assigned identity: identidade gerenciada atribuída manualmente a um recurso Azure.",
            "revision: versão imutável de um Container App.",
            "refresh window: janela de tempo em que a plataforma atualiza a referência do secret.",
            "Key Vault: serviço de armazenamento de segredos do Azure."
        ],
        generalExplanation: [
            "Uma referência versionless do Key Vault no Container Apps pode acompanhar a versão mais recente do secret.",
            "A plataforma atualiza a referência e reinicia revisions ativas que precisam do novo valor da variável de ambiente.",
            "Isso permite rotação de secrets sem alterar a configuração da aplicação."
        ],
        realWorld: [
            "Uma aplicação pode rotacionar credenciais automaticamente sem redeploy.",
            "A referência versionless garante que a versão mais recente seja usada após o refresh."
        ]
    },
    {
        id: 3,
        title: "Busca vetorial híbrida com filtro de tenant no Azure Managed Redis",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um índice de busca do Azure Managed Redis armazena documentos para muitos tenants. Cada item tem um campo string como `tenant = \"contoso\"` e um campo de embedding. Uma consulta deve restringir candidatos a um tenant antes do ranking nearest-neighbor.\n\nQuais DUAS escolhas de schema/consulta suportam esse design de busca híbrida?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Depender de uma conexão de cliente Redis por tenant, omitindo metadados de tenant do índice.", correct: false },
            { letter: "B", text: "Indexar `embedding` como um campo vetorial e aplicar KNN/vector search após o filtro de tenant.", correct: true },
            { letter: "C", text: "Usar a string de tenant como métrica de distância vetorial.", correct: false },
            { letter: "D", text: "Armazenar o identificador de tenant apenas dentro dos bytes do vetor e decodificá-lo após o ranking KNN.", correct: false },
            { letter: "E", text: "Indexar `tenant` como um campo TAG usado por um filtro de metadados exato.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Separação de conexões não fornece um predicado de tenant dentro de um índice de busca compartilhado." },
            { correct: true, text: "Correta. O campo vetorial fornece o ranking nearest-neighbor sobre o conjunto de candidatos selecionado pelo predicado de metadados." },
            { correct: false, text: "Incorreta. A identidade do tenant é metadado categórico, não uma métrica de similaridade vetorial." },
            { correct: false, text: "Incorreta. Isso impede o motor de busca de filtrar candidatos por tenant antes do ranking vetorial." },
            { correct: true, text: "Correta. Um campo TAG é adequado para filtragem categórica exata, como identificadores de tenant." }
        ],
        glossary: [
            "Azure Managed Redis: oferta gerenciada de Redis do Azure.",
            "KNN: K-Nearest Neighbors, busca pelos k vizinhos mais próximos.",
            "TAG field: campo de índice que suporta filtragem exata por categoria.",
            "nearest-neighbor: vizinho mais próximo, técnica de busca por similaridade.",
            "hybrid search: busca que combina filtragem de metadados com ranking vetorial."
        ],
        generalExplanation: [
            "Busca vetorial híbrida com reconhecimento de tenant precisa de metadados de tenant pesquisáveis e um campo vetorial.",
            "Aplique o filtro exato de tenant ao campo TAG indexado e realize o ranking KNN no campo vetorial.",
            "Isso garante isolamento e relevância."
        ],
        realWorld: [
            "Um sistema RAG multi-tenant pode restringir a busca vetorial aos documentos de um tenant específico.",
            "A combinação de TAG e campo vetorial garante isolamento e ranking eficiente."
        ]
    },
    {
        id: 4,
        title: "Change feed pull model do Cosmos DB para um partition key específico",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um worker Python usa o change feed pull model do Cosmos DB. Ele deve processar mudanças apenas para o partition key de tenant `contoso`, não para o restante do container.\n\nQual abordagem é mais apropriada?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Ler o change feed completo do container e depender de uma cláusula SQL `WHERE` dentro da API do change feed.", correct: false },
            { letter: "B", text: "Criar um índice composto em `/tenantId` e esperar que o change feed emita apenas aquele tenant.", correct: false },
            { letter: "C", text: "Usar um filtro de subscription do Service Bus contra registros do change feed do Cosmos DB sem ler o Cosmos DB.", correct: false },
            { letter: "D", text: "Chamar `query_items_change_feed(..., partition_key=\"contoso\")` para esse partition key.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. A API do change feed pull model não usa uma cláusula SQL WHERE normal para esse propósito; use o parâmetro de partition key." },
            { correct: false, text: "Incorreta. Um índice composto não altera quais partições lógicas o leitor do change feed consome." },
            { correct: false, text: "Incorreta. Filtros do Service Bus operam em mensagens do Service Bus e não filtram diretamente o change feed do Cosmos DB." },
            { correct: true, text: "Correta. O pull model suporta escopo de leituras do change feed para um valor específico de partition key." }
        ],
        glossary: [
            "change feed: feed de mudanças do Cosmos DB que registra inserções e atualizações.",
            "pull model: modelo em que a aplicação puxa mudanças e gerencia o progresso.",
            "partition key: chave que define a partição lógica dos dados.",
            "partition_key: parâmetro do SDK que especifica o valor da partition key.",
            "continuation token: token que representa a posição no change feed."
        ],
        generalExplanation: [
            "O pull model do Cosmos DB pode ler mudanças para um partition key específico fornecendo o valor da partition key à requisição do change feed.",
            "Isso evita varredura desnecessária de todo o container.",
            "O processamento fica restrito ao tenant desejado."
        ],
        realWorld: [
            "Um worker pode processar mudanças apenas para um tenant específico sem escanear o container inteiro.",
            "Isso melhora a eficiência e o isolamento."
        ]
    },
    {
        id: 5,
        title: "Bounded staleness no Cosmos DB",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma conta do Cosmos DB for NoSQL replica dados em múltiplas regiões. A aplicação não exige que toda leitura retorne a escrita confirmada mais recente, mas o negócio exige um limite superior determinístico de staleness entre regiões expresso como um número máximo de versões de item ou um intervalo máximo de tempo.\n\nQual nível de consistência é projetado para esse requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Eventual", correct: false },
            { letter: "B", text: "Strong", correct: false },
            { letter: "C", text: "Bounded staleness", correct: true },
            { letter: "D", text: "Session", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Consistência Eventual não fornece um número máximo determinístico de versões ou intervalo de tempo pelo qual as leituras devem se atualizar." },
            { correct: false, text: "Incorreta. Consistência Strong fornece leituras linearizáveis em vez de permitir uma janela de staleness configurável, e tem trade-offs diferentes de disponibilidade e latência." },
            { correct: true, text: "Correta. Bounded staleness garante que o lag de replicação permaneça dentro de K versões ou T tempo configurados, o que for atingido primeiro." },
            { correct: false, text: "Incorreta. Session consistency fornece read-your-writes e garantias relacionadas dentro de uma sessão, mas não define um limite global K-ou-T de staleness entre regiões." }
        ],
        glossary: [
            "Bounded staleness: nível de consistência com limite determinístico de staleness.",
            "staleness: atraso entre a escrita e sua visibilidade em leituras.",
            "Eventual consistency: nível de consistência sem garantia de ordem.",
            "Strong consistency: nível de consistência mais forte, com maior custo.",
            "Session consistency: nível de consistência com read-your-writes por sessão."
        ],
        generalExplanation: [
            "Use Bounded staleness quando a aplicação pode tolerar leituras stale mas exige um limite máximo determinístico em versões (K) ou tempo (T).",
            "Isso equilibra disponibilidade e consistência.",
            "O limite é configurável conforme a necessidade do negócio."
        ],
        realWorld: [
            "Uma aplicação global pode aceitar leituras ligeiramente desatualizadas dentro de um limite controlado.",
            "Bounded staleness garante que os dados não fiquem stale além do configurado."
        ]
    },
    {
        id: 6,
        title: "Filtro numérico avançado no Event Grid",
        domain: "Connect to and consume Azure services",
        prompt: "Eventos customizados do Event Grid contêm o campo numérico `data.confidence`. A subscription deve entregar apenas eventos com confidence de 0.80 até 0.95 inclusive.\n\nQual filtro avançado é o encaixe mais direto?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um filtro `StringContains` na representação textual de confidence.", correct: false },
            { letter: "B", text: "Um prefixo de subject `0.80` e sufixo `0.95`.", correct: false },
            { letter: "C", text: "Um filtro avançado `NumberInRange` em `data.confidence` para o intervalo 0.80–0.95.", correct: true },
            { letter: "D", text: "Um TrueFilter e filtrar os eventos somente após todos chegarem ao webhook.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Matching de string não é a forma correta de aplicar semântica de intervalo numérico." },
            { correct: false, text: "Incorreta. Filtros de subject operam na string do subject do evento, não em um campo numérico de dados." },
            { correct: true, text: "Correta. Filtros avançados do Event Grid suportam matching de intervalo numérico em campos de dados do evento." },
            { correct: false, text: "Incorreta. Isso envia todos os eventos e não usa o filtro da subscription do Event Grid para impor a seleção solicitada." }
        ],
        glossary: [
            "NumberInRange: operador de filtro avançado do Event Grid para intervalos numéricos.",
            "advanced filter: filtro do Event Grid que avalia propriedades de dados.",
            "subject: campo do evento que identifica o recurso de origem.",
            "Event Grid: serviço de roteamento de eventos do Azure.",
            "webhook: endpoint HTTP que recebe eventos."
        ],
        generalExplanation: [
            "Use um filtro avançado numérico do Event Grid para um requisito de intervalo numérico em dados do evento.",
            "O filtro <strong>NumberInRange</strong> verifica se data.confidence está entre 0.80 e 0.95.",
            "Isso garante entrega seletiva baseada no valor numérico."
        ],
        realWorld: [
            "Uma subscription pode processar apenas eventos com confiança dentro de um intervalo aceitável.",
            "Isso reduz ruído e melhora a qualidade dos eventos entregues."
        ]
    },
    {
        id: 7,
        title: "Multiple revision mode com label no Container Apps",
        domain: "Develop containerized solutions on Azure",
        prompt: "Uma equipe precisa que a revision `api--v1` e a revision `api--v2` do mesmo Container App permaneçam ativas simultaneamente. O QA deve acessar v2 por uma URL estável específica de label, enquanto o tráfego de produção continua usando v1.\n\nQual configuração melhor suporta isso?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar multiple-revision mode e atribuir uma label a v2, mantendo o tráfego de produção em v1.", correct: true },
            { letter: "B", text: "Desabilitar ingress e usar uma tag de repositório do ACR como endpoint de QA.", correct: false },
            { letter: "C", text: "Criar duas regras de escala KEDA com nomes diferentes.", correct: false },
            { letter: "D", text: "Usar single-revision mode e desativar v1 assim que v2 for criada.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Multiple-revision mode permite múltiplas revisions ativas, e labels podem fornecer endpoints estáveis específicos de revision." },
            { correct: false, text: "Incorreta. Uma tag de imagem não é um endpoint de rede para uma revision em execução." },
            { correct: false, text: "Incorreta. Regras de escala afetam contagem de réplicas, não roteamento específico de revision ou URLs." },
            { correct: false, text: "Incorreta. Single-revision mode não mantém ambas as versões ativas para roteamento separado." }
        ],
        glossary: [
            "multiple-revision mode: modo que permite múltiplas revisions ativas simultaneamente.",
            "label: rótulo que fornece URL estável específica de revision.",
            "revision: versão imutável de um Container App.",
            "KEDA: Kubernetes Event-driven Autoscaling.",
            "single-revision mode: modo com apenas uma revision ativa."
        ],
        generalExplanation: [
            "Multiple-revision mode é apropriado quando revisions antigas e novas devem estar ativas simultaneamente.",
            "Uma label de revision pode expor um endpoint estável específico de label para QA.",
            "O tráfego de produção continua na revision estável."
        ],
        realWorld: [
            "Uma equipe pode testar uma nova versão em QA sem afetar produção.",
            "A label fornece uma URL estável para a revision de teste."
        ]
    },
    {
        id: 8,
        title: "Imagens imutáveis no AKS com tags e digests",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um Deployment no AKS usa a imagem `contosoacr.azurecr.io/api:prod` com `imagePullPolicy: IfNotPresent`. A tag `prod` é movida para uma nova imagem, mas alguns nodes continuam executando a imagem em cache anteriormente após os Pods serem recriados.\n\nQual prática de deployment melhor remove essa ambiguidade?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Alterar o nome do ConfigMap em cada deployment, mantendo a referência de imagem inalterada.", correct: false },
            { letter: "B", text: "Definir `restartPolicy: Never` nos Pods do Deployment.", correct: false },
            { letter: "C", text: "Continuar reutilizando `prod` e excluir o Service antes de cada rollout.", correct: false },
            { letter: "D", text: "Publicar tags de versão imutáveis ou digests e atualizar o Deployment para a referência exata da nova imagem em cada release.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Alterar nomes de configuração não identifica o novo artefato de imagem." },
            { correct: false, text: "Incorreta. Deployments esperam Pods reiniciáveis; isso não resolve identidade de imagem mutável ou caching." },
            { correct: false, text: "Incorreta. Excluir o Service não controla qual manifesto de imagem o kubelet seleciona do cache." },
            { correct: true, text: "Correta. Referências imutáveis únicas tornam a imagem pretendida explícita e evitam depender de uma tag mutável com uma política de pull que permite cache." }
        ],
        glossary: [
            "imagePullPolicy: política que define quando o kubelet deve puxar a imagem.",
            "IfNotPresent: política que só puxa a imagem se ela não estiver presente localmente.",
            "digest: hash criptográfico que identifica unicamente uma imagem.",
            "tag mutável: tag que pode apontar para imagens diferentes ao longo do tempo.",
            "kubelet: agente do Kubernetes que roda em cada node."
        ],
        generalExplanation: [
            "Use referências imutáveis de imagem para releases.",
            "Atualizar o Deployment para uma tag de versão única ou digest torna a imagem selecionada explícita em todos os nodes.",
            "Isso evita ambiguidade causada por tags mutáveis e cache."
        ],
        realWorld: [
            "Um pipeline de release pode usar digests para garantir que a imagem aprovada seja executada exatamente.",
            "Isso elimina diferenças entre nodes causadas por cache de imagens."
        ]
    },
    {
        id: 9,
        title: "KQL com arg_max por ProblemId em AppExceptions",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Exceções do Application Insights são armazenadas em `AppExceptions`. Operations quer uma linha representativa por `ProblemId`: especificamente, a linha de exceção registrada mais recentemente para cada problema durante as últimas 24 horas, incluindo as outras colunas dessa linha.\n\nQual padrão de consulta KQL melhor satisfaz o requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`AppExceptions | where TimeGenerated > ago(24h) | summarize Total=sum(ItemCount) by ProblemId`", correct: false },
            { letter: "B", text: "`AppExceptions | where TimeGenerated > ago(24h) | top 1 by TimeGenerated desc`", correct: false },
            { letter: "C", text: "`AppExceptions | where TimeGenerated > ago(24h) | summarize Latest=max(TimeGenerated) by ProblemId`", correct: false },
            { letter: "D", text: "`AppExceptions | where TimeGenerated > ago(24h) | summarize arg_max(TimeGenerated, *) by ProblemId`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Somar `ItemCount` mede frequência de exceções e não seleciona o registro mais recente para cada problema." },
            { correct: false, text: "Incorreta. `top 1` retorna apenas a exceção mais recente de todo o conjunto de resultados, não uma linha mais recente para cada `ProblemId`." },
            { correct: false, text: "Incorreta. `max(TimeGenerated)` retorna o timestamp mais recente por problema, mas não as outras colunas da linha que produziu esse timestamp." },
            { correct: true, text: "Correta. `arg_max(TimeGenerated, *) by ProblemId` retorna a linha com o timestamp máximo para cada problema e inclui as outras colunas dessa linha." }
        ],
        glossary: [
            "arg_max: função KQL que retorna a linha com o valor máximo de uma coluna.",
            "ProblemId: identificador que agrupa exceções do mesmo tipo de problema.",
            "AppExceptions: tabela de telemetria de exceções no Application Insights.",
            "summarize: operador KQL que agrega dados.",
            "ItemCount: peso de amostragem de uma linha de telemetria."
        ],
        generalExplanation: [
            "Use `summarize arg_max(TimeGenerated, *) by ProblemId` quando precisar da linha inteira mais recente de cada grupo.",
            "Isso retorna todas as colunas da linha com o timestamp máximo.",
            "Diferente de `max()`, que retorna apenas o valor máximo sem as outras colunas."
        ],
        realWorld: [
            "Uma equipe pode identificar a ocorrência mais recente de cada tipo de exceção.",
            "Isso auxilia no diagnóstico e priorização de problemas."
        ]
    },
    {
        id: 10,
        title: "Variáveis de ambiente específicas por slot no App Service",
        domain: "Develop containerized solutions on Azure",
        prompt: "Uma API Python roda em um custom container Linux do App Service. A mesma imagem é promovida por dev, staging e produção, mas `MODEL_ENDPOINT` deve diferir em cada ambiente. O valor não deve ser embutido na imagem.\n\nQual abordagem melhor atende ao requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Escrever o valor na camada da imagem durante `docker build` e sobrescrever apenas ao depurar.", correct: false },
            { letter: "B", text: "Adicionar `ENV MODEL_ENDPOINT=...` ao Dockerfile separadamente para cada ambiente.", correct: false },
            { letter: "C", text: "Armazenar o valor apenas na descrição do repositório do ACR.", correct: false },
            { letter: "D", text: "Definir `MODEL_ENDPOINT` como app setting do App Service para cada app ou slot e lê-lo com `os.getenv`.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. O requisito é manter configuração específica de ambiente fora da imagem." },
            { correct: false, text: "Incorreta. Isso exige builds de imagem específicos por ambiente e embute configuração na imagem." },
            { correct: false, text: "Incorreta. Metadados de repositório do ACR não são injetados no container em execução do App Service como configuração da aplicação." },
            { correct: true, text: "Correta. App settings do App Service são injetadas no custom container como variáveis de ambiente e podem variar por ambiente sem rebuild da imagem." }
        ],
        glossary: [
            "app setting: configuração de ambiente do App Service.",
            "custom container: container Docker executado no App Service.",
            "slot: ambiente de deployment separado dentro de um App Service.",
            "os.getenv: função Python que lê variáveis de ambiente.",
            "Dockerfile: arquivo que define como construir uma imagem."
        ],
        generalExplanation: [
            "Use app settings do App Service para configuração específica de ambiente.",
            "A mesma imagem de container pode ser promovida inalterada entre ambientes.",
            "Cada slot ou app define seu próprio valor de `MODEL_ENDPOINT`."
        ],
        realWorld: [
            "Uma imagem promovida de dev para produção mantém o mesmo artefato.",
            "A configuração específica de ambiente é injetada via app settings."
        ]
    },
    {
        id: 11,
        title: "Operador inner product e operator class no pgvector",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma aplicação pgvector usa busca por inner-product. Qual operador de consulta e operator class de índice estão alinhados entre si?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Consultar com `<#>` e indexar com `vector_ip_ops`.", correct: true },
            { letter: "B", text: "Consultar com `<+>` e indexar com `vector_ip_ops`.", correct: false },
            { letter: "C", text: "Consultar com `<->` e indexar com `vector_cosine_ops`.", correct: false },
            { letter: "D", text: "Consultar com `<=>` e indexar com `vector_l2_ops`.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Pgvector usa `<#>` para inner product negativo, e `vector_ip_ops` é a operator class correspondente para índices ANN." },
            { correct: false, text: "Incorreta. `<+>` é distância L1, não inner product." },
            { correct: false, text: "Incorreta. `<->` é distância L2 e não corresponde à operator class cosine." },
            { correct: false, text: "Incorreta. `<=>` é distância cosine e não corresponde à operator class L2." }
        ],
        glossary: [
            "inner product: produto escalar entre vetores.",
            "vector_ip_ops: operator class pgvector para inner product.",
            "ANN: Approximate Nearest Neighbor.",
            "pgvector: extensão do PostgreSQL para vetores.",
            "operator class: classe que define operadores suportados por um índice."
        ],
        generalExplanation: [
            "Para recuperação por inner-product, use o operador de distância inner-product e a operator class pgvector correspondente.",
            "O índice ANN só pode suportar a consulta se a operator class corresponder ao operador.",
            "Consistência entre operador e operator class é essencial."
        ],
        realWorld: [
            "Uma aplicação de busca vetorial com inner product usa `<#>` e `vector_ip_ops`.",
            "Isso garante que o índice seja usado corretamente."
        ]
    },
    {
        id: 12,
        title: "Carregamento de feature flags no App Configuration provider",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Uma aplicação Python carrega configurações normais do App Configuration com sucesso, mas `config[\"feature_management\"]` está ausente mesmo que feature flags existam no store.\n\nQual opção do provider é necessária para carregar feature flags?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Habilitar o carregamento de feature flags, por exemplo com `feature_flag_enabled=True` na configuração do provider.", correct: true },
            { letter: "B", text: "Definir `secret_refresh_interval=0`.", correct: false },
            { letter: "C", text: "Definir o filtro de chave normal apenas como `*`.", correct: false },
            { letter: "D", text: "Criar uma referência do Key Vault para cada feature flag.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Feature flags não são carregadas por padrão; o provider deve ser configurado para incluí-las." },
            { correct: false, text: "Incorreta. Refresh de secret controla a atualização de referências do Key Vault, não se feature flags são carregadas." },
            { correct: false, text: "Incorreta. Seletores de configuração normal não habilitam implicitamente o carregamento de feature flags." },
            { correct: false, text: "Incorreta. Feature flags são um recurso nativo do App Configuration e não precisam ser armazenadas como secrets do Key Vault." }
        ],
        glossary: [
            "feature flag: flag que controla comportamento da aplicação em runtime.",
            "App Configuration provider: biblioteca que carrega configurações do App Configuration.",
            "feature_management: seção de configuração que contém feature flags.",
            "secret_refresh_interval: intervalo de atualização de secrets.",
            "Key Vault: serviço de armazenamento de segredos do Azure."
        ],
        generalExplanation: [
            "O provider Python deve habilitar explicitamente o carregamento de feature flags.",
            "O carregamento normal de key-values não inclui feature flags automaticamente.",
            "A opção `feature_flag_enabled=True` habilita o carregamento."
        ],
        realWorld: [
            "Uma aplicação que usa feature flags precisa habilitar o carregamento no provider.",
            "Isso permite controlar funcionalidades em runtime."
        ]
    },
    {
        id: 13,
        title: "Limite de dimensões no índice HNSW do pgvector",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma tabela PostgreSQL armazena embeddings de 3.072 dimensões em uma coluna pgvector `vector(3072)`. A equipe tenta criar um índice HNSW e recebe um erro de que a coluna indexada não pode ter mais de 2.000 dimensões.\n\nQual é a melhor explicação e próximo passo?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "A indexação HNSW direta do tipo `vector` suporta até 2.000 dimensões. Reduza as dimensões do embedding ou avalie uma representação/abordagem de indexação alternativa suportada pela versão instalada do pgvector.", correct: true },
            { letter: "B", text: "Aumentar `maintenance_work_mem`; isso remove o limite de dimensões.", correct: false },
            { letter: "C", text: "Mudar de distância cosine para L1; todas as dimensões serão indexáveis.", correct: false },
            { letter: "D", text: "HNSW exige exatamente 1.536 dimensões, então recrie a coluna como `vector(1536)` independentemente do modelo.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. O limite de 2.000 dimensões se aplica à indexação ANN da representação `vector`. Onde suportado pela versão instalada do pgvector, indexação de meia precisão com `halfvec` pode suportar até 4.000 dimensões, com trade-off de precisão." },
            { correct: false, text: "Incorreta. Memória pode afetar desempenho de build do índice, mas não altera a contagem máxima de dimensões indexáveis suportada." },
            { correct: false, text: "Incorreta. Mudar a métrica de distância não remove o limite de dimensões do vetor ANN." },
            { correct: false, text: "Incorreta. O limite relevante do índice pgvector não é um requisito exato de 1.536 dimensões." }
        ],
        glossary: [
            "HNSW: Hierarchical Navigable Small World, algoritmo de índice ANN.",
            "halfvec: tipo pgvector de meia precisão que suporta mais dimensões.",
            "maintenance_work_mem: parâmetro PostgreSQL que controla memória para operações de manutenção.",
            "ANN: Approximate Nearest Neighbor.",
            "pgvector: extensão do PostgreSQL para vetores."
        ],
        generalExplanation: [
            "A falha é um limite da representação vetorial indexada, não uma afirmação geral de que toda representação ANN do pgvector é limitada a 2.000 dimensões.",
            "Reduza dimensões ou avalie uma representação/abordagem alternativa suportada, como indexação de meia precisão onde a versão instalada do pgvector suporta.",
            "Considere o trade-off de precisão ao usar `halfvec`."
        ],
        realWorld: [
            "Modelos de embedding de alta dimensionalidade podem exigir redução de dimensões ou uso de `halfvec`.",
            "A escolha depende da versão do pgvector e dos requisitos de precisão."
        ]
    },
    {
        id: 14,
        title: "Precedência de selectors no App Configuration provider",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Um provider Python do App Configuration combina um snapshot aprovado com um pequeno conjunto de overrides de produção. O provider é configurado com selectors nesta ordem:\n\n1. `SettingSelector(snapshot_name=\"approved-v12\")`\n2. `SettingSelector(key_filter=\"override.*\", label_filter=\"prod\")`\n\nAmbas as fontes contêm `override.timeout`.\n\nQual valor vence?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "O valor do selector de override de produção posterior.", correct: true },
            { letter: "B", text: "Ambos os valores são retornados como um array de dois elementos.", correct: false },
            { letter: "C", text: "O valor do snapshot sempre vence porque snapshots são imutáveis.", correct: false },
            { letter: "D", text: "O carregamento falha porque snapshots não podem ser misturados com selectors regulares.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Quando selectors carregam chaves duplicadas, selectors posteriores têm precedência sobre os anteriores." },
            { correct: false, text: "Incorreta. O provider resolve chaves duplicadas conforme a precedência de selectors em vez de retornar um array de duplicatas." },
            { correct: false, text: "Incorreta. Imutabilidade do snapshot impede que o próprio snapshot mude, mas não força valores do snapshot a sobrescrever selectors posteriores na composição do provider." },
            { correct: false, text: "Incorreta. Snapshots podem ser combinados com selectors regulares; um único selector não pode combinar `snapshot_name` com seus próprios filtros de key/label." }
        ],
        glossary: [
            "selector: configuração que define quais chaves e labels o provider carrega.",
            "snapshot: captura imutável de um conjunto de configurações.",
            "override: substituição de valor por uma configuração mais específica.",
            "label: rótulo que permite variantes de uma mesma chave.",
            "SettingSelector: classe que define um seletor de configurações."
        ],
        generalExplanation: [
            "O provider Python do App Configuration pode combinar selectors de snapshot e regulares, e selectors posteriores sobrescrevem chaves duplicadas carregadas anteriormente.",
            "A ordem dos selectors é significativa.",
            "O valor do selector posterior vence."
        ],
        realWorld: [
            "Uma equipe pode usar um snapshot aprovado como base e overrides de produção para ajustes específicos.",
            "A ordem dos selectors garante que os overrides sejam aplicados."
        ]
    },
    {
        id: 15,
        title: "IVFFlat com probes iguais ao número de lists",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um índice IVFFlat tem 200 lists. Para uma transação de diagnóstico, você quer testar comportamento de busca exata sondando todas as lists, sem alterar a configuração da sessão após a transação terminar.\n\nQual sequência SQL melhor atende ao requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`ALTER INDEX ... SET (probes = 200)` antes de cada consulta.", correct: false },
            { letter: "B", text: "`SET ivfflat.probes = 200; SELECT ...;` e manter a conexão no pool indefinidamente.", correct: false },
            { letter: "C", text: "`SET LOCAL hnsw.ef_search = 200; SELECT ...;`", correct: false },
            { letter: "D", text: "`BEGIN; SET LOCAL ivfflat.probes = 200; SELECT ... ORDER BY embedding <=> $1 LIMIT 10; COMMIT;`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. `probes` é uma configuração de tempo de consulta e não uma opção de armazenamento do índice alterada dessa forma para cada requisição." },
            { correct: false, text: "Incorreta. Um `SET` normal persiste para a sessão e não satisfaz o requisito de restaurar automaticamente a configuração anterior após a transação." },
            { correct: false, text: "Incorreta. Essa configuração pertence ao HNSW, não ao IVFFlat." },
            { correct: true, text: "Correta. `SET LOCAL` limita a configuração à transação atual. Definir `ivfflat.probes` como o número de lists habilita comportamento de busca exata; nesse ponto o planner não usa o índice IVFFlat. A configuração anterior é restaurada quando a transação termina." }
        ],
        glossary: [
            "IVFFlat: índice ANN baseado em clustering invertido.",
            "probes: número de lists sondadas durante a busca IVFFlat.",
            "SET LOCAL: comando PostgreSQL que limita a configuração à transação atual.",
            "lists: número de clusters no índice IVFFlat.",
            "planner: componente do PostgreSQL que decide o plano de execução."
        ],
        generalExplanation: [
            "Use `SET LOCAL ivfflat.probes` dentro de uma transação para um diagnóstico com escopo transacional.",
            "Definir probes igual ao número de lists fornece comportamento de busca exata.",
            "Nesse ponto o planner não usa o índice IVFFlat."
        ],
        realWorld: [
            "Uma equipe pode comparar resultados aproximados com exatos dentro de uma transação de diagnóstico.",
            "A configuração é restaurada automaticamente ao final da transação."
        ]
    },
    {
        id: 16,
        title: "Ordem de atualização de cache e banco de dados",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma atualização de documento é commitada no PostgreSQL e a aplicação então atualiza uma entrada correspondente no cache Redis. A equipe quer minimizar o risco de expor um valor de cache que descreve uma atualização de banco que posteriormente sofre rollback.\n\nQual ordenação é mais segura?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Nunca invalidar o cache; depender apenas de um TTL longo.", correct: false },
            { letter: "B", text: "Escrever o novo valor no cache primeiro, depois tentar a transação de banco.", correct: false },
            { letter: "C", text: "Commitar a transação de banco primeiro, depois invalidar ou atualizar a chave de cache afetada.", correct: true },
            { letter: "D", text: "Atualizar cache e banco concorrentemente e ignorar qual completa primeiro.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um TTL longo permite que dados stale persistam e não aborda ordenação de commit." },
            { correct: false, text: "Incorreta. Se a transação de banco falhar, o cache pode expor um estado que nunca foi commitado." },
            { correct: true, text: "Correta. Atualizar a fonte de verdade primeiro evita que o cache anuncie um estado de banco não commitado." },
            { correct: false, text: "Incorreta. Escritas concorrentes não sincronizadas podem deixar o cache inconsistente com o sistema de registro após falha parcial." }
        ],
        glossary: [
            "cache-aside: padrão em que a aplicação gerencia o cache explicitamente.",
            "TTL: Time To Live, tempo de vida de uma chave no cache.",
            "rollback: reversão de uma transação de banco.",
            "source of truth: sistema de registro que é a fonte autoritativa dos dados.",
            "invalidação: remoção explícita de uma entrada de cache."
        ],
        generalExplanation: [
            "Trate o banco de dados como a fonte de verdade: commite-o primeiro, depois invalide ou atualize a entrada correspondente no cache.",
            "Isso evita que o cache exponha um estado não commitado.",
            "A ordem correta é banco primeiro, cache depois."
        ],
        realWorld: [
            "Uma aplicação pode garantir consistência entre banco e cache commitando o banco primeiro.",
            "A invalidação do cache ocorre somente após o commit bem-sucedido."
        ]
    },
    {
        id: 17,
        title: "Padrão de claim para recomputação com SET NX EX",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma API de IA usa Azure Managed Redis para cachear summaries gerados caros. Quando um summary em cache expira, muitas requisições concorrentes podem tentar regenerar o mesmo valor ao mesmo tempo.\n\nUm worker deve adquirir um marcador de recomputação de curta duração apenas se esse marcador ainda não existir, e o marcador deve expirar automaticamente após 30 segundos se o worker falhar.\n\nQuais DOIS modificadores de `SET` implementam esse comportamento em um único comando?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "`NX`", correct: true },
            { letter: "B", text: "`KEEPTTL`", correct: false },
            { letter: "C", text: "`GET`", correct: false },
            { letter: "D", text: "`EX 30`", correct: true },
            { letter: "E", text: "`XX`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. `NX` faz o SET ter sucesso apenas quando o marcador de recomputação ainda não existe, permitindo que um worker reivindique o trabalho." },
            { correct: false, text: "Incorreta. `KEEPTTL` preserva um TTL existente; o requisito é criar uma nova expiração de 30 segundos no marcador." },
            { correct: false, text: "Incorreta. `GET` pode retornar o valor anterior durante o SET, mas não fornece a condição create-if-absent nem a expiração por si só." },
            { correct: true, text: "Correta. `EX 30` atribui uma expiração de 30 segundos como parte do mesmo comando SET, evitando que um marcador abandonado permaneça indefinidamente." },
            { correct: false, text: "Incorreta. `XX` atualiza uma chave apenas quando ela já existe, o oposto do comportamento de claim do primeiro worker." }
        ],
        glossary: [
            "SET NX: comando Redis que define uma chave apenas se ela não existir.",
            "EX: modificador que define expiração em segundos.",
            "claim: reivindicação de trabalho por um worker.",
            "KEEPTTL: modificador que preserva o TTL existente.",
            "XX: modificador que atualiza apenas chaves existentes."
        ],
        generalExplanation: [
            "Um padrão comum de claim em um único comando é `SET NX EX 30`: `NX` adquire o marcador apenas se ausente e `EX 30` o faz auto-expirar.",
            "Isso evita recomputação concorrente.",
            "O marcador expira automaticamente se o worker falhar."
        ],
        realWorld: [
            "Um sistema de cache pode evitar thundering herd usando um marcador de recomputação.",
            "Apenas um worker regenera o valor; os outros aguardam ou usam o valor antigo."
        ]
    },
    {
        id: 18,
        title: "Continuation token em query paginada do Cosmos DB",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um container do Cosmos DB for NoSQL é particionado por `/tenantId`. Uma API Python executa uma query streamable para um tenant conhecido e retorna resultados ao cliente em páginas de no máximo 50 itens.\n\nA API deve retornar um continuation token opaco para que o cliente possa solicitar a próxima página sem usar números de página ou reescanear resultados anteriores.\n\nQual padrão de implementação é mais apropriado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Habilitar cross-partition querying, armazenar um número de página numérico no cliente e reexecutar todas as páginas anteriores a cada requisição.", correct: false },
            { letter: "B", text: "Incrementar um valor `OFFSET` em 50 a cada requisição e usar `OFFSET ... LIMIT 50` como mecanismo de paginação.", correct: false },
            { letter: "C", text: "Chamar `query_items(..., partition_key=tenant_id, max_item_count=50)`, iterar com `by_page(continuation_token=token)` e retornar o continuation token resultante para a próxima requisição.", correct: true },
            { letter: "D", text: "Chamar `read_all_items()` e usar o `id` do último item como substituto do continuation token do Cosmos DB.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. A query já está no escopo de um partition key conhecido. Execução cross-partition e reexecução de páginas anteriores adicionam trabalho desnecessário e não fornecem paginação eficiente baseada em continuation." },
            { correct: false, text: "Incorreta. Paginação com OFFSET exige que o serviço processe resultados pulados novamente e não usa o estado opaco de continuation da query do Cosmos DB." },
            { correct: true, text: "Correta. Para uma query streamable de partição única, o SDK Python pode paginar resultados com `by_page()` e retomar a partir do continuation token opaco, enquanto `max_item_count` limita o tamanho de página solicitado." },
            { correct: false, text: "Incorreta. Um ID de item é dado da aplicação, não o estado opaco de continuation que representa o progresso em uma query do Cosmos DB." }
        ],
        glossary: [
            "continuation token: token opaco que representa a posição em uma query.",
            "by_page: método do SDK que pagina resultados.",
            "max_item_count: número máximo de itens por página.",
            "partition_key: valor da chave de partição lógica.",
            "streamable query: query que retorna resultados incrementalmente."
        ],
        generalExplanation: [
            "Use continuation tokens do Cosmos DB para retomar uma query streamable.",
            "Mantenha o contexto de query e partição consistente, passe o token anterior para `by_page()` e retorne o novo token opaco ao chamador.",
            "`max_item_count` é um máximo, não uma garantia de que toda página terá exatamente esse número de itens."
        ],
        realWorld: [
            "Uma API pode paginar resultados de forma eficiente sem reescanear dados.",
            "O continuation token garante que o cliente retome de onde parou."
        ]
    },
    {
        id: 19,
        title: "Sessions no Service Bus para processamento ordenado por tenant",
        domain: "Connect to and consume Azure services",
        prompt: "Um Function App Python v2 consome mensagens de uma fila do Service Bus chamada `workflows`. A fila exige sessions e os publishers definem `SessionId` para que mensagens relacionadas de workflow sejam processadas sob a mesma session.\n\nQual configuração de trigger é necessária para informar ao binding do Functions que a entidade é session-enabled?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`@app.route(route=\"workflows\", auth_level=func.AuthLevel.FUNCTION)`", correct: false },
            { letter: "B", text: "`@app.service_bus_queue_trigger(arg_name=\"msg\", queue_name=\"workflows\", connection=\"ServiceBusConnection\", is_sessions_enabled=True)`", correct: true },
            { letter: "C", text: "`@app.queue_trigger(arg_name=\"msg\", queue_name=\"workflows\", connection=\"ServiceBusConnection\")`", correct: false },
            { letter: "D", text: "`@app.service_bus_queue_trigger(arg_name=\"msg\", queue_name=\"workflows\", connection=\"ServiceBusConnection\", cardinality=\"many\")`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Uma rota HTTP não consome mensagens de uma fila do Service Bus session-enabled." },
            { correct: true, text: "Correta. `is_sessions_enabled=True` configura o trigger do Service Bus para uma fila ou subscription session-aware." },
            { correct: false, text: "Incorreta. `queue_trigger` é o trigger do Azure Queue Storage, não o trigger de fila do Service Bus." },
            { correct: false, text: "Incorreta. Cardinalidade de batch controla se múltiplas mensagens podem ser entregues a uma invocação; não habilita sessions do Service Bus." }
        ],
        glossary: [
            "sessions: recurso do Service Bus que agrupa mensagens relacionadas para processamento ordenado.",
            "SessionId: identificador da session ao qual a mensagem pertence.",
            "is_sessions_enabled: parâmetro do trigger que habilita sessions.",
            "cardinality: parâmetro que controla entrega em lote.",
            "service_bus_queue_trigger: decorator Python v2 para trigger de fila do Service Bus."
        ],
        generalExplanation: [
            "Para uma entidade do Service Bus que exige sessions, configure o trigger do Service Bus do Python v2 com `is_sessions_enabled=True`.",
            "Use o nome normal da connection setting para a conexão do Service Bus.",
            "Isso garante processamento ordenado por session."
        ],
        realWorld: [
            "Mensagens de um mesmo workflow são processadas em ordem dentro de uma session.",
            "Sessions diferentes podem ser processadas em paralelo."
        ]
    },
    {
        id: 20,
        title: "Limite de tamanho de mensagem no Service Bus Standard",
        domain: "Connect to and consume Azure services",
        prompt: "Um producer envia muitas mensagens pequenas do Service Bus. Ele deve empacotar o máximo de mensagens possível com segurança em cada batch do SDK, sem calcular manualmente o overhead de protocolo.\n\nQual padrão do SDK Python é melhor?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Criar um batch com `sender.create_message_batch()` e adicionar mensagens até `add_message` lançar `MessageSizeExceededError`, então enviar o batch atual.", correct: true },
            { letter: "B", text: "Instanciar `ServiceBusMessageBatch` diretamente sem sender e ignorar seu tamanho.", correct: false },
            { letter: "C", text: "Concatenar todos os corpos de mensagem em uma única string e enviá-la independentemente do tamanho codificado.", correct: false },
            { letter: "D", text: "Definir um limite arbitrário de lista Python de 1 MB e assumir que ele é igual ao limite de batch do broker.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. O batch criado pelo SDK conhece o tamanho codificado permitido e `add_message` considera o overhead de mensagem ao impor o limite do batch." },
            { correct: false, text: "Incorreta. O padrão documentado é criar o batch a partir do sender para que o tamanho máximo seja alinhado com a entidade/cliente." },
            { correct: false, text: "Incorreta. Isso contorna limites de mensagem e ainda pode exceder os limites de tamanho do Service Bus." },
            { correct: false, text: "Incorreta. Tamanho de objeto da aplicação não é o mesmo que tamanho codificado do batch do Service Bus." }
        ],
        glossary: [
            "batch: agrupamento de mensagens enviadas juntas.",
            "MessageSizeExceededError: exceção lançada quando o batch excede o tamanho máximo.",
            "sender: componente que envia mensagens para o Service Bus.",
            "overhead de protocolo: bytes adicionais além do corpo da mensagem.",
            "Service Bus Standard: tier do Service Bus com limite de mensagem de 256 KB."
        ],
        generalExplanation: [
            "Use o `ServiceBusMessageBatch` criado pelo sender e deixe `add_message` impor o limite de tamanho codificado do batch.",
            "O SDK calcula o overhead automaticamente.",
            "Isso garante que o batch nunca exceda o limite do broker."
        ],
        realWorld: [
            "Um producer pode enviar muitas mensagens pequenas de forma eficiente em um único batch.",
            "O SDK garante que o batch não exceda o tamanho máximo permitido."
        ]
    },
    {
        id: 21,
        title: "Duas causas de expiração de lock no Service Bus",
        domain: "Connect to and consume Azure services",
        prompt: "Um receiver do Service Bus usa Peek-Lock com lock de 60 segundos e `prefetch_count=1000`. O worker processa apenas cerca de cinco mensagens por segundo. Algumas mensagens ficam no cache de prefetch tanto tempo que seus locks expiram, e alguns handlers individuais de mensagem também podem levar mais de 60 segundos. As semânticas de entrega devem permanecer Peek-Lock.\n\nQuais DUAS mudanças abordam diretamente esses dois riscos de expiração de lock?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Mudar o receiver para ReceiveAndDelete.", correct: false },
            { letter: "B", text: "Definir `maxDeliveryCount` como 1.", correct: false },
            { letter: "C", text: "Reduzir prefetch para um volume que o worker normalmente consegue drenar dentro do intervalo de lock.", correct: true },
            { letter: "D", text: "Usar renovação automática de lock para mensagens que estão sendo processadas ativamente e podem exceder a duração inicial do lock.", correct: true },
            { letter: "E", text: "Aumentar ainda mais o prefetch para que mais mensagens bloqueadas estejam sempre aguardando localmente.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. ReceiveAndDelete evita locks ao mudar as semânticas de entrega e pode perder mensagens se o processamento falhar, violando o requisito." },
            { correct: false, text: "Incorreta. Delivery count controla comportamento de dead-letter após tentativas de entrega; não mantém um lock de mensagem atual válido." },
            { correct: true, text: "Correta. Mensagens em prefetch já estão bloqueadas, então limitar o cache à capacidade realista de processamento reduz o envelhecimento de lock antes do processamento começar." },
            { correct: true, text: "Correta. Renovação de lock aborda handlers de longa duração após uma mensagem estar sendo processada, preservando semânticas de settlement Peek-Lock." },
            { correct: false, text: "Incorreta. Um cache maior faz mais mensagens envelhecerem sob lock antes do worker alcançá-las." }
        ],
        glossary: [
            "Peek-Lock: modo de recebimento que bloqueia a mensagem durante o processamento.",
            "prefetch_count: número de mensagens pré-carregadas no cache local.",
            "lock: bloqueio temporário da mensagem durante o processamento.",
            "lock renewal: renovação automática do lock para mensagens em processamento.",
            "maxDeliveryCount: número máximo de tentativas de entrega."
        ],
        generalExplanation: [
            "Controle ambas as fases de exposição ao lock: dimensione o prefetch para o throughput do worker e o intervalo de lock, e renove locks para mensagens cujo processamento ativo pode legitimamente exceder a duração inicial do lock.",
            "Isso reduz expiração de lock no prefetch e no processamento.",
            "As semânticas Peek-Lock são preservadas."
        ],
        realWorld: [
            "Um worker com processamento lento pode reduzir o prefetch e habilitar renovação de lock.",
            "Isso evita redelivery desnecessário e perda de mensagens."
        ]
    },
    {
        id: 22,
        title: "Connection string vs nome de setting no trigger do Service Bus",
        domain: "Connect to and consume Azure services",
        prompt: "Um desenvolvedor coloca a connection string literal do Service Bus diretamente no argumento `connection` de `@app.service_bus_queue_trigger(...)`. O runtime do Functions não consegue resolver a configuração do binding corretamente.\n\nO que o argumento `connection` deve conter?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Apenas um GUID de versão de secret do Key Vault.", correct: false },
            { letter: "B", text: "O hostname do Function App.", correct: false },
            { letter: "C", text: "O nome de uma app setting ou coleção de settings que contém a configuração de conexão do Service Bus.", correct: true },
            { letter: "D", text: "O nome da fila repetido uma segunda vez.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um GUID de versão bruto não é o nome da connection setting do binding do Functions." },
            { correct: false, text: "Incorreta. O hostname do Function App não identifica as credenciais do namespace do Service Bus nem a configuração baseada em identidade." },
            { correct: true, text: "Correta. Decorators de binding do Functions usam a propriedade connection como o nome da setting de configuração, não normalmente como o valor literal do secret." },
            { correct: false, text: "Incorreta. Nome da fila e configuração de conexão são propriedades separadas." }
        ],
        glossary: [
            "connection: propriedade do binding que referencia a app setting com a configuração de conexão.",
            "connection string: string que contém credenciais de conexão.",
            "app setting: configuração de ambiente de um Function App.",
            "binding: associação entre uma function e um serviço externo.",
            "service_bus_queue_trigger: decorator Python v2 para trigger de fila do Service Bus."
        ],
        generalExplanation: [
            "Para bindings do Azure Functions, `connection` identifica a app setting ou coleção de settings a partir da qual o runtime resolve a configuração de conexão do serviço.",
            "O valor literal da connection string não deve ser colocado diretamente no decorator.",
            "A setting deve existir no Function App."
        ],
        realWorld: [
            "Uma equipe deve armazenar a connection string do Service Bus em uma app setting.",
            "O decorator referencia o nome dessa setting."
        ]
    },
    {
        id: 23,
        title: "Deployment por digest para imagem aprovada",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um pipeline de release faz deploy de uma imagem de container do ACR. A tag `api:prod` pode ser movida para uma imagem mais nova após aprovação, mas produção deve sempre executar a imagem exata que foi aprovada durante a revisão do release.\n\nO que o deployment deve referenciar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "A tag mutável `api:prod` e depender do cache de imagem do node.", correct: false },
            { letter: "B", text: "O manifesto de imagem aprovado por digest, como `api@sha256:...`.", correct: true },
            { letter: "C", text: "A tag mais nova retornada ao listar o repositório no momento do deployment.", correct: false },
            { letter: "D", text: "O nome do repositório sem nenhuma tag.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Uma tag mutável pode resolver para conteúdo de imagem diferente posteriormente, e caching não fornece garantia de aprovação." },
            { correct: true, text: "Correta. Um digest de conteúdo identifica o manifesto exato da imagem e permanece estável mesmo se tags mudarem." },
            { correct: false, text: "Incorreta. Selecionar a tag mais nova muda a seleção do artefato no deployment e não preserva a identidade da imagem aprovada." },
            { correct: false, text: "Incorreta. Apenas o nome do repositório não identifica o manifesto exato da imagem aprovada." }
        ],
        glossary: [
            "digest: hash criptográfico que identifica unicamente uma imagem.",
            "manifesto: descrição da imagem e suas camadas.",
            "tag mutável: tag que pode apontar para imagens diferentes ao longo do tempo.",
            "ACR: Azure Container Registry.",
            "release: versão de software implantada."
        ],
        generalExplanation: [
            "Para deployment determinístico, referencie a imagem aprovada por digest em vez de uma tag mutável.",
            "O digest garante que a imagem exata seja executada.",
            "Isso preserva a aprovação do release."
        ],
        realWorld: [
            "Um pipeline pode usar digests para garantir que a imagem aprovada seja executada em produção.",
            "Isso elimina ambiguidade causada por tags mutáveis."
        ]
    },
    {
        id: 24,
        title: "AuthLevel.FUNCTION em HTTP trigger do Functions",
        domain: "Connect to and consume Azure services",
        prompt: "Uma Function Python v2 do Azure expõe `/api/admin/status`. O endpoint deve exigir uma access key do Functions, mas não exige a host master key.\n\nQual configuração de rota é apropriada?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`@app.route(route=\"admin/status\", auth_level=func.AuthLevel.ANONYMOUS)`", correct: false },
            { letter: "B", text: "`@app.route(route=\"admin/status\", auth_level=func.AuthLevel.FUNCTION)`", correct: true },
            { letter: "C", text: "`@app.route(route=\"admin/status\", auth_level=func.AuthLevel.ADMIN)`", correct: false },
            { letter: "D", text: "`@app.timer_trigger(schedule=\"admin/status\", arg_name=\"req\")`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Anonymous não exige nenhuma key do Functions e não satisfaz o requisito de access key." },
            { correct: true, text: "Correta. O nível de autorização Function exige uma function key ou host key e é menos privilegiado que o nível admin/master key." },
            { correct: false, text: "Incorreta. Admin exige a master key, que é mais forte que o requisito declarado." },
            { correct: false, text: "Incorreta. Um timer trigger não define uma rota HTTP nem um nível de autorização HTTP." }
        ],
        glossary: [
            "auth_level: nível de autorização de uma function HTTP.",
            "AuthLevel.FUNCTION: nível que exige function key ou host key.",
            "AuthLevel.ANONYMOUS: nível sem exigência de key.",
            "AuthLevel.ADMIN: nível que exige master key.",
            "function key: chave de acesso específica de uma function."
        ],
        generalExplanation: [
            "Use `AuthLevel.FUNCTION` quando a Function HTTP-triggered deve exigir uma function key do Functions sem exigir a host master key.",
            "Isso equilibra segurança e privilégio mínimo.",
            "O endpoint fica acessível apenas com a key correta."
        ],
        realWorld: [
            "Um endpoint administrativo pode exigir uma function key em vez da master key.",
            "Isso limita o escopo da credencial."
        ]
    },
    {
        id: 25,
        title: "Retries e retryDelay em multi-step task do ACR",
        domain: "Develop containerized solutions on Azure",
        prompt: "Uma multi-step task do ACR executa um scanner de segurança em um step `cmd`. O scanner pode falhar com exit code não zero por causa de um problema transiente de rede.\n\nO step deve tentar novamente até três vezes, esperar 10 segundos entre retries, e ainda falhar a task se todas as tentativas falharem.\n\nQuais DUAS propriedades do step você deve configurar?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "`retries: 3`", correct: true },
            { letter: "B", text: "`startDelay: 10`", correct: false },
            { letter: "C", text: "`timeout: 10`", correct: false },
            { letter: "D", text: "`retryDelay: 10`", correct: true },
            { letter: "E", text: "`ignoreErrors: true`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. `retries: 3` instrui o ACR Tasks a tentar novamente o step do container após exit code não zero até três vezes." },
            { correct: false, text: "Incorreta. `startDelay: 10` atrasa a execução inicial do step em vez do intervalo entre retries." },
            { correct: false, text: "Incorreta. `timeout: 10` limita quanto tempo uma tentativa pode durar; não configura a pausa entre tentativas." },
            { correct: true, text: "Correta. `retryDelay: 10` adiciona um atraso de 10 segundos entre tentativas de retry." },
            { correct: false, text: "Incorreta. `ignoreErrors: true` marcaria o step como bem-sucedido mesmo após falha final, derrotando o comportamento de falha exigido." }
        ],
        glossary: [
            "ACR Tasks: serviço de build e execução de tarefas do Azure Container Registry.",
            "retries: número de tentativas de retry.",
            "retryDelay: intervalo entre tentativas de retry.",
            "startDelay: atraso antes da execução inicial.",
            "ignoreErrors: flag que ignora erros do step."
        ],
        generalExplanation: [
            "Use `retries` para o número de tentativas e `retryDelay` para o intervalo entre elas.",
            "Deixe `ignoreErrors` como false para que um step que ainda falhe após os retries permaneça falho.",
            "Isso garante que falhas persistentes sejam tratadas."
        ],
        realWorld: [
            "Um scanner de segurança pode falhar por problemas transientes de rede.",
            "Retries com delay garantem robustez sem mascarar falhas reais."
        ]
    },
    {
        id: 26,
        title: "Filtros de subject prefix e suffix no Event Grid",
        domain: "Connect to and consume Azure services",
        prompt: "Subjects de eventos do Event Grid se parecem com `/models/{modelId}/files/{filename}`. Uma subscription deve receber apenas eventos para o model `m42` cujo subject termina em `.json`.\n\nQual combinação de filtros é projetada para isso?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`subjectBeginsWith = \"*/m42/*\"` e nenhum filtro de sufixo.", correct: false },
            { letter: "B", text: "Um CorrelationFilter do Service Bus no subject do Event Grid.", correct: false },
            { letter: "C", text: "Um filtro avançado numérico contra `subject`.", correct: false },
            { letter: "D", text: "`subjectBeginsWith = \"/models/m42/\"` e `subjectEndsWith = \".json\"`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Caracteres wildcard não são suportados no filtro de prefixo de subject." },
            { correct: false, text: "Incorreta. Filtros de subscription do Event Grid são configurados no Event Grid; uma regra do Service Bus não é usada para selecionar eventos do Event Grid antes da entrega." },
            { correct: false, text: "Incorreta. O subject é um path string; filtragem numérica não é apropriada para este requisito." },
            { correct: true, text: "Correta. O Event Grid suporta filtros de prefixo e sufixo de subject que podem ser combinados para esse padrão de path." }
        ],
        glossary: [
            "subjectBeginsWith: filtro que compara o prefixo do subject do evento.",
            "subjectEndsWith: filtro que compara o sufixo do subject do evento.",
            "subject: campo do evento que identifica o recurso de origem.",
            "wildcard: caractere curinga.",
            "Event Grid: serviço de roteamento de eventos do Azure."
        ],
        generalExplanation: [
            "Use filtros de prefixo e sufixo de subject do Event Grid para subjects em formato de path.",
            "Wildcards não são necessários nem suportados nesses valores de prefixo/sufixo.",
            "A combinação garante seleção precisa."
        ],
        realWorld: [
            "Uma subscription pode processar apenas arquivos JSON de um model específico.",
            "A combinação de filtros garante entrega seletiva."
        ]
    },
    {
        id: 27,
        title: "Roles de menor privilégio no Key Vault com RBAC",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Um Key Vault usa o modelo de permissão Azure RBAC. Duas managed identities exigem acessos diferentes:\n\n- `runtime-mi` deve ler valores de secret mas não deve criar, atualizar ou excluir secrets.\n- `inventory-mi` deve listar metadados de secret como nomes e datas de expiração mas não deve ler valores de secret.\n\nQuais DUAS atribuições de role melhor implementam o menor privilégio?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Atribuir **Key Vault Secrets Officer** a `runtime-mi`.", correct: false },
            { letter: "B", text: "Atribuir **Key Vault Secrets User** a `runtime-mi`.", correct: true },
            { letter: "C", text: "Atribuir **Key Vault Reader** a `inventory-mi`.", correct: true },
            { letter: "D", text: "Atribuir **Key Vault Secrets User** a `inventory-mi`.", correct: false },
            { letter: "E", text: "Atribuir **Owner** a ambas as identities.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Secrets Officer inclui operações de gerenciamento de secret e é mais ampla que o requisito de runtime." },
            { correct: true, text: "Correta. Secrets User permite que a identity de runtime leia conteúdos de secret sem conceder operações de gerenciamento de secret." },
            { correct: true, text: "Correta. Key Vault Reader pode ler metadados do vault e de objetos mas não concede acesso a valores de secret." },
            { correct: false, text: "Incorreta. Isso permitiria que a identity de inventário recuperasse valores de secret, excedendo seu requisito de apenas metadados." },
            { correct: false, text: "Incorreta. Owner é acesso amplo de management-plane e está muito além de ambos os requisitos de menor privilégio." }
        ],
        glossary: [
            "Key Vault Secrets User: role RBAC que permite ler valores de secrets.",
            "Key Vault Reader: role RBAC que permite ler metadados, mas não valores de secret.",
            "Key Vault Secrets Officer: role RBAC que permite gerenciar secrets.",
            "management-plane: camada de gerenciamento de recursos.",
            "data-plane: camada de acesso efetivo aos dados."
        ],
        generalExplanation: [
            "Separe acesso a valores de acesso apenas a metadados.",
            "Use Key Vault Secrets User para o leitor de runtime e Key Vault Reader para a identity de inventário de metadados.",
            "Isso aplica o princípio de menor privilégio."
        ],
        realWorld: [
            "Uma aplicação pode ler secrets enquanto um inventário lista apenas metadados.",
            "Roles distintas garantem privilégios adequados a cada função."
        ]
    },
    {
        id: 28,
        title: "Filtro StringIn em array no Event Grid",
        domain: "Connect to and consume Azure services",
        prompt: "Eventos customizados do Event Grid contêm um array de strings primitivas como:\n\n`data.tags = [\"finance\", \"urgent\", \"external\"]`\n\nUma subscription deve corresponder a um evento quando QUALQUER elemento de `data.tags` for exatamente igual a `urgent`.\n\nQuais DUAS configurações de filtro são necessárias?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Serializar todo o objeto `data` em uma string e usar `StringContains` contra essa serialização.", correct: false },
            { letter: "B", text: "Usar um filtro avançado `NumberIn` em `data.tags`.", correct: false },
            { letter: "C", text: "Usar um filtro avançado `StringIn` na chave `data.tags` com o valor `urgent`.", correct: true },
            { letter: "D", text: "Definir `enableAdvancedFilteringOnArrays` como `true`.", correct: true },
            { letter: "E", text: "Definir `subjectEndsWith` como `urgent`.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Filtragem avançada pode visar o campo estruturado do evento diretamente; buscar em uma serialização de payload é desnecessário e menos preciso." },
            { correct: false, text: "Incorreta. `NumberIn` é para valores numéricos e não corresponde a um array de strings primitivas contendo `urgent`." },
            { correct: true, text: "Correta. `StringIn` realiza matching exato de string, e com filtragem de array habilitada o Event Grid verifica os elementos do array primitivo contra os valores configurados." },
            { correct: true, text: "Correta. O Event Grid exige que a filtragem avançada em arrays seja explicitamente habilitada antes que filtros avançados sejam avaliados contra elementos de array primitivo." },
            { correct: false, text: "Incorreta. O valor requerido está em `data.tags`, não no subject do evento." }
        ],
        glossary: [
            "StringIn: operador de filtro que verifica se um valor está em uma lista.",
            "enableAdvancedFilteringOnArrays: configuração que habilita filtragem avançada em arrays.",
            "array primitivo: array de valores simples como strings ou números.",
            "subjectEndsWith: filtro que compara o sufixo do subject.",
            "Event Grid: serviço de roteamento de eventos do Azure."
        ],
        generalExplanation: [
            "Para um campo de array primitivo, habilite filtragem avançada em arrays e aplique o filtro avançado apropriado à chave do array.",
            "`StringIn` em `data.tags` corresponde quando qualquer elemento do array é igual à string configurada.",
            "Isso garante matching preciso."
        ],
        realWorld: [
            "Uma subscription pode processar apenas eventos com uma tag específica.",
            "O filtro em array garante entrega seletiva."
        ]
    },
    {
        id: 29,
        title: "Propagação manual de trace context W3C",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Dois serviços Python customizados se comunicam por um wrapper HTTP client/server feito à mão que não é auto-instrumentado. Spans do serviço downstream aparecem como traces separados mesmo que ambos os serviços usem OpenTelemetry.\n\nQuais DUAS ações são necessárias para propagação manual de W3C trace-context?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Enviar ambos os serviços para o mesmo recurso do Application Insights e depender do backend para inferir parentage.", correct: false },
            { letter: "B", text: "Gerar um novo trace ID aleatório no serviço downstream para cada requisição.", correct: false },
            { letter: "C", text: "Extrair o trace context propagado dos headers HTTP de entrada no serviço downstream e criar spans downstream com esse contexto.", correct: true },
            { letter: "D", text: "Copiar apenas o HTTP status code para um atributo de span.", correct: false },
            { letter: "E", text: "Injetar o trace context atual nos headers HTTP de saída no caller.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Usar o mesmo destino de telemetria não cria relacionamentos parent-child de trace sem propagação de contexto." },
            { correct: false, text: "Incorreta. Um novo trace ID quebra intencionalmente a continuidade com o trace upstream." },
            { correct: true, text: "Correta. O receiver deve restaurar o contexto de entrada para que novos spans continuem o mesmo trace distribuído." },
            { correct: false, text: "Incorreta. Metadados de status não carregam o parent trace context W3C entre serviços." },
            { correct: true, text: "Correta. O caller deve serializar o trace context ativo no carrier de transporte, tipicamente headers HTTP." }
        ],
        glossary: [
            "W3C trace context: padrão de propagação de contexto de trace entre serviços.",
            "inject: operação de serializar o contexto no carrier.",
            "extract: operação de desserializar o contexto do carrier.",
            "carrier: estrutura de transporte do contexto.",
            "parent context: contexto do span pai."
        ],
        generalExplanation: [
            "Propagação manual exige ambos os lados: injetar o contexto atual no carrier de saída e extraí-lo no receiver antes de criar spans downstream.",
            "Isso mantém a continuidade do trace distribuído.",
            "Sem isso, spans aparecem como traces separados."
        ],
        realWorld: [
            "Uma biblioteca de mensageria customizada deve propagar o trace context manualmente.",
            "Isso garante que traces distribuídos permaneçam correlacionados."
        ]
    },
    {
        id: 30,
        title: "OOMKilled no AKS: ajuste do memory limit",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um container de inferência no AKS reinicia repetidamente. `kubectl describe pod` mostra `Last State: Terminated`, `Reason: OOMKilled`. O container tem `resources.limits.memory: 1Gi`, e as métricas mostram uso de pico normal em torno de 1.4 GiB.\n\nQual mudança aborda mais diretamente a falha observada?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Reduzir o memory limit para 512 MiB para que o scheduler coloque o Pod mais rápido.", correct: false },
            { letter: "B", text: "Alterar o selector do Service para que menos requisições sejam enviadas ao Pod.", correct: false },
            { letter: "C", text: "Aumentar o memory limit do container para um valor justificado acima do uso de pico normal e continuar monitorando.", correct: true },
            { letter: "D", text: "Aumentar apenas o timeout da liveness probe.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um limite menor torna a terminação por OOM mais provável e não aborda o requisito de memória em runtime." },
            { correct: false, text: "Incorreta. O Pod está sendo morto por exceder seu memory limit; mudanças de selector não são a correção de recurso direta descrita pela evidência." },
            { correct: true, text: "Correta. OOMKilled indica que o container excedeu seu memory limit; um limite maior justificado aborda diretamente esse modo de falha." },
            { correct: false, text: "Incorreta. A razão de terminação é exaustão de memória, não timeout de probe." }
        ],
        glossary: [
            "OOMKilled: estado de terminação por falta de memória.",
            "memory limit: limite máximo de memória de um container.",
            "kubectl describe pod: comando que mostra detalhes de um Pod.",
            "liveness probe: probe que detecta se o processo precisa ser reiniciado.",
            "scheduler: componente do Kubernetes que atribui Pods a nodes."
        ],
        generalExplanation: [
            "Use o estado OOMKilled observado e o requisito medido de working set para corrigir o memory limit do container.",
            "Resource requests podem ser revisados separadamente para scheduling, mas a falha imediata é o memory limit.",
            "Aumente o limite com base em dados de uso."
        ],
        realWorld: [
            "Um container que usa mais memória que o limite é morto pelo kernel.",
            "Aumentar o limite com base em métricas resolve o OOMKilled."
        ]
    },
    {
        id: 31,
        title: "Listagem de metadados de secrets no Key Vault",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Uma ferramenta de diagnóstico deve listar nomes de secret, estado habilitado e datas de expiração do Key Vault, mas não deve recuperar os valores dos secrets em si.\n\nQual operação do SDK melhor corresponde ao requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Baixar o JSON da access policy do Key Vault e parsear nomes de secret dele.", correct: false },
            { letter: "B", text: "Usar `KeyClient.list_properties_of_keys()`.", correct: false },
            { letter: "C", text: "`SecretClient.list_properties_of_secrets()`", correct: true },
            { letter: "D", text: "Chamar `get_secret()` para cada secret e descartar os valores após lê-los.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Configuração de controle de acesso não contém o conjunto de objetos de secret e seus metadados de runtime." },
            { correct: false, text: "Incorreta. Isso lista chaves criptográficas, não metadados de secret." },
            { correct: true, text: "Correta. Listar propriedades de secret retorna metadados de secrets sem recuperar os valores dos secrets." },
            { correct: false, text: "Incorreta. Isso recupera desnecessariamente valores sensíveis e viola o requisito declarado." }
        ],
        glossary: [
            "list_properties_of_secrets: método do SDK que lista metadados de secrets.",
            "get_secret: método do SDK que recupera o valor de um secret.",
            "KeyClient: cliente do SDK para chaves criptográficas.",
            "SecretClient: cliente do SDK para secrets.",
            "metadados: informações sobre um recurso, como nome e data de expiração."
        ],
        generalExplanation: [
            "Use a API de listagem de propriedades de secret quando a aplicação precisa de metadados de secret mas não dos conteúdos dos secrets.",
            "Isso evita recuperar valores sensíveis desnecessariamente.",
            "A operação é mais segura e eficiente."
        ],
        realWorld: [
            "Uma ferramenta de auditoria pode listar secrets sem acessar seus valores.",
            "Isso preserva a confidencialidade dos dados sensíveis."
        ]
    },
    {
        id: 32,
        title: "Multi-revision mode com label para QA no Container Apps",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um Container App atualmente tem a revision `api--v1` servindo 100% do tráfego de produção. A revision `api--v2` passou nos health checks. Você deve enviar 10% do tráfego normal da aplicação para v2 mantendo 90% em v1.\n\nQual configuração você deve usar?\n\nSelecione UMA.",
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
            "multiple revision mode: modo que permite múltiplas revisions ativas.",
            "traffic weight: porcentagem de tráfego roteada para uma revision.",
            "canary deployment: estratégia de liberação gradual de tráfego.",
            "label URL: URL que aponta para uma revision específica.",
            "revision: versão imutável de um Container App."
        ],
        generalExplanation: [
            "Canary traffic splitting no Container Apps requer múltiplas revisions ativas com weights que somam 100%.",
            "Ative o multiple revision mode e defina os weights.",
            "Isso permite liberação gradual e monitoramento."
        ],
        realWorld: [
            "Uma equipe pode liberar uma nova versão para 10% dos usuários e monitorar erros.",
            "Isso reduz o risco de regressões em produção."
        ]
    },
    {
        id: 33,
        title: "Uso do EXPLAIN ANALYZE para diagnosticar query pgvector",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma query pgvector tornou-se lenta após a tabela crescer de 50.000 para 20 milhões de linhas. Antes de alterar parâmetros de índice, você quer evidências mostrando se o índice ANN é usado, se ocorre sequential scan e onde tempo e leituras de buffer são gastos.\n\nQual comando é mais útil?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`EXPLAIN (ANALYZE, VERBOSE, BUFFERS) SELECT ...`", correct: true },
            { letter: "B", text: "`SHOW vector.index_usage FOR SELECT ...`", correct: false },
            { letter: "C", text: "`VACUUM FULL SELECT ...`", correct: false },
            { letter: "D", text: "`SET hnsw.ef_search = 1; SELECT ...`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. EXPLAIN com ANALYZE/VERBOSE/BUFFERS expõe o plano real, timing e informações de buffer necessárias para diagnosticar o caminho da query." },
            { correct: false, text: "Incorreta. O PostgreSQL não fornece um comando SHOW com essa sintaxe para reportar uso de índice vetorial por query." },
            { correct: false, text: "Incorreta. VACUUM FULL é uma operação de manutenção, não uma forma de inspecionar o plano de execução de uma query individual." },
            { correct: false, text: "Incorreta. Alterar ef_search antes de estabelecer o plano atual muda o comportamento sem primeiro diagnosticar se o índice pretendido é usado." }
        ],
        glossary: [
            "EXPLAIN: comando PostgreSQL que mostra o plano de execução.",
            "ANALYZE: opção que executa a query e coleta timing real.",
            "BUFFERS: opção que mostra leituras de buffer.",
            "sequential scan: varredura sequencial da tabela.",
            "ANN: Approximate Nearest Neighbor."
        ],
        generalExplanation: [
            "Investigue o plano de execução primeiro; ajuste parâmetros de índice/busca vetorial após confirmar o caminho de acesso real e o gargalo.",
            "EXPLAIN (ANALYZE, VERBOSE, BUFFERS) mostra o plano real e o custo.",
            "Isso revela se o índice ANN está sendo usado."
        ],
        realWorld: [
            "Uma equipe pode identificar se uma query vetorial está fazendo sequential scan.",
            "O EXPLAIN ANALYZE revela o gargalo e orienta o tuning."
        ]
    },
    {
        id: 34,
        title: "Query parametrizada com partition key no Cosmos DB",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um container do Cosmos DB for NoSQL é particionado por `/tenantId`. Uma API Python deve retornar documentos ativos para um tenant. O tenant ID vem da requisição e não deve ser concatenado no texto da query.\n\nQual código é melhor?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`container.query_items(query='SELECT * FROM c WHERE c.tenantId = @tenant AND c.active = true', parameters=[{'name':'@tenant','value':tenant_id}], partition_key=tenant_id)`", correct: true },
            { letter: "B", text: "`container.query_items(query=f\"SELECT * FROM c WHERE c.tenantId = '{tenant_id}' AND c.active = true\", enable_cross_partition_query=True)`", correct: false },
            { letter: "C", text: "`container.read_all_items(partition_key=tenant_id, filter='active=true')`", correct: false },
            { letter: "D", text: "`container.query_items(query='SELECT * FROM c WHERE c.active = true', partition_key='@tenant')`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Ela parametriza a entrada do usuário e fornece a logical partition key para que a query seja roteada para a partição relevante." },
            { correct: false, text: "Incorreta. Interpolação de string cria risco evitável de query injection, e habilitar cross-partition query é desnecessário quando a partition key do tenant é conhecida." },
            { correct: false, text: "Incorreta. read_all_items não aceita um filtro estilo SQL que a transforme nesta query; o código não implementa o predicado exigido." },
            { correct: false, text: "Incorreta. partition_key espera o valor real da partition key, não o nome do parâmetro SQL, e a query em si não filtra tenantId." }
        ],
        glossary: [
            "query_items: método do SDK Cosmos para executar queries SQL.",
            "partition_key: valor da chave de partição lógica.",
            "logical partition: partição lógica dentro de um container Cosmos.",
            "query injection: ataque que explora concatenação de entrada em queries.",
            "cross-partition query: query que abrange múltiplas partições."
        ],
        generalExplanation: [
            "Para uma partição conhecida, combine uma query SQL parametrizada com o valor real da partition key para evitar injeção e trabalho cross-partition desnecessário.",
            "Use `parameters` para o tenantId.",
            "Passe `partition_key=tenant_id` para rotear a query."
        ],
        realWorld: [
            "Uma API multi-tenant pode consultar dados de um tenant específico de forma segura e eficiente.",
            "A parametrização previne injeção SQL."
        ]
    },
    {
        id: 35,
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
            "complete_message após sucesso.",
            "abandon_message para retry transiente.",
            "dead_letter_message para falha permanente."
        ],
        realWorld: [
            "Um worker pode completar mensagens processadas com sucesso, abandonar mensagens com falha transiente e dead-letter mensagens com schema inválido.",
            "Isso garante processamento confiável e tratamento adequado de erros."
        ]
    },
    {
        id: 36,
        title: "KQL para série temporal de exceções em buckets de 5 minutos",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Exceções de aplicação são armazenadas em AppExceptions. Você precisa de uma série temporal mostrando o número de exceções em buckets de cinco minutos durante a última hora.\n\nQual query KQL está correta?\n\nSelecione UMA.",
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
            "A tabela correta é AppExceptions.",
            "O bucket de cinco minutos é criado com bin(TimeGenerated, 5m)."
        ],
        realWorld: [
            "Uma equipe pode monitorar picos de exceções ao longo do tempo.",
            "A série temporal com buckets de cinco minutos revela tendências e anomalias."
        ]
    },
    {
        id: 37,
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
            "A correlação é feita por OperationId.",
            "O join retorna dependências com falha para as requisições correspondentes."
        ],
        realWorld: [
            "Uma equipe pode identificar dependências com falha associadas a uma requisição específica.",
            "A correlação por OperationId permite análise precisa de traces distribuídos."
        ]
    },
    {
        id: 38,
        title: "App Configuration label filter para ambiente de produção",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "O Azure App Configuration armazena a mesma chave `Model:Endpoint` com labels `dev` e `prod`. Um serviço Python de produção deve carregar apenas o valor de produção.\n\nQual seleção do provider é apropriada?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar um Key Vault version ID como label do App Configuration.", correct: false },
            { letter: "B", text: "Carregar todas as labels e escolher a label lexicograficamente maior.", correct: false },
            { letter: "C", text: "Usar `SettingSelector(key_filter=\"Model:Endpoint\", label_filter=\"prod\")`.", correct: true },
            { letter: "D", text: "Renomear a chave de produção para incluir o valor do secret.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Labels do App Configuration podem ser usadas diretamente para ambientes; um Key Vault version ID não tem relação com a seleção desta setting." },
            { correct: false, text: "Incorreta. Labels são seletores de ambiente, não strings de versão que devem ser ordenadas para determinar o valor ativo." },
            { correct: true, text: "Correta. Um label filter seleciona a setting com label desejada mantendo o mesmo nome lógico de chave." },
            { correct: false, text: "Incorreta. Alterar nomes de chave é desnecessário e misturar um valor na chave não é um mecanismo de seleção de configuração." }
        ],
        glossary: [
            "label_filter: parâmetro do provider que seleciona por label.",
            "key_filter: parâmetro do provider que seleciona por chave.",
            "App Configuration: serviço de configuração centralizada do Azure.",
            "SettingSelector: classe que define um seletor de configurações.",
            "label: rótulo que permite variantes de uma mesma chave."
        ],
        generalExplanation: [
            "Use labels do App Configuration para manter valores específicos de ambiente sob a mesma chave e selecione a label pretendida no provider.",
            "O label filter `prod` garante que apenas o valor de produção seja carregado.",
            "Isso permite múltiplos ambientes com a mesma estrutura de chaves."
        ],
        realWorld: [
            "Um serviço de produção carrega apenas configurações com label prod.",
            "Labels permitem gerenciar múltiplos ambientes no mesmo store."
        ]
    },
    {
        id: 39,
        title: "Ingress internal-only no Container Apps environment",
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
            "Configure o ingress como internal only.",
            "Isso permite comunicação entre apps no mesmo environment sem expor o worker à internet."
        ],
        realWorld: [
            "Um worker interno pode ser chamado por outros serviços no mesmo environment sem ser acessível externamente.",
            "Isso melhora a segurança e reduz a superfície de ataque."
        ]
    },
    {
        id: 40,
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
            "O SessionId deve ser o order ID.",
            "Isso garante ordem por pedido e paralelismo entre pedidos."
        ],
        realWorld: [
            "Um sistema de pagamento pode processar eventos de um mesmo pedido em ordem enquanto processa pedidos diferentes em paralelo.",
            "Sessions garantem consistência e throughput."
        ]
    },
    {
        id: 41,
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
            "Use TTL de 15 minutos.",
            "Use invalidação explícita quando o documento de origem mudar."
        ],
        realWorld: [
            "Um summary em cache pode expirar automaticamente após 15 minutos.",
            "Quando o documento é atualizado, a chave é invalidada imediatamente para evitar dados stale."
        ]
    },
    {
        id: 42,
        title: "Repository Reader com ABAC no ACR",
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
            "Use Container Registry Repository Reader.",
            "Aplique uma condição ABAC para restringir ao repositório ai-worker."
        ],
        realWorld: [
            "Uma managed identity pode puxar imagens apenas de um repositório específico sem permissão de push.",
            "Isso aplica o princípio de menor privilégio."
        ]
    },
    {
        id: 43,
        title: "PgBouncer para connection churn no PostgreSQL Flexible Server",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma API serverless abre uma nova conexão PostgreSQL para cada requisição. Picos de tráfego causam muitas conexões de curta duração e alto CPU, embora as queries SQL individuais sejam rápidas. O Azure Database for PostgreSQL Flexible Server tem PgBouncer integrado disponível.\n\nQual mudança aborda melhor o overhead de conexão?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Aumentar max_connections o máximo possível e continuar abrindo uma conexão física de banco por requisição.", correct: false },
            { letter: "B", text: "Criar um índice HNSW em cada tabela para que o estabelecimento de conexão fique mais barato.", correct: false },
            { letter: "C", text: "Habilitar PgBouncer e apontar a aplicação para o mesmo host na porta 6432, usando um modo de pooling apropriado.", correct: true },
            { letter: "D", text: "Mover o endpoint PostgreSQL para a porta 5433 e desabilitar o pooling.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Mais conexões físicas consomem recursos adicionais do PostgreSQL e podem intensificar o problema em vez de reduzir o churn de conexões." },
            { correct: false, text: "Incorreta. Indexação vetorial afeta caminhos de acesso de query, não o custo de criar sessões de banco." },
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
            "Habilite o PgBouncer.",
            "Aponte a aplicação para a porta 6432."
        ],
        realWorld: [
            "Uma API serverless com muitas conexões curtas pode se beneficiar do PgBouncer.",
            "O pooling reduz o overhead e melhora a escalabilidade."
        ]
    },
    {
        id: 44,
        title: "DiskANN no Cosmos DB para grandes embeddings",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um container do Cosmos DB for NoSQL armazenará 500.000 embeddings de 1.536 dimensões. A aplicação prioriza baixa latência de query vetorial e consumo de RU e aceita resultados approximate nearest-neighbor com alta acurácia.\n\nQual tipo de índice vetorial é o melhor encaixe?\n\nSelecione UMA.",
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
            "Uma aplicação de busca semântica em larga escala pode usar DiskANN para queries vetoriais eficientes.",
            "Isso equilibra latência, custo e acurácia."
        ]
    },
    {
        id: 45,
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
            "Use um PersistentVolumeClaim com managed-csi.",
            "Monte o claim em /models."
        ],
        realWorld: [
            "Artefatos de modelo que precisam sobreviver a restarts de Pod devem residir em armazenamento persistente.",
            "Um PVC garante que os arquivos estejam disponíveis após a substituição do Pod."
        ]
    },
    {
        id: 46,
        title: "Exclusão de path na indexing policy do Cosmos DB",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um container do Cosmos DB for NoSQL armazena campos id, tenantId, title, embedding e rawText. rawText é grande e nunca aparece em filtros, ordenações ou projeções que dependem de indexação. O custo de RU de escrita tornou-se significativo.\n\nQual mudança na indexing policy está mais diretamente alinhada ao requisito, preservando índices para as outras propriedades?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Excluir `/tenantId/?` e manter `/rawText/?` indexado.", correct: false },
            { letter: "B", text: "Excluir o path `/rawText/?` da indexing policy regular.", correct: true },
            { letter: "C", text: "Definir indexingMode como none para o container inteiro.", correct: false },
            { letter: "D", text: "Alterar o consistency level da conta para eventual.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. tenantId é uma dimensão chave de query e excluí-lo em vez disso não atinge o campo identificado como não utilizado para indexação." },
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
            "Ajuste a indexação do Cosmos DB em torno dos paths de query reais em vez de desabilitar a indexação globalmente.",
            "Exclua o path /rawText/?.",
            "Mantenha os índices para as outras propriedades."
        ],
        realWorld: [
            "Um container com campos de texto grandes não utilizados em queries pode excluí-los da indexação.",
            "Isso reduz o custo de RU de escrita sem impactar queries."
        ]
    },
    {
        id: 47,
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
            "Configure o web app para usar managed identity.",
            "Atribua AcrPull à identity."
        ],
        realWorld: [
            "Um App Service pode puxar imagens de um ACR privado sem armazenar senhas usando managed identity.",
            "Isso melhora a segurança e simplifica o gerenciamento de credenciais."
        ]
    },
    {
        id: 48,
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
            "Use Container Registry Repository Reader.",
            "Aplique uma condição ABAC para restringir ao repositório ai-worker."
        ],
        realWorld: [
            "Uma managed identity pode puxar imagens apenas de um repositório específico sem permissão de push.",
            "Isso aplica o princípio de menor privilégio."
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
            "O duplicate detection suprime envios duplicados dentro da janela configurada.",
            "A operação de billing deve ser idempotente para lidar com redelivery."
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
            "O selector deve ser app: embeddings-api.",
            "Isso garante que o Service selecione os Pods corretos."
        ],
        realWorld: [
            "Um Service sem endpoints geralmente indica mismatch entre selector e labels dos Pods.",
            "Corrigir o selector restaura a conectividade."
        ]
    },
    {
        id: 51,
        title: "Exclusão de path na indexing policy do Cosmos DB",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um container do Cosmos DB for NoSQL armazena campos id, tenantId, title, embedding e rawText. rawText é grande e nunca aparece em filtros, ordenações ou projeções que dependem de indexação. O custo de RU de escrita tornou-se significativo.\n\nQual mudança na indexing policy está mais diretamente alinhada ao requisito, preservando índices para as outras propriedades?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Excluir `/tenantId/?` e manter `/rawText/?` indexado.", correct: false },
            { letter: "B", text: "Excluir o path `/rawText/?` da indexing policy regular.", correct: true },
            { letter: "C", text: "Definir indexingMode como none para o container inteiro.", correct: false },
            { letter: "D", text: "Alterar o consistency level da conta para eventual.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. tenantId é uma dimensão chave de query e excluí-lo em vez disso não atinge o campo identificado como não utilizado para indexação." },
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
            "Ajuste a indexação do Cosmos DB em torno dos paths de query reais em vez de desabilitar a indexação globalmente.",
            "Exclua o path /rawText/?.",
            "Mantenha os índices para as outras propriedades."
        ],
        realWorld: [
            "Um container com campos de texto grandes não utilizados em queries pode excluí-los da indexação.",
            "Isso reduz o custo de RU de escrita sem impactar queries."
        ]
    },
    {
        id: 52,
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
            "O container escuta na 8080.",
            "O targetPort do ingress deve ser 8080."
        ],
        realWorld: [
            "Uma aplicação que escuta na 8080 não receberá tráfego se o ingress encaminhar para a 80.",
            "Corrigir o targetPort restaura a conectividade."
        ]
    },
    {
        id: 53,
        title: "RediSearch no Azure Managed Redis",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma instância existente do Azure Managed Redis foi criada sem RediSearch. A equipe agora precisa de queries vetoriais KNN sobre embeddings e metadados e deve permanecer no Azure Managed Redis.\n\nQuais TRÊS afirmações descrevem o caminho de provisionamento necessário?\n\nSelecione TRÊS.",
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
            "Use NoEviction e Enterprise clustering.",
            "Crie uma nova instância com RediSearch habilitado."
        ],
        realWorld: [
            "Uma aplicação de busca vetorial no Azure Managed Redis precisa provisionar uma instância com RediSearch.",
            "Isso garante suporte a queries KNN sobre embeddings."
        ]
    },
    {
        id: 54,
        title: "Dimensão fixa na coluna vector do pgvector",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um desenvolvedor criou a coluna PostgreSQL como embedding vector sem declarar dimensões e agora recebe um erro ao criar um índice HNSW. Todo embedding produzido pelo modelo tem exatamente 1536 dimensões.\n\nQual é a mudança de schema apropriada?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Converter cada embedding para texto para que o HNSW possa inferir dimensões em tempo de query.", correct: false },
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
            "A coluna deve ser vector(1536).",
            "Isso permite criar o índice HNSW corretamente."
        ],
        realWorld: [
            "Uma equipe que usa um modelo de embedding de 1536 dimensões deve declarar essa dimensão na coluna.",
            "Isso garante compatibilidade com o índice e evita erros."
        ]
    },
    {
        id: 55,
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
            "503 é retryable.",
            "400 é não-retryable e pode ser dead-lettered."
        ],
        realWorld: [
            "Uma indisponibilidade temporária do webhook pode ser resolvida com retry.",
            "Um evento malformado deve ser preservado no dead-letter storage para análise."
        ]
    },
    {
        id: 56,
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
            "complete_message após sucesso.",
            "abandon_message para retry transiente.",
            "dead_letter_message para falha permanente."
        ],
        realWorld: [
            "Um worker pode completar mensagens processadas com sucesso, abandonar mensagens com falha transiente e dead-letter mensagens com schema inválido.",
            "Isso garante processamento confiável e tratamento adequado de erros."
        ]
    },
    {
        id: 57,
        title: "Filtro StringIn em array no Event Grid",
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
            "O filtro StringIn verifica se data.priority está em [critical, high].",
            "Isso garante que apenas eventos relevantes sejam entregues."
        ],
        realWorld: [
            "Uma subscription pode processar apenas eventos marcados como critical ou high priority.",
            "O filtro avançado garante entrega seletiva baseada em propriedades de dados."
        ]
    },
    {
        id: 58,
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
            "A correlação é feita por OperationId.",
            "O join retorna dependências com falha para as requisições correspondentes."
        ],
        realWorld: [
            "Uma equipe pode identificar dependências com falha associadas a uma requisição específica.",
            "A correlação por OperationId permite análise precisa de traces distribuídos."
        ]
    },
    {
        id: 59,
        title: "Exclusão de path na indexing policy do Cosmos DB",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um container do Cosmos DB for NoSQL armazena campos id, tenantId, title, embedding e rawText. rawText é grande e nunca aparece em filtros, ordenações ou projeções que dependem de indexação. O custo de RU de escrita tornou-se significativo.\n\nQual mudança na indexing policy está mais diretamente alinhada ao requisito, preservando índices para as outras propriedades?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Excluir `/tenantId/?` e manter `/rawText/?` indexado.", correct: false },
            { letter: "B", text: "Excluir o path `/rawText/?` da indexing policy regular.", correct: true },
            { letter: "C", text: "Definir indexingMode como none para o container inteiro.", correct: false },
            { letter: "D", text: "Alterar o consistency level da conta para eventual.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. tenantId é uma dimensão chave de query e excluí-lo em vez disso não atinge o campo identificado como não utilizado para indexação." },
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
            "Ajuste a indexação do Cosmos DB em torno dos paths de query reais em vez de desabilitar a indexação globalmente.",
            "Exclua o path /rawText/?.",
            "Mantenha os índices para as outras propriedades."
        ],
        realWorld: [
            "Um container com campos de texto grandes não utilizados em queries pode excluí-los da indexação.",
            "Isso reduz o custo de RU de escrita sem impactar queries."
        ]
    },
    {
        id: 60,
        title: "Migração de dimensão de embedding no Azure Managed Redis",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um índice vetorial do Azure Managed Redis foi construído para embeddings de 768 dimensões. A aplicação está sendo atualizada para um modelo que produz embeddings de 1.536 dimensões, e os novos vetores devem ser comparados consistentemente com documentos gerados pelo novo modelo.\n\nQual é a melhor abordagem de migração?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Criar um novo índice/schema vetorial para embeddings de 1.536 dimensões, regenerar ou reindexar os embeddings dos documentos com o novo modelo, validar e então fazer cutover de tráfego.", correct: true },
            { letter: "B", text: "Manter o campo vetorial existente e alterar apenas a métrica de distância de COSINE para L2; o mismatch de dimensão será ignorado.", correct: false },
            { letter: "C", text: "Manter o índice de 768 dimensões e truncar silenciosamente cada vetor de query de 1.536 dimensões para 768 elementos.", correct: false },
            { letter: "D", text: "Base64-encodar os vetores de 1.536 dimensões para que caibam no schema vetorial existente de 768 dimensões.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Dimensões do schema vetorial devem corresponder aos vetores indexados e consultados. Um índice paralelo de 1.536 dimensões com documentos re-embedados fornece um caminho de migração consistente e permite validação antes do cutover." },
            { correct: false, text: "Incorreta. Mudar a métrica de distância não reconcilia vetores cujas dimensões não correspondem ao schema do índice vetorial." },
            { correct: false, text: "Incorreta. Truncar vetores altera sua representação semântica e não preserva o espaço de busca de 1.536 dimensões pretendido pelo modelo de embedding." },
            { correct: false, text: "Incorreta. Codificar os mesmos valores como texto ou Base64 muda a serialização, não a dimensão esperada pelo índice de busca." }
        ],
        glossary: [
            "cutover: transição de tráfego para o novo sistema.",
            "re-embedding: regeneração de embeddings com um novo modelo.",
            "schema vetorial: definição de dimensão e métrica de um índice vetorial.",
            "mismatch de dimensão: incompatibilidade entre dimensões de vetores.",
            "Base64: codificação de dados binários em texto."
        ],
        generalExplanation: [
            "Trate uma mudança de dimensão do modelo de embedding como uma migração de índice/schema.",
            "Construa um índice vetorial compatível de 1.536 dimensões, repopule-o com embeddings do novo modelo, valide a qualidade de recuperação e então troque o tráfego.",
            "Isso garante consistência entre vetores e índice."
        ],
        realWorld: [
            "Uma equipe pode migrar para um novo modelo de embedding sem downtime.",
            "O índice paralelo permite validação antes da troca."
        ]
    }
];