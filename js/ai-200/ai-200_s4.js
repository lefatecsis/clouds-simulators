const originalQuestions = [
    {
        id: 1,
        title: "Connection de output do Event Grid com managed identity no Azure Functions",
        domain: "Connect to and consume Azure services",
        prompt: "Uma Azure Function em Python publica eventos através de um output binding do Event Grid chamado `EventsConnection`. A equipe está substituindo uma topic key por autenticação com managed identity.\n\nQual application setting é o valor de endpoint definidor para essa connection de output do Event Grid baseada em identity?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`EventsConnection__blobServiceUri=https://.blob.core.windows.net`", correct: false },
            { letter: "B", text: "`EventsConnection__topicEndpointUri=https://.-1.eventgrid.azure.net/api/events`", correct: true },
            { letter: "C", text: "`EventsConnection__fullyQualifiedNamespace=.servicebus.windows.net`", correct: false },
            { letter: "D", text: "`EventsConnection__secretVersion=latest`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. O blob service URI configura bindings de Storage, não do Event Grid." },
            { correct: true, text: "Correta. Output bindings do Event Grid baseados em identity usam o prefixo de connection com `topicEndpointUri` para identificar o endpoint do tópico de destino." },
            { correct: false, text: "Incorreta. `fullyQualifiedNamespace` é usado por serviços como Service Bus e Event Hubs, não por tópicos de output do Event Grid." },
            { correct: false, text: "Incorreta. Uma setting de secret-version não é como o output binding do Event Grid identifica seu endpoint de destino." }
        ],
        glossary: [
            "Event Grid: serviço de roteamento de eventos do Azure.",
            "output binding: binding de saída que permite a uma Function enviar dados para um serviço externo.",
            "managed identity: identidade gerenciada atribuída a um recurso Azure para autenticação sem secrets.",
            "topicEndpointUri: setting que define o endpoint do tópico do Event Grid.",
            "connection prefix: prefixo que agrupa as settings de uma connection nomeada."
        ],
        generalExplanation: [
            "Para um output binding do Event Grid em Azure Functions baseado em identity, o prefixo de connection mapeia para uma setting <strong>topicEndpointUri</strong> que aponta para o tópico de destino.",
            "O sufixo <strong>__topicEndpointUri</strong> é o que o runtime usa para resolver o endpoint do tópico.",
            "As demais settings testadas (`blobServiceUri`, `fullyQualifiedNamespace`, `secretVersion`) pertencem a outros tipos de binding ou serviços."
        ],
        realWorld: [
            "Uma Function que publica eventos de negócio em um Event Grid topic pode autenticar via managed identity em vez de armazenar uma topic key.",
            "Configurar `EventsConnection__topicEndpointUri` garante que o binding resolva o endpoint correto e use a identidade para autorização."
        ]
    },
    {
        id: 2,
        title: "KQL para contagem de usuários autenticados distintos por operação",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Os logs do Application Insights contêm uma linha de request por requisição de API. A coluna `UserAuthenticatedId` identifica o usuário autenticado e `Name` identifica a operação da API. Todas as requests neste cenário têm `UserAuthenticatedId` preenchido. Você precisa do número aproximado de usuários autenticados distintos que chamaram cada operação durante as últimas 24 horas.\n\nQual consulta KQL é mais apropriada?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`AppRequests | where TimeGenerated > ago(24h) | summarize Users=count() by UserAuthenticatedId`", correct: false },
            { letter: "B", text: "`AppRequests | where TimeGenerated > ago(24h) | summarize Users=sum(DurationMs) by Name`", correct: false },
            { letter: "C", text: "`AppRequests | where TimeGenerated > ago(24h) | order by UserAuthenticatedId | take 1`", correct: false },
            { letter: "D", text: "`AppRequests | where TimeGenerated > ago(24h) | summarize Users=dcount(UserAuthenticatedId) by Name`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Isso conta linhas de request por usuário autenticado, em vez de usuários autenticados distintos por operação de API." },
            { correct: false, text: "Incorreta. Somar duração mede tempo de request decorrido, não o número de usuários autenticados distintos." },
            { correct: false, text: "Incorreta. Pegar uma linha ordenada não calcula a cardinalidade de usuários autenticados distintos." },
            { correct: true, text: "Correta. `dcount(UserAuthenticatedId)` estima o número de usuários autenticados distintos em cada grupo de operação de API." }
        ],
        glossary: [
            "KQL: Kusto Query Language, usada no Azure Monitor e Log Analytics.",
            "AppRequests: tabela de telemetria de requisições de entrada no Application Insights.",
            "dcount: função de agregação que estima o número de valores distintos.",
            "UserAuthenticatedId: coluna que identifica o usuário autenticado.",
            "summarize: operador KQL que agrupa e agrega dados."
        ],
        generalExplanation: [
            "Use <strong>dcount(UserAuthenticatedId)</strong> com <strong>summarize ... by Name</strong> para estimar o número de usuários autenticados distintos para cada operação de API.",
            "O filtro de tempo <strong>TimeGenerated > ago(24h)</strong> restringe a janela solicitada.",
            "As demais alternativas calculam contagens de linhas, somas de duração ou retornam apenas uma linha, não o cardinalidade por operação."
        ],
        realWorld: [
            "Uma equipe de produto pode medir quantos usuários únicos usaram cada endpoint da API nas últimas 24 horas.",
            "A consulta com dcount por Name revela a adoção por operação e apoia decisões de priorização."
        ]
    },
    {
        id: 3,
        title: "Inspeção não destrutiva de mensagens do Service Bus com peek",
        domain: "Connect to and consume Azure services",
        prompt: "Um dashboard de operações precisa inspecionar várias mensagens atualmente disponíveis em uma fila do Service Bus para diagnóstico, sem bloqueá-las e sem removê-las da fila. O dashboard não deve fazer settlement dessas mensagens inspecionadas.\n\nQual operação do SDK Python melhor atende a esse requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar o modo ReceiveAndDelete e parar antes de processar as mensagens retornadas.", correct: false },
            { letter: "B", text: "Usar `receiver.receive_messages(...)` em modo Peek-Lock e completar imediatamente cada mensagem.", correct: false },
            { letter: "C", text: "Fazer dead-letter de cada mensagem após ler seu corpo.", correct: false },
            { letter: "D", text: "Usar `receiver.peek_messages(...)`.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. ReceiveAndDelete remove as mensagens à medida que são recebidas, o que é destrutivo." },
            { correct: false, text: "Incorreta. Receber em Peek-Lock adquire locks, e completar mensagens as remove, violando o requisito de inspeção não destrutiva." },
            { correct: false, text: "Incorreta. Dead-lettering move mensagens para fora da fila ativa e não é uma operação de diagnóstico somente leitura." },
            { correct: true, text: "Correta. Peek permite navegar pelas mensagens disponíveis sem adquirir lock nem removê-las, o que é apropriado para inspeção de diagnóstico." }
        ],
        glossary: [
            "Service Bus: serviço de mensageria do Azure.",
            "peek_messages: operação do SDK que inspeciona mensagens sem lock e sem remoção.",
            "Peek-Lock: modo de recebimento que bloqueia a mensagem durante o processamento.",
            "ReceiveAndDelete: modo que remove a mensagem ao recebê-la.",
            "settlement: operação de conclusão, abandono ou dead-letter de uma mensagem."
        ],
        generalExplanation: [
            "`peek_messages()` é a operação de browse do Service Bus para inspecionar mensagens sem adquirir locks ou removê-las.",
            "Mensagens peeked não são candidatas a settlement.",
            "Para um dashboard de diagnóstico, peek é a escolha correta em vez de receive, complete ou dead-letter."
        ],
        realWorld: [
            "Um time de operações pode inspecionar mensagens presas na fila para entender a causa de um backlog.",
            "Usar peek evita alterar o estado da fila ou interferir no processamento normal."
        ]
    },
    {
        id: 4,
        title: "Join leftanti no KQL para requests sem dependência correspondente",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Você precisa encontrar operações de request de API que não têm telemetria de dependência correspondente. `AppRequests.OperationId` e `AppDependencies.OperationId` contêm o identificador de operação de trace.\n\nQual flavor de join KQL retorna diretamente linhas de request cujo `OperationId` não tem correspondência em `AppDependencies`?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`join kind=inner`", correct: false },
            { letter: "B", text: "`join kind=leftouter` sem nenhuma filtragem adicional de null", correct: false },
            { letter: "C", text: "`join kind=rightanti` com AppRequests à esquerda", correct: false },
            { letter: "D", text: "`join kind=leftanti`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um inner join mantém apenas linhas que têm correspondência, o oposto do requisito." },
            { correct: false, text: "Incorreta. Um leftouter join mantém todas as linhas de request e os dados de dependência correspondentes; por si só, ele não retorna apenas as requests sem correspondência." },
            { correct: false, text: "Incorreta. Um rightanti join retornaria linhas de dependência sem correspondência do lado direito, não linhas de request sem correspondência do lado esquerdo." },
            { correct: true, text: "Correta. Um leftanti join retorna linhas da entrada esquerda que não têm linha correspondente à direita, o que modela diretamente o relacionamento NOT-IN exigido." }
        ],
        glossary: [
            "join leftanti: flavor de join KQL que retorna linhas da esquerda sem correspondência à direita.",
            "OperationId: identificador de correlação de trace distribuído no Application Insights.",
            "AppRequests: tabela de telemetria de requisições de entrada.",
            "AppDependencies: tabela de telemetria de dependências de saída.",
            "NOT-IN: relacionamento lógico de ausência de correspondência."
        ],
        generalExplanation: [
            "Use <strong>leftanti</strong> quando as linhas do lado esquerdo devem ser mantidas apenas se não existir linha correspondente no lado direito.",
            "Neste cenário, AppRequests à esquerda e AppDependencies à direita retornam requests sem dependência associada.",
            "Inner e leftouter não expressam essa semântica de ausência."
        ],
        realWorld: [
            "Uma equipe pode identificar endpoints que não geram chamadas de dependência, possivelmente indicando instrumentação faltante.",
            "O leftanti join revela rapidamente essas lacunas de telemetria."
        ]
    },
    {
        id: 5,
        title: "Proteções de soft delete e purge protection no Key Vault",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Um Key Vault de produção deve proteger secrets tanto contra exclusão acidental quanto contra um administrador que tente fazer purge permanente de um secret excluído antes do fim do período de retenção.\n\nQuais DUAS proteções do Key Vault atendem a esses requisitos?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Secret content type.", correct: false },
            { letter: "B", text: "Uma Key Vault reference no App Configuration.", correct: false },
            { letter: "C", text: "Soft delete.", correct: true },
            { letter: "D", text: "Um valor de secret mais longo.", correct: false },
            { letter: "E", text: "Purge protection.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Content type é metadado e não fornece recuperação de exclusão nem purge protection." },
            { correct: false, text: "Incorreta. Uma referência pode centralizar a busca de secrets, mas não impede a exclusão ou o purge do objeto subjacente no Key Vault." },
            { correct: true, text: "Correta. Soft delete retém um objeto excluído do vault pelo período de recuperação configurado, para que possa ser recuperado em vez de destruído imediatamente." },
            { correct: false, text: "Incorreta. O comprimento do secret não altera o comportamento de exclusão ou recuperação." },
            { correct: true, text: "Correta. Purge protection impede que um vault ou objeto soft-deleted seja permanentemente purgado até o período de retenção ter decorrido." }
        ],
        glossary: [
            "soft delete: retenção de objetos excluídos por um período de recuperação.",
            "purge protection: proteção que impede purge permanente durante o período de retenção.",
            "Key Vault: serviço de armazenamento de segredos, chaves e certificados do Azure.",
            "retention period: período durante o qual um objeto excluído é mantido recuperável.",
            "purge: exclusão permanente de um objeto soft-deleted."
        ],
        generalExplanation: [
            "Use soft delete para recuperabilidade e purge protection para impor o período de retenção contra purge permanente.",
            "Essas são proteções distintas e são recomendadas para implantações de Key Vault em produção.",
            "As demais opções são metadados ou padrões de referência que não protegem contra exclusão."
        ],
        realWorld: [
            "Um Key Vault de produção com secrets de banco de dados deve ter soft delete e purge protection habilitados.",
            "Isso evita perda acidental de credenciais e impede purge malicioso antes do fim da retenção."
        ]
    },
    {
        id: 6,
        title: "Monitoramento de progresso de build de índice HNSW no PostgreSQL",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um build de índice HNSW de longa duração está demorando muito mais que o esperado. A operação quer verificar se o build ainda está progredindo e em qual fase ele está, sem cancelá-lo.\n\nQual view do PostgreSQL é projetada para expor o progresso de CREATE INDEX?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`pg_stat_progress_create_index`", correct: true },
            { letter: "B", text: "`pg_stat_activity` apenas", correct: false },
            { letter: "C", text: "`information_schema.columns`", correct: false },
            { letter: "D", text: "`pg_locks` apenas", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. O PostgreSQL expõe o progresso de build de índice através de `pg_stat_progress_create_index`, e o pgvector documenta as fases reportadas para builds HNSW e IVFFlat." },
            { correct: false, text: "Incorreta. `pg_stat_activity` pode mostrar que um comando CREATE INDEX está em execução, mas a view de progresso é a fonte projetada para informações de fase e progresso." },
            { correct: false, text: "Incorreta. O information schema descreve colunas de tabelas e não mostra progresso de build de índice." },
            { correct: false, text: "Incorreta. `pg_locks` mostra locks, mas não fornece diretamente os contadores de progresso e a fase de build de CREATE INDEX." }
        ],
        glossary: [
            "pg_stat_progress_create_index: view do PostgreSQL que reporta progresso de CREATE INDEX.",
            "HNSW: algoritmo de índice ANN usado pelo pgvector.",
            "pgvector: extensão do PostgreSQL para vetores.",
            "CREATE INDEX: comando SQL para criar um índice.",
            "pg_stat_activity: view que mostra atividade de sessões no PostgreSQL."
        ],
        generalExplanation: [
            "Use <strong>pg_stat_progress_create_index</strong> para monitorar um build de índice pgvector ativo e inspecionar sua fase atual e contadores de progresso.",
            "As demais views não expõem o progresso detalhado por fase do build de índice.",
            "O pgvector documenta as fases específicas reportadas para HNSW e IVFFlat."
        ],
        realWorld: [
            "Uma equipe pode acompanhar o progresso de um build HNSW demorado sem interromper a produção.",
            "A view de progresso informa se o build está avançando e em qual fase, apoiando decisões de capacity planning."
        ]
    },
    {
        id: 7,
        title: "KQL para total e falhas por operação de API",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "A telemetria de request do Application Insights não é amostrada. A equipe de operações precisa de um resultado KQL com uma linha por operação de API contendo o total de requests e o número de requests com falha onde `Success == false`.\n\nQual agregação é mais apropriada?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`summarize Total=dcount(Name), Failed=dcount(Success) by Name`", correct: false },
            { letter: "B", text: "`where Success == false | summarize Total=count() by Name`", correct: false },
            { letter: "C", text: "`summarize Total=count(), Failed=countif(Success == false) by Name`", correct: true },
            { letter: "D", text: "`summarize Total=sum(DurationMs), Failed=max(DurationMs) by Name`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Contagens distintas da chave de agrupamento e de valores booleanos não representam totais de requests e contagens de falha." },
            { correct: false, text: "Incorreta. Filtrar falhas primeiro descarta linhas de sucesso, então a consulta não pode retornar tanto o total quanto as contagens de falha a partir dos mesmos dados agrupados." },
            { correct: true, text: "Correta. `count()` retorna todas as linhas do grupo, enquanto `countif()` conta apenas linhas que satisfazem o predicado de falha." },
            { correct: false, text: "Incorreta. Agregações de duração medem tempo, não contagens de linhas ou frequência de falhas." }
        ],
        glossary: [
            "count(): função KQL que conta todas as linhas de um grupo.",
            "countif(): função KQL que conta linhas que satisfazem uma condição.",
            "summarize: operador KQL que agrega dados.",
            "Success: coluna booleana que indica se a request foi bem-sucedida.",
            "AppRequests: tabela de telemetria de requisições de entrada."
        ],
        generalExplanation: [
            "Use <strong>count()</strong> e <strong>countif()</strong> na mesma operação summarize para retornar contagens totais e condicionais de falha por operação de API.",
            "O agrupamento por <strong>Name</strong> garante uma linha por operação.",
            "As demais alternativas calculam contagens distintas, filtram linhas de sucesso ou medem duração, não o que foi pedido."
        ],
        realWorld: [
            "Uma equipe de SRE pode monitorar a taxa de falha por endpoint comparando Total e Failed.",
            "A agregação em uma única passagem é eficiente e direta."
        ]
    },
    {
        id: 8,
        title: "Baseline de busca exata para medir recall do HNSW no pgvector",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma equipe está medindo o recall de uma consulta nearest-neighbor HNSW. Eles precisam de um baseline temporário de busca exata para o mesmo SQL, para comparar o conjunto de resultados aproximado com os vizinhos exatos. A mudança deve se aplicar apenas dentro da transação de diagnóstico.\n\nQual abordagem é apropriada?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Alterar a coluna vetorial para text durante a consulta.", correct: false },
            { letter: "B", text: "Fazer DROP do índice HNSW antes de cada comparação e recriá-lo depois.", correct: false },
            { letter: "C", text: "Dentro de uma transação, executar `SET LOCAL enable_indexscan = off` antes da consulta de comparação.", correct: true },
            { letter: "D", text: "Definir `hnsw.ef_search` como zero e tratar o resultado como exato.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Alterar o tipo de dado mudaria a semântica da consulta e não tem relação com medir recall ANN contra busca vetorial exata." },
            { correct: false, text: "Incorreta. Fazer DROP de um índice de produção é disruptivo e desnecessário quando uma setting de planner local à transação pode fornecer um baseline exato." },
            { correct: true, text: "Correta. O pgvector documenta desabilitar index scans localmente como forma de forçar um baseline de busca exata para comparação de recall, com a setting restaurada ao fim da transação." },
            { correct: false, text: "Incorreta. ef_search é um parâmetro de candidatos de busca aproximada; zero não é o mecanismo documentado para forçar um baseline exato." }
        ],
        glossary: [
            "recall: proporção de vizinhos verdadeiros recuperados pela busca aproximada.",
            "HNSW: algoritmo de índice ANN.",
            "enable_indexscan: setting do PostgreSQL que habilita ou desabilita uso de index scans.",
            "SET LOCAL: comando que aplica uma setting apenas até o fim da transação.",
            "baseline: referência de comparação para avaliação de qualidade."
        ],
        generalExplanation: [
            "Para monitorar recall ANN, compare o resultado indexado com uma busca exata.",
            "Um `enable_indexscan = off` local à transação pode ser usado para executar o baseline exato sem dropar o índice.",
            "As demais alternativas alteram o schema, removem o índice de produção ou usam um parâmetro que não força busca exata."
        ],
        realWorld: [
            "Uma equipe pode medir periodicamente o recall do índice HNSW comparando com uma busca exata em uma transação de diagnóstico.",
            "Isso mantém o índice de produção intacto e fornece evidências de qualidade da busca aproximada."
        ]
    },
    {
        id: 9,
        title: "Continuous deployment de custom container no App Service com webhook do ACR",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um custom container do App Service usa a imagem `contoso.azurecr.io/api:prod`. O pipeline de release envia um novo manifest para a mesma tag `prod`. As Basic Auth Publishing Credentials já estão habilitadas para o web app. A equipe quer que o App Service reaja a cada push de imagem correspondente automaticamente, em vez de esperar por um restart manual.\n\nQual configuração melhor atende ao requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Definir `WEBSITES_PORT` para a porta HTTPS do ACR.", correct: false },
            { letter: "B", text: "Habilitar continuous deployment do App Service para o custom container e configurar o webhook do ACR para a imagem/tag selecionada.", correct: true },
            { letter: "C", text: "Habilitar storage do App Service em `/home`.", correct: false },
            { letter: "D", text: "Aumentar a contagem de instâncias do App Service plan após cada push.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. `WEBSITES_PORT` configura a porta HTTP exposta pelo container da aplicação e não tem relação com notificações de atualização de imagem." },
            { correct: true, text: "Correta. O CI/CD de container usa um webhook do registry para que um push de imagem notifique o App Service, que reinicia e faz pull da imagem atualizada." },
            { correct: false, text: "Incorreta. Storage persistente afeta arquivos da aplicação, não a notificação de novos manifests de imagem no registry." },
            { correct: false, text: "Incorreta. Scaling não instrui instâncias existentes ou novas a reagir ao workflow de atualização do registry." }
        ],
        glossary: [
            "continuous deployment: implantação automática acionada por mudanças no registry.",
            "webhook: notificação HTTP enviada pelo registry ao App Service quando uma imagem é enviada.",
            "ACR: Azure Container Registry.",
            "custom container: container fornecido pelo usuário executado no App Service.",
            "tag: rótulo de versão de uma imagem de container."
        ],
        generalExplanation: [
            "Para CI/CD de custom container baseado em tag, use a integração de webhook de continuous deployment do App Service para que pushes correspondentes no ACR disparem um restart e pull da imagem.",
            "As demais opções configuram porta, storage ou scaling, que não notificam o App Service sobre novas imagens.",
            "O webhook do ACR é o mecanismo que conecta o push à reação do App Service."
        ],
        realWorld: [
            "Um pipeline que envia uma nova imagem para a tag `prod` pode acionar automaticamente o App Service para atualizar a aplicação em execução.",
            "Isso elimina restarts manuais e reduz o tempo de entrega de correções."
        ]
    },
    {
        id: 10,
        title: "WEBSITES_PORT em custom container clássico do Linux App Service",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um Linux App Service usa a configuração clássica de custom container (`LinuxFxVersion=DOCKER|...`), com suporte a sidecar desabilitado. Seu servidor HTTP escuta na porta 8080. O container inicia com sucesso, mas as requisições do App Service nunca chegam à aplicação. A imagem não deve ser reconstruída.\n\nQual app setting você deve configurar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`WEBSITES_ENABLE_APP_SERVICE_STORAGE=8080`", correct: false },
            { letter: "B", text: "`PORT=443`", correct: false },
            { letter: "C", text: "`WEBSITE_NODE_DEFAULT_VERSION=8080`", correct: false },
            { letter: "D", text: "`WEBSITES_PORT=8080`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Essa setting controla storage persistente em `/home` e espera um valor booleano, não uma porta HTTP." },
            { correct: false, text: "Incorreta. Um valor arbitrário de `PORT` não configura o roteamento do custom container do App Service para a porta da aplicação." },
            { correct: false, text: "Incorreta. Essa setting se relaciona a versão de runtime e não tem relação com roteamento de porta de custom container." },
            { correct: true, text: "Correta. Para um custom container Linux clássico, sem sidecar habilitado, defina `WEBSITES_PORT=8080` para que o App Service roteie requisições para a porta de escuta da aplicação." }
        ],
        glossary: [
            "WEBSITES_PORT: app setting que informa ao App Service a porta em que a aplicação escuta.",
            "custom container: container fornecido pelo usuário executado no App Service.",
            "sidecar: container auxiliar executado junto ao container principal.",
            "LinuxFxVersion: setting que define a configuração de runtime Linux do App Service.",
            "App Service: serviço PaaS para hospedar aplicações web."
        ],
        generalExplanation: [
            "Para um custom container Linux clássico, sem sidecar habilitado, configure `WEBSITES_PORT` para corresponder à porta em que o processo da aplicação escuta.",
            "As demais settings controlam storage, variável de porta arbitrária ou versão de runtime, não o roteamento de porta do container.",
            "Como a imagem não deve ser reconstruída, a correção é de configuração, não de código."
        ],
        realWorld: [
            "Uma aplicação que escuta na 8080 não receberá tráfego se o App Service assumir outra porta padrão.",
            "Definir `WEBSITES_PORT=8080` restaura a conectividade sem alterar a imagem."
        ]
    },
    {
        id: 11,
        title: "Enumeração incremental de keyspace com SCAN no Azure Managed Redis",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma instância compartilhada do Azure Managed Redis armazena chaves com prefixos como `tenant:contoso:*`. Quando um tenant é offboarded, a aplicação deve descobrir e excluir as chaves desse tenant sem bloquear o servidor enumerando todo o keyspace em um único comando caro.\n\nQual abordagem é preferível?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Aumentar o TTL de cada chave antes de excluir o tenant.", correct: false },
            { letter: "B", text: "Fazer flush da instância Redis inteira.", correct: false },
            { letter: "C", text: "Executar `KEYS tenant:contoso:*` repetidamente até não retornar chaves.", correct: false },
            { letter: "D", text: "Iterar com `SCAN` usando um padrão de match específico do tenant e excluir as chaves descobertas em lotes controlados.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Estender a expiração atrasa a limpeza e não resolve a descoberta segura de chaves." },
            { correct: false, text: "Incorreta. Fazer flush do cache removeria dados de outros tenants e viola o requisito de atingir apenas um tenant." },
            { correct: false, text: "Incorreta. `KEYS` realiza uma varredura O(n) que pode bloquear o processamento do Redis e é desencorajado para uso em produção em keyspaces grandes." },
            { correct: true, text: "Correta. `SCAN` suporta descoberta incremental de chaves e é preferível ao comando bloqueante `KEYS` para enumeração de keyspace em produção." }
        ],
        glossary: [
            "SCAN: comando Redis que itera o keyspace incrementalmente.",
            "KEYS: comando Redis que varre todo o keyspace de uma vez e pode bloquear o servidor.",
            "keyspace: conjunto de todas as chaves armazenadas no Redis.",
            "TTL: Time To Live, tempo de vida de uma chave.",
            "Azure Managed Redis: oferta gerenciada de Redis do Azure."
        ],
        generalExplanation: [
            "Use `SCAN` incremental em vez de `KEYS` para localizar um conjunto de chaves específico do tenant sem bloquear o servidor Redis em uma enumeração completa do keyspace.",
            "As chaves descobertas devem ser excluídas em lotes controlados.",
            "As demais alternativas atrasam a limpeza, afetam outros tenants ou bloqueiam o servidor."
        ],
        realWorld: [
            "Ao offboardar um tenant, a aplicação pode remover apenas suas chaves sem impactar outros clientes.",
            "O uso de SCAN em lotes mantém a latência do Redis estável durante a limpeza."
        ]
    },
    {
        id: 12,
        title: "Rotação de secret com evento de near-expiry do Key Vault",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Uma senha de banco de dados armazenada como secret no Azure Key Vault deve ser rotacionada pouco antes da expiração. O workflow de rotação deve ser executado automaticamente quando o Key Vault reportar que o secret está próximo da expiração, e o workflow deve criar uma nova versão do secret após atualizar a credencial do banco de dados.\n\nQual design melhor atende ao requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Assinar o evento de near-expiry do Key Vault via Event Grid e invocar uma Function de rotação que atualiza a credencial de destino e cria uma nova versão do secret.", correct: true },
            { letter: "B", text: "Definir o content type do secret como `rotation-enabled` e confiar que o Key Vault altera automaticamente a senha do banco externo.", correct: false },
            { letter: "C", text: "Excluir o secret quando estiver próximo da expiração e confiar no soft delete para gerar um valor de substituição.", correct: false },
            { letter: "D", text: "Fazer polling do valor do secret a cada requisição de API e criar uma nova versão sempre que o valor for lido.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. O Key Vault pode emitir eventos de ciclo de vida via Event Grid, permitindo que uma Function automatizada rotacione a credencial externa e então armazene uma nova versão do secret." },
            { correct: false, text: "Incorreta. Metadados do secret não rotacionam automaticamente uma credencial externa arbitrária; um workflow de rotação ainda é necessário." },
            { correct: false, text: "Incorreta. Soft delete fornece recuperação, não geração ou rotação de credenciais." },
            { correct: false, text: "Incorreta. Ler um secret não deve por si só disparar rotação de credencial e acoplaria a frequência de rotação ao tráfego da aplicação." }
        ],
        glossary: [
            "near-expiry event: evento do Key Vault emitido quando um secret está próximo da expiração.",
            "Event Grid: serviço de roteamento de eventos do Azure.",
            "secret version: versão de um secret criada ao definir um novo valor.",
            "rotação de secret: processo de troca periódica de credenciais.",
            "Function: função serverless do Azure Functions."
        ],
        generalExplanation: [
            "Para secrets respaldados por credenciais externas, use um evento de ciclo de vida para disparar código que altera a credencial externa e armazena a substituição como uma nova versão do secret no Key Vault.",
            "As demais alternativas dependem de metadados, soft delete ou leitura em requisição, que não implementam rotação automatizada.",
            "O fluxo correto é evento → Function → atualização da credencial → nova versão do secret."
        ],
        realWorld: [
            "Uma senha de banco de dados pode ser rotacionada automaticamente antes de expirar, reduzindo o risco de indisponibilidade.",
            "A Function de rotação atualiza a senha no banco e grava a nova versão no Key Vault."
        ]
    },
    {
        id: 13,
        title: "Gerenciamento de múltiplas scale rules no Container Apps",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um Container App já tem uma HTTP scale rule. Um operador executa `az containerapp update` com `--scale-rule-name cpu-rule --scale-rule-type cpu ...` esperando que a CPU rule seja adicionada ao lado da HTTP rule existente. Depois, apenas a nova rule permanece.\n\nComo a equipe deve gerenciar as duas rules juntas?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Executar o mesmo comando `az containerapp update` duas vezes, porque a segunda invocação mescla as rules automaticamente.", correct: false },
            { letter: "B", text: "Criar uma segunda revision sem scale rules e confiar em traffic weights para combinar os scalers.", correct: false },
            { letter: "C", text: "Adicionar um objeto Kubernetes Service ao Container App environment.", correct: false },
            { letter: "D", text: "Definir as duas scale rules juntas na configuração YAML/ARM/Bicep do Container App e aplicar a configuração completa.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. A atualização single-rule documentada na CLI substitui a scale rule existente em vez de mesclar uma adicional." },
            { correct: false, text: "Incorreta. Scale rules se aplicam a revisions; roteamento de tráfego não mescla scaling rules de revisions separadas." },
            { correct: false, text: "Incorreta. O scaling do Container Apps é configurado via Container Apps/KEDA, não anexando um manifest Kubernetes Service." },
            { correct: true, text: "Correta. Quando múltiplas rules são necessárias, gerenciar a configuração completa de scale de forma declarativa evita substituir a rule existente por uma atualização single-rule da CLI." }
        ],
        glossary: [
            "scale rule: regra que define um sinal de scaling para um Container App.",
            "KEDA: Kubernetes Event-driven Autoscaling, usado pelo Container Apps.",
            "az containerapp update: comando CLI que atualiza a configuração de um Container App.",
            "revision: versão imutável de um Container App.",
            "declarative configuration: configuração definida em arquivo (YAML/ARM/Bicep)."
        ],
        generalExplanation: [
            "Para múltiplas scale rules no Container Apps, gerencie o conjunto completo de forma declarativa em vez de assumir que atualizações single-rule repetidas da CLI irão mesclá-las.",
            "As demais alternativas não combinam scalers de forma confiável.",
            "A configuração declarativa garante que ambas as rules sejam preservadas."
        ],
        realWorld: [
            "Uma equipe pode manter HTTP e CPU scale rules juntas em um arquivo Bicep versionado.",
            "A aplicação de configuração completa evita perda acidental de rules durante atualizações."
        ]
    },
    {
        id: 14,
        title: "Rotação de Secret do Kubernetes via volume montado",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um Pod no AKS consome uma credencial de API de um Kubernetes Secret. A aplicação pode recarregar a credencial de um arquivo montado sem reiniciar. A segurança quer que o Kubernetes entregue conteúdo atualizado do Secret ao Pod em execução, em vez de congelar o valor na inicialização do processo.\n\nQual abordagem melhor se encaixa?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Colocar a credencial na imagem do container e reenviar a mesma tag após cada rotação.", correct: false },
            { letter: "B", text: "Armazenar a credencial em um label do Pod para que o kubelet possa atualizá-la.", correct: false },
            { letter: "C", text: "Expor o Secret apenas via variável de ambiente e esperar que o ambiente do processo mude automaticamente.", correct: false },
            { letter: "D", text: "Montar o Secret como volume e fazer a aplicação reler o arquivo quando ele mudar.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Embutir credenciais na imagem é inseguro e exige redeployment da imagem em vez de rotação de Secret." },
            { correct: false, text: "Incorreta. Labels são metadados e não são um mecanismo seguro de entrega de credenciais." },
            { correct: false, text: "Incorreta. Variáveis de ambiente respaldadas por Secret são fixas durante a vida do processo e não são atualizadas in-place quando o Secret muda." },
            { correct: true, text: "Correta. Secret volumes são projetados para expor dados do Secret como arquivos que o Kubernetes pode atualizar para Pods em execução; a aplicação precisa reler o arquivo para usar o novo valor." }
        ],
        glossary: [
            "Secret: objeto Kubernetes para dados sensíveis.",
            "Secret volume: volume que monta dados de um Secret como arquivos.",
            "kubelet: agente do Kubernetes que executa containers em um node.",
            "rotação de credencial: troca periódica de credenciais.",
            "Pod: menor unidade de computação no Kubernetes."
        ],
        generalExplanation: [
            "Para uma aplicação que consegue recarregar credenciais baseadas em arquivo, um Secret volume suporta rotação melhor que uma variável de ambiente, que é fixa na inicialização do processo.",
            "As demais alternativas embutem credenciais na imagem, usam labels ou dependem de variáveis de ambiente estáticas.",
            "O volume montado permite que o Kubernetes atualize o arquivo e a aplicação releia o novo valor."
        ],
        realWorld: [
            "Uma aplicação que lê uma API key de um arquivo montado pode continuar operando durante a rotação do Secret.",
            "O Kubernetes atualiza o arquivo montado e a aplicação recarrega a credencial sem restart."
        ]
    },
    {
        id: 15,
        title: "Cópia registry-to-registry por digest com az acr import",
        domain: "Develop containerized solutions on Azure",
        prompt: "Uma equipe de release precisa copiar o manifest exato da imagem `api@sha256:abc...` de um Azure Container Registry de desenvolvimento para um registry de produção. O build agent não deve fazer pull da imagem para o Docker local e enviá-la novamente.\n\nQual abordagem melhor atende ao requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Criar um novo repositório vazio no registry de produção com o mesmo digest.", correct: false },
            { letter: "B", text: "Usar `az acr import` no registry de produção e identificar a imagem de origem por digest.", correct: true },
            { letter: "C", text: "Executar `az acr build` no registry de produção usando apenas o digest da imagem de origem como build context.", correct: false },
            { letter: "D", text: "Executar `docker pull`, retag da imagem localmente e `docker push` para o registry de produção.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Uma entrada de repositório não pode ser criada declarando um digest; o manifest e as layers reais devem ser importados ou enviados." },
            { correct: true, text: "Correta. O import do ACR copia conteúdo de registry diretamente, e um digest fixa o manifest de origem exato sem um ciclo local de docker pull/push." },
            { correct: false, text: "Incorreta. ACR build cria uma imagem a partir de um build context; não é o mecanismo de cópia direta registry-to-registry de um manifest existente." },
            { correct: false, text: "Incorreta. Isso funciona operacionalmente, mas viola o requisito de evitar transferir a imagem pelo Docker daemon do build agent." }
        ],
        glossary: [
            "az acr import: comando que copia conteúdo de registry diretamente para um ACR.",
            "digest: identificador criptográfico imutável de um manifest de imagem.",
            "manifest: descrição de uma imagem de container e suas layers.",
            "ACR: Azure Container Registry.",
            "registry-to-registry: cópia direta entre registries sem passar pelo host local."
        ],
        generalExplanation: [
            "Use ACR import para cópia registry-side. Referenciar a origem por digest preserva o manifest aprovado exato e evita um workflow local de docker pull/push.",
            "As demais alternativas não copiam o manifest diretamente ou exigem Docker local.",
            "O import por digest é a abordagem mais direta e segura."
        ],
        realWorld: [
            "Uma equipe pode promover uma imagem aprovada de dev para produção sem baixá-la no build agent.",
            "O import por digest garante que exatamente o mesmo manifest seja copiado."
        ]
    },
    {
        id: 16,
        title: "Filtro SQL e action em subscription do Service Bus",
        domain: "Connect to and consume Azure services",
        prompt: "Uma subscription de tópico do Service Bus deve aceitar apenas mensagens cuja application property `color` seja igual a `red`. Para cada cópia aceita, o broker também deve definir a application property `priority` como `expedite` antes de o subscriber recebê-la.\n\nA regra padrão foi removida e nenhuma outra regra de subscription está configurada.\n\nQuais DOIS componentes de rule são necessários?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Uma queue lock-duration rule definida como `red`.", correct: false },
            { letter: "B", text: "Uma janela de duplicate detection igual ao número de valores de priority.", correct: false },
            { letter: "C", text: "Um dead-letter reason chamado `priority`.", correct: false },
            { letter: "D", text: "Um SQL rule filter como `color = 'red'`.", correct: true },
            { letter: "E", text: "Uma SQL rule action como `SET priority = 'expedite'`.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Lock duration controla locks de mensagem e não pode filtrar ou reescrever application properties." },
            { correct: false, text: "Incorreta. Duplicate detection opera sobre histórico de MessageId e não tem relação com filtragem ou SQL actions de subscription." },
            { correct: false, text: "Incorreta. Metadados de dead-letter são para mensagens com falha/dead-lettered e não transformam cópias normais de subscription." },
            { correct: true, text: "Correta. O SQL rule filter seleciona apenas mensagens cuja application property atende ao predicado exigido." },
            { correct: true, text: "Correta. Uma SQL rule action do Service Bus pode modificar metadados da mensagem após o filter selecioná-la para a subscription." }
        ],
        glossary: [
            "SQL rule filter: filtro que avalia expressões SQL sobre propriedades de mensagens.",
            "SQL rule action: ação que modifica metadados de mensagens aceitas por um filtro.",
            "application property: propriedade customizada anexada a uma mensagem.",
            "subscription: entidade do Service Bus que recebe cópias de mensagens de um tópico.",
            "broker: componente do Service Bus que roteia e armazena mensagens."
        ],
        generalExplanation: [
            "Com nenhuma outra rule aceitando mensagens, um SQL filter restringe a entrega a mensagens cuja propriedade `color` é igual a `red`, e uma SQL action define `priority='expedite'` em cada cópia aceita da subscription.",
            "As demais opções configuram lock, duplicate detection ou dead-letter, que não filtram nem transformam mensagens normais.",
            "Filter e action são componentes distintos e complementares da rule."
        ],
        realWorld: [
            "Uma subscription pode receber apenas mensagens marcadas como vermelhas e marcá-las como expedite para processamento prioritário.",
            "Filter e action garantem seletividade e transformação no broker."
        ]
    },
    {
        id: 17,
        title: "Registro de exceção e status de erro em spans OpenTelemetry",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Um serviço Python usa spans manuais do OpenTelemetry. Quando uma invocação de modelo lança uma exceção, a equipe quer que o span contenha detalhes da exceção e seja marcado como malsucedido para análise de trace.\n\nQuais DUAS ações o exception handler deve executar antes de relançar a exceção?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Definir o status do span como `StatusCode.ERROR`.", correct: true },
            { letter: "B", text: "Definir o status do span como `OK` porque a exceção foi capturada.", correct: false },
            { letter: "C", text: "Chamar `span.record_exception(ex)`.", correct: true },
            { letter: "D", text: "Criar um novo root span contendo apenas o texto da exceção.", correct: false },
            { letter: "E", text: "Alterar o trace ID para o tipo da exceção.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. O OpenTelemetry recomenda marcar o status do span como Error quando a operação falha." },
            { correct: false, text: "Incorreta. Capturar uma exceção não torna a operação malsucedida bem-sucedida." },
            { correct: true, text: "Correta. Registrar a exceção adiciona informações da exceção ao span como telemetria." },
            { correct: false, text: "Incorreta. Iniciar um root span não relacionado quebra o contexto da operação e é desnecessário para registrar a falha." },
            { correct: false, text: "Incorreta. Identificadores de trace são identificadores de rastreamento e não devem ser substituídos por classificações de erro da aplicação." }
        ],
        glossary: [
            "span: unidade de trabalho em um trace OpenTelemetry.",
            "record_exception: método que adiciona detalhes de exceção a um span.",
            "StatusCode.ERROR: status que indica falha na operação do span.",
            "exception handler: bloco de código que trata exceções.",
            "trace: conjunto de spans correlacionados de uma operação distribuída."
        ],
        generalExplanation: [
            "Para uma operação manualmente instrumentada que falha, registre a exceção no span existente e marque seu status como Error.",
            "Isso preserva tanto o detalhe da falha quanto a semântica correta do trace.",
            "As demais alternativas mascaram a falha ou quebram o contexto."
        ],
        realWorld: [
            "Uma falha em uma chamada de modelo pode ser registrada no span com detalhes e status de erro.",
            "Isso permite que ferramentas de análise identifiquem operações malsucedidas e suas causas."
        ]
    },
    {
        id: 18,
        title: "Carga em massa e criação posterior de índices pgvector",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma equipe está carregando 50 milhões de embeddings em uma nova tabela PostgreSQL antes de o sistema entrar em produção. A carga inicial deve ser concluída da forma mais eficiente possível, e índices ANN não são necessários até que todos os dados de origem estejam presentes.\n\nQual sequência é geralmente preferível?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Criar múltiplos índices HNSW primeiro e inserir cada linha uma a uma pela API da aplicação.", correct: false },
            { letter: "B", text: "Desabilitar a extensão vetorial até que as linhas tenham sido inseridas em uma coluna vetorial.", correct: false },
            { letter: "C", text: "Carregar os dados em massa, por exemplo com `COPY`, e criar os índices pgvector após a carga inicial.", correct: true },
            { letter: "D", text: "Executar `VACUUM FULL` após cada 1.000 embeddings inseridos.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Manter grandes índices ANN durante milhões de inserções individuais adiciona carga e overhead de rede evitáveis." },
            { correct: false, text: "Incorreta. O tipo vector e a extensão devem estar disponíveis para armazenar valores vetoriais no schema de destino." },
            { correct: true, text: "Correta. Carregar em massa primeiro evita manter o índice ANN para cada linha inserida, e o pgvector recomenda adicionar índices após a carga inicial de dados para melhor desempenho." },
            { correct: false, text: "Incorreta. Operações repetidas de full vacuum desacelerariam severamente a carga e não são a estratégia de ingestão recomendada." }
        ],
        glossary: [
            "COPY: comando PostgreSQL para carga em massa de dados.",
            "pgvector: extensão do PostgreSQL para vetores.",
            "HNSW: algoritmo de índice ANN.",
            "VACUUM FULL: operação de manutenção que reescreve a tabela.",
            "ANN: Approximate Nearest Neighbor."
        ],
        generalExplanation: [
            "Para um dataset inicial grande, carregue eficientemente primeiro e construa índices HNSW/IVFFlat depois, em vez de pagar o custo de manutenção do índice para cada linha inserida.",
            "As demais alternativas criam índices prematuramente, desabilitam a extensão ou executam manutenção excessiva.",
            "A sequência recomendada é carga em massa seguida de criação de índices."
        ],
        realWorld: [
            "Uma migração inicial de embeddings pode usar COPY para carregar milhões de linhas rapidamente.",
            "Os índices HNSW são criados ao final, reduzindo o tempo total de carga."
        ]
    },
    {
        id: 19,
        title: "Índice HNSW parcial para subconjunto estável e consultado com frequência",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma tabela PostgreSQL de RAG contém muitas categorias, mas uma consulta de alto tráfego sempre filtra `category_id = 42` antes da busca por similaridade HNSW. A categoria 42 representa um subconjunto pequeno e estável da tabela, e a equipe quer um índice ANN menor dedicado a essa workload.\n\nQual estratégia de indexação melhor se encaixa?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Criar um índice B-tree único na coluna vetorial.", correct: false },
            { letter: "B", text: "Remover o predicado de categoria para que o índice vetorial global possa varrer mais linhas.", correct: false },
            { letter: "C", text: "Criar um índice BRIN apenas na coluna de embedding.", correct: false },
            { letter: "D", text: "Criar um índice HNSW parcial com `WHERE category_id = 42`.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Uma B-tree não fornece ordenação nearest-neighbor do pgvector para operadores de distância vetorial." },
            { correct: false, text: "Incorreta. Remover o filtro exigido altera a semântica da consulta e aumenta a população de candidatos." },
            { correct: false, text: "Incorreta. BRIN não é o mecanismo ANN do pgvector para busca cosine ou L2 nearest-neighbor." },
            { correct: true, text: "Correta. Um índice vetorial parcial pode conter apenas as linhas do subconjunto filtrado, o que é útil quando uma categoria pequena e estável é consultada repetidamente." }
        ],
        glossary: [
            "partial index: índice que cobre apenas linhas que satisfazem um predicado.",
            "HNSW: algoritmo de índice ANN.",
            "BRIN: índice de faixa de blocos do PostgreSQL.",
            "ANN: Approximate Nearest Neighbor.",
            "pgvector: extensão do PostgreSQL para vetores."
        ],
        generalExplanation: [
            "Para um subconjunto pequeno e fixo consultado com frequência, um índice HNSW parcial pode reduzir o tamanho do índice e focar a busca ANN apenas nas linhas relevantes.",
            "As demais alternativas usam índices inadequados ou removem o filtro necessário.",
            "O índice parcial com `WHERE category_id = 42` é a solução dedicada."
        ],
        realWorld: [
            "Uma aplicação que sempre consulta a categoria 42 pode se beneficiar de um índice menor e mais rápido.",
            "O índice parcial reduz memória e tempo de busca para essa workload específica."
        ]
    },
    {
        id: 20,
        title: "Lock de imagem/tag no ACR para proteger artefatos implantados",
        domain: "Develop containerized solutions on Azure",
        prompt: "Uma implantação de produção referencia a tag única `api:build-8421`. A equipe de release quer impedir que essa tag implantada seja sobrescrita ou excluída acidentalmente, permitindo ainda que outras tags não implantadas sejam limpas.\n\nQual ação de gerenciamento de imagem do ACR é mais apropriada?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Excluir a tag e implantar apenas pelo nome do repositório.", correct: false },
            { letter: "B", text: "Mover a imagem para outra subscription após cada implantação.", correct: false },
            { letter: "C", text: "Habilitar anonymous pull no repositório.", correct: false },
            { letter: "D", text: "Bloquear a imagem/tag implantada definindo seu atributo write-enabled como false.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Excluir a tag remove a referência de implantação legível e não fornece proteção contra alterações no artefato." },
            { correct: false, text: "Incorreta. Movimentação de subscription não é o mecanismo para proteger uma tag implantada individual contra modificação." },
            { correct: false, text: "Incorreta. Anonymous pull altera o comportamento de autenticação e não impede sobrescrita ou exclusão de tag." },
            { correct: true, text: "Correta. O ACR suporta bloquear metadados de imagem implantada para que uma tag aprovada não possa ser sobrescrita ou removida acidentalmente, enquanto outros artefatos permanecem gerenciáveis." }
        ],
        glossary: [
            "ACR: Azure Container Registry.",
            "write-enabled: atributo que controla se uma tag pode ser sobrescrita ou excluída.",
            "tag: rótulo de versão de uma imagem de container.",
            "artefato: imagem ou outro conteúdo armazenado no registry.",
            "implantação: deployment da imagem em um ambiente."
        ],
        generalExplanation: [
            "Bloqueie tags de imagem implantadas no ACR quando precisar evitar modificação ou exclusão acidental de artefatos aprovados sem congelar todo o registry.",
            "As demais alternativas removem a tag, movem a imagem ou alteram autenticação, sem proteger a tag.",
            "O lock de write-enabled é o mecanismo direto."
        ],
        realWorld: [
            "Uma tag usada em produção pode ser bloqueada para evitar que um pipeline a sobrescreva por engano.",
            "Outras tags de build continuam sujeitas a políticas de limpeza."
        ]
    },
    {
        id: 21,
        title: "Ordenação ascendente de VectorDistance no Cosmos DB",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma consulta vetorial do Cosmos DB retorna os vizinhos mais próximos por distância cosine. A vector policy e o índice já estão configurados corretamente. Um desenvolvedor escreve:\n\n`SELECT TOP 5 c.id, VectorDistance(c.embedding, @q) AS score FROM c ORDER BY VectorDistance(c.embedding, @q) DESC`\n\nOs resultados parecem os itens menos similares em vez dos mais similares.\n\nO que deve ser alterado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Remover `VectorDistance` do ORDER BY e ordenar por `c.id`.", correct: false },
            { letter: "B", text: "Manter a ordem descendente e mudar `TOP 5` para `TOP 50`.", correct: false },
            { letter: "C", text: "Substituir a consulta por um point read usando o vetor de consulta como item ID.", correct: false },
            { letter: "D", text: "Ordenar a distância de forma ascendente em vez de descendente.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Ordenar por item ID deixa de realizar ranking nearest-neighbor." },
            { correct: false, text: "Incorreta. Aumentar o número de resultados não inverte o ranking de distância." },
            { correct: false, text: "Incorreta. Um point read recupera um item conhecido e não pode realizar busca por similaridade vetorial." },
            { correct: true, text: "Correta. VectorDistance retorna um valor de distância, então valores menores representam vetores mais próximos; ordem ascendente retorna os matches mais próximos primeiro." }
        ],
        glossary: [
            "VectorDistance: função do Cosmos DB que calcula distância entre vetores.",
            "ORDER BY: cláusula SQL que ordena resultados.",
            "cosine distance: distância baseada no cosseno entre vetores.",
            "nearest-neighbor: vizinho mais próximo.",
            "TOP: cláusula que limita o número de resultados."
        ],
        generalExplanation: [
            "Consultas nearest-neighbor usando uma função de distância devem ranquear menores distâncias primeiro, portanto a ordenação por distância vetorial deve ser ascendente.",
            "As demais alternativas abandonam o ranking, aumentam o limite ou trocam por point read.",
            "Ordem ascendente é o que garante os vizinhos mais próximos no topo."
        ],
        realWorld: [
            "Uma busca semântica no Cosmos DB deve retornar os itens mais similares primeiro.",
            "Corrigir a ordem para ascendente restaura o comportamento esperado."
        ]
    },
    {
        id: 22,
        title: "Forward de dead-lettered messages para fila central no Service Bus",
        domain: "Connect to and consume Azure services",
        prompt: "Várias subscriptions do Service Bus fazem dead-letter de mensagens inválidas. A operação quer que as mensagens dead-lettered de uma subscription sejam transferidas automaticamente para uma fila central para processamento unificado, sem executar uma aplicação customizada de DLQ pump.\n\nQual propriedade de subscription é projetada para isso?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Habilitar duplicate detection na fila central.", correct: false },
            { letter: "B", text: "Definir a lock duration da subscription como o nome da fila central.", correct: false },
            { letter: "C", text: "Configurar `forward_dead_lettered_messages_to` com a fila central como destino.", correct: true },
            { letter: "D", text: "Definir `forward_to` e esperar que ele encaminhe apenas mensagens dead-lettered.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Duplicate detection pode suprimir MessageIds repetidos, mas não move mensagens dead-lettered de outra entidade." },
            { correct: false, text: "Incorreta. Lock duration controla timing de Peek-Lock e não é um destino de forwarding." },
            { correct: true, text: "Correta. A propriedade de subscription encaminha mensagens da dead-letter subqueue dessa entidade para outra entidade do Service Bus automaticamente." },
            { correct: false, text: "Incorreta. `forward_to` encaminha o fluxo normal de mensagens ativas, não especificamente a dead-letter subqueue." }
        ],
        glossary: [
            "forward_dead_lettered_messages_to: propriedade que encaminha mensagens dead-lettered para outra entidade.",
            "forward_to: propriedade que encaminha o fluxo normal de mensagens para outra entidade.",
            "dead-letter subqueue: subfila que armazena mensagens não processáveis.",
            "DLQ pump: aplicação que lê e reenvia mensagens da dead-letter queue.",
            "subscription: entidade do Service Bus que recebe cópias de mensagens de um tópico."
        ],
        generalExplanation: [
            "Use a propriedade de forwarding de dead-letter da subscription quando mensagens de DLQ devem ser transferidas automaticamente para outra fila ou tópico do Service Bus, sem um receiver/resender customizado.",
            "As demais alternativas não movem mensagens dead-lettered para o destino desejado.",
            "A propriedade correta é `forward_dead_lettered_messages_to`."
        ],
        realWorld: [
            "Uma equipe pode centralizar o tratamento de mensagens inválidas de várias subscriptions em uma única fila.",
            "O forwarding automático elimina a necessidade de uma aplicação dedicada de DLQ pump."
        ]
    },
    {
        id: 23,
        title: "Endpoints de identity-based connection para Blob trigger",
        domain: "Connect to and consume Azure services",
        prompt: "Uma Azure Function em Python usa um Blob Storage trigger com uma connection baseada em identity chamada `StorageConn`. A extensão precisa tanto de acesso ao Blob Storage quanto ao queue service usado para rastrear o processamento do blob trigger. Nenhuma connection string deve ser armazenada.\n\nQuais DUAS settings de endpoint são necessárias sob o prefixo de connection?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "`StorageConn__databaseEndpoint=https://.documents.azure.com`", correct: false },
            { letter: "B", text: "`StorageConn__queueServiceUri=https://.queue.core.windows.net`", correct: true },
            { letter: "C", text: "`StorageConn__blobServiceUri=https://.blob.core.windows.net`", correct: true },
            { letter: "D", text: "`StorageConn__fullyQualifiedNamespace=.servicebus.windows.net`", correct: false },
            { letter: "E", text: "`StorageConn__topicEndpointUri=https://.eventgrid.azure.net/api/events`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um endpoint do Cosmos DB não configura um Blob Storage trigger." },
            { correct: true, text: "Correta. Blob triggers também exigem o queue service URI porque o runtime usa Queue Storage para rastrear poison blobs e o processamento do trigger." },
            { correct: true, text: "Correta. O Blob binding precisa do blob service URI para a connection baseada em identity." },
            { correct: false, text: "Incorreta. `fullyQualifiedNamespace` é usado para serviços como Service Bus ou Event Hubs, não para o endpoint de Blob Storage." },
            { correct: false, text: "Incorreta. `topicEndpointUri` é uma setting de output binding do Event Grid, não de configuração de Blob Storage trigger." }
        ],
        glossary: [
            "Blob trigger: binding que dispara uma função quando um blob é criado ou atualizado.",
            "blobServiceUri: endpoint do serviço de Blob Storage.",
            "queueServiceUri: endpoint do serviço de Queue Storage.",
            "identity-based connection: connection que usa managed identity em vez de connection string.",
            "poison blob: blob que falha repetidamente no processamento."
        ],
        generalExplanation: [
            "Blob triggers baseados em identity usam o blob service URI e também o queue service URI necessário pela infraestrutura do trigger.",
            "As demais settings pertencem a Cosmos DB, Service Bus ou Event Grid.",
            "Ambos os endpoints devem ser configurados sob o prefixo `StorageConn__`."
        ],
        realWorld: [
            "Uma Function que processa blobs pode autenticar via managed identity no Blob e no Queue Storage.",
            "Configurar ambos os endpoints garante que o trigger funcione sem connection strings."
        ]
    },
    {
        id: 24,
        title: "Queries parametrizadas no Cosmos DB para entrada de usuário",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma API Python recebe uma string de categoria fornecida pelo cliente e consulta o Cosmos DB por produtos correspondentes. O desenvolvedor deve evitar concatenar a entrada diretamente no texto SQL.\n\nQual padrão é apropriado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Converter a categoria para Base64 e concatenar o valor codificado no SQL.", correct: false },
            { letter: "B", text: "Construir a query com `f\"SELECT * FROM c WHERE c.category = '{category}'\"` após remover espaços.", correct: false },
            { letter: "C", text: "Armazenar a entrada do usuário na partition key e omitir a cláusula WHERE.", correct: false },
            { letter: "D", text: "Usar uma query parametrizada como `SELECT * FROM c WHERE c.category = @category` e passar `@category` pela coleção de parâmetros do SDK.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Codificação não transforma concatenação de string em uma query parametrizada adequada." },
            { correct: false, text: "Incorreta. Interpolação de string ainda mistura entrada não confiável com sintaxe de query e não é a abordagem parametrizada." },
            { correct: false, text: "Incorreta. Alterar onde a entrada é armazenada não implementa o filtro de categoria exigido de forma segura." },
            { correct: true, text: "Correta. Queries SQL do Cosmos DB suportam parâmetros, que mantêm valores do usuário separados do texto da query e evitam construção ad hoc de string." }
        ],
        glossary: [
            "query parametrizada: query com placeholders preenchidos por valores separados.",
            "query injection: ataque que explora concatenação de entrada em queries.",
            "Cosmos DB for NoSQL: API NoSQL do Azure Cosmos DB.",
            "parameters: coleção de valores nomeados passados ao SDK.",
            "partition key: chave que define a partição lógica dos dados."
        ],
        generalExplanation: [
            "Use parâmetros de query do SDK para valores dinâmicos em vez de construir SQL do Cosmos DB concatenando entrada do usuário.",
            "As demais alternativas codificam, interpolam ou omitem o filtro, sem segurança adequada.",
            "A query parametrizada com `@category` é o padrão correto."
        ],
        realWorld: [
            "Uma API de catálogo pode filtrar produtos por categoria informada pelo usuário sem risco de injeção.",
            "Parâmetros garantem separação entre código SQL e dados."
        ]
    },
    {
        id: 25,
        title: "Weighted average de duração com ItemCount em telemetria amostrada",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Um serviço envia telemetria de dependência do Application Insights com amostragem adaptativa. `ItemCount` indica quantas chamadas de dependência originais cada linha de telemetria retida representa. Você precisa de uma estimativa da duração média de dependência que considere essa amostragem.\n\nQual cálculo é apropriado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`avg(DurationMs)`", correct: false },
            { letter: "B", text: "`sum(DurationMs * ItemCount) / sum(ItemCount)`", correct: true },
            { letter: "C", text: "`max(DurationMs * ItemCount)`", correct: false },
            { letter: "D", text: "`sum(DurationMs) / count()` após definir `ItemCount=1`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Uma média simples dá peso igual a cada linha retida e pode ser enviesada quando linhas amostradas representam números diferentes de itens originais." },
            { correct: true, text: "Correta. Ponderar cada duração retida por ItemCount e dividir pela contagem de chamadas representadas reconstrói a média com reconhecimento de amostragem." },
            { correct: false, text: "Incorreta. O valor máximo ponderado não é uma média e não tem interpretação apropriada para este requisito." },
            { correct: false, text: "Incorreta. Sobrescrever o peso de amostragem descarta a informação necessária para considerar os itens de telemetria representados." }
        ],
        glossary: [
            "ItemCount: número de itens originais representados por uma linha de telemetria amostrada.",
            "amostragem adaptativa: técnica que retém uma fração da telemetria para reduzir volume.",
            "weighted average: média ponderada por um fator de representação.",
            "DurationMs: duração em milissegundos.",
            "AppDependencies: tabela de telemetria de dependências."
        ],
        generalExplanation: [
            "Para uma média com reconhecimento de amostragem, pondere cada linha de telemetria retida por ItemCount: soma de DurationMs vezes ItemCount dividida pela soma de ItemCount.",
            "As demais alternativas ignoram ou descartam o peso de amostragem.",
            "A fórmula correta reconstrói a média representada."
        ],
        realWorld: [
            "Uma equipe que analisa latência de dependências com amostragem ativa deve usar ItemCount para obter médias representativas.",
            "O cálculo ponderado evita subestimar ou superestimar a duração média real."
        ]
    },
    {
        id: 26,
        title: "Span link para associação causal sem parent-child",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Um span de processamento em lote é causalmente relacionado a um span de request anterior, mas a operação em lote não é uma operação filha e pode começar após o span de request original ter terminado.\n\nQual relacionamento OpenTelemetry o span de lote deve usar para representar essa associação causal sem criar um relacionamento parent-child?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Criar o span de lote com um link para o contexto do span anterior.", correct: true },
            { letter: "B", text: "Reutilizar o span ID anterior como o novo span ID.", correct: false },
            { letter: "C", text: "Copiar o trace ID anterior para um atributo de string customizado apenas.", correct: false },
            { letter: "D", text: "Definir o parent do span de lote como ele mesmo.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Span links modelam relacionamentos causais com outros spans sem tornar o span linkado o parent." },
            { correct: false, text: "Incorreta. Span IDs identificam spans distintos e não devem ser reutilizados para representar um relacionamento." },
            { correct: false, text: "Incorreta. Um atributo customizado pode ser metadado útil, mas não cria um relacionamento de span link do OpenTelemetry." },
            { correct: false, text: "Incorreta. Um span não pode modelar um relacionamento causal válido tornando-se seu próprio parent." }
        ],
        glossary: [
            "span link: relacionamento causal entre spans que não é parent-child.",
            "parent-child: relacionamento hierárquico entre spans.",
            "span ID: identificador de um span específico.",
            "trace ID: identificador de um trace distribuído.",
            "OpenTelemetry: padrão aberto para observabilidade."
        ],
        generalExplanation: [
            "Use um span link quando uma operação é causalmente associada a outro span, mas não deve ser modelada como seu filho.",
            "As demais alternativas reutilizam IDs, usam atributos simples ou criam parent inválido.",
            "O link preserva a associação causal sem hierarquia."
        ],
        realWorld: [
            "Um job em lote que processa dados de uma request anterior pode usar span link para manter a correlação.",
            "Isso evita distorcer a árvore de spans com um parent-child incorreto."
        ]
    },
    {
        id: 27,
        title: "Autoforwarding de subscription para fila no Service Bus",
        domain: "Connect to and consume Azure services",
        prompt: "Uma subscription do Service Bus chamada `raw-orders` deve mover automaticamente cada mensagem aceita para a fila `orders-work`, sem exigir que uma aplicação receiver leia e reenvie. Ambas as entidades estão no mesmo namespace.\n\nQual recurso do Service Bus é projetado para essa topologia?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Duplicate detection na fila de destino.", correct: false },
            { letter: "B", text: "Deferring de cada mensagem na subscription de origem.", correct: false },
            { letter: "C", text: "Autoforwarding da subscription para a fila.", correct: true },
            { letter: "D", text: "Session state na subscription.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Duplicate detection suprime MessageIds repetidos, mas não move mensagens entre entidades." },
            { correct: false, text: "Incorreta. Deferral mantém mensagens na mesma entidade para recuperação posterior e não as encaminha para outra fila." },
            { correct: true, text: "Correta. Autoforwarding encadeia uma fila ou subscription a outra fila ou tópico no mesmo namespace e move mensagens broker-side." },
            { correct: false, text: "Incorreta. Session state persiste dados de workflow para receivers com session e não tem relação com forwarding broker-side." }
        ],
        glossary: [
            "autoforwarding: recurso que move mensagens automaticamente entre entidades do Service Bus.",
            "subscription: entidade que recebe cópias de mensagens de um tópico.",
            "deferral: adiamento de uma mensagem para recuperação posterior.",
            "session state: estado persistido para workflows com session.",
            "namespace: contêiner lógico de entidades do Service Bus."
        ],
        generalExplanation: [
            "Use autoforwarding do Service Bus quando o broker deve mover mensagens de uma fila/subscription de origem para outra fila ou tópico no mesmo namespace.",
            "As demais alternativas não movem mensagens entre entidades.",
            "O autoforwarding elimina a necessidade de um receiver/resender customizado."
        ],
        realWorld: [
            "Uma subscription pode encaminhar automaticamente mensagens aceitas para uma fila de trabalho central.",
            "Isso simplifica a topologia e reduz código de encaminhamento."
        ]
    },
    {
        id: 28,
        title: "Remote build para dependências nativas no Azure Functions",
        domain: "Connect to and consume Azure services",
        prompt: "Um Function App em Python depende de pacotes com componentes nativos Linux. A equipe quer que o Azure construa as dependências no ambiente Linux apropriado durante o deployment, em vez de enviar wheels compilados localmente no macOS.\n\nQual abordagem de deployment melhor se encaixa?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Colocar os arquivos wheel no App Configuration e deixar o provider instalá-los.", correct: false },
            { letter: "B", text: "Usar remote build para que o Azure instale as dependências de `requirements.txt` para o ambiente Functions de destino.", correct: true },
            { letter: "C", text: "Excluir `requirements.txt` para que o runtime descubra dependências a partir dos imports.", correct: false },
            { letter: "D", text: "Definir `WEBSITE_RUN_FROM_PACKAGE=1` e enviar `site-packages` do macOS sem alterações.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. App Configuration armazena valores de configuração e não é um mecanismo de deployment de pacotes Python." },
            { correct: true, text: "Correta. Remote build instala dependências Python no ambiente de build Linux do Azure, evitando incompatibilidades de pacotes nativos construídos localmente." },
            { correct: false, text: "Incorreta. O ambiente de deployment precisa de uma definição explícita de dependências; imports sozinhos não instalam pacotes." },
            { correct: false, text: "Incorreta. Dependências compiladas localmente no macOS podem ser incompatíveis com o runtime Linux do Functions." }
        ],
        glossary: [
            "remote build: build executado no ambiente Azure durante o deployment.",
            "wheel: formato de pacote binário Python.",
            "requirements.txt: arquivo que lista dependências Python.",
            "WEBSITE_RUN_FROM_PACKAGE: setting que executa a aplicação a partir de um pacote montado.",
            "Function App: serviço serverless do Azure Functions."
        ],
        generalExplanation: [
            "Para dependências Python que precisam corresponder ao runtime Linux do Azure, remote build é o caminho de deployment mais seguro do que empacotar dependências nativas construídas em outro sistema operacional.",
            "As demais alternativas usam armazenamento de configuração, removem a definição de dependências ou enviam binários incompatíveis.",
            "O remote build garante compatibilidade com o ambiente de execução."
        ],
        realWorld: [
            "Uma Function com bibliotecas nativas pode falhar se os wheels forem construídos no macOS.",
            "O remote build instala as dependências no Linux do Azure, garantindo compatibilidade."
        ]
    },
    {
        id: 29,
        title: "Percentis de duração por dependência no KQL",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "A telemetria de dependência do Application Insights não é amostrada para esta workload. Você precisa tanto da mediana quanto do p95 de duração de dependência para cada target de dependência durante a última hora.\n\nQual query KQL melhor atende ao requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`AppDependencies | where TimeGenerated > ago(1h) | summarize avg(DurationMs) by Target`", correct: false },
            { letter: "B", text: "`AppDependencies | where TimeGenerated > ago(1h) | summarize percentiles(DurationMs, 50, 95) by Target`", correct: true },
            { letter: "C", text: "`AppDependencies | where TimeGenerated > ago(1h) | summarize percentile(Target, 95) by DurationMs`", correct: false },
            { letter: "D", text: "`AppDependencies | where TimeGenerated > ago(1h) | summarize min(DurationMs), max(DurationMs) by Target`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Uma média não fornece nem a mediana nem o p95 solicitados pelo cenário." },
            { correct: true, text: "Correta. `percentiles()` calcula eficientemente múltiplos percentis solicitados do campo numérico de duração para cada target." },
            { correct: false, text: "Incorreta. Percentis exigem a expressão de medida numérica; Target é uma dimensão string e o agrupamento está invertido." },
            { correct: false, text: "Incorreta. Mínimo e máximo são estatísticas diferentes de mediana e p95." }
        ],
        glossary: [
            "percentiles(): função KQL que calcula múltiplos percentis em uma agregação.",
            "p95: percentil 95.",
            "mediana: percentil 50.",
            "AppDependencies: tabela de telemetria de dependências.",
            "Target: dimensão que identifica o destino da dependência."
        ],
        generalExplanation: [
            "Use `percentiles(DurationMs, 50, 95)` para calcular múltiplos percentis de duração em uma única agregação para cada target de dependência.",
            "As demais alternativas calculam média, invertem os parâmetros ou usam mínimo/máximo.",
            "A função percentiles retorna mediana e p95 na mesma linha."
        ],
        realWorld: [
            "Uma equipe pode monitorar a mediana e a cauda p95 de latência por dependência externa.",
            "A query eficiente retorna ambas as métricas em uma única passagem."
        ]
    },
    {
        id: 30,
        title: "Configuration mapper para descriptografia no App Configuration provider",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Um serviço Python carrega valores de aplicação criptografados do Azure App Configuration. A equipe quer descriptografar valores selecionados em memória antes de serem adicionados ao dicionário do provider. As chaves no store devem permanecer inalteradas.\n\nQual recurso do provider é projetado para essa tarefa?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Passar uma função `configuration_mapper` para `load()` e transformar os valores `ConfigurationSetting.value` correspondentes.", correct: true },
            { letter: "B", text: "Usar `trim_prefixes` para descriptografar o texto do valor.", correct: false },
            { letter: "C", text: "Definir `refresh_interval=0` para que valores criptografados sejam decodificados continuamente.", correct: false },
            { letter: "D", text: "Usar um tag filter com uma tag chamada `decrypt` e esperar que o provider descriptografe valores correspondentes automaticamente.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. O configuration mapper é invocado para cada setting carregada antes de ser adicionada ao provider, e pode transformar ou descriptografar valores em memória." },
            { correct: false, text: "Incorreta. Prefix trimming altera nomes de chaves, não valores de configuração." },
            { correct: false, text: "Incorreta. Timing de refresh não define lógica de transformação ou descriptografia de valores." },
            { correct: false, text: "Incorreta. Tag filters selecionam settings; eles não realizam descriptografia customizada." }
        ],
        glossary: [
            "configuration_mapper: função do provider que transforma settings antes de serem expostas.",
            "trim_prefixes: opção que remove prefixos de chaves carregadas.",
            "refresh_interval: intervalo de atualização da configuração.",
            "tag filter: filtro que seleciona settings por tags.",
            "App Configuration: serviço de configuração centralizada do Azure."
        ],
        generalExplanation: [
            "Use `configuration_mapper` para transformação customizada ou descriptografia de settings antes de serem expostas pelo provider. O mapper recebe a setting original antes da aplicação de key-prefix trimming.",
            "As demais alternativas alteram chaves, refresh ou seleção, sem transformar valores.",
            "O mapper é o ponto de extensão correto para descriptografia em memória."
        ],
        realWorld: [
            "Uma aplicação pode manter valores criptografados no App Configuration e descriptografá-los em memória ao carregar.",
            "O configuration_mapper permite essa transformação sem alterar o store."
        ]
    },
    {
        id: 31,
        title: "CREATE INDEX CONCURRENTLY para HNSW em tabela com escritas contínuas",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma tabela PostgreSQL de produção recebe escritas contínuas. A equipe precisa adicionar um novo índice HNSW do pgvector minimizando o bloqueio de escritas normais durante a criação do índice.\n\nQual abordagem de criação de índice é mais apropriada?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar `CREATE INDEX CONCURRENTLY ... USING hnsw (...)` quando suportado pelo deployment.", correct: true },
            { letter: "B", text: "Parar todas as escritas da aplicação e usar um `CREATE INDEX` normal, mesmo que a disponibilidade deva ser mantida.", correct: false },
            { letter: "C", text: "Criar o índice HNSW dentro de cada transação da aplicação.", correct: false },
            { letter: "D", text: "Usar `DROP TABLE` seguido de recriação da tabela com o índice.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. A criação concorrente de índice é o mecanismo do PostgreSQL para construir um índice com bloqueio reduzido de escritas em workloads de produção." },
            { correct: false, text: "Incorreta. Uma janela de manutenção bloqueante conflita com o requisito de minimizar a disrupção das escritas." },
            { correct: false, text: "Incorreta. Definição de índice é uma operação de schema e não deve ser repetidamente tentada por transações de request." },
            { correct: false, text: "Incorreta. Dropar a tabela destrói dados e não é uma estratégia válida de indexação online." }
        ],
        glossary: [
            "CREATE INDEX CONCURRENTLY: criação de índice com bloqueio reduzido no PostgreSQL.",
            "HNSW: algoritmo de índice ANN.",
            "pgvector: extensão do PostgreSQL para vetores.",
            "bloqueio: lock que impede operações concorrentes.",
            "workload de produção: carga de trabalho real em ambiente produtivo."
        ],
        generalExplanation: [
            "Para uma tabela de produção movimentada, a criação concorrente de índice do PostgreSQL é o padrão apropriado quando você precisa reduzir bloqueios ao adicionar um índice pgvector.",
            "As demais alternativas bloqueiam escritas, repetem schema em transações ou destroem dados.",
            "A criação concorrente mantém a disponibilidade durante o build."
        ],
        realWorld: [
            "Uma equipe pode adicionar um índice HNSW a uma tabela ativa sem interromper o tráfego de escrita.",
            "O CREATE INDEX CONCURRENTLY permite que a aplicação continue operando durante o build."
        ]
    },
    {
        id: 32,
        title: "HNSW com quantização binária e reranking com vetores originais",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um dataset pgvector muito grande usa embeddings de precisão total. O working set do índice HNSW é grande demais para permanecer eficiente em memória. A equipe pode tolerar um primeiro estágio aproximado, mas quer recuperar recall fazendo reranking de um pequeno conjunto de candidatos com os vetores originais de precisão total. A versão instalada do pgvector suporta quantização binária.\n\nQuais DUAS etapas implementam esse padrão?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Criar um índice HNSW de expressão sobre `binary_quantize(embedding)::bit(...)` usando a operator class de distância Hamming apropriada.", correct: true },
            { letter: "B", text: "Usar apenas um índice B-tree na coluna vetorial bruta para busca nearest-neighbor por distância Hamming.", correct: false },
            { letter: "C", text: "Recuperar um conjunto maior de candidatos do índice quantizado e reranquear esses candidatos com a distância vetorial original antes de pegar os resultados finais.", correct: true },
            { letter: "D", text: "Excluir a coluna de embedding de precisão total após construir o índice binário.", correct: false },
            { letter: "E", text: "Aumentar cada dimensão do embedding para que o índice binário tenha mais bits.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. A quantização binária pode produzir um índice ANN baseado em bits muito menor, pesquisado com distância Hamming." },
            { correct: false, text: "Incorreta. B-tree não fornece o mecanismo documentado de busca ANN binária do pgvector." },
            { correct: true, text: "Correta. Reranquear candidatos quantizados pelos vetores originais de precisão total melhora o recall final mantendo o índice de primeiro estágio compacto." },
            { correct: false, text: "Incorreta. O reranking requer os vetores originais, então removê-los impede o cálculo de distância de precisão total no segundo estágio." },
            { correct: false, text: "Incorreta. Aumentar arbitrariamente as dimensões do embedding não é a estratégia de quantização binária e aumentaria o armazenamento em vez de resolver o problema declarado." }
        ],
        glossary: [
            "binary_quantize: função pgvector que quantiza vetores para binário.",
            "Hamming distance: métrica de distância entre strings binárias.",
            "reranking: reordenação de candidatos com uma medida mais precisa.",
            "HNSW: algoritmo de índice ANN.",
            "working set: conjunto de dados ativamente acessado."
        ],
        generalExplanation: [
            "Um padrão documentado de escala é uma busca de candidatos HNSW compacta com quantização binária, seguida de reranking desses candidatos com os vetores originais para melhor recall.",
            "As demais alternativas usam índice inadequado, removem vetores necessários ou aumentam dimensões sem propósito.",
            "O padrão combina eficiência de memória com qualidade de resultado."
        ],
        realWorld: [
            "Um sistema de busca vetorial em larga escala pode usar índice binário para triagem e reranking preciso para resultados finais.",
            "Isso equilibra memória, latência e recall."
        ]
    },
    {
        id: 33,
        title: "Percentil ponderado com ItemCount em telemetria amostrada",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Uma tabela de dependências amostrada do Application Insights contém `DurationMs` e `ItemCount`. Você precisa do p95 de duração com reconhecimento de amostragem por target de dependência, tratando cada linha retida como se sua duração tivesse ocorrido `ItemCount` vezes.\n\nQuais DOIS elementos de query são necessários?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Usar `percentilew(DurationMs, ItemCount, 95)` na agregação.", correct: true },
            { letter: "B", text: "Agrupar por `ItemCount` em vez de `Target`.", correct: false },
            { letter: "C", text: "Usar `percentile(DurationMs, 95)` e ignorar `ItemCount`.", correct: false },
            { letter: "D", text: "Agrupar a agregação por `Target`.", correct: true },
            { letter: "E", text: "Substituir todo `ItemCount` maior que 1 por 1 antes da agregação.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. `percentilew()` calcula um percentil ponderado e pode usar ItemCount como multiplicidade/peso para telemetria amostrada." },
            { correct: false, text: "Incorreta. Agrupar pelo peso de amostragem responderia a uma pergunta diferente e não retornaria um resultado por target de dependência." },
            { correct: false, text: "Incorreta. O percentil comum dá peso igual a cada linha retida e não reconstrói a distribuição amostrada representada." },
            { correct: true, text: "Correta. Agrupar por Target produz um resultado p95 separado para cada target de dependência, conforme exigido." },
            { correct: false, text: "Incorreta. Remover o peso de amostragem frustra o requisito de considerar os itens de telemetria representados." }
        ],
        glossary: [
            "percentilew(): função KQL que calcula percentil ponderado.",
            "ItemCount: peso que representa quantos itens originais a linha amostrada representa.",
            "p95: percentil 95.",
            "Target: dimensão que identifica o destino da dependência.",
            "amostragem: retenção de uma fração da telemetria."
        ],
        generalExplanation: [
            "Use um percentil ponderado com ItemCount como peso e agrupe por Target. Isso trata uma linha amostrada como representando o número de itens de telemetria originais registrados em ItemCount.",
            "As demais alternativas agrupam errado, ignoram o peso ou o descartam.",
            "A combinação de percentilew e group by Target é a correta."
        ],
        realWorld: [
            "Uma equipe pode calcular p95 de latência por dependência considerando a amostragem ativa.",
            "O percentil ponderado evita distorções causadas por linhas que representam múltiplos itens."
        ]
    },
    {
        id: 34,
        title: "Estrutura correta de pacote ZIP para Python Functions",
        domain: "Connect to and consume Azure services",
        prompt: "Um projeto Python de Azure Functions é implantado como pacote ZIP. O deployment tem sucesso, mas o host do Functions reporta que não encontra os metadados da aplicação. A inspeção mostra esta estrutura de arquivo:\n\n`myproject/host.json`\n`myproject/function_app.py`\n`myproject/requirements.txt`\n\nO que deve ser corrigido?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Renomear `host.json` para `azure.json` e manter a estrutura de pastas inalterada.", correct: false },
            { letter: "B", text: "Mover apenas `requirements.txt` para a raiz do ZIP e manter `host.json` aninhado.", correct: false },
            { letter: "C", text: "Converter o arquivo ZIP para `.tar.gz` porque o Functions não suporta pacotes ZIP.", correct: false },
            { letter: "D", text: "Fazer o ZIP do conteúdo de `myproject` para que `host.json` fique na raiz do pacote implantado.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. O host do Functions espera especificamente host.json, não um arquivo renomeado arbitrariamente." },
            { correct: false, text: "Incorreta. O arquivo crítico de metadados do host ainda não estaria na raiz exigida do pacote." },
            { correct: false, text: "Incorreta. O deployment ZIP é suportado; o problema é o layout do pacote, não o formato do arquivo." },
            { correct: true, text: "Correta. O Azure Functions espera host.json na raiz do pacote de deployment; aninhar todo o diretório do projeto adiciona um nível de caminho incorreto." }
        ],
        glossary: [
            "host.json: arquivo de configuração do host/runtime do Functions.",
            "ZIP deployment: implantação de um Function App a partir de um pacote ZIP.",
            "function_app.py: arquivo principal do modelo de programação Python v2.",
            "raiz do pacote: nível superior do arquivo ZIP implantado.",
            "metadados da aplicação: arquivos que o host usa para descobrir funções."
        ],
        generalExplanation: [
            "Para deployment ZIP de Python Functions, empacote o conteúdo do projeto para que `host.json` fique na raiz do arquivo, em vez de dentro de um diretório de nível superior extra.",
            "As demais alternativas renomeiam o arquivo, deixam o host.json aninhado ou trocam o formato.",
            "A estrutura correta garante que o host encontre os metadados."
        ],
        realWorld: [
            "Um pipeline que empacota o diretório do projeto inteiro cria um nível extra que o host não espera.",
            "Fazer o ZIP do conteúdo do projeto resolve o problema de descoberta."
        ]
    },
    {
        id: 35,
        title: "Optimistic concurrency com ETag no Cosmos DB",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma API web lê um item do Cosmos DB, permite que um usuário o edite e depois grava a atualização. Outro usuário pode ter alterado o item nesse meio-tempo. A API deve rejeitar a atualização obsoleta em vez de sobrescrever silenciosamente a versão mais nova.\n\nQual mecanismo a gravação deve usar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Definir o TTL do item como zero antes de atualizá-lo.", correct: false },
            { letter: "B", text: "Adicionar uma propriedade aleatória ao item antes de cada replace.", correct: false },
            { letter: "C", text: "Usar consistência Eventual para a operação de escrita.", correct: false },
            { letter: "D", text: "Enviar o `_etag` lido anteriormente como condição If-Match na atualização.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. TTL controla expiração automática e não detecta modificações concorrentes." },
            { correct: false, text: "Incorreta. Uma propriedade aleatória não prova que a versão sendo atualizada ainda é a atual." },
            { correct: false, text: "Incorreta. Nível de consistência controla visibilidade de leitura, não proteção contra escritas obsoletas por concorrência otimista." },
            { correct: true, text: "Correta. Controle de concorrência otimista com o ETag do item faz o Cosmos DB rejeitar a escrita com falha de precondition se o item mudou após ter sido lido." }
        ],
        glossary: [
            "_etag: identificador de versão de um item do Cosmos DB.",
            "If-Match: condição HTTP que exige que o ETag corresponda.",
            "optimistic concurrency: técnica que detecta conflitos de escrita.",
            "lost update: sobrescrita silenciosa de uma alteração concorrente.",
            "precondition failure: erro retornado quando a condição If-Match não é satisfeita."
        ],
        generalExplanation: [
            "Use controle de concorrência otimista do Cosmos DB com o ETag do item e uma condição If-Match para detectar e rejeitar cenários de lost-update.",
            "As demais alternativas não detectam modificações concorrentes.",
            "O If-Match com o `_etag` lido é o mecanismo correto."
        ],
        realWorld: [
            "Dois usuários editando o mesmo item podem ter a segunda gravação rejeitada se o item mudou desde a leitura.",
            "A API pode informar o conflito e solicitar recarregamento."
        ]
    },
    {
        id: 36,
        title: "trim_prefixes no App Configuration provider",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "O Azure App Configuration armazena chaves como:\n\n`Payments/TimeoutSeconds`\n`Payments/MaxRetries`\n\nA aplicação Python deve acessá-las como `config[\"TimeoutSeconds\"]` e `config[\"MaxRetries\"]` sem renomear as chaves no store.\n\nQual configuração do provider deve ser usada?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Definir `label_filter=\"Payments/\"`.", correct: false },
            { letter: "B", text: "Usar `refresh_on=[WatchKey(\"Payments/\")]`.", correct: false },
            { letter: "C", text: "Carregar o provider com `trim_prefixes=[\"Payments/\"]`.", correct: true },
            { letter: "D", text: "Definir `feature_flag_enabled=True`.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Labels e prefixos de chave são dimensões diferentes; um label filter não remove um prefixo do nome da chave." },
            { correct: false, text: "Incorreta. Watch keys controlam detecção de refresh e não renomeiam chaves de configuração carregadas." },
            { correct: true, text: "Correta. O provider Python pode remover prefixos de chave configurados à medida que as settings são carregadas, expondo o nome restante da chave ao código da aplicação." },
            { correct: false, text: "Incorreta. Carregamento de feature flags não transforma nomes de chaves de configuração comuns." }
        ],
        glossary: [
            "trim_prefixes: opção que remove prefixos de chaves carregadas.",
            "label_filter: filtro que seleciona settings por label.",
            "WatchKey: classe que representa uma chave observada para refresh.",
            "feature_flag_enabled: opção que habilita carregamento de feature flags.",
            "App Configuration: serviço de configuração centralizada do Azure."
        ],
        generalExplanation: [
            "Use `trim_prefixes` quando um prefixo de namespace deve permanecer no App Configuration, mas ser removido das chaves do dicionário expostas à aplicação Python.",
            "As demais alternativas filtram por label, observam refresh ou habilitam feature flags, sem remover o prefixo.",
            "O trim_prefixes é a opção correta para esse requisito."
        ],
        realWorld: [
            "Uma aplicação pode acessar `config[\"TimeoutSeconds\"]` mesmo que a chave no store seja `Payments/TimeoutSeconds`.",
            "O trim_prefixes mantém o namespace no store e simplifica o acesso no código."
        ]
    },
    {
        id: 37,
        title: "routePrefix no host.json para remover /api",
        domain: "Connect to and consume Azure services",
        prompt: "Uma Azure Function em Python define a rota `health`. A equipe quer que a URL pública seja `/health` em vez do padrão `/api/health` para todas as funções HTTP-triggered do app.\n\nQual configuração do Functions deve ser alterada?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Definir `WEBSITES_PORT=80`.", correct: false },
            { letter: "B", text: "Definir o `routePrefix` da extensão HTTP no `host.json` como uma string vazia.", correct: true },
            { letter: "C", text: "Definir o authorization level da função como `anonymous`.", correct: false },
            { letter: "D", text: "Renomear a função para `api`.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Essa setting de container do App Service não tem relação com prefixos de rota HTTP do Azure Functions." },
            { correct: true, text: "Correta. O routePrefix do host do Functions controla o prefixo comum de rotas HTTP; limpá-lo remove o prefixo `/api` padrão." },
            { correct: false, text: "Incorreta. Authorization level controla chaves de acesso e não remove o prefixo de rota `/api`." },
            { correct: false, text: "Incorreta. O nome da função não altera o comportamento de prefixo de rota do host." }
        ],
        glossary: [
            "routePrefix: configuração do host que define o prefixo comum de rotas HTTP.",
            "host.json: arquivo de configuração do host/runtime do Functions.",
            "HTTP trigger: binding que dispara uma função a partir de uma requisição HTTP.",
            "authorization level: nível de autorização de uma função HTTP.",
            "rota: caminho da URL que dispara uma função."
        ],
        generalExplanation: [
            "Use a setting routePrefix da extensão HTTP no host.json para customizar ou remover o prefixo `/api` padrão de funções HTTP-triggered.",
            "As demais alternativas configuram porta, autorização ou nome, sem alterar o prefixo.",
            "Definir routePrefix como string vazia expõe a rota `/health` diretamente."
        ],
        realWorld: [
            "Uma API serverless pode expor endpoints na raiz, como `/health`, para integração com load balancers.",
            "O routePrefix vazio simplifica a URL pública."
        ]
    },
    {
        id: 38,
        title: "TTL por item com DefaultTimeToLive -1 no Cosmos DB",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um container do Cosmos DB tem `DefaultTimeToLive = -1`. A maioria dos itens nunca deve expirar, mas itens temporários de conversa devem expirar 30 minutos após a última modificação.\n\nComo um item temporário deve ser armazenado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Definir o `DefaultTimeToLive` do container como `1800` para cada request.", correct: false },
            { letter: "B", text: "Definir a propriedade `ttl` do item como `-1`.", correct: false },
            { letter: "C", text: "Remover a propriedade `id` após 30 minutos.", correct: false },
            { letter: "D", text: "Definir a propriedade `ttl` do item como `1800`.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Alterar o default do container afetaria todos os itens que não sobrescrevem TTL, contrariando o requisito de que a maioria nunca expire." },
            { correct: false, text: "Incorreta. Um TTL de item -1 significa que o item não expira." },
            { correct: false, text: "Incorreta. A propriedade `id` é obrigatória e removê-la não é um mecanismo de expiração." },
            { correct: true, text: "Correta. Com TTL habilitado no nível do container usando -1, um TTL positivo no nível do item sobrescreve o default e expira aquele item após os segundos especificados." }
        ],
        glossary: [
            "DefaultTimeToLive: TTL padrão do container no Cosmos DB.",
            "ttl: propriedade de item que define expiração em segundos.",
            "-1: valor que indica que o item ou container não expira.",
            "TTL: Time To Live, tempo de vida de um item.",
            "item temporário: item que deve expirar após um período."
        ],
        generalExplanation: [
            "Um TTL de container -1 habilita TTL sem expiração padrão. Itens temporários individuais podem então especificar um `ttl` positivo, como 1800 segundos.",
            "As demais alternativas afetam todos os itens, impedem expiração ou removem o id.",
            "O ttl por item é a forma correta de expirar apenas itens temporários."
        ],
        realWorld: [
            "Itens de conversa temporária podem expirar após 30 minutos, enquanto outros itens do mesmo container nunca expiram.",
            "O TTL por item permite essa granularidade."
        ]
    },
    {
        id: 39,
        title: "Retry e dead-letter no Event Grid para falhas transientes e não-retryable",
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
            { correct: false, text: "Incorreta. 503 é especificamente uma resposta transiente retryable, não um descarte permanente imediato." },
            { correct: true, text: "Correta. Bad Request indica que repetir a mesma entrega não corrigirá a requisição; o dead-lettering configurado preserva o evento para investigação." },
            { correct: false, text: "Incorreta. Apenas respostas de sucesso documentadas são consideradas entrega bem-sucedida; esses códigos de falha não são confirmações de sucesso." }
        ],
        glossary: [
            "retry policy: política que define tentativas adicionais de entrega.",
            "dead-letter destination: destino para eventos que não puderam ser entregues.",
            "HTTP 503: Service Unavailable, indicando indisponibilidade temporária.",
            "HTTP 400: Bad Request, indicando requisição inválida.",
            "Event Grid: serviço de roteamento de eventos do Azure."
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
        id: 40,
        title: "Settlement de mensagens Peek-Lock no Service Bus",
        domain: "Connect to and consume Azure services",
        prompt: "Um receiver do Service Bus usa o modo Peek-Lock. Para três resultados de processamento, escolha os settlements que preservam o comportamento pretendido.\n\nQuais TRÊS afirmações estão corretas?\n\nSelecione TRÊS.",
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
            "As alternativas B e C usam settlements inadequados para os resultados descritos.",
            "A, D e E refletem o comportamento pretendido."
        ],
        realWorld: [
            "Um worker pode completar mensagens processadas com sucesso, abandonar mensagens com falha transiente e dead-letter mensagens com schema inválido.",
            "Isso garante processamento confiável e tratamento adequado de erros."
        ]
    },
    {
        id: 41,
        title: "Advanced filter StringIn no Event Grid",
        domain: "Connect to and consume Azure services",
        prompt: "Uma subscription do Event Grid deve entregar eventos apenas quando `data.priority` for `critical` ou `high`. O subject e o event type do evento não são suficientes para identificar esses eventos.\n\nQual filtro você deve configurar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um filtro avançado em `data.priority` usando `StringIn` com os valores `critical` e `high`.", correct: true },
            { letter: "B", text: "Um filtro `subjectBeginsWith` definido como `critical,high`.", correct: false },
            { letter: "C", text: "Uma política de retry cujo maximum delivery count é 2.", correct: false },
            { letter: "D", text: "Um filtro de event-type chamado `data.priority`.", correct: false }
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
            "O filtro StringIn verifica se `data.priority` está em [critical, high].",
            "As demais alternativas filtram subject, retry ou event type, sem avaliar a propriedade de dados."
        ],
        realWorld: [
            "Uma subscription pode processar apenas eventos marcados como critical ou high priority.",
            "O filtro avançado garante entrega seletiva baseada em propriedades de dados."
        ]
    },
    {
        id: 42,
        title: "Join por OperationId entre AppRequests e AppDependencies",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "O Application Insights armazena requisições de entrada em `AppRequests` e chamadas de saída em `AppDependencies`. Você precisa das linhas de dependência com falha que pertencem a requisições chamadas `POST /chat`, usando o identificador de operação de trace distribuído compartilhado.\n\nQual formato KQL é apropriado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`AppRequests | where Name == 'POST /chat' | join kind=inner (AppDependencies | where Success == false) on DurationMs`", correct: false },
            { letter: "B", text: "`AppRequests | where Name == 'POST /chat' | union (AppDependencies | where Success == false)`", correct: false },
            { letter: "C", text: "`AppRequests | where Name == 'POST /chat' | project OperationId, RequestId=Id | join kind=inner (AppDependencies | where Success == false) on OperationId`", correct: true },
            { letter: "D", text: "`AppDependencies | where Name == 'POST /chat' | summarize count() by Target`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Duration não é uma chave de correlação e operações não relacionadas podem ter durações idênticas." },
            { correct: false, text: "Incorreta. Union anexa linhas das duas tabelas, mas não correlaciona quais linhas de dependência pertencem a qual requisição." },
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
            "As demais alternativas usam chave errada, union ou filtro incorreto."
        ],
        realWorld: [
            "Uma equipe pode identificar dependências com falha associadas a uma requisição específica.",
            "A correlação por OperationId permite análise precisa de traces distribuídos."
        ]
    },
    {
        id: 43,
        title: "Duplicate detection e idempotência no Service Bus",
        domain: "Connect to and consume Azure services",
        prompt: "Um sender faz retry após um timeout de rede e pode submeter o mesmo comando lógico duas vezes. O duplicate detection do Service Bus está habilitado com uma janela de 10 minutos e o sender reutiliza o mesmo `MessageId` para retries. O consumer grava em um sistema de billing externo.\n\nQual afirmação é mais precisa?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "O sender deve gerar um novo `MessageId` para cada retry para que o Service Bus possa identificar duplicatas.", correct: false },
            { letter: "B", text: "Duplicate detection pode suprimir enqueues duplicados dentro da janela configurada, mas a operação de billing ainda deve ser idempotente porque uma mensagem recebida pode ser redelivered se o settlement falhar.", correct: true },
            { letter: "C", text: "Duplicate detection funciona apenas quando `SessionId` está ausente e, portanto, não pode ser combinado com processamento ordenado.", correct: false },
            { letter: "D", text: "Duplicate detection torna todos os efeitos colaterais externos exactly-once, então o consumer nunca precisa de idempotência.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um novo MessageId impede que o duplicate detector reconheça o retry como a mesma mensagem lógica." },
            { correct: true, text: "Correta. O duplicate detection do broker lida com envios duplicados, enquanto a redelivery Peek-Lock ainda pode repetir a execução do consumer se o trabalho tiver sucesso mas o settlement não." },
            { correct: false, text: "Incorreta. Sessions e duplicate detection resolvem preocupações diferentes e não são mutuamente exclusivas dessa forma." },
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
        id: 44,
        title: "Mismatch entre selector do Service e labels dos Pods no AKS",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um Deployment no AKS tem Pods com label `app: embeddings-api`. O manifesto do Service é:\n\n```\nselector:\n  app: embedding-api\nports:\n- port: 80\n  targetPort: 8080\n```\n\nOs Pods estão Ready e escutam na 8080, mas o Service não tem endpoints.\n\nQual mudança no manifesto corrige o problema?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Alterar o selector do Service para `app: embeddings-api`.", correct: true },
            { letter: "B", text: "Alterar a `port` do Service de 80 para 8080, mas manter o selector atual.", correct: false },
            { letter: "C", text: "Alterar `targetPort` de 8080 para 80.", correct: false },
            { letter: "D", text: "Adicionar um segundo selector ao Service `app: embedding-api` a cada Pod sem alterar o Deployment.", correct: false }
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
            "O selector deve ser `app: embeddings-api`.",
            "As demais alternativas alteram portas ou labels de Pods sem corrigir o matching."
        ],
        realWorld: [
            "Um Service sem endpoints geralmente indica mismatch entre selector e labels dos Pods.",
            "Corrigir o selector restaura a conectividade."
        ]
    },
    {
        id: 45,
        title: "Exclusão de path na indexing policy do Cosmos DB",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um container do Cosmos DB for NoSQL armazena campos `id`, `tenantId`, `title`, `embedding` e `rawText`. `rawText` é grande e nunca aparece em filtros, ordenações ou projeções que dependem de indexação. O custo de RU de escrita tornou-se significativo.\n\nQual mudança na indexing policy está mais diretamente alinhada ao requisito, preservando índices para as outras propriedades?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Excluir `/tenantId/?` e manter `/rawText/?` indexado.", correct: false },
            { letter: "B", text: "Excluir o path `/rawText/?` da indexing policy regular.", correct: true },
            { letter: "C", text: "Definir `indexingMode` como `none` para o container inteiro.", correct: false },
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
            "Exclua o path `/rawText/?`.",
            "Mantenha os índices para as outras propriedades."
        ],
        realWorld: [
            "Um container com campos de texto grandes não utilizados em consultas pode excluí-los da indexação.",
            "Isso reduz o custo de RU de escrita sem impactar consultas."
        ]
    },
    {
        id: 46,
        title: "Managed identity e AcrPull para App Service puxar imagem privada",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um App Service Linux puxa a imagem `contosoacr.azurecr.io/api:v3` de um Azure Container Registry privado. O registry usa o modo RBAC Registry Permissions. O web app tem uma system-assigned managed identity, e senhas de registry são proibidas.\n\nQuais DUAS configurações são necessárias para o image pull?\n\nSelecione DUAS.",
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
        id: 47,
        title: "targetPort incorreto no Container Apps ingress",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um container escuta na porta 8080. O ingress do Azure Container Apps está habilitado com targetPort 80. O DNS resolve corretamente e a revision está em execução, mas as requisições através do ingress falham em alcançar a aplicação.\n\nQual mudança você deve fazer primeiro?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Alterar o container para expor apenas a porta 443.", correct: false },
            { letter: "B", text: "Aumentar `maxReplicas` para que o ingress possa descobrir a porta do container.", correct: false },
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
        id: 48,
        title: "Sessions no Service Bus para ordenação por pedido",
        domain: "Connect to and consume Azure services",
        prompt: "Um sistema de pagamento envia eventos de milhares de pedidos para uma fila do Service Bus. Mensagens do mesmo pedido devem ser processadas em ordem, enquanto pedidos diferentes ainda devem ser processados concorrentemente.\n\nQual design você deve usar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar um tópico com uma subscription por mensagem individual.", correct: false },
            { letter: "B", text: "Habilitar sessions e definir `SessionId` como o order ID em cada mensagem.", correct: true },
            { letter: "C", text: "Habilitar duplicate detection e definir `MessageId` como o order ID para cada evento do pedido.", correct: false },
            { letter: "D", text: "Definir `TimeToLive` com o mesmo valor para cada mensagem de um pedido.", correct: false }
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
            "As demais alternativas não fornecem ordenação por chave com concorrência entre chaves."
        ],
        realWorld: [
            "Um sistema de pagamento pode processar eventos de um mesmo pedido em ordem enquanto processa pedidos diferentes em paralelo.",
            "Sessions garantem consistência e throughput."
        ]
    },
    {
        id: 49,
        title: "TTL e invalidação explícita no Azure Managed Redis",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma aplicação armazena summaries gerados em cache no Azure Managed Redis. Um summary deve normalmente expirar após 15 minutos, mas quando o documento de origem é atualizado, o summary stale deve ser removido imediatamente.\n\nQuais DOIS comportamentos de cache a aplicação deve implementar?\n\nSelecione DUAS.",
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
        id: 50,
        title: "ABAC Repository Reader no ACR",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um Azure Container Registry está configurado para RBAC Registry + ABAC Repository Permissions. Uma managed identity do Container Apps deve poder puxar apenas do repositório `ai-worker` e não deve poder fazer push de imagens.\n\nQual atribuição de role atende melhor ao requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Container Registry Repository Reader com uma condição que restringe o acesso a `ai-worker`.", correct: true },
            { letter: "B", text: "Container Registry Repository Writer com uma condição que restringe o acesso a `ai-worker`.", correct: false },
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
        id: 51,
        title: "PgBouncer para connection churn no PostgreSQL Flexible Server",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma API serverless abre uma nova conexão PostgreSQL para cada requisição. Picos de tráfego causam muitas conexões de curta duração e alto CPU, embora as consultas SQL individuais sejam rápidas. O Azure Database for PostgreSQL Flexible Server tem PgBouncer integrado disponível.\n\nQual mudança aborda melhor o overhead de conexão?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Aumentar `max_connections` o máximo possível e continuar abrindo uma conexão física de banco por requisição.", correct: false },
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
            "Habilite o PgBouncer.",
            "Aponte a aplicação para a porta 6432."
        ],
        realWorld: [
            "Uma API serverless com muitas conexões curtas pode se beneficiar do PgBouncer.",
            "O pooling reduz o overhead e melhora a escalabilidade."
        ]
    },
    {
        id: 52,
        title: "DiskANN no Cosmos DB para grandes embeddings de alta dimensionalidade",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um container do Cosmos DB for NoSQL armazenará 500.000 embeddings de 1.536 dimensões. A aplicação prioriza baixa latência de consulta vetorial e consumo de RU e aceita resultados approximate nearest-neighbor com alta acurácia.\n\nQual tipo de índice vetorial é o melhor encaixe?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`flat`", correct: false },
            { letter: "B", text: "`quantizedFlat`", correct: false },
            { letter: "C", text: "Sem índice vetorial (full scan)", correct: false },
            { letter: "D", text: "`diskANN`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. `flat` suporta apenas até 505 dimensões, então não pode indexar vetores de 1.536 dimensões neste cenário." },
            { correct: false, text: "Incorreta. `quantizedFlat` suporta as dimensões, mas a quantização pode reduzir ligeiramente o recall; a afirmação de que sempre fornece 100% de recall é falsa." },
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
        id: 53,
        title: "PersistentVolumeClaim para artefatos de modelo no AKS",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um serviço de inferência no AKS grava artefatos de modelo em `/models`. Os arquivos devem sobreviver à substituição do Pod e estar disponíveis após o Deployment criar um novo Pod. O cluster já tem uma StorageClass chamada `managed-csi`.\n\nQual abordagem você deve usar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Gravar os modelos na camada gravável do container e usar RollingUpdate.", correct: false },
            { letter: "B", text: "Montar um volume emptyDir em `/models` e aumentar o `restartPolicy` do Pod.", correct: false },
            { letter: "C", text: "Armazenar o caminho do modelo em um ConfigMap e manter os arquivos em `/tmp`.", correct: false },
            { letter: "D", text: "Criar um PersistentVolumeClaim usando `managed-csi` e montar o claim em `/models` no Pod.", correct: true }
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
        id: 54,
        title: "Ingress interno no Container Apps environment",
        domain: "Develop containerized solutions on Azure",
        prompt: "Dois Container Apps são executados no mesmo Container Apps environment. A worker API deve ser alcançável por outros apps nesse environment, mas não deve ter um endpoint público de internet.\n\nQual configuração de ingress atende melhor ao requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Habilitar ingress e configurá-lo como internal only.", correct: true },
            { letter: "B", text: "Habilitar external ingress, mas exigir um Host header customizado.", correct: false },
            { letter: "C", text: "Habilitar external ingress e definir `minReplicas` como 0.", correct: false },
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
            "As demais alternativas mantêm exposição pública ou removem o endpoint."
        ],
        realWorld: [
            "Um worker interno pode ser chamado por outros serviços no mesmo environment sem ser acessível externamente.",
            "Isso melhora a segurança e reduz a superfície de ataque."
        ]
    },
    {
        id: 55,
        title: "KQL para contagem de exceções por bucket de tempo",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Exceções de aplicação são armazenadas em `AppExceptions`. Você precisa de uma série temporal mostrando o número de exceções em buckets de cinco minutos durante a última hora.\n\nQual consulta KQL está correta?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`AppExceptions | where TimeGenerated > ago(1h) | summarize ExceptionCount=count() by bin(TimeGenerated, 5m)`", correct: true },
            { letter: "B", text: "`AppExceptions | where TimeGenerated > ago(5m) | summarize ExceptionCount=avg(DurationMs) by bin(TimeGenerated, 1h)`", correct: false },
            { letter: "C", text: "`AppExceptions | project bin(TimeGenerated, 5m), count()`", correct: false },
            { letter: "D", text: "`AppDependencies | where TimeGenerated > ago(1h) | summarize ExceptionCount=count() by Target`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Ela restringe a janela de uma hora e agrega linhas de exceção em bins de cinco minutos." },
            { correct: false, text: "Incorreta. Usa uma janela de origem de cinco minutos, um bin de uma hora e um campo de duração que não é a medida de contagem de exceções solicitada." },
            { correct: false, text: "Incorreta. `project` não agrega linhas com `count()` dessa forma; `summarize` é necessário para a contagem por bucket." },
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
        id: 56,
        title: "Operador cosine no pgvector",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma tabela PostgreSQL armazena embeddings normalizados na coluna `embedding vector(1536)`. As consultas ranqueiam linhas por distância cosine.\n\nQual operador pgvector deve aparecer no `ORDER BY`?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`<=>`", correct: true },
            { letter: "B", text: "`<->`", correct: false },
            { letter: "C", text: "`<+>`", correct: false },
            { letter: "D", text: "`<#>`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. `<=>` é o operador de distância cosine." },
            { correct: false, text: "Incorreta. `<->` é distância euclidiana (L2), não cosine." },
            { correct: false, text: "Incorreta. `<+>` representa distância L1/Manhattan em versões atuais do pgvector, não cosine." },
            { correct: false, text: "Incorreta. `<#>` é inner product negativo, não distância cosine." }
        ],
        glossary: [
            "pgvector: extensão do PostgreSQL para vetores.",
            "cosine distance: distância baseada no cosseno entre vetores.",
            "operador <=>: operador pgvector para distância cosine.",
            "operador <->: operador pgvector para distância euclidiana.",
            "operador <#>: operador pgvector para inner product negativo."
        ],
        generalExplanation: [
            "Escolha o operador pgvector que corresponde à métrica de distância usada pelo índice e pelo design de recuperação; `<=>` é distância cosine.",
            "O índice deve usar a operator class compatível.",
            "Para cosine, use vector_cosine_ops."
        ],
        realWorld: [
            "Uma aplicação de busca semântica com embeddings normalizados usa `<=>` para ranking cosine.",
            "Isso garante consistência entre a consulta e o índice."
        ]
    },
    {
        id: 57,
        title: "Traffic splitting entre revisions no Container Apps",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um Container App atualmente tem a revision `api--v1` servindo 100% do tráfego de produção. A revision `api--v2` passou nos health checks. Você deve enviar 10% do tráfego normal da aplicação para v2 mantendo 90% em v1.\n\nQual configuração você deve usar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Desativar `api--v1` e atribuir 10% de tráfego a `api--v2`.", correct: false },
            { letter: "B", text: "Usar multiple revision mode e definir traffic weights `api--v1=90` e `api--v2=10`.", correct: true },
            { letter: "C", text: "Usar single revision mode e definir `api--v2` com 10 réplicas mantendo `api--v1` com 90 réplicas.", correct: false },
            { letter: "D", text: "Usar uma label URL para `api--v2` e esperar que 10% do tráfego da URL principal da aplicação seja roteado automaticamente para essa label.", correct: false }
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
            "Ative o multiple revision mode.",
            "Defina api--v1=90 e api--v2=10."
        ],
        realWorld: [
            "Uma equipe pode liberar uma nova versão para 10% dos usuários e monitorar erros antes de aumentar o tráfego.",
            "Isso reduz o risco de regressões em produção."
        ]
    },
    {
        id: 58,
        title: "Índice compatível com operador cosine no pgvector",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "A aplicação executa esta consulta:\n\n```\nSELECT id\nFROM docs\nORDER BY embedding <=> $1\nLIMIT 20;\n```\n\nQual definição de índice está alinhada com o operador de distância dessa consulta?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`CREATE INDEX ON docs USING hnsw (embedding vector_ip_ops);`", correct: false },
            { letter: "B", text: "`CREATE INDEX ON docs USING hnsw (embedding vector_cosine_ops);`", correct: true },
            { letter: "C", text: "`CREATE INDEX ON docs USING btree (embedding);`", correct: false },
            { letter: "D", text: "`CREATE INDEX ON docs USING hnsw (embedding vector_l2_ops);`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. `vector_ip_ops` é para busca por inner-product e não corresponde a `<=>`." },
            { correct: true, text: "Correta. `<=>` é distância cosine, então o índice ANN deve usar a operator class cosine." },
            { correct: false, text: "Incorreta. Uma B-tree não fornece o caminho de acesso ANN usado pelo pgvector para ordenação cosine nearest-neighbor." },
            { correct: false, text: "Incorreta. `vector_l2_ops` é para distância L2 e não corresponde ao operador cosine na consulta." }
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
            "Para `<=>`, use vector_cosine_ops.",
            "Isso garante que o índice seja usado na consulta."
        ],
        realWorld: [
            "Uma consulta cosine com índice L2 não usará o índice eficientemente.",
            "A consistência entre operador e operator class é essencial para desempenho."
        ]
    },
    {
        id: 59,
        title: "Claim-check pattern no Service Bus Standard",
        domain: "Connect to and consume Azure services",
        prompt: "Uma fila do Service Bus Standard recebe documentos AI cujo payload serializado pode chegar a 5 MB. O cliente atual envia cada documento como corpo da mensagem e recebe erros de tamanho. A aplicação deve permanecer no tier Standard.\n\nQual design é apropriado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Dividir o byte stream em mensagens arbitrárias de 256 KB sem informação de sequência ou correlação e deixar qualquer consumer processá-las independentemente.", correct: false },
            { letter: "B", text: "Mudar o sender de AMQP para HTTP porque Standard permite mensagens HTTP de 100 MB.", correct: false },
            { letter: "C", text: "Armazenar o documento no Blob Storage e enviar uma pequena mensagem do Service Bus contendo uma referência segura e metadados.", correct: true },
            { letter: "D", text: "Aumentar `maximumMessageSize` da fila Standard para 100 MB.", correct: false }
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
            "O documento é armazenado no Blob Storage.",
            "A mensagem do Service Bus contém uma referência segura e metadados."
        ],
        realWorld: [
            "Uma fila do Service Bus pode transmitir apenas referências para documentos grandes armazenados no Blob Storage.",
            "Isso permite processar payloads grandes sem exceder os limites do broker."
        ]
    },
    {
        id: 60,
        title: "Rolling update no AKS: maxUnavailable e maxSurge",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um Deployment no AKS tem 10 réplicas. Durante uma atualização, o serviço deve manter pelo menos 9 Pods antigos-ou-novos disponíveis, mas o cluster pode temporariamente executar até 12 Pods.\n\nQuais settings de rollingUpdate satisfazem o requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`maxUnavailable: 2` e `maxSurge: 1`", correct: false },
            { letter: "B", text: "`maxUnavailable: 0` e `maxSurge: 0`", correct: false },
            { letter: "C", text: "`maxUnavailable: 3` e `maxSurge: 3`", correct: false },
            { letter: "D", text: "`maxUnavailable: 1` e `maxSurge: 2`", correct: true }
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
            "maxUnavailable: 1 preserva pelo menos 9 Pods disponíveis.",
            "maxSurge: 2 permite até 12 Pods durante o rollout."
        ],
        realWorld: [
            "Uma atualização pode manter alta disponibilidade enquanto introduz novos Pods gradualmente.",
            "Os parâmetros garantem que o serviço permaneça acessível durante o rollout."
        ]
    }
]