const originalQuestions = [
    {
        id: 1,
        title: "Operador where para filtrar SeverityLevel",
        domain: "S2.2 | Write KQL queries to analyze logs and metrics",
        prompt: "Qual operador KQL filtra linhas para SeverityLevel >= 3?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`render`", correct: false },
            { letter: "B", text: "`project`", correct: false },
            { letter: "C", text: "`summarize`", correct: false },
            { letter: "D", text: "`where`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. render escolhe uma visualização." },
            { correct: false, text: "Incorreta. project seleciona ou calcula colunas." },
            { correct: false, text: "Incorreta. summarize agrega linhas." },
            { correct: true, text: "Correta. where mantém apenas linhas que satisfazem uma condição booleana." }
        ],
        glossary: [
            "KQL: Kusto Query Language, usada no Azure Monitor.",
            "where: operador que filtra linhas por condição booleana.",
            "SeverityLevel: campo de severidade em logs do Application Insights.",
            "summarize: operador de agregação de linhas.",
            "project: operador que seleciona ou calcula colunas."
        ],
        generalExplanation: [
            "Use where cedo para reduzir o conjunto de dados antes de transformações ou agregações caras.",
            "Filtros antecipados melhoram desempenho de consultas em grandes volumes.",
            "Referência oficial: Get started with Azure Monitor log queries — https://learn.microsoft.com/en-us/azure/azure-monitor/logs/get-started-queries"
        ],
        realWorld: [
            "Reduzir custo e tempo de consulta filtrando antes de agregar.",
            "Isolar erros em dashboards com where em SeverityLevel."
        ]
    },
    {
        id: 2,
        title: "Connection string do Application Insights via env var",
        domain: "S2.1 | Trace distributed systems with OpenTelemetry SDKs",
        prompt: "Uma app Python hospedada não passa a connection string de destino no código. Qual variável de ambiente deve configurar a exportação para o Application Insights?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`SERVICEBUS_MAX_DELIVERY`", correct: false },
            { letter: "B", text: "`AZURE_ACR_TAG`", correct: false },
            { letter: "C", text: "`APPLICATIONINSIGHTS_CONNECTION_STRING`", correct: true },
            { letter: "D", text: "`PGVECTOR_PROBES`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. É uma configuração de retry de mensageria." },
            { correct: false, text: "Incorreta. Uma tag de imagem não tem relação." },
            { correct: true, text: "Correta. A distribuição do Azure Monitor lê APPLICATIONINSIGHTS_CONNECTION_STRING." },
            { correct: false, text: "Incorreta. É um conceito de tuning de busca vetorial." }
        ],
        glossary: [
            "APPLICATIONINSIGHTS_CONNECTION_STRING: variável que configura o destino de telemetria.",
            "Application Insights: serviço de APM e telemetria do Azure Monitor.",
            "OpenTelemetry: padrão aberto de instrumentação.",
            "Distribuição do Azure Monitor: SDK que coleta telemetria para o Azure Monitor.",
            "Env var: variável de ambiente."
        ],
        generalExplanation: [
            "Mantenha o destino de telemetria na configuração hospedada em vez de embutir no código-fonte.",
            "A connection string pode ser referenciada por app settings e Key Vault.",
            "Referência oficial: Enable Azure Monitor OpenTelemetry — https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-enable"
        ],
        realWorld: [
            "Trocar o destino de telemetria por ambiente sem alterar código.",
            "Evitar vazamento de connection strings no repositório."
        ]
    },
    {
        id: 3,
        title: "AzureAppConfigurationClient com DefaultAzureCredential",
        domain: "S1.2 | Store and retrieve application configuration with Azure App Configuration",
        prompt: "Qual construção de client usa autenticação Microsoft Entra para um store do App Configuration?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`SecretClient(vault_url=endpoint, credential=None)`", correct: false },
            { letter: "B", text: "`CosmosClient(endpoint, anonymous=True)`", correct: false },
            { letter: "C", text: "`AzureAppConfigurationClient(base_url=endpoint, credential=DefaultAzureCredential())`", correct: true },
            { letter: "D", text: "`ServiceBusClient.from_queue(endpoint)`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. SecretClient aponta para o Key Vault." },
            { correct: false, text: "Incorreta. O Cosmos DB não usa acesso anônimo aqui." },
            { correct: true, text: "Correta. O client do App Configuration aceita o endpoint do store e uma credencial de token." },
            { correct: false, text: "Incorreta. Não é um padrão de client do Service Bus." }
        ],
        glossary: [
            "AzureAppConfigurationClient: client Python do App Configuration.",
            "DefaultAzureCredential: credencial que seleciona automaticamente o método de autenticação.",
            "Microsoft Entra: serviço de identidade do Azure.",
            "Data-plane: plano de acesso a dados do serviço.",
            "Token credential: credencial baseada em token."
        ],
        generalExplanation: [
            "Use uma credencial de token e conceda à identidade acesso data-plane ao App Configuration.",
            "DefaultAzureCredential simplifica o uso de managed identity e credenciais de desenvolvedor.",
            "Referência oficial: Azure App Configuration Python quickstart — https://learn.microsoft.com/en-us/azure/azure-app-configuration/quickstart-python"
        ],
        realWorld: [
            "Autenticar no App Configuration sem segredos embutidos.",
            "Usar managed identity em produção e Azure CLI localmente."
        ]
    },
    {
        id: 4,
        title: "Práticas para reduzir exposição de segredos",
        domain: "S1.1 | Secure Key Vault secrets, including rotation and retrieval",
        prompt: "Quais DUAS práticas reduzem a exposição de segredos em um serviço de alto throughput?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Evitar logar o valor retornado por get_secret", correct: true },
            { letter: "B", text: "Colocar o segredo na tag da imagem", correct: false },
            { letter: "C", text: "Retornar o segredo em respostas de health-check", correct: false },
            { letter: "D", text: "Fazer cache do segredo recuperado apenas por um período limitado apropriado e protegê-lo em memória", correct: true }
        ],
        explanations: [
            { correct: true, text: "Correta. Valores de segredo não devem entrar em logs de aplicação ou diagnóstico." },
            { correct: false, text: "Incorreta. Tags de imagem são metadados visíveis." },
            { correct: false, text: "Incorreta. Endpoints de health nunca devem expor credenciais." },
            { correct: true, text: "Correta. Cache limitado reduz chamadas ao vault respeitando a rotação e protegendo dados em memória." }
        ],
        glossary: [
            "get_secret: operação do Key Vault que retorna um segredo.",
            "Cache: armazenamento temporário de valores.",
            "Rotação: troca periódica de credenciais.",
            "Health-check: endpoint que reporta saúde do serviço.",
            "Exposição: vazamento de informação sensível."
        ],
        generalExplanation: [
            "Proteja valores de segredo durante recuperação, uso em memória, diagnóstico e refresh.",
            "Cache com TTL curto equilibra desempenho e segurança.",
            "Referência oficial: Azure Key Vault secrets Python quickstart — https://learn.microsoft.com/en-us/azure/key-vault/secrets/quick-create-python"
        ],
        realWorld: [
            "Evitar que segredos apareçam em logs de erro.",
            "Reduzir chamadas ao Key Vault com cache seguro."
        ]
    },
    {
        id: 5,
        title: "Propagação de trace context entre serviços",
        domain: "S2.1 | Trace distributed systems with OpenTelemetry SDKs",
        prompt: "Uma API chama um worker, que consulta o PostgreSQL. O que deve ser propagado para que os spans apareçam em um único trace fim a fim?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Trace context entre processos e fronteiras de rede", correct: true },
            { letter: "B", text: "A política de eviction do Redis", correct: false },
            { letter: "C", text: "A senha de admin do banco de dados", correct: false },
            { letter: "D", text: "A política de retenção do ACR", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. O trace context vincula spans downstream à operação pai upstream." },
            { correct: false, text: "Incorreta. Eviction de cache não correlaciona spans." },
            { correct: false, text: "Incorreta. Credenciais não devem ser propagadas como contexto de telemetria." },
            { correct: false, text: "Incorreta. Limpeza de registry não correlaciona requisições." }
        ],
        glossary: [
            "Trace context: identificadores que correlacionam spans em um trace.",
            "Span: unidade de trabalho em um trace distribuído.",
            "Distributed tracing: rastreamento de requisições entre serviços.",
            "OpenTelemetry: padrão de instrumentação.",
            "Trace: conjunto de spans de uma operação fim a fim."
        ],
        generalExplanation: [
            "O rastreamento distribuído depende da propagação de contexto entre serviços e dependências instrumentados.",
            "Sem propagação, spans aparecem como traces separados.",
            "Referência oficial: Enable Azure Monitor OpenTelemetry — https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-enable"
        ],
        realWorld: [
            "Correlacionar latência entre API, worker e banco.",
            "Diagnosticar gargalos em arquiteturas de microsserviços."
        ]
    },
    {
        id: 6,
        title: "Recuperar versão específica de segredo",
        domain: "S1.1 | Secure Key Vault secrets, including rotation and retrieval",
        prompt: "Um rollback precisa do valor anterior do segredo DbPassword em vez da versão atual. O que a chamada de recuperação deve incluir?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "O identificador da versão exigida do segredo", correct: true },
            { letter: "B", text: "Uma métrica de distância do Redis", correct: false },
            { letter: "C", text: "Um nome de subscription do Service Bus", correct: false },
            { letter: "D", text: "Um peso de tráfego do Container Apps", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. O Key Vault suporta recuperar um segredo nomeado em uma versão específica." },
            { correct: false, text: "Incorreta. Métricas vetoriais não têm relação." },
            { correct: false, text: "Incorreta. Metadados de mensageria não selecionam versão de segredo." },
            { correct: false, text: "Incorreta. Roteamento de tráfego não seleciona valores de segredo." }
        ],
        glossary: [
            "Secret version: versão imutável de um segredo no Key Vault.",
            "Rollback: retorno a uma versão anterior.",
            "Key Vault: serviço de armazenamento de segredos do Azure.",
            "Version identifier: identificador de uma versão específica.",
            "DbPassword: nome de segredo de exemplo."
        ],
        generalExplanation: [
            "Omita a versão para obter o valor atual; informe uma versão quando um rollback controlado exigir um valor histórico.",
            "Versões são imutáveis e preservadas para auditoria.",
            "Referência oficial: Azure Key Vault secrets Python quickstart — https://learn.microsoft.com/en-us/azure/key-vault/secrets/quick-create-python"
        ],
        realWorld: [
            "Reverter credenciais após falha de rotação.",
            "Auditar valores históricos de segredos."
        ]
    },
    {
        id: 7,
        title: "Nova versão ao sobrescrever segredo",
        domain: "S1.1 | Secure Key Vault secrets, including rotation and retrieval",
        prompt: "Uma função grava um valor de substituição sob um nome de segredo existente no Key Vault. Como o Key Vault preserva o histórico?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Ele cria uma nova versão do segredo", correct: true },
            { letter: "B", text: "Ele exclui automaticamente todas as versões antigas", correct: false },
            { letter: "C", text: "Ele edita a versão anterior in-place", correct: false },
            { letter: "D", text: "Ele armazena o valor em uma tag do ACR", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Definir o mesmo nome de segredo cria uma nova versão imutável." },
            { correct: false, text: "Incorreta. Versões antigas não são excluídas automaticamente por essa operação." },
            { correct: false, text: "Incorreta. Versões existentes não são editadas in-place." },
            { correct: false, text: "Incorreta. Metadados de container não são armazenamento de segredo." }
        ],
        glossary: [
            "Secret version: versão imutável de um segredo.",
            "In-place edit: alteração do mesmo registro sem criar versão.",
            "Rotação: substituição controlada de credenciais.",
            "Key Vault: serviço de segredos do Azure.",
            "ACR tag: metadado de imagem de container."
        ],
        generalExplanation: [
            "Segredos versionados permitem rotação escalonada e rollback mantendo valores históricos.",
            "Cada escrita no mesmo nome gera uma nova versão.",
            "Referência oficial: Automate secret rotation in Key Vault — https://learn.microsoft.com/en-us/azure/key-vault/secrets/tutorial-rotation"
        ],
        realWorld: [
            "Manter histórico para auditoria e rollback.",
            "Rotacionar credenciais sem perder versões anteriores."
        ]
    },
    {
        id: 8,
        title: "Evento SecretNearExpiry para rotação",
        domain: "S1.1 | Secure Key Vault secrets, including rotation and retrieval",
        prompt: "Um fluxo de rotação deve começar antes de uma credencial de banco expirar. Qual evento o Key Vault pode publicar para esse fim?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "SecretNearExpiry", correct: true },
            { letter: "B", text: "BlobCreated", correct: false },
            { letter: "C", text: "ContainerAppRevisionReady", correct: false },
            { letter: "D", text: "RedisKeyEvicted", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. SecretNearExpiry pode ser roteado pelo Event Grid para a lógica de rotação." },
            { correct: false, text: "Incorreta. BlobCreated é um evento do Storage." },
            { correct: false, text: "Incorreta. Não é um evento de segredo do Key Vault." },
            { correct: false, text: "Incorreta. Eviction do Redis não é um evento do Key Vault." }
        ],
        glossary: [
            "SecretNearExpiry: evento do Key Vault que indica proximidade de expiração.",
            "Event Grid: serviço de roteamento de eventos do Azure.",
            "Rotação: substituição periódica de credenciais.",
            "BlobCreated: evento do Azure Storage.",
            "Expiração: data limite de validade de um segredo."
        ],
        generalExplanation: [
            "Use eventos de near-expiry do Key Vault para iniciar rotação event-driven antes da expiração.",
            "Roteie eventos via Event Grid para funções de rotação.",
            "Referência oficial: Automate secret rotation in Key Vault — https://learn.microsoft.com/en-us/azure/key-vault/secrets/tutorial-rotation"
        ],
        realWorld: [
            "Automatizar rotação de credenciais antes do vencimento.",
            "Evitar indisponibilidade por credenciais expiradas."
        ]
    },
    {
        id: 9,
        title: "Sentinel key para refresh consistente",
        domain: "S1.2 | Store and retrieve application configuration with Azure App Configuration",
        prompt: "Várias configurações relacionadas devem ser atualizadas juntas somente após todos os valores serem atualizados. Qual padrão a aplicação Python deve usar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Atualizar os valores primeiro e depois atualizar uma sentinel key monitorada", correct: true },
            { letter: "B", text: "Reiniciar o store do App Configuration", correct: false },
            { letter: "C", text: "Colocar as configurações em tags de imagem separadas", correct: false },
            { letter: "D", text: "Não monitorar nenhuma key e assumir que o provider faz polling de tudo", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Atualizar uma sentinel por último dispara um refresh após o conjunto lógico de mudanças estar completo." },
            { correct: false, text: "Incorreta. O store não precisa de restart." },
            { correct: false, text: "Incorreta. Tags de imagem não são configuração de aplicação." },
            { correct: false, text: "Incorreta. O provider Python monitora watch keys configuradas, não todas as keys selecionadas automaticamente." }
        ],
        glossary: [
            "Sentinel key: key monitorada que dispara refresh após mudanças relacionadas.",
            "Refresh: recarga de configuração pela aplicação.",
            "Watch key: key configurada para ser monitorada.",
            "App Configuration: serviço de configuração centralizada do Azure.",
            "Polling: consulta periódica ao store."
        ],
        generalExplanation: [
            "Uma sentinel reduz requisições de refresh e ajuda a aplicação a observar um grupo consistente de configurações.",
            "Atualize os valores e, por último, a sentinel monitorada.",
            "Referência oficial: Use dynamic configuration in Python — https://learn.microsoft.com/en-us/azure/azure-app-configuration/enable-dynamic-configuration-python"
        ],
        realWorld: [
            "Evitar leitura de configurações em estado inconsistente.",
            "Reduzir chamadas ao App Configuration com refresh controlado."
        ]
    },
    {
        id: 10,
        title: "Contagem de requests por AppRoleName",
        domain: "S2.2 | Write KQL queries to analyze logs and metrics",
        prompt: "No workspace do Log Analytics vinculado ao Application Insights, analistas consultam a tabela AppRequests. Eles precisam do número de registros de request para cada role de aplicação. Qual query atende ao requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`AppRequests | summarize count() by AppRoleInstance`", correct: false },
            { letter: "B", text: "`AppTraces | summarize count() by AppRoleName`", correct: false },
            { letter: "C", text: "`AppRequests | summarize count() by cloud_RoleName`", correct: false },
            { letter: "D", text: "`AppRequests | summarize count() by AppRoleName`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Agrupa instâncias, não a role lógica da aplicação." },
            { correct: false, text: "Incorreta. Agrupa registros de trace, não requests." },
            { correct: false, text: "Incorreta. cloud_RoleName é o nome do Application Insights, não a coluna do workspace AppRequests." },
            { correct: true, text: "Correta. AppRequests fornece registros de request e AppRoleName identifica a role lógica." }
        ],
        glossary: [
            "AppRequests: tabela de requests no workspace do Log Analytics.",
            "AppRoleName: coluna que identifica a role lógica da aplicação.",
            "AppRoleInstance: instância específica da aplicação.",
            "cloud_RoleName: nome da role no modelo do Application Insights.",
            "summarize: operador de agregação KQL."
        ],
        generalExplanation: [
            "Nomeie a superfície da query e confirme o schema da tabela. O mesmo campo pode ter nomes diferentes no Application Insights e no Log Analytics.",
            "Use AppRoleName para agrupar por role lógica em AppRequests.",
            "Referência oficial: https://learn.microsoft.com/en-us/azure/azure-monitor/app/data-model-complete#context"
        ],
        realWorld: [
            "Montar dashboards por serviço lógico.",
            "Comparar volume de requests entre roles."
        ]
    },
    {
        id: 11,
        title: "configure_azure_monitor() para inicializar telemetria",
        domain: "S2.1 | Trace distributed systems with OpenTelemetry SDKs",
        prompt: "Qual chamada Python inicializa a distribuição OpenTelemetry do Azure Monitor?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`configure_azure_monitor()`", correct: true },
            { letter: "B", text: "`create_extension('vector')`", correct: false },
            { letter: "C", text: "`dead_letter_message()`", correct: false },
            { letter: "D", text: "`kubectl apply()`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. configure_azure_monitor inicializa a coleta de telemetria suportada pelo Azure Monitor." },
            { correct: false, text: "Incorreta. CREATE EXTENSION habilita extensões do PostgreSQL." },
            { correct: false, text: "Incorreta. Dead-lettering é uma operação de mensageria." },
            { correct: false, text: "Incorreta. kubectl aplica recursos Kubernetes." }
        ],
        glossary: [
            "configure_azure_monitor: função que inicializa a distribuição do Azure Monitor.",
            "OpenTelemetry: padrão aberto de instrumentação.",
            "Azure Monitor: plataforma de observabilidade do Azure.",
            "Telemetria: dados de requisições, exceções e métricas.",
            "Instrumentação: adição de coleta de dados ao código."
        ],
        generalExplanation: [
            "Inicialize a distribuição OpenTelemetry do Azure Monitor no início da inicialização da aplicação.",
            "Isso garante que requisições e exceções sejam coletadas desde o começo.",
            "Referência oficial: Enable Azure Monitor OpenTelemetry — https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-enable"
        ],
        realWorld: [
            "Habilitar telemetria com uma única chamada de inicialização.",
            "Garantir cobertura de telemetria desde o startup."
        ]
    },
    {
        id: 12,
        title: "SecretClient para recuperar segredos",
        domain: "S1.1 | Secure Key Vault secrets, including rotation and retrieval",
        prompt: "Um serviço Python tem uma vault URL e uma credencial de token. Qual client recupera valores de segredo?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Apenas ContainerAppsClient", correct: false },
            { letter: "B", text: "CosmosClient", correct: false },
            { letter: "C", text: "SecretClient", correct: true },
            { letter: "D", text: "ServiceBusClient", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Clients de gestão de containers não recuperam segredos do Key Vault." },
            { correct: false, text: "Incorreta. CosmosClient acessa o Cosmos DB." },
            { correct: true, text: "Correta. SecretClient é o client data-plane do azure-keyvault-secrets." },
            { correct: false, text: "Incorreta. ServiceBusClient acessa entidades de mensageria." }
        ],
        glossary: [
            "SecretClient: client Python do Key Vault para segredos.",
            "azure-keyvault-secrets: biblioteca de segredos do Key Vault.",
            "Data-plane: plano de acesso a dados.",
            "Vault URL: endpoint do Key Vault.",
            "Token credential: credencial baseada em token."
        ],
        generalExplanation: [
            "Crie um SecretClient com a vault URL e uma credencial válida para operações de segredo.",
            "Isso mantém o acesso data-plane separado do plano de gestão.",
            "Referência oficial: Azure Key Vault secrets Python quickstart — https://learn.microsoft.com/en-us/azure/key-vault/secrets/quick-create-python"
        ],
        realWorld: [
            "Recuperar credenciais em runtime com identidade gerenciada.",
            "Evitar chaves de acesso embutidas no código."
        ]
    },
    {
        id: 13,
        title: "bin(TimeGenerated, 10m) para buckets de tempo",
        domain: "S2.2 | Write KQL queries to analyze logs and metrics",
        prompt: "Um gráfico precisa de contagens de falhas em buckets de dez minutos. Qual expressão deve ser incluída no summarize?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`TimeGenerated == 10m`", correct: false },
            { letter: "B", text: "`distinct 10m`", correct: false },
            { letter: "C", text: "`bin(TimeGenerated, 10m)`", correct: true },
            { letter: "D", text: "`project TimeGenerated`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um timestamp não é igual a um valor de duração." },
            { correct: false, text: "Incorreta. distinct não define intervalos de tempo." },
            { correct: true, text: "Correta. bin agrupa timestamps em intervalos regulares de dez minutos." },
            { correct: false, text: "Incorreta. project não cria buckets de tempo." }
        ],
        glossary: [
            "bin: operador KQL que agrupa valores em intervalos regulares.",
            "summarize: operador de agregação.",
            "TimeGenerated: coluna de timestamp no Log Analytics.",
            "Time bucket: intervalo de tempo para agregação.",
            "Time-series: série temporal de valores agregados."
        ],
        generalExplanation: [
            "Combine summarize com bin(TimeGenerated, interval) para criar agregações de séries temporais.",
            "Escolha o intervalo conforme a granularidade desejada do gráfico.",
            "Referência oficial: Get started with Azure Monitor log queries — https://learn.microsoft.com/en-us/azure/azure-monitor/logs/get-started-queries"
        ],
        realWorld: [
            "Criar gráficos de erros por intervalo de tempo.",
            "Detectar picos de falha em janelas curtas."
        ]
    },
    {
        id: 14,
        title: "Contar mensagens ERROR em buckets de 5 minutos",
        domain: "S2.2 | Write KQL queries to analyze logs and metrics",
        prompt: "O destino legado de Log Analytics do Container Apps grava a saída da app em ContainerAppConsoleLogs_CL, com a mensagem em Log_s. Qual query KQL conta mensagens de console contendo ERROR em buckets de cinco minutos?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`ContainerAppConsoleLogs_CL | summarize count() by TimeGenerated`", correct: false },
            { letter: "B", text: "`ContainerAppConsoleLogs_CL | where Log_s contains \"ERROR\" | project TimeGenerated`", correct: false },
            { letter: "C", text: "`ContainerAppConsoleLogs_CL | where Log_s contains \"ERROR\" | summarize Errors=count() by bin(TimeGenerated, 5m)`", correct: true },
            { letter: "D", text: "`ContainerAppConsoleLogs_CL | summarize Errors=count() by bin(TimeGenerated, 5m)`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Agrupar pelo timestamp bruto não cria buckets de cinco minutos, e a query não filtra erros." },
            { correct: false, text: "Incorreta. Filtra erros mas retorna timestamps individuais em vez de contagens por bucket." },
            { correct: true, text: "Correta. A query filtra o campo de mensagem documentado, conta as linhas correspondentes e as agrupa em bins de cinco minutos de TimeGenerated." },
            { correct: false, text: "Incorreta. Cria buckets de cinco minutos mas conta todas as mensagens." }
        ],
        glossary: [
            "ContainerAppConsoleLogs_CL: tabela legada de logs de console do Container Apps.",
            "Log_s: campo de mensagem na tabela customizada legada.",
            "bin: agrupamento em intervalos regulares.",
            "contains: operador de correspondência de substring.",
            "TimeGenerated: timestamp do registro de log."
        ],
        generalExplanation: [
            "A tabela de console e o Log_s pertencem à rota legada. Filtre a mensagem primeiro, depois agregue com count() e bin(TimeGenerated, 5m).",
            "Filtrar antes de agregar reduz custo e melhora precisão.",
            "Referências oficiais: https://learn.microsoft.com/azure/container-apps/log-monitoring e https://learn.microsoft.com/en-us/azure/azure-monitor/logs/get-started-queries"
        ],
        realWorld: [
            "Monitorar erros de aplicação por janela de tempo.",
            "Criar alertas sobre picos de ERROR."
        ]
    },
    {
        id: 15,
        title: "Detalhes de span para isolar latência",
        domain: "S2.1 | Trace distributed systems with OpenTelemetry SDKs",
        prompt: "Um trace mostra uma requisição lenta. Quais DOIS detalhes de span ajudam a isolar se a latência veio do worker ou do PostgreSQL?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Timing parent-child do span do worker", correct: true },
            { letter: "B", text: "A avaliação do curso na Udemy", correct: false },
            { letter: "C", text: "Duração e status do span de dependência do banco de dados", correct: true },
            { letter: "D", text: "A descrição de marketing da imagem de container", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. O span do worker mostra o tempo gasto naquele serviço e em suas operações filhas." },
            { correct: false, text: "Incorreta. Avaliação de curso não tem relação com diagnóstico de runtime." },
            { correct: true, text: "Correta. O span de dependência expõe o timing e o status da chamada ao banco." },
            { correct: false, text: "Incorreta. Texto de marketing não é telemetria." }
        ],
        glossary: [
            "Span: unidade de trabalho em um trace distribuído.",
            "Parent-child: relação hierárquica entre spans.",
            "Dependency span: span que representa uma chamada a dependência externa.",
            "Trace: conjunto de spans de uma operação fim a fim.",
            "Latência: tempo de resposta de uma operação."
        ],
        generalExplanation: [
            "Analise a hierarquia de spans e as durações de dependência para localizar o segmento lento de uma requisição distribuída.",
            "Spans de dependência evidenciam chamadas a banco e serviços externos.",
            "Referência oficial: Enable Azure Monitor OpenTelemetry — https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-enable"
        ],
        realWorld: [
            "Identificar se a lentidão está na aplicação ou no banco.",
            "Priorizar otimizações com base no segmento mais lento."
        ]
    },
    {
        id: 16,
        title: "service.instance.id para distinguir réplicas",
        domain: "S2.1 | Trace distributed systems with OpenTelemetry SDKs",
        prompt: "Cinco réplicas compartilham um mesmo service.name, mas operadores precisam distinguir a réplica emissora individual. Qual atributo de resource mapeia para Cloud Role Instance?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`http.request.method`", correct: false },
            { letter: "B", text: "`service.instance.id`", correct: true },
            { letter: "C", text: "`db.system`", correct: false },
            { letter: "D", text: "`service.namespace`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. O método HTTP descreve uma requisição." },
            { correct: true, text: "Correta. service.instance.id identifica a instância individual do serviço." },
            { correct: false, text: "Incorreta. db.system descreve a tecnologia de banco." },
            { correct: false, text: "Incorreta. Namespace agrupa serviços relacionados." }
        ],
        glossary: [
            "service.instance.id: atributo que identifica a instância do serviço.",
            "service.name: atributo que identifica o serviço lógico.",
            "Cloud Role Instance: campo do Application Insights para instância.",
            "Resource attribute: atributo que descreve a origem da telemetria.",
            "OpenTelemetry: padrão de instrumentação."
        ],
        generalExplanation: [
            "Mantenha o nome lógico do serviço estável enquanto atribui um service.instance.id distinto a cada instância de runtime.",
            "Isso permite separar telemetria por réplica.",
            "Referência oficial: Configure Azure Monitor OpenTelemetry — https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-configuration"
        ],
        realWorld: [
            "Distinguir réplicas em investigações de incidentes.",
            "Identificar instâncias com comportamento anômalo."
        ]
    },
    {
        id: 17,
        title: "Cloud role names para separar serviços",
        domain: "S2.1 | Trace distributed systems with OpenTelemetry SDKs",
        prompt: "Três serviços enviam telemetria para um único recurso do Application Insights e aparecem como um único componente. O que deve ser definido distintamente?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "A mesma senha de banco de dados", correct: false },
            { letter: "B", text: "A mesma tag do ACR", correct: false },
            { letter: "C", text: "Cloud role names", correct: true },
            { letter: "D", text: "O mesmo message id", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Credenciais não definem roles de telemetria." },
            { correct: false, text: "Incorreta. Tags de imagem não rotulam toda a telemetria de um serviço." },
            { correct: true, text: "Correta. Cloud role names separam serviços lógicos no Application Map e nas visualizações." },
            { correct: false, text: "Incorreta. Um message id identifica uma operação, não um serviço." }
        ],
        glossary: [
            "Cloud role name: campo que identifica o serviço lógico na telemetria.",
            "Application Map: visualização de dependências entre componentes.",
            "Application Insights: serviço de APM do Azure Monitor.",
            "Componente: unidade lógica no Application Map.",
            "Telemetria: dados de requisições, exceções e métricas."
        ],
        generalExplanation: [
            "Atribua uma identidade de serviço estável a cada componente que reporta a um recurso compartilhado do Application Insights.",
            "Cloud role names permitem separar visualizações por serviço.",
            "Referência oficial: Enable Azure Monitor OpenTelemetry — https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-enable"
        ],
        realWorld: [
            "Separar serviços no Application Map.",
            "Filtrar telemetria por serviço em dashboards."
        ]
    },
    {
        id: 18,
        title: "OTEL_SERVICE_NAME define service.name",
        domain: "S2.1 | Trace distributed systems with OpenTelemetry SDKs",
        prompt: "Qual variável de ambiente define diretamente o atributo de resource service.name do OpenTelemetry?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`AZURE_COSMOS_CONSISTENCY`", correct: false },
            { letter: "B", text: "`WEBSITES_PORT`", correct: false },
            { letter: "C", text: "`KEDA_COOLDOWN_PERIOD`", correct: false },
            { letter: "D", text: "`OTEL_SERVICE_NAME`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Não é a variável padrão do OpenTelemetry." },
            { correct: false, text: "Incorreta. WEBSITES_PORT trata de rede de container customizado no App Service." },
            { correct: false, text: "Incorreta. Cooldown do KEDA controla scaling." },
            { correct: true, text: "Correta. OTEL_SERVICE_NAME define service.name." }
        ],
        glossary: [
            "OTEL_SERVICE_NAME: variável padrão que define service.name.",
            "service.name: atributo de resource que identifica o serviço.",
            "Resource attribute: atributo que descreve a origem da telemetria.",
            "OpenTelemetry: padrão aberto de instrumentação.",
            "Env var: variável de ambiente."
        ],
        generalExplanation: [
            "Use variáveis padrão de resource do OpenTelemetry para manter a identidade do serviço portável entre instrumentações.",
            "OTEL_SERVICE_NAME é reconhecida pela distribuição do Azure Monitor.",
            "Referência oficial: Configure Azure Monitor OpenTelemetry — https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-configuration"
        ],
        realWorld: [
            "Padronizar nomes de serviço entre ambientes.",
            "Evitar hardcode de service.name no código."
        ]
    },
    {
        id: 19,
        title: "DefaultAzureCredential para dev e produção",
        domain: "S1.1 | Secure Key Vault secrets, including rotation and retrieval",
        prompt: "Desenvolvedores autenticam localmente com Azure CLI, enquanto a app de produção usa managed identity. Qual credencial Python suporta o mesmo caminho de código?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "AnonymousCredential", correct: false },
            { letter: "B", text: "DefaultAzureCredential", correct: true },
            { letter: "C", text: "Um token de sessão do Cosmos DB", correct: false },
            { letter: "D", text: "Uma chave de acesso ao vault hard-coded", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. O Key Vault não permite recuperação anônima de segredos." },
            { correct: true, text: "Correta. DefaultAzureCredential seleciona credenciais apropriadas de desenvolvedor ou hospedadas." },
            { correct: false, text: "Incorreta. Tokens do Cosmos não autenticam no Key Vault." },
            { correct: false, text: "Incorreta. Segredos hard-coded enfraquecem a segurança e são desnecessários." }
        ],
        glossary: [
            "DefaultAzureCredential: credencial que tenta múltiplos métodos de autenticação.",
            "Managed identity: identidade gerenciada pelo Azure.",
            "Azure CLI: ferramenta de linha de comando do Azure.",
            "AnonymousCredential: credencial sem autenticação.",
            "Key Vault: serviço de segredos do Azure."
        ],
        generalExplanation: [
            "DefaultAzureCredential suporta credenciais de desenvolvimento local e managed identity no Azure.",
            "Isso permite o mesmo código em diferentes ambientes.",
            "Referência oficial: Azure Key Vault secrets Python quickstart — https://learn.microsoft.com/en-us/azure/key-vault/secrets/quick-create-python"
        ],
        realWorld: [
            "Desenvolver localmente com Azure CLI e implantar com managed identity.",
            "Eliminar segredos de autenticação do código."
        ]
    },
    {
        id: 20,
        title: "get_configuration_setting para ler key",
        domain: "S1.2 | Store and retrieve application configuration with Azure App Configuration",
        prompt: "Qual método recupera a key de configuração Retrieval:TopK?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`get_secret('Retrieval:TopK')`", correct: false },
            { letter: "B", text: "`get_configuration_setting(key='Retrieval:TopK')`", correct: true },
            { letter: "C", text: "`complete_message('Retrieval:TopK')`", correct: false },
            { letter: "D", text: "`read_item(id='Retrieval:TopK')`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. get_secret é uma operação do Key Vault." },
            { correct: true, text: "Correta. get_configuration_setting lê uma key do App Configuration." },
            { correct: false, text: "Incorreta. complete_message faz settle de mensagens do Service Bus." },
            { correct: false, text: "Incorreta. read_item é uma operação do Cosmos DB." }
        ],
        glossary: [
            "get_configuration_setting: método que lê uma key do App Configuration.",
            "App Configuration: serviço de configuração centralizada do Azure.",
            "Key: identificador de uma configuração.",
            "Label: variante de uma key no App Configuration.",
            "get_secret: operação do Key Vault."
        ],
        generalExplanation: [
            "Recupere valores do App Configuration por key, opcionalmente selecionando um label apropriado.",
            "Labels permitem variantes por ambiente.",
            "Referência oficial: Azure App Configuration Python quickstart — https://learn.microsoft.com/en-us/azure/azure-app-configuration/quickstart-python"
        ],
        realWorld: [
            "Ler configurações sem redeploy.",
            "Selecionar valores por ambiente via label."
        ]
    },
    {
        id: 21,
        title: "Key Vault Secrets User como least-privilege",
        domain: "S1.1 | Secure Key Vault secrets, including rotation and retrieval",
        prompt: "Uma managed identity precisa apenas ler valores de segredo em runtime. Qual role data-plane embutida é a escolha de menor privilégio?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Key Vault Secrets Officer", correct: false },
            { letter: "B", text: "Key Vault Secrets User", correct: true },
            { letter: "C", text: "Contributor no escopo da subscription", correct: false },
            { letter: "D", text: "Owner", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Secrets Officer gerencia o ciclo de vida do segredo e é mais amplo." },
            { correct: true, text: "Correta. Key Vault Secrets User concede acesso de leitura a valores de segredo." },
            { correct: false, text: "Incorreta. Contributor na subscription concede amplo acesso de gestão." },
            { correct: false, text: "Incorreta. Owner inclui gestão de controle de acesso." }
        ],
        glossary: [
            "Key Vault Secrets User: role que permite ler valores de segredo.",
            "Key Vault Secrets Officer: role que gerencia o ciclo de vida de segredos.",
            "Least-privilege: princípio de conceder o mínimo necessário.",
            "Data-plane: plano de acesso a dados.",
            "Managed identity: identidade gerenciada pelo Azure."
        ],
        generalExplanation: [
            "Atribua a role data-plane mais restrita do Key Vault que satisfaça as operações de segredo da aplicação.",
            "Evite roles amplas como Contributor ou Owner para acesso a segredos.",
            "Referência oficial: Azure Key Vault secrets Python quickstart — https://learn.microsoft.com/en-us/azure/key-vault/secrets/quick-create-python"
        ],
        realWorld: [
            "Aplicar least-privilege a identidades de aplicação.",
            "Reduzir superfície de risco em caso de comprometimento."
        ]
    },
    {
        id: 22,
        title: "Tabelas system vs console no destino legado",
        domain: "S2.2 | Write KQL queries to analyze logs and metrics",
        prompt: "Um workspace ainda usa o destino legado de Log Analytics do Container Apps. Suas tabelas incluem ContainerAppConsoleLogs_CL e ContainerAppSystemLogs_CL. Quais DUAS afirmações descrevem o que consultar?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Usar ContainerAppSystemLogs_CL para statements SQL emitidos dentro da aplicação", correct: false },
            { letter: "B", text: "Usar ContainerAppConsoleLogs_CL para o histórico de manifest de imagem do container registry", correct: false },
            { letter: "C", text: "Usar ContainerAppSystemLogs_CL para inspecionar eventos de plataforma e revisão", correct: true },
            { letter: "D", text: "Usar ContainerAppConsoleLogs_CL para inspecionar stdout e stderr emitidos pelos containers da app", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Logs de sistema do Container Apps reportam atividade da plataforma; telemetria de banco da aplicação exige logging ou fonte de diagnóstico própria." },
            { correct: false, text: "Incorreta. Histórico de manifest de imagem do registry não vem do stdout e stderr dos containers." },
            { correct: true, text: "Correta. Logs de sistema são a camada certa para eventos de ambiente ou plataforma, como provisionamento de revisão." },
            { correct: true, text: "Correta. Logs de console são a camada certa para saída dos containers da aplicação." }
        ],
        glossary: [
            "ContainerAppConsoleLogs_CL: tabela legada de stdout/stderr dos containers.",
            "ContainerAppSystemLogs_CL: tabela legada de eventos de plataforma.",
            "stdout/stderr: fluxos de saída padrão e erro.",
            "Revisão: versão imutável de um Container App.",
            "Log Analytics: serviço de logs do Azure Monitor."
        ],
        generalExplanation: [
            "O destino legado usa tabelas customizadas terminadas em _CL. Escolha a tabela de sistema ou console conforme a origem do evento.",
            "Referências oficiais: https://learn.microsoft.com/azure/container-apps/log-monitoring e https://learn.microsoft.com/azure/container-apps/migrate-logs-azure-monitor?pivots=azure-portal"
        ],
        realWorld: [
            "Distinguir falhas de plataforma de erros de aplicação.",
            "Direcionar investigações para a tabela correta."
        ]
    },
    {
        id: 23,
        title: "Top 5 mensagens por frequência na tabela resource-specific",
        domain: "S2.2 | Write KQL queries to analyze logs and metrics",
        prompt: "Após migrar o logging do Container Apps para a rota do Azure Monitor, um workspace tem a tabela resource-specific ContainerAppConsoleLogs. Qual query retorna as cinco mensagens de console exatas mais frequentes da última hora, para esse schema de tabela?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`ContainerAppConsoleLogs | summarize Occurrences=count() by Log | top 5 by Occurrences desc`", correct: false },
            { letter: "B", text: "`ContainerAppConsoleLogs | where TimeGenerated > ago(1h) | summarize Occurrences=count() by Log_s | top 5 by Occurrences desc`", correct: false },
            { letter: "C", text: "`ContainerAppConsoleLogs | where TimeGenerated > ago(1h) | top 5 by TimeGenerated desc`", correct: false },
            { letter: "D", text: "`ContainerAppConsoleLogs | where TimeGenerated > ago(1h) | summarize Occurrences=count() by Log | top 5 by Occurrences desc`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Conta valores de mensagem no período selecionado mas não aplica a janela de uma hora na query." },
            { correct: false, text: "Incorreta. Log_s é o campo de mensagem da tabela customizada legada; a tabela resource-specific nomeada usa Log." },
            { correct: false, text: "Incorreta. Retorna linhas recentes, não os valores de mensagem mais frequentes." },
            { correct: true, text: "Correta. Filtrar antes de agrupar limita as observações à hora pedida. Agrupar por Log e ranquear as contagens obtém os valores mais frequentes." }
        ],
        glossary: [
            "ContainerAppConsoleLogs: tabela resource-specific de logs de console.",
            "Log: campo de mensagem na tabela resource-specific.",
            "Log_s: campo de mensagem na tabela customizada legada.",
            "ago(1h): função KQL que representa uma hora atrás.",
            "top: operador que retorna os N primeiros por ordenação."
        ],
        generalExplanation: [
            "Para ContainerAppConsoleLogs resource-specific, use Log. Filtre a janela de tempo antes de agrupar, depois ranqueie pela contagem agregada.",
            "Referências oficiais: https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/containerappconsolelogs e https://learn.microsoft.com/azure/container-apps/migrate-logs-azure-monitor?pivots=azure-portal"
        ],
        realWorld: [
            "Identificar mensagens de erro mais recorrentes.",
            "Priorizar correções pelas mensagens mais frequentes."
        ]
    },
    {
        id: 24,
        title: "Derivação de cloud role name",
        domain: "S2.1 | Trace distributed systems with OpenTelemetry SDKs",
        prompt: "Um serviço define service.namespace=commerce e service.name=recommender. Qual cloud role name é derivado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "O nome do repositório no ACR", correct: false },
            { letter: "B", text: "recommender.commerce.instance", correct: false },
            { letter: "C", text: "commerce.recommender", correct: true },
            { letter: "D", text: "Apenas commerce", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Metadados de registry não têm relação." },
            { correct: false, text: "Incorreta. O instance id é separado da role lógica." },
            { correct: true, text: "Correta. O Azure Monitor combina service.namespace e service.name para o role name." },
            { correct: false, text: "Incorreta. O nome do serviço permanece parte da role." }
        ],
        glossary: [
            "service.namespace: atributo que agrupa serviços relacionados.",
            "service.name: atributo que identifica o serviço.",
            "Cloud role name: nome lógico derivado para a telemetria.",
            "Resource attribute: atributo que descreve a origem da telemetria.",
            "OpenTelemetry: padrão de instrumentação."
        ],
        generalExplanation: [
            "Use namespace e service name para criar nomes de componente lógico consistentes.",
            "O Azure Monitor deriva o role name combinando os dois atributos.",
            "Referência oficial: Configure Azure Monitor OpenTelemetry — https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-configuration"
        ],
        realWorld: [
            "Padronizar nomes de serviço em ambientes com múltiplos times.",
            "Facilitar filtros por domínio de negócio."
        ]
    },
    {
        id: 25,
        title: "Refresh respeita o intervalo configurado",
        domain: "S1.2 | Store and retrieve application configuration with Azure App Configuration",
        prompt: "Um provider Python monitora uma sentinel com intervalo de refresh de 30 segundos. Uma requisição chama refresh cinco segundos após a checagem anterior. O que o provider normalmente deve fazer?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Criar uma revisão do Container Apps", correct: false },
            { letter: "B", text: "Excluir todas as configurações", correct: false },
            { letter: "C", text: "Retornar a configuração em cache sem contatar o store novamente ainda", correct: true },
            { letter: "D", text: "Alterar o schema do PostgreSQL", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Refresh do provider de configuração não faz deploy de revisão." },
            { correct: false, text: "Incorreta. Refresh não exclui configurações." },
            { correct: true, text: "Correta. O intervalo de refresh limita a frequência de checagem e usa valores em cache entre checagens." },
            { correct: false, text: "Incorreta. Schema de banco não tem relação." }
        ],
        glossary: [
            "Refresh interval: intervalo mínimo entre checagens de mudança.",
            "Sentinel key: key monitorada que dispara refresh.",
            "Cache: armazenamento temporário de valores.",
            "App Configuration: serviço de configuração centralizada do Azure.",
            "Provider: biblioteca que integra a app ao store de configuração."
        ],
        generalExplanation: [
            "Configuração dinâmica combina valores em cache com checagens controladas de refresh em vez de chamar o store a cada requisição.",
            "O intervalo de refresh limita chamadas ao store.",
            "Referência oficial: Use dynamic configuration in Python — https://learn.microsoft.com/en-us/azure/azure-app-configuration/enable-dynamic-configuration-python"
        ],
        realWorld: [
            "Reduzir carga no App Configuration com refresh controlado.",
            "Evitar latência por consultas frequentes ao store."
        ]
    },
    {
        id: 26,
        title: "Rotação incompleta gera valor rejeitado",
        domain: "S1.1 | Secure Key Vault secrets, including rotation and retrieval",
        prompt: "Uma função de rotação cria uma nova versão no Key Vault mas não altera a senha aceita pelo banco downstream. Qual é a consequência?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Clients podem recuperar um novo valor que o banco rejeita", correct: true },
            { letter: "B", text: "A versão antiga é imediatamente destruída", correct: false },
            { letter: "C", text: "O Key Vault atualiza automaticamente todo banco", correct: false },
            { letter: "D", text: "O banco passa a usar managed identity automaticamente", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. O store de segredos e a credencial downstream devem ser atualizados como um fluxo coordenado." },
            { correct: false, text: "Incorreta. Criar uma nova versão mantém versões anteriores." },
            { correct: false, text: "Incorreta. O Key Vault não reescreve sistemas externos arbitrariamente." },
            { correct: false, text: "Incorreta. Rotação não altera automaticamente o mecanismo de autenticação." }
        ],
        glossary: [
            "Rotação: substituição coordenada de credenciais.",
            "Downstream: sistema que consome a credencial.",
            "Secret version: versão imutável de um segredo.",
            "Managed identity: identidade gerenciada pelo Azure.",
            "Key Vault: serviço de segredos do Azure."
        ],
        generalExplanation: [
            "Uma rotação completa atualiza a credencial no serviço de destino e então disponibiliza a versão correspondente no Key Vault.",
            "Rotações parciais causam falhas de autenticação.",
            "Referência oficial: Automate secret rotation in Key Vault — https://learn.microsoft.com/en-us/azure/key-vault/secrets/tutorial-rotation"
        ],
        realWorld: [
            "Coordenar rotação entre Key Vault e banco de dados.",
            "Evitar indisponibilidade por rotação parcial."
        ]
    },
    {
        id: 27,
        title: "set_configuration_setting cria ou substitui",
        domain: "S1.2 | Store and retrieve application configuration with Azure App Configuration",
        prompt: "Um deploy deve criar uma key de configuração quando ausente e substituí-la quando presente. Qual operação é apropriada?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`get_configuration_setting`", correct: false },
            { letter: "B", text: "`set_configuration_setting`", correct: true },
            { letter: "C", text: "Apenas `add_configuration_setting`", correct: false },
            { letter: "D", text: "Apenas `lock_configuration_setting`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. get é somente leitura." },
            { correct: true, text: "Correta. set_configuration_setting cria ou substitui a configuração." },
            { correct: false, text: "Incorreta. add levanta conflito quando a key já existe." },
            { correct: false, text: "Incorreta. Lock não cria nem atualiza o valor." }
        ],
        glossary: [
            "set_configuration_setting: método que cria ou substitui uma key.",
            "add_configuration_setting: método que falha se a key já existe.",
            "lock_configuration_setting: método que bloqueia alterações.",
            "App Configuration: serviço de configuração centralizada do Azure.",
            "Key: identificador de uma configuração."
        ],
        generalExplanation: [
            "Use set para atualizações repetíveis de deploy; use add quando uma key existente deve ser tratada como erro.",
            "Isso evita falhas em pipelines idempotentes.",
            "Referência oficial: Azure App Configuration Python quickstart — https://learn.microsoft.com/en-us/azure/azure-app-configuration/quickstart-python"
        ],
        realWorld: [
            "Pipeline idempotente que cria ou atualiza configurações.",
            "Detectar conflitos com add em cenários controlados."
        ]
    },
    {
        id: 28,
        title: "Separar configuração comum de segredo",
        domain: "S1.2 | Store and retrieve application configuration with Azure App Configuration",
        prompt: "Um serviço precisa de um endpoint não secreto, um limiar de feature e uma chave de assinatura privada. Onde eles devem ser armazenados?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Endpoint e limiar no App Configuration; chave de assinatura no Key Vault", correct: true },
            { letter: "B", text: "Todos os valores em reason de dead-letter do Service Bus", correct: false },
            { letter: "C", text: "Chave de assinatura em uma tag do ACR", correct: false },
            { letter: "D", text: "Todos os valores em stdout", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. O App Configuration centraliza configurações comuns enquanto o Key Vault protege segredos." },
            { correct: false, text: "Incorreta. Metadados de DLQ não são store de configuração." },
            { correct: false, text: "Incorreta. Tags são metadados visíveis." },
            { correct: false, text: "Incorreta. Logs não são armazenamento de configuração." }
        ],
        glossary: [
            "App Configuration: serviço de configuração centralizada do Azure.",
            "Key Vault: serviço de segredos do Azure.",
            "Feature threshold: limiar de uma feature.",
            "Signing key: chave usada para assinar dados.",
            "Dead-letter reason: metadado de motivo em mensagens não processáveis."
        ],
        generalExplanation: [
            "Separe configuração não secreta de material secreto protegido, vinculando-os por referências suportadas quando útil.",
            "O App Configuration pode referenciar segredos do Key Vault.",
            "Referência oficial: Azure App Configuration Python quickstart — https://learn.microsoft.com/en-us/azure/azure-app-configuration/quickstart-python"
        ],
        realWorld: [
            "Centralizar configurações comuns sem expor segredos.",
            "Aplicar políticas de acesso distintas por tipo de dado."
        ]
    },
    {
        id: 29,
        title: "Labels para diferenciar ambientes",
        domain: "S1.2 | Store and retrieve application configuration with Azure App Configuration",
        prompt: "A mesma key deve ter valores diferentes para produção e staging. Qual recurso do App Configuration deve distingui-los?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Labels", correct: true },
            { letter: "B", text: "Apenas versões de segredo", correct: false },
            { letter: "C", text: "Tags do ACR", correct: false },
            { letter: "D", text: "Locks do Service Bus", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Labels permitem múltiplos key-values sob a mesma key para ambientes ou variantes diferentes." },
            { correct: false, text: "Incorreta. Versões de segredo são um conceito do Key Vault e não labels de ambiente." },
            { correct: false, text: "Incorreta. Tags de container identificam imagens." },
            { correct: false, text: "Incorreta. Locks de mensagem controlam processamento." }
        ],
        glossary: [
            "Label: variante de uma key no App Configuration.",
            "Key: identificador de uma configuração.",
            "Staging: ambiente de pré-produção.",
            "Key Vault secret version: versão de um segredo.",
            "ACR tag: metadado de imagem de container."
        ],
        generalExplanation: [
            "Use labels para selecionar valores específicos de ambiente ou release sem mudar o nome lógico da key.",
            "Isso evita duplicar keys por ambiente.",
            "Referência oficial: Azure App Configuration Python quickstart — https://learn.microsoft.com/en-us/azure/azure-app-configuration/quickstart-python"
        ],
        realWorld: [
            "Gerenciar configurações por ambiente com um único store.",
            "Facilitar promoção de configurações entre ambientes."
        ]
    },
    {
        id: 30,
        title: "project para selecionar colunas de saída",
        domain: "S2.2 | Write KQL queries to analyze logs and metrics",
        prompt: "Um resultado deve conter apenas TimeGenerated, RevisionName_s e Log_s. Qual operador é o mais direto?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`project`", correct: true },
            { letter: "B", text: "`summarize`", correct: false },
            { letter: "C", text: "`union`", correct: false },
            { letter: "D", text: "`mv-expand`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. project seleciona e ordena as colunas de saída." },
            { correct: false, text: "Incorreta. summarize agrega linhas." },
            { correct: false, text: "Incorreta. union combina tabelas de entrada." },
            { correct: false, text: "Incorreta. mv-expand expande valores dinâmicos." }
        ],
        glossary: [
            "project: operador KQL que seleciona ou calcula colunas.",
            "summarize: operador de agregação.",
            "union: operador que combina tabelas.",
            "mv-expand: operador que expande valores dinâmicos.",
            "KQL: Kusto Query Language."
        ],
        generalExplanation: [
            "Use project para moldar a saída da query para troubleshooting ou visualização downstream.",
            "Reduzir colunas melhora legibilidade e desempenho.",
            "Referência oficial: Get started with Azure Monitor log queries — https://learn.microsoft.com/en-us/azure/azure-monitor/logs/get-started-queries"
        ],
        realWorld: [
            "Formatar resultados para dashboards.",
            "Reduzir volume de dados retornados em consultas."
        ]
    }
];