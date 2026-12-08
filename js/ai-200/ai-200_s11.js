const originalQuestions = [
    {
        id: 1,
        title: "Application settings do Function App viram variáveis de ambiente",
        domain: "M2.2 | Configure and deploy Azure Function Apps",
        prompt: "Um Function App em Python lê `FEATURE_API_ENDPOINT` por meio de `os.environ`. Onde o valor de produção deve ser definido?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "No delivery count do Service Bus", correct: false },
            { letter: "B", text: "Nas application settings do Function App", correct: true },
            { letter: "C", text: "No operador vetorial do PostgreSQL", correct: false },
            { letter: "D", text: "No digest do manifest do ACR", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Delivery count descreve tentativas de entrega de mensagens." },
            { correct: true, text: "Correta. As settings do Function App são expostas ao Python como variáveis de ambiente." },
            { correct: false, text: "Incorreta. Um operador vetorial seleciona uma métrica de distância." },
            { correct: false, text: "Incorreta. Um digest identifica o conteúdo da imagem." }
        ],
        glossary: [
            "Function App: unidade de hospedagem de funções no Azure Functions.",
            "Application setting: par chave-valor exposto como variável de ambiente.",
            "os.environ: dicionário Python de variáveis de ambiente do processo.",
            "Delivery count: contador de tentativas de entrega de uma mensagem.",
            "Digest: hash imutável que identifica uma imagem de container."
        ],
        generalExplanation: [
            "No Azure Functions, application settings são expostas ao runtime Python como variáveis de ambiente.",
            "Portanto, `FEATURE_API_ENDPOINT` deve ser definido nas settings do Function App para ser lido via `os.environ`.",
            "Referência oficial: Azure Functions Python developer guide — https://learn.microsoft.com/en-us/azure/azure-functions/functions-reference-python (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Separe settings por ambiente usando deployment slots e configurações específicas.",
            "Use Key Vault references para valores sensíveis injetados como variáveis de ambiente."
        ]
    },
    {
        id: 2,
        title: "set_configuration_setting cria ou substitui",
        domain: "S1.2 | Store and retrieve application configuration with Azu",
        prompt: "Um deploy grava repetidamente a mesma chave de configuração e deve criá-la quando ausente ou atualizá-la quando presente. Qual operação evita o conflito de add-only?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`set_configuration_setting`", correct: true },
            { letter: "B", text: "Apenas `get_configuration_setting`", correct: false },
            { letter: "C", text: "Apenas `add_configuration_setting`", correct: false },
            { letter: "D", text: "`delete_configuration_setting` primeiro em cada execução", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. `set_configuration_setting` cria ou substitui a setting." },
            { correct: false, text: "Incorreta. Uma operação de get não grava." },
            { correct: false, text: "Incorreta. `add_configuration_setting` gera erro quando a chave já existe." },
            { correct: false, text: "Incorreta. Delete incondicional cria uma lacuna desnecessária." }
        ],
        glossary: [
            "set_configuration_setting: operação upsert do App Configuration.",
            "add_configuration_setting: operação que falha se a chave já existir.",
            "get_configuration_setting: operação de leitura de uma setting.",
            "Upsert: criar se ausente, atualizar se presente.",
            "App Configuration: serviço de configuração centralizada da Azure."
        ],
        generalExplanation: [
            "O método `set_configuration_setting` implementa semântica de upsert no App Configuration.",
            "Ele cria a chave quando ausente e a substitui quando já existe, evitando conflitos de add-only.",
            "Referência oficial: Azure App Configuration Python quickstart — https://learn.microsoft.com/en-us/azure/azure-app-configuration/quickstart-python (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use `set_configuration_setting` em pipelines idempotentes de configuração.",
            "Evite `add_configuration_setting` em reexecuções para não falhar em chaves existentes."
        ]
    },
    {
        id: 3,
        title: "Nunca registrar valores de segredos em logs",
        domain: "S1.1 | Secure Key Vault secrets, including rotation and retr",
        prompt: "Uma instrução de diagnóstico registra o objeto completo retornado por `get_secret` em cada requisição. O que a equipe deve mudar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Mover a mesma instrução de log para `ContainerAppSystemLogs_CL`", correct: false },
            { letter: "B", text: "Codificar o segredo na tag da imagem", correct: false },
            { letter: "C", text: "Remover o log do valor do segredo e registrar apenas metadados operacionais não sensíveis", correct: true },
            { letter: "D", text: "Aumentar os retries do Event Grid", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Trocar a tabela de log não remove a exposição." },
            { correct: false, text: "Incorreta. Tags de imagem são metadados visíveis." },
            { correct: true, text: "Correta. Valores de segredos recuperados não devem ser escritos em logs." },
            { correct: false, text: "Incorreta. Configurações de retry não protegem credenciais." }
        ],
        glossary: [
            "get_secret: operação do SecretClient que retorna o valor do segredo.",
            "Log de diagnóstico: registro de eventos e telemetria.",
            "Redaction: mascaramento de dados sensíveis.",
            "Metadado operacional: dado não sensível sobre a operação.",
            "Exposição: vazamento de informação sensível."
        ],
        generalExplanation: [
            "Valores retornados por `get_secret` são sensíveis e nunca devem ser registrados em logs.",
            "Registre apenas metadados operacionais, como nome do segredo, versão e status, sem o valor.",
            "Referência oficial: Azure Key Vault secrets Python quickstart — https://learn.microsoft.com/en-us/azure/key-vault/secrets/quick-create-python (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Configure redaction automática no logger para campos sensíveis.",
            "Revise logs periodicamente em busca de vazamentos de credenciais."
        ]
    },
    {
        id: 4,
        title: "allkeys-lru permite evicção de chaves sem TTL",
        domain: "D3.1 | Implement Azure Managed Redis caching, expiration, an",
        prompt: "Um cache do Azure Managed Redis usa `volatile-lru`, mas muitas chaves que consomem memória não têm expiração e nunca são evictadas. Qual mudança permite que qualquer chave seja considerada para evicção LRU?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Desabilitar todas as expirações", correct: false },
            { letter: "B", text: "Usar `allkeys-lru`", correct: true },
            { letter: "C", text: "Usar `volatile-lru` novamente", correct: false },
            { letter: "D", text: "Habilitar duplicate detection no Service Bus", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Remover TTLs piora a restrição atual do `volatile-lru`." },
            { correct: true, text: "Correta. `allkeys-lru` pode evictar chaves menos recentemente usadas, com ou sem TTL." },
            { correct: false, text: "Incorreta. `volatile-lru` considera apenas chaves com expiração." },
            { correct: false, text: "Incorreta. Settings de mensageria não afetam a memória do Redis." }
        ],
        glossary: [
            "volatile-lru: política que evicta apenas chaves com TTL, por LRU.",
            "allkeys-lru: política que evicta qualquer chave, por LRU.",
            "Eviction: remoção de chaves para liberar memória.",
            "LRU: least recently used.",
            "TTL: time-to-live de uma chave."
        ],
        generalExplanation: [
            "A política `volatile-lru` só considera chaves com expiração para evicção.",
            "Para permitir evicção de qualquer chave por LRU, use `allkeys-lru`.",
            "Referência oficial: Azure Managed Redis memory management — https://learn.microsoft.com/en-us/azure/redis/best-practices-memory-management (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use `allkeys-lru` em caches puros onde todas as chaves podem ser descartadas.",
            "Monitore `evicted_keys` para ajustar a política de memória."
        ]
    },
    {
        id: 5,
        title: "Busca exata sem índice ANN para recall perfeito",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RA",
        prompt: "Uma tabela pequena precisa de busca vetorial com recall perfeito e a latência de consulta é aceitável. Qual é o design mais simples?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Definir `probes` do IVFFlat para zero", correct: false },
            { letter: "B", text: "Criar HNSW e assumir recall perfeito", correct: false },
            { letter: "C", text: "Executar busca exata sem índice aproximado", correct: true },
            { letter: "D", text: "Armazenar vetores apenas no App Configuration", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. `probes` zero não atende ao requisito de busca." },
            { correct: false, text: "Incorreta. HNSW é aproximado e não promete recall perfeito." },
            { correct: true, text: "Correta. Sem índice ANN, o pgvector realiza busca exata com recall perfeito a custo maior." },
            { correct: false, text: "Incorreta. O App Configuration não é um banco vetorial." }
        ],
        glossary: [
            "ANN: approximate nearest neighbor.",
            "Recall perfeito: recuperação de todos os vizinhos relevantes.",
            "Busca exata: comparação com todos os vetores.",
            "IVFFlat: índice ANN com listas invertidas.",
            "HNSW: índice ANN baseado em grafos."
        ],
        generalExplanation: [
            "Sem um índice ANN, o pgvector executa busca exata comparando o vetor de consulta com todos os vetores.",
            "Isso garante recall perfeito ao custo de maior tempo de consulta.",
            "Referência oficial: Optimize pgvector performance — https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-optimize-performance-pgvector (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use busca exata em tabelas pequenas onde exatidão é obrigatória.",
            "Migre para índice ANN quando o volume crescer e a latência importar."
        ]
    },
    {
        id: 6,
        title: "Tag imutável única para rollback preciso",
        domain: "C1.1 | Build, store, version, and manage container images by",
        prompt: "A Aster Vale faz deploy de um container de scoring de fraude várias vezes por dia. Rollbacks precisam identificar a imagem exata que foi implantada. Qual abordagem de tagging melhor apoia esse requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Remover todas as tags imediatamente após o deploy", correct: false },
            { letter: "B", text: "Usar apenas o nome do repositório sem tag", correct: false },
            { letter: "C", text: "Usar uma tag imutável única, como o SHA do commit, para cada release", correct: true },
            { letter: "D", text: "Reutilizar a tag `latest` em cada release", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Remover tags prejudica a rastreabilidade e pode deixar manifests sem tag." },
            { correct: false, text: "Incorreta. Uma tag omitida convencionalmente resolve para `latest` e não é única." },
            { correct: true, text: "Correta. Uma tag única preserva o mapeamento inequívoco entre deploy e imagem." },
            { correct: false, text: "Incorreta. Uma tag reutilizada pode apontar para outra imagem depois." }
        ],
        glossary: [
            "Tag imutável: rótulo que não é sobrescrito.",
            "SHA do commit: hash que identifica um commit de código.",
            "Rollback: retorno a uma versão anterior.",
            "Manifest: descrição do conteúdo de uma imagem.",
            "latest: tag convencional que aponta para a imagem mais recente."
        ],
        generalExplanation: [
            "Tags únicas e imutáveis, como o SHA do commit, garantem que um deploy possa ser rastreado até a imagem exata.",
            "Isso viabiliza rollback confiável e auditoria.",
            "Referência oficial: Recommendations for tagging and versioning container images — https://learn.microsoft.com/en-us/azure/container-registry/container-registry-image-tag-version (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use o SHA do commit ou SemVer como tag única por release.",
            "Evite `latest` em produção para não perder rastreabilidade."
        ]
    },
    {
        id: 7,
        title: "DefaultAzureCredential unifica ambientes",
        domain: "S1.1 | Secure Key Vault secrets, including rotation and retr",
        prompt: "Desenvolvedores autenticam localmente com Azure CLI, enquanto o app hospedado usa managed identity. Qual classe de credencial permite um único caminho de código Python para ambos?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`AnonymousCredential`", correct: false },
            { letter: "B", text: "Um client secret hardcoded", correct: false },
            { letter: "C", text: "`CosmosSessionCredential`", correct: false },
            { letter: "D", text: "`DefaultAzureCredential`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. O Key Vault não permite recuperação anônima de segredos." },
            { correct: false, text: "Incorreta. Um segredo hardcoded viola o requisito." },
            { correct: false, text: "Incorreta. Um token de sessão do Cosmos não tem relação." },
            { correct: true, text: "Correta. `DefaultAzureCredential` usa credenciais de desenvolvedor localmente e managed identity na Azure." }
        ],
        glossary: [
            "DefaultAzureCredential: cadeia de credenciais do SDK.",
            "Managed identity: identidade gerenciada pelo Entra ID.",
            "Azure CLI: ferramenta de linha de comando da Azure.",
            "AnonymousCredential: credencial sem autenticação.",
            "Client secret: segredo de app registration."
        ],
        generalExplanation: [
            "`DefaultAzureCredential` tenta credenciais de desenvolvedor e, em seguida, identidades hospedadas.",
            "Isso permite um único caminho de código funcionar localmente e na Azure.",
            "Referência oficial: Azure Key Vault secrets Python quickstart — https://learn.microsoft.com/en-us/azure/key-vault/secrets/quick-create-python (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Atribua a role Key Vault Secrets User à managed identity do app.",
            "Evite segredos hardcoded usando DefaultAzureCredential em pipelines."
        ]
    },
    {
        id: 8,
        title: "Segredos não devem aparecer no texto de comandos de ACR Tasks",
        domain: "C1.2 | Build and run images by using Azure Container Registr",
        prompt: "Uma task do ACR chama um comando que inclui uma API key diretamente no texto do comando. Por que esse design deve ser alterado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Comandos e informações de URI da task podem aparecer em logs", correct: true },
            { letter: "B", text: "Uma task sempre converte API keys em tags de imagem", correct: false },
            { letter: "C", text: "ACR Tasks não conseguem executar comandos", correct: false },
            { letter: "D", text: "O ACR criptografa imagens apenas quando nenhuma key é fornecida", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Logs de task podem expor detalhes do comando, então segredos não devem ser embutidos no texto do comando." },
            { correct: false, text: "Incorreta. Tasks não transformam credenciais em tags." },
            { correct: false, text: "Incorreta. Multi-step tasks podem executar comandos em containers." },
            { correct: false, text: "Incorreta. O comportamento de criptografia do registry não tem relação com esse problema." }
        ],
        glossary: [
            "ACR Task: tarefa automatizada do Azure Container Registry.",
            "API key: credencial de acesso a uma API.",
            "Log de task: registro da execução de uma tarefa.",
            "Multi-step task: tarefa com várias etapas em YAML.",
            "URI: identificador de recurso."
        ],
        generalExplanation: [
            "Os logs de uma task do ACR podem registrar o texto do comando e URIs.",
            "Embutir segredos no texto do comando expõe a credencial; use referências seguras a segredos.",
            "Referência oficial: ACR Tasks overview — https://learn.microsoft.com/en-us/azure/container-registry/container-registry-tasks-overview (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Passe segredos via variáveis de ambiente protegidas ou Key Vault.",
            "Revise logs de tasks para detectar vazamentos de credenciais."
        ]
    },
    {
        id: 9,
        title: "Fila amortiza picos e faz load leveling",
        domain: "M1.1 | Queue and process back-end operations with Azure Serv",
        prompt: "O tráfego chega em picos acentuados, mas os workers devem processar a uma taxa constante. Por que colocar uma fila do Service Bus entre a API e os workers?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "A fila atribui traffic weights do Container Apps", correct: false },
            { letter: "B", text: "A fila altera as dimensões vetoriais do Cosmos DB", correct: false },
            { letter: "C", text: "A fila amortiza o pico e os workers a drenam na capacidade deles", correct: true },
            { letter: "D", text: "A fila torna toda consulta ao banco exata", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Traffic weights de HTTP são um recurso do Container Apps." },
            { correct: false, text: "Incorreta. Dimensões vetoriais são política do container." },
            { correct: true, text: "Correta. Uma fila suaviza picos do produtor e possibilita load leveling." },
            { correct: false, text: "Incorreta. A exatidão de resultados do banco não tem relação." }
        ],
        glossary: [
            "Load leveling: distribuição uniforme de carga ao longo do tempo.",
            "Buffer: armazenamento temporário para absorver picos.",
            "Worker: processo consumidor de mensagens.",
            "Traffic weight: percentual de tráfego HTTP atribuído a uma revisão.",
            "Drain: esvaziar a fila consumindo mensagens."
        ],
        generalExplanation: [
            "Uma fila do Service Bus absorve picos de produção e permite que workers consumam no ritmo deles.",
            "Isso implementa load leveling e protege sistemas downstream.",
            "Referência oficial: Service Bus queues, topics, and subscriptions — https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-queues-topics-subscriptions (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use filas para desacoplar APIs de processamento intenso.",
            "Escale workers pela profundidade da fila."
        ]
    },
    {
        id: 10,
        title: "func azure functionapp publish publica o projeto",
        domain: "M2.2 | Configure and deploy Azure Function Apps",
        prompt: "Um projeto local de Python Functions testado deve ser publicado com o Azure Functions Core Tools. Qual comando é apropriado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`psql CREATE FUNCTION APP`", correct: false },
            { letter: "B", text: "`az acr build function_app.py`", correct: false },
            { letter: "C", text: "`kubectl apply -f function_app.py`", correct: false },
            { letter: "D", text: "`func azure functionapp publish <APP_NAME>`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Não é sintaxe de deploy do PostgreSQL." },
            { correct: false, text: "Incorreta. O ACR constrói imagens a partir de um contexto de build." },
            { correct: false, text: "Incorreta. `kubectl` aplica manifests do Kubernetes." },
            { correct: true, text: "Correta. O Core Tools publica um projeto local no Function App nomeado." }
        ],
        glossary: [
            "Azure Functions Core Tools: CLI de desenvolvimento e publicação de funções.",
            "Function App: unidade de hospedagem de funções.",
            "Publish: envio do projeto local para a Azure.",
            "Manifest: descrição de recursos do Kubernetes.",
            "Build context: diretório usado para construir imagem."
        ],
        generalExplanation: [
            "O comando `func azure functionapp publish <APP_NAME>` publica o projeto local no Function App indicado.",
            "Ele empacota e envia os arquivos do projeto para a Azure.",
            "Referência oficial: Azure Functions Python developer guide — https://learn.microsoft.com/en-us/azure/azure-functions/functions-reference-python (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use `func azure functionapp publish` em pipelines de deploy de Functions.",
            "Valide localmente com `func start` antes de publicar."
        ]
    },
    {
        id: 11,
        title: "Key Vault Secrets User é least-privilege para leitura",
        domain: "S1.1 | Secure Key Vault secrets, including rotation and retr",
        prompt: "Uma managed identity só precisa ler segredos existentes do Key Vault em runtime. Qual role de data-plane é o ajuste de least-privilege entre as opções?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Owner", correct: false },
            { letter: "B", text: "Key Vault Secrets User", correct: true },
            { letter: "C", text: "Contributor na subscription", correct: false },
            { letter: "D", text: "Key Vault Secrets Officer", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Owner inclui gerenciamento de controle de acesso e é muito amplo." },
            { correct: true, text: "Correta. Key Vault Secrets User concede leitura de valores de segredos sem gerenciamento de segredos." },
            { correct: false, text: "Incorreta. Contributor na subscription concede amplo gerenciamento de recursos e não segue least privilege." },
            { correct: false, text: "Incorreta. Secrets Officer pode gerenciar o ciclo de vida de segredos e é mais amplo." }
        ],
        glossary: [
            "Least privilege: conceder apenas o acesso necessário.",
            "Data-plane: plano de operações de dados do serviço.",
            "Key Vault Secrets User: role de leitura de valores de segredos.",
            "Managed identity: identidade gerenciada pelo Entra ID.",
            "RBAC: controle de acesso baseado em roles."
        ],
        generalExplanation: [
            "A role Key Vault Secrets User permite ler valores de segredos sem gerenciar o ciclo de vida.",
            "É a opção de least-privilege para runtime que apenas lê segredos.",
            "Referência oficial: Azure Key Vault secrets Python quickstart — https://learn.microsoft.com/en-us/azure/key-vault/secrets/quick-create-python (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Atribua Key Vault Secrets User à managed identity do app em produção.",
            "Evite roles de management para cargas que só leem segredos."
        ]
    },
    {
        id: 12,
        title: "Cada subscription tem sua própria dead-letter subqueue",
        domain: "M1.1 | Queue and process back-end operations with Azure Serv",
        prompt: "Um topic tem as subscriptions `risk` e `archive`. Mensagens falham apenas em `risk`. Onde o suporte deve ler as mensagens com falha?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Na DLQ compartilhada única do topic", correct: false },
            { letter: "B", text: "No log do ACR Tasks", correct: false },
            { letter: "C", text: "Na dead-letter subqueue da subscription `risk`", correct: true },
            { letter: "D", text: "Na fila ativa da subscription `archive`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um topic não fornece uma DLQ compartilhada para todas as subscriptions." },
            { correct: false, text: "Incorreta. Logs de build não contêm mensagens do Service Bus." },
            { correct: true, text: "Correta. Cada subscription tem sua própria dead-letter subqueue." },
            { correct: false, text: "Incorreta. As falhas ocorreram em `risk`, não em `archive`." }
        ],
        glossary: [
            "Topic: entidade pub/sub do Service Bus.",
            "Subscription: inscrição em um topic.",
            "Dead-letter subqueue: subfila de mensagens não processáveis de uma subscription.",
            "DLQ: dead-letter queue.",
            "Risk/archive: nomes de subscriptions do exemplo."
        ],
        generalExplanation: [
            "No Service Bus, cada subscription de um topic possui sua própria dead-letter subqueue.",
            "Mensagens que falham em `risk` ficam na DLQ dessa subscription específica.",
            "Referência oficial: Service Bus dead-letter queues — https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-dead-letter-queues (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Monitore DLQs por subscription para isolar falhas.",
            "Configure alertas específicos para a DLQ de subscriptions críticas."
        ]
    },
    {
        id: 13,
        title: "Topic com três subscriptions para fan-out",
        domain: "M1.1 | Queue and process back-end operations with Azure Serv",
        prompt: "Um evento de pedido deve ser entregue de forma independente a billing, fulfillment e analytics. Qual topologia do Service Bus deve ser usada?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Três dead-letter subqueues", correct: false },
            { letter: "B", text: "Um topic com três subscriptions", correct: true },
            { letter: "C", text: "Uma lista do Redis", correct: false },
            { letter: "D", text: "Uma fila com três receivers concorrentes", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. DLQs isolam mensagens não entregáveis." },
            { correct: true, text: "Correta. Cada subscription do topic recebe sua própria cópia para processamento independente." },
            { correct: false, text: "Incorreta. O requisito pede especificamente semântica pub/sub do Service Bus." },
            { correct: false, text: "Incorreta. Receivers concorrentes em uma fila dividem mensagens em vez de fazer fan-out." }
        ],
        glossary: [
            "Fan-out: entrega de uma cópia do evento a cada consumidor.",
            "Topic: entidade pub/sub do Service Bus.",
            "Subscription: inscrição que recebe cópias de mensagens do topic.",
            "Competing receivers: consumidores que disputam mensagens de uma fila.",
            "Pub/sub: publish/subscribe."
        ],
        generalExplanation: [
            "Para entregar o mesmo evento a múltiplos consumidores independentes, use um topic com uma subscription por consumidor.",
            "Cada subscription recebe sua própria cópia da mensagem.",
            "Referência oficial: Service Bus queues, topics, and subscriptions — https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-queues-topics-subscriptions (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use topics para fan-out de eventos de domínio.",
            "Adicione filtros por subscription para entregar apenas eventos relevantes."
        ]
    },
    {
        id: 14,
        title: "Nova versão de segredo preserva histórico",
        domain: "S1.1 | Secure Key Vault secrets, including rotation and retr",
        prompt: "Uma função de rotação gera uma nova credencial para o sistema downstream. Como ela deve preservar o histórico do Key Vault sob o mesmo nome de segredo?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Sobrescrever a versão anterior no lugar", correct: false },
            { letter: "B", text: "Anexar ao stdout da aplicação", correct: false },
            { letter: "C", text: "Colocar o valor em uma tag do ACR", correct: false },
            { letter: "D", text: "Armazenar o novo valor como uma nova versão do segredo", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Versões do Key Vault são registros imutáveis, não edições no lugar." },
            { correct: false, text: "Incorreta. Logs não devem conter valores de credenciais." },
            { correct: false, text: "Incorreta. Tags não são armazenamento de segredos." },
            { correct: true, text: "Correta. Definir um segredo com o mesmo nome cria uma nova versão." }
        ],
        glossary: [
            "Rotação: troca periódica de credenciais.",
            "Versão de segredo: instância numerada de um segredo.",
            "Downstream: sistema que consome a credencial.",
            "Histórico: versões anteriores preservadas.",
            "ACR tag: rótulo aplicado a uma imagem."
        ],
        generalExplanation: [
            "Definir um segredo com o mesmo nome cria uma nova versão e preserva as anteriores.",
            "Isso mantém o histórico e permite rollback de credenciais.",
            "Referência oficial: Automate secret rotation in Key Vault — https://learn.microsoft.com/en-us/azure/key-vault/secrets/tutorial-rotation (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use versões para auditoria e rollback de credenciais.",
            "Atualize o sistema downstream em sincronia com a nova versão."
        ]
    },
    {
        id: 15,
        title: "KEDA arredonda 230/50 para 5 réplicas",
        domain: "C2.2 | Implement event-driven scaling with KEDA in Azure Con",
        prompt: "Uma regra de scaling do Service Bus observa 230 mensagens e tem alvo de 50 mensagens por réplica. Ignorando limites mínimos e máximos, quantas réplicas o KEDA tem como alvo?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "4", correct: false },
            { letter: "B", text: "50", correct: false },
            { letter: "C", text: "230", correct: false },
            { letter: "D", text: "5", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Quatro réplicas cobrem apenas 200 mensagens." },
            { correct: false, text: "Incorreta. A contagem alvo de mensagens não é o número de réplicas." },
            { correct: false, text: "Incorreta. O valor da métrica não é o número de réplicas." },
            { correct: true, text: "Correta. O KEDA arredonda 230/50 para cima, produzindo cinco réplicas alvo." }
        ],
        glossary: [
            "KEDA: Kubernetes Event-driven Autoscaling.",
            "Réplica: instância do workload.",
            "Scaling rule: regra que define como escalar.",
            "Target: valor desejado por réplica.",
            "Arredondamento para cima: ceiling da divisão."
        ],
        generalExplanation: [
            "O KEDA calcula o número de réplicas dividindo a métrica pelo alvo por réplica.",
            "O resultado é arredondado para cima: 230/50 = 4,6 → 5 réplicas.",
            "Referência oficial: Set scaling rules in Azure Container Apps — https://learn.microsoft.com/en-us/azure/container-apps/scale-app (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Ajuste o alvo por réplica conforme a capacidade de processamento de cada worker.",
            "Monitore a profundidade da fila para validar as regras de scaling."
        ]
    },
    {
        id: 16,
        title: "Tabelas resource-specific de console e sistema",
        domain: "C2.4 | Monitor and troubleshoot AKS and Container Apps",
        prompt: "Um ambiente do Container Apps envia logs via diagnostic settings do Azure Monitor para um workspace do Log Analytics usando o formato de tabelas resource-specific. Durante a ativação, o app registra uma exceção em stderr e a plataforma registra um evento de revisão. Quais DUAS tabelas contêm essa evidência? Selecione duas.\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "`ContainerAppConsoleLogs_CL`", correct: false },
            { letter: "B", text: "`ContainerAppSystemLogs_CL`", correct: false },
            { letter: "C", text: "`ContainerAppConsoleLogs`", correct: true },
            { letter: "D", text: "`ContainerAppSystemLogs`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Esse nome de tabela está associado à coleta direta no Log Analytics, não ao formato de roteamento por diagnostic settings descrito." },
            { correct: false, text: "Incorreta. Esse é o nome da tabela de system logs da coleta direta, não o formato indicado na questão." },
            { correct: true, text: "Correta. Essa tabela resource-specific contém stdout e stderr da aplicação." },
            { correct: true, text: "Correta. Essa tabela resource-specific contém eventos de plataforma e de revisão." }
        ],
        glossary: [
            "Resource-specific table: tabela do Log Analytics por tipo de recurso.",
            "stderr: fluxo padrão de erros.",
            "stdout: fluxo padrão de saída.",
            "Diagnostic settings: configuração de envio de logs e métricas.",
            "Revision event: evento de plataforma sobre revisões."
        ],
        generalExplanation: [
            "Confirme primeiro o destino de logs e o formato de diagnóstico do ambiente.",
            "No formato resource-specific, use as tabelas de console e de sistema para o roteamento indicado.",
            "Referência oficial: https://learn.microsoft.com/en-us/azure/container-apps/migrate-logs-azure-monitor"
        ],
        realWorld: [
            "Padronize o formato de diagnóstico entre ambientes para consultas consistentes.",
            "Documente quais tabelas contêm stdout e eventos de plataforma."
        ]
    },
    {
        id: 17,
        title: "Key Vault reference em application setting",
        domain: "C1.3 | Deploy containers to Azure App Service and supply env",
        prompt: "Um container customizado no App Service precisa de uma senha de banco. A política de segurança proíbe armazenar o valor da senha diretamente em application settings. Qual configuração é mais apropriada?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Colocar a senha na tag da imagem", correct: false },
            { letter: "B", text: "Escrever a senha no stdout do container", correct: false },
            { letter: "C", text: "Colocar a senha em um label de traffic splitting", correct: false },
            { letter: "D", text: "Usar uma Key Vault reference na application setting", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Tags de imagem são identificadores visíveis, não cofres de segredos." },
            { correct: false, text: "Incorreta. Stdout é coletado como log e não deve conter segredos." },
            { correct: false, text: "Incorreta. Revision labels são aliases de roteamento." },
            { correct: true, text: "Correta. Key Vault references permitem que a application setting resolva um segredo gerenciado centralmente." }
        ],
        glossary: [
            "Key Vault reference: sintaxe que resolve um segredo do Key Vault.",
            "Application setting: par chave-valor do App Service.",
            "Traffic splitting label: alias de roteamento de revisões.",
            "Container customizado: imagem fornecida pela equipe.",
            "Secret store: cofre de segredos."
        ],
        generalExplanation: [
            "Key Vault references permitem referenciar um segredo sem armazenar seu valor na application setting.",
            "O App Service resolve a referência em runtime, mantendo o segredo centralizado no Key Vault.",
            "Referência oficial: Configure an App Service app — https://learn.microsoft.com/en-us/azure/app-service/configure-common (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use Key Vault references para strings de conexão e senhas.",
            "Rotacione segredos no Key Vault sem alterar application settings."
        ]
    },
    {
        id: 18,
        title: "Subscription rule filtra mensagens por região",
        domain: "M1.1 | Queue and process back-end operations with Azure Serv",
        prompt: "Um topic transporta todas as mensagens de pedido. A subscription `fraud` deve receber apenas mensagens cuja propriedade `region` seja igual a `EU`. O que deve ser configurado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um revision label do Container Apps", correct: false },
            { letter: "B", text: "Uma lock duration de fila igual a zero", correct: false },
            { letter: "C", text: "Uma política de evicção do Redis", correct: false },
            { letter: "D", text: "Um filtro ou rule de subscription", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Revision labels roteiam tráfego HTTP." },
            { correct: false, text: "Incorreta. Lock duration controla travas de processamento de mensagens." },
            { correct: false, text: "Incorreta. Evicção do Redis gerencia memória de cache." },
            { correct: true, text: "Correta. Rules de subscription selecionam quais mensagens do topic são copiadas para uma subscription." }
        ],
        glossary: [
            "Subscription rule: filtro que seleciona mensagens para uma subscription.",
            "Topic: entidade pub/sub do Service Bus.",
            "Region: propriedade customizada da mensagem.",
            "Lock duration: tempo de trava de uma mensagem.",
            "Revision label: alias de roteamento de tráfego."
        ],
        generalExplanation: [
            "Rules de subscription do Service Bus filtram quais mensagens de um topic chegam a cada subscription.",
            "Para receber apenas mensagens com `region` igual a `EU`, configure uma rule com essa condição.",
            "Referência oficial: Service Bus queues, topics, and subscriptions — https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-queues-topics-subscriptions (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use rules por região para rotear mensagens a subscriptions especializadas.",
            "Monitore contagens por subscription para validar os filtros."
        ]
    },
    {
        id: 19,
        title: "Cloud role name combina namespace e nome",
        domain: "S2.1 | Trace distributed systems with OpenTelemetry SDKs",
        prompt: "Um serviço define `service.namespace=payments` e `service.name=ranker`. Qual cloud role name o Azure Monitor deriva?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Apenas `payments`", correct: false },
            { letter: "B", text: "O nome do repositório do ACR", correct: false },
            { letter: "C", text: "`ranker.payments.instance`", correct: false },
            { letter: "D", text: "`payments.ranker`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. O nome do serviço também faz parte da role." },
            { correct: false, text: "Incorreta. Nomes de registry não têm relação." },
            { correct: false, text: "Incorreta. O instance id é um atributo separado de cloud-role-instance." },
            { correct: true, text: "Correta. O cloud role name combina `service.namespace` e `service.name` quando ambos estão definidos." }
        ],
        glossary: [
            "Cloud role name: nome do serviço exibido no Application Insights.",
            "service.namespace: atributo de recurso que agrupa serviços.",
            "service.name: atributo de recurso que nomeia o serviço.",
            "Cloud role instance: identificador da instância do serviço.",
            "OpenTelemetry: padrão de instrumentação."
        ],
        generalExplanation: [
            "Quando `service.namespace` e `service.name` estão definidos, o Azure Monitor combina ambos.",
            "O resultado segue o formato `namespace.name`, como `payments.ranker`.",
            "Referência oficial: Configure Azure Monitor OpenTelemetry — https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-configuration (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Padronize namespace por domínio de negócio para agrupar serviços no Application Map.",
            "Defina `service.name` distinto por componente."
        ]
    },
    {
        id: 20,
        title: "App Configuration Data Reader para leitura de settings",
        domain: "S1.2 | Store and retrieve application configuration with Azu",
        prompt: "Uma managed identity só precisa recuperar key-values do App Configuration. Qual role ela deve receber no store?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "App Configuration Data Reader", correct: true },
            { letter: "B", text: "Azure Kubernetes Service Cluster Admin", correct: false },
            { letter: "C", text: "Key Vault Secrets Officer", correct: false },
            { letter: "D", text: "Owner em escopo de management group", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. App Configuration Data Reader concede acesso de leitura de data-plane às settings." },
            { correct: false, text: "Incorreta. Administração de cluster AKS não tem relação." },
            { correct: false, text: "Incorreta. Roles do Key Vault se aplicam ao Key Vault." },
            { correct: false, text: "Incorreta. Owner é excessivamente amplo." }
        ],
        glossary: [
            "App Configuration Data Reader: role de leitura de settings.",
            "Data-plane: plano de operações de dados.",
            "Managed identity: identidade gerenciada pelo Entra ID.",
            "Management group: agrupamento de subscriptions.",
            "Least privilege: conceder apenas o necessário."
        ],
        generalExplanation: [
            "A role App Configuration Data Reader permite ler settings sem permissões de escrita.",
            "É a escolha de least-privilege para leitura de configuração.",
            "Referência oficial: Azure App Configuration Python quickstart — https://learn.microsoft.com/en-us/azure/azure-app-configuration/quickstart-python (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Atribua App Configuration Data Reader à managed identity do app.",
            "Use roles de escrita apenas em pipelines de configuração."
        ]
    },
    {
        id: 21,
        title: "Container paralelo para migrar dimensões vetoriais",
        domain: "D1.3 | Store embeddings and execute vector similarity search",
        prompt: "Uma equipe de produção precisa migrar de embeddings de 768 para 1.536 dimensões. A migração exige capacidade de rollback e não deve modificar o container em produção durante a validação. Qual plano melhor atende a esses requisitos?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Alterar as dimensões vetoriais em produção e sobrescrever imediatamente todos os embeddings", correct: false },
            { letter: "B", text: "Reiniciar todos os clientes SDK sem alterar os vetores armazenados", correct: false },
            { letter: "C", text: "Criar um container paralelo com a nova política vetorial, migrar ou regenerar embeddings, validar a recuperação e então trocar o tráfego", correct: true },
            { letter: "D", text: "Alterar o nível de consistência da conta", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Isso modifica o container em produção antes da validação e não oferece caminho de rollback limpo." },
            { correct: false, text: "Incorreta. Reiniciar clientes não reconcilia uma política de 768 dimensões com embeddings de 1.536 valores." },
            { correct: true, text: "Correta. O container paralelo isola a validação e preserva o container original para rollback." },
            { correct: false, text: "Incorreta. Consistência controla garantias de leitura, não dimensionalidade vetorial." }
        ],
        glossary: [
            "Container paralelo: novo container para migração isolada.",
            "Embedding: representação vetorial densa.",
            "Rollback: retorno à versão anterior.",
            "Dimensionalidade: tamanho do vetor.",
            "Política vetorial: definição de índice e dimensões."
        ],
        generalExplanation: [
            "A migração com container paralelo isola a nova configuração vetorial e permite validar antes do cutover.",
            "O container original permanece disponível para rollback, atendendo aos requisitos de disponibilidade.",
            "Referência oficial: Indexing policies in Azure Cosmos DB — https://learn.microsoft.com/en-us/azure/cosmos-db/index-policy#vector-indexes (verificado em 2026-10-05)."
        ],
        realWorld: [
            "Use containers paralelos para mudanças de dimensão sem downtime.",
            "Valide recall e latência antes de trocar o tráfego."
        ]
    },
    {
        id: 22,
        title: "Included event types filtra BlobCreated",
        domain: "M1.2 | Implement event-driven workflows with Azure Event Gri",
        prompt: "Uma subscription de eventos de storage deve entregar `BlobCreated`, mas não `BlobDeleted`. Qual filtro deve ser aplicado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Apenas um sufixo de subject", correct: false },
            { letter: "B", text: "Uma classe de operador do PostgreSQL", correct: false },
            { letter: "C", text: "Uma expiração de chave do Redis", correct: false },
            { letter: "D", text: "Included event types", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um sufixo descreve uma string de subject, não a operação do evento." },
            { correct: false, text: "Incorreta. Classes de índice de banco não têm relação." },
            { correct: false, text: "Incorreta. Expiração de cache não tem relação." },
            { correct: true, text: "Correta. A filtragem por tipo de evento seleciona diretamente `BlobCreated`." }
        ],
        glossary: [
            "Included event types: filtro por tipo de evento no Event Grid.",
            "BlobCreated: evento de criação de blob.",
            "BlobDeleted: evento de exclusão de blob.",
            "Subject: campo que identifica o recurso de origem.",
            "Subscription: inscrição que recebe eventos."
        ],
        generalExplanation: [
            "O Event Grid permite filtrar por tipo de evento em uma subscription.",
            "Usar included event types com `BlobCreated` entrega apenas eventos de criação.",
            "Referência oficial: Filter events for Event Grid — https://learn.microsoft.com/en-us/azure/event-grid/how-to-filter-events (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Combine filtro de tipo com prefixo de subject para maior precisão.",
            "Evite entregar eventos irrelevantes para reduzir custo e ruído."
        ]
    },
    {
        id: 23,
        title: "maxDeliveryCount padrão é 10",
        domain: "M1.1 | Queue and process back-end operations with Azure Serv",
        prompt: "Uma fila continua reentregando uma poison message. `maxDeliveryCount` permanece no valor padrão. Após quantas entregas com falha a mensagem é enviada ao dead-letter por essa regra?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "5", correct: false },
            { letter: "B", text: "1", correct: false },
            { letter: "C", text: "Ilimitado", correct: false },
            { letter: "D", text: "10", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Cinco está abaixo do limite padrão." },
            { correct: false, text: "Incorreta. Uma falha está abaixo do limite padrão." },
            { correct: false, text: "Incorreta. O padrão é finito." },
            { correct: true, text: "Correta. O maximum delivery count padrão é 10." }
        ],
        glossary: [
            "maxDeliveryCount: número máximo de entregas antes do dead-letter.",
            "Poison message: mensagem que falha repetidamente.",
            "Dead-letter: subfila de mensagens não processáveis.",
            "Delivery count: contador de entregas.",
            "Redelivery: nova entrega da mensagem."
        ],
        generalExplanation: [
            "O valor padrão de `maxDeliveryCount` no Service Bus é 10.",
            "Após 10 entregas com falha, a mensagem é movida ao dead-letter por essa regra.",
            "Referência oficial: Service Bus dead-letter queues — https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-dead-letter-queues (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Ajuste `maxDeliveryCount` conforme a tolerância a falhas transitórias.",
            "Monitore DLQs para detectar poison messages recorrentes."
        ]
    },
    {
        id: 24,
        title: "Token OSSRDBMS e SSL no PostgreSQL com Entra ID",
        domain: "D2.1 | Connect and query Azure Database for PostgreSQL by us",
        prompt: "Um serviço Python usa autenticação Microsoft Entra no Azure Database for PostgreSQL. Quais DUAS configurações pertencem ao fluxo de conexão?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Fazer commit da senha do admin do servidor na imagem", correct: false },
            { letter: "B", text: "Usar um token de sessão do Cosmos como senha do PostgreSQL", correct: false },
            { letter: "C", text: "Usar `SSL mode require`", correct: true },
            { letter: "D", text: "Solicitar um token para `https://ossrdbms-aad.database.windows.net/.default`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Credenciais não devem ser embutidas em imagens." },
            { correct: false, text: "Incorreta. Um token de sessão do Cosmos não é um token de acesso ao PostgreSQL." },
            { correct: true, text: "Correta. Exigir SSL protege a conexão com o banco em trânsito." },
            { correct: true, text: "Correta. Esse é o escopo documentado de token para o Azure Database for PostgreSQL." }
        ],
        glossary: [
            "Entra ID: serviço de identidade da Microsoft.",
            "OSS RDBMS: escopo de token para bancos relacionais da Azure.",
            "SSL mode require: exige conexão criptografada.",
            "Access token: token de acesso para autenticação.",
            "Connection flow: sequência de configuração da conexão."
        ],
        generalExplanation: [
            "O escopo `https://ossrdbms-aad.database.windows.net/.default` é o documentado para autenticação Entra no PostgreSQL.",
            "Exigir SSL protege a conexão em trânsito.",
            "Referência oficial: Connect to Azure Database for PostgreSQL with Python — https://learn.microsoft.com/en-us/azure/postgresql/connectivity/connect-python (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use DefaultAzureCredential para obter o token sem segredos hardcoded.",
            "Mantenha SSL obrigatório em todas as conexões de produção."
        ]
    },
    {
        id: 25,
        title: "Event Grid não garante ordenação",
        domain: "M1.2 | Implement event-driven workflows with Azure Event Gri",
        prompt: "Um consumidor recebe notificações do Event Grid sobre atualizações de um asset. Ele pode confiar na ordem de chegada como sequência de atualização?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Não; o Event Grid não garante ordenação de eventos", correct: true },
            { letter: "B", text: "Sim, mas apenas quando dead-lettering está desabilitado", correct: false },
            { letter: "C", text: "Sim; todas as subscriptions garantem ordem total", correct: false },
            { letter: "D", text: "Não, porque o Event Grid suporta apenas um evento", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Consumidores não devem assumir a ordem de entrega do Event Grid." },
            { correct: false, text: "Incorreta. Configuração de dead-letter não cria ordenação." },
            { correct: false, text: "Incorreta. Ordenação total não é garantida." },
            { correct: false, text: "Incorreta. O Event Grid suporta muitos eventos; a ordenação é o problema." }
        ],
        glossary: [
            "Event Grid: serviço de roteamento de eventos.",
            "Ordenação: sequência de entrega dos eventos.",
            "Dead-lettering: envio de eventos não entregues a um destino.",
            "Subscription: inscrição que recebe eventos.",
            "Asset: recurso atualizado no exemplo."
        ],
        generalExplanation: [
            "O Event Grid não garante a ordem de entrega dos eventos.",
            "Consumidores devem usar timestamps ou versionamento para reconciliar atualizações.",
            "Referência oficial: Event Grid delivery and retry — https://learn.microsoft.com/en-us/azure/event-grid/delivery-and-retry (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Inclua versionamento ou timestamp nos eventos para ordenar no consumidor.",
            "Projete consumidores idempotentes e tolerantes a reordenação."
        ]
    },
    {
        id: 26,
        title: "ContainerAppSystemLogs para eventos de revisão",
        domain: "S2.2 | Write KQL queries to analyze logs and metrics",
        prompt: "Um ambiente do Container Apps envia logs de diagnóstico ao Log Analytics em modo resource-specific. Uma atualização falha antes do container iniciar. Você precisa de eventos gerados pela plataforma sobre ativação de revisão, não de saída da aplicação. Qual tabela deve consultar primeiro?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`AppExceptions`", correct: false },
            { letter: "B", text: "`ContainerAppConsoleLogs`", correct: false },
            { letter: "C", text: "`ContainerAppSystemLogs`", correct: true },
            { letter: "D", text: "`ContainerAppSystemLogs_CL`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. `AppExceptions` armazena telemetria do Application Insights e não é a tabela resource-specific de system logs do Container Apps." },
            { correct: false, text: "Incorreta. Logs de console são saída da aplicação e não contêm os eventos de plataforma solicitados." },
            { correct: true, text: "Correta. System logs resource-specific do Container Apps contêm eventos de plataforma, como gerenciamento de revisão." },
            { correct: false, text: "Incorreta. O sufixo `_CL` identifica outro schema de ingestão, não a tabela resource-specific do cenário." }
        ],
        glossary: [
            "resource-specific: formato de tabela por recurso.",
            "ContainerAppSystemLogs: tabela de eventos de plataforma do Container Apps.",
            "Revision activation: evento de ativação de revisão.",
            "Application Insights: serviço de APM.",
            "_CL: sufixo de schema de ingestão custom log."
        ],
        generalExplanation: [
            "Para eventos de plataforma sobre revisões no schema resource-specific, consulte `ContainerAppSystemLogs`.",
            "Logs de console contêm apenas saída da aplicação.",
            "Referência oficial: https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/containerappsystemlogs"
        ],
        realWorld: [
            "Use `ContainerAppSystemLogs` para investigar falhas de ativação de revisão.",
            "Combine com `ContainerAppConsoleLogs` para correlacionar app e plataforma."
        ]
    },
    {
        id: 27,
        title: "configure_azure_monitor inicializa a instrumentação",
        domain: "S2.1 | Trace distributed systems with OpenTelemetry SDKs",
        prompt: "Qual chamada habilita a distribuição Azure Monitor OpenTelemetry em uma aplicação Python após o pacote estar instalado e configurado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`configure_azure_monitor()`", correct: true },
            { letter: "B", text: "`create_extension('vector')`", correct: false },
            { letter: "C", text: "`dead_letter_message()`", correct: false },
            { letter: "D", text: "`kubectl apply()`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. `configure_azure_monitor` inicializa a instrumentação do Azure Monitor OpenTelemetry." },
            { correct: false, text: "Incorreta. `CREATE EXTENSION` habilita extensões do PostgreSQL." },
            { correct: false, text: "Incorreta. Dead-lettering é uma operação de mensageria." },
            { correct: false, text: "Incorreta. `kubectl` aplica recursos do Kubernetes." }
        ],
        glossary: [
            "configure_azure_monitor: função de inicialização da distribuição Azure Monitor.",
            "OpenTelemetry: padrão de instrumentação.",
            "CREATE EXTENSION: comando do PostgreSQL para extensões.",
            "Dead-letter: operação de mensageria.",
            "Instrumentação: adição de telemetria ao código."
        ],
        generalExplanation: [
            "`configure_azure_monitor()` inicializa a instrumentação do Azure Monitor OpenTelemetry em Python.",
            "É a chamada padrão após instalar e configurar o pacote.",
            "Referência oficial: Enable Azure Monitor OpenTelemetry — https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-enable (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Chame `configure_azure_monitor()` no início da aplicação para capturar spans de inicialização.",
            "Defina `APPLICATIONINSIGHTS_CONNECTION_STRING` como variável de ambiente."
        ]
    },
    {
        id: 28,
        title: "HNSW no Redis para busca aproximada de baixa latência",
        domain: "D3.2 | Implement vector indexing in Azure Managed Redis",
        prompt: "Uma grande coleção vetorial no Redis prioriza busca aproximada de baixa latência em vez de comparação exaustiva exata. Qual índice a equipe deve usar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um change feed do Cosmos DB", correct: false },
            { letter: "B", text: "Uma B-tree do PostgreSQL", correct: false },
            { letter: "C", text: "HNSW", correct: true },
            { letter: "D", text: "FLAT", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Change feed não é um índice vetorial." },
            { correct: false, text: "Incorreta. Um índice do PostgreSQL não indexa dados do Redis." },
            { correct: true, text: "Correta. HNSW no Redis fornece busca aproximada de vizinhos mais próximos, adequada a workloads maiores de baixa latência." },
            { correct: false, text: "Incorreta. FLAT é exato e geralmente melhor para coleções menores." }
        ],
        glossary: [
            "HNSW: índice ANN baseado em grafos.",
            "FLAT: índice exato com comparação exaustiva.",
            "ANN: approximate nearest neighbor.",
            "Redis: armazenamento em memória.",
            "Baixa latência: tempo de resposta curto."
        ],
        generalExplanation: [
            "O HNSW no Redis fornece busca aproximada de vizinhos mais próximos com baixa latência.",
            "Ele é indicado para coleções maiores onde busca exata é custosa.",
            "Referência oficial: Vector similarity search in Azure Managed Redis — https://learn.microsoft.com/en-us/azure/redis/overview-vector-similarity (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use HNSW em caches vetoriais para RAG de baixa latência.",
            "Avalie FLAT para coleções pequenas com requisito de exatidão."
        ]
    },
    {
        id: 29,
        title: "Bounded staleness define atraso máximo",
        domain: "D1.2 | Optimize Cosmos DB query performance and RU consumpti",
        prompt: "Um dashboard pode atrasar no máximo 100 versões ou cinco minutos, o que for atingido primeiro. Qual modelo de consistência do Cosmos DB expressa esse requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Session", correct: false },
            { letter: "B", text: "Bounded staleness", correct: true },
            { letter: "C", text: "Eventual", correct: false },
            { letter: "D", text: "Consistent prefix", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Session foca em ordenação por sessão e read-your-writes." },
            { correct: true, text: "Correta. Bounded staleness define um atraso máximo por versões e por tempo." },
            { correct: false, text: "Incorreta. Eventual não tem limite fixo de staleness." },
            { correct: false, text: "Incorreta. Consistent prefix preserva a ordem sem limite máximo de atraso." }
        ],
        glossary: [
            "Bounded staleness: consistência com atraso máximo definido.",
            "Session: consistência por sessão do cliente.",
            "Eventual: consistência sem garantia de atualidade.",
            "Consistent prefix: leituras nunca veem escritas fora de ordem.",
            "Staleness: grau de desatualização."
        ],
        generalExplanation: [
            "Bounded staleness limita o atraso das leituras por número de versões e por tempo.",
            "É o modelo que expressa diretamente o requisito de atraso máximo.",
            "Referência oficial: Consistency levels in Azure Cosmos DB — https://learn.microsoft.com/en-us/azure/cosmos-db/consistency-levels (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use bounded staleness em dashboards que toleram atraso limitado.",
            "Ajuste os limites conforme a tolerância do consumidor."
        ]
    },
    {
        id: 30,
        title: "Session consistency para read-your-writes",
        domain: "D1.2 | Optimize Cosmos DB query performance and RU consumpti",
        prompt: "Um usuário atualiza uma preferência e precisa ler a própria escrita em requisições subsequentes que carregam o mesmo session token. Linearizability global não é necessária. Qual nível de consistência se encaixa?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Eventual", correct: false },
            { letter: "B", text: "Consistent prefix", correct: false },
            { letter: "C", text: "Session", correct: true },
            { letter: "D", text: "Strong", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Eventual não garante read-your-writes imediato." },
            { correct: false, text: "Incorreta. Consistent prefix preserva ordem, mas não read-your-writes." },
            { correct: true, text: "Correta. Session consistency fornece read-your-writes e leituras monotônicas dentro da sessão." },
            { correct: false, text: "Incorreta. Strong é mais restritivo que o necessário e tem maiores tradeoffs." }
        ],
        glossary: [
            "Session consistency: consistência por sessão do cliente.",
            "Read-your-writes: ler as próprias escritas.",
            "Monotonic reads: leituras nunca retrocedem.",
            "Strong: consistência linearizável.",
            "Session token: identificador de sessão do cliente."
        ],
        generalExplanation: [
            "Session consistency garante read-your-writes e leituras monotônicas dentro da sessão.",
            "Atende ao requisito sem os custos de strong.",
            "Referência oficial: Consistency levels in Azure Cosmos DB — https://learn.microsoft.com/en-us/azure/cosmos-db/consistency-levels (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use session consistency em apps com preferências por usuário.",
            "Propague o session token em todas as requisições do cliente."
        ]
    },
    {
        id: 31,
        title: "ReceiveAndDelete pode perder mensagens",
        domain: "M1.1 | Queue and process back-end operations with Azure Serv",
        prompt: "Um receiver usa ReceiveAndDelete e falha após receber uma mensagem, mas antes de gravar o resultado. Qual desfecho de entrega é possível?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "A operação se torna exactly once", correct: false },
            { letter: "B", text: "A mensagem pode ser perdida", correct: true },
            { letter: "C", text: "A mensagem é automaticamente movida para todas as subscriptions", correct: false },
            { letter: "D", text: "A mensagem é garantidamente devolvida à fila", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. ReceiveAndDelete é at-most-once, não exactly-once." },
            { correct: true, text: "Correta. ReceiveAndDelete remove a mensagem ao receber, então uma falha posterior pode perdê-la." },
            { correct: false, text: "Incorreta. Filas não fazem broadcast para subscriptions." },
            { correct: false, text: "Incorreta. Reentrega após expiração de lock é comportamento do PeekLock." }
        ],
        glossary: [
            "ReceiveAndDelete: modo que remove a mensagem ao receber.",
            "PeekLock: modo que trava a mensagem durante o processamento.",
            "At-most-once: entrega no máximo uma vez.",
            "Exactly-once: entrega exatamente uma vez.",
            "Redelivery: nova entrega da mensagem."
        ],
        generalExplanation: [
            "ReceiveAndDelete remove a mensagem da fila no momento do recebimento.",
            "Se o consumidor falhar antes de processar, a mensagem pode ser perdida.",
            "Referência oficial: Service Bus queues, topics, and subscriptions — https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-queues-topics-subscriptions (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use PeekLock quando perda de mensagens não for aceitável.",
            "Reserve ReceiveAndDelete para cenários tolerantes a perda."
        ]
    },
    {
        id: 32,
        title: "KQL com filtro de prefixo e top 5 por contagem",
        domain: "S2.2 | Write KQL queries to analyze logs and metrics",
        prompt: "Um ambiente do Container Apps grava logs de diagnóstico resource-specific no Log Analytics. A aplicação prefixa mensagens de erro estruturadas de console com `ERROR:`. Retorne as cinco mensagens de erro mais frequentes da última hora, excluindo outros tipos de mensagem. Qual consulta atende aos requisitos?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`ContainerAppSystemLogs | where TimeGenerated > ago(1h) and Log startswith \"ERROR:\" | summarize Hits = count() by Log | top 5 by Hits desc`", correct: false },
            { letter: "B", text: "`ContainerAppConsoleLogs | where TimeGenerated > ago(1h) and Log startswith \"ERROR:\" | summarize Hits = count() by Log | top 5 by Hits desc`", correct: true },
            { letter: "C", text: "`ContainerAppConsoleLogs | where TimeGenerated > ago(1h) | summarize Hits = count() by Log | top 5 by Hits desc`", correct: false },
            { letter: "D", text: "`ContainerAppConsoleLogs | where TimeGenerated > ago(1h) and Log startswith \"ERROR:\" | take 5`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. System logs descrevem a plataforma do Container Apps, não as mensagens de console da aplicação." },
            { correct: true, text: "Correta. Seleciona a tabela de console e filtra tempo e prefixo antes de ranquear as contagens agrupadas por mensagem." },
            { correct: false, text: "Incorreta. Sem o filtro de prefixo, mensagens não-erro podem aparecer no ranking." },
            { correct: false, text: "Incorreta. Isso retorna cinco linhas correspondentes, não as cinco mensagens distintas mais frequentes." }
        ],
        glossary: [
            "startswith: operador KQL de prefixo.",
            "summarize: operador de agregação.",
            "top: operador que ordena e limita resultados.",
            "take: operador que retorna N linhas arbitrárias.",
            "Log: coluna de mensagem na tabela de console."
        ],
        generalExplanation: [
            "Use a coluna `Log` da tabela resource-specific de console.",
            "Aplique os dois filtros antes de contar por mensagem e depois selecione as maiores contagens.",
            "Referência oficial: https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/containerappconsolelogs"
        ],
        realWorld: [
            "Padronize prefixos de severidade para facilitar filtros KQL.",
            "Use `top` para dashboards de erros mais frequentes."
        ]
    },
    {
        id: 33,
        title: "Colunas text, text e vector(1536)",
        domain: "D2.2 | Model PostgreSQL schemas and choose data types and in",
        prompt: "Uma tabela `documents` no PostgreSQL deve armazenar texto, um valor de metadado de tenant e embeddings fixos de 1.536 dimensões. Qual design de colunas atende ao requisito após habilitar o pgvector?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`content vector(1536), tenant_id vector(1536), embedding text`", correct: false },
            { letter: "B", text: "`content jsonb` apenas, sem coluna de embedding", correct: false },
            { letter: "C", text: "`content text, tenant_id text, embedding vector(1536)`", correct: true },
            { letter: "D", text: "`content text, tenant_id text, embedding bytea` com um índice do Service Bus", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Texto e metadado de tenant não devem ser declarados como vetores de embedding." },
            { correct: false, text: "Incorreta. O design exige uma coluna de embedding armazenada." },
            { correct: true, text: "Correta. Tipos escalares do PostgreSQL armazenam content/metadata e `vector(1536)` impõe a dimensão do embedding." },
            { correct: false, text: "Incorreta. Não existe índice do Service Bus no PostgreSQL e `bytea` não é o tipo vetorial do pgvector." }
        ],
        glossary: [
            "vector(1536): tipo do pgvector com dimensão fixa.",
            "jsonb: tipo JSON binário do PostgreSQL.",
            "bytea: tipo binário do PostgreSQL.",
            "pgvector: extensão vetorial do PostgreSQL.",
            "Embedding: representação vetorial densa."
        ],
        generalExplanation: [
            "Colunas escalares `text` armazenam conteúdo e metadados.",
            "A coluna `vector(1536)` impõe a dimensão do embedding e habilita operadores vetoriais.",
            "Referência oficial: Use pgvector in Azure Database for PostgreSQL — https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-use-pgvector (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Modele metadados como colunas escalares para filtros eficientes.",
            "Use `vector(N)` para validar dimensões na escrita."
        ]
    },
    {
        id: 34,
        title: "Deployment label mantém URL estável entre revisões",
        domain: "C2.1 | Deploy applications to Azure Container Apps and manag",
        prompt: "A equipe aceita usar um recurso que a Microsoft documenta atualmente como Preview. Um cliente de teste precisa de uma URL estável que possa ser movida de uma revisão candidata para outra sem alterar a configuração do cliente. O que a equipe deve usar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um deployment label do Container Apps", correct: true },
            { letter: "B", text: "Um intervalo de polling do KEDA", correct: false },
            { letter: "C", text: "Uma versão de segredo do Key Vault", correct: false },
            { letter: "D", text: "Um digest de manifest do ACR como hostname", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Um deployment label fornece uma URL distinta e pode ser movido para outra revisão." },
            { correct: false, text: "Incorreta. Intervalo de polling controla verificações de scaler." },
            { correct: false, text: "Incorreta. Uma versão de segredo não roteia tráfego HTTP." },
            { correct: false, text: "Incorreta. Um digest identifica conteúdo de imagem, mas não é hostname de app." }
        ],
        glossary: [
            "Deployment label: rótulo que fornece URL estável para revisões.",
            "Preview: recurso ainda não GA.",
            "Revision: instância imutável do Container App.",
            "Digest: hash imutável de imagem.",
            "Hostname: nome de host de acesso."
        ],
        generalExplanation: [
            "O deployment label do Container Apps mantém a mesma URL ao ser movido entre revisões.",
            "A Microsoft documenta deployment labels atualmente como Preview.",
            "Referência oficial: Revisions in Azure Container Apps — https://learn.microsoft.com/en-us/azure/container-apps/revisions#labels (verificado em 2026-10-05)."
        ],
        realWorld: [
            "Use labels para testes A/B com URL estável.",
            "Avalie o status Preview antes de adotar em produção."
        ]
    },
    {
        id: 35,
        title: "service.instance.id identifica cada réplica",
        domain: "S2.1 | Trace distributed systems with OpenTelemetry SDKs",
        prompt: "Múltiplas réplicas compartilham um nome de serviço, mas operadores precisam de telemetria agrupada por serviço lógico e distinguível por réplica. Qual atributo de recurso identifica cada instância?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`service.instance.id`", correct: true },
            { letter: "B", text: "Apenas `db.system`", correct: false },
            { letter: "C", text: "Apenas `service.namespace`", correct: false },
            { letter: "D", text: "Apenas `messaging.destination.name`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. `service.instance.id` mapeia para o Cloud Role Instance." },
            { correct: false, text: "Incorreta. `db.system` identifica a tecnologia de banco." },
            { correct: false, text: "Incorreta. Namespace ajuda a compor a role lógica, não uma réplica única." },
            { correct: false, text: "Incorreta. Um destino de mensageria não é a instância do serviço." }
        ],
        glossary: [
            "service.instance.id: atributo que identifica uma instância do serviço.",
            "Cloud Role Instance: coluna do Application Insights para a instância.",
            "db.system: atributo de tecnologia de banco.",
            "service.namespace: agrupamento lógico de serviços.",
            "messaging.destination.name: nome do destino de mensageria."
        ],
        generalExplanation: [
            "`service.instance.id` distingue réplicas individuais nos traces.",
            "No Application Insights, ele mapeia para Cloud Role Instance.",
            "Referência oficial: Configure Azure Monitor OpenTelemetry — https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-configuration (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Defina `service.instance.id` a partir do nome do pod ou hostname.",
            "Use Cloud Role Instance para investigar problemas por réplica."
        ]
    },
    {
        id: 36,
        title: "AppRequests com AppRoleName no workspace scope",
        domain: "S2.2 | Write KQL queries to analyze logs and metrics",
        prompt: "Três serviços enviam telemetria do Application Insights para um workspace do Log Analytics. No escopo do workspace, você consulta a tabela `AppRequests`. Você quer o número de registros de requisições com falha armazenados por application role nos últimos 30 minutos, não uma estimativa ajustada por amostragem. Qual consulta atende ao requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`AppRequests | where TimeGenerated > ago(30m) and Success == false | summarize StoredFailures = count() by cloud_RoleName`", correct: false },
            { letter: "B", text: "`AppRequests | where TimeGenerated > ago(30m) and Success == false | summarize StoredFailures = count() by AppRoleName`", correct: true },
            { letter: "C", text: "`AppRequests | where TimeGenerated > ago(30m) and Success == false | summarize StoredFailures = count() by OperationName`", correct: false },
            { letter: "D", text: "`AppRequests | where TimeGenerated > ago(30m) | summarize StoredFailures = count() by AppRoleName`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. `cloud_RoleName` é o nome da consulta clássica do Application Insights, não a coluna do workspace em `AppRequests`." },
            { correct: true, text: "Correta. Usa a coluna de workspace `AppRoleName`, filtra falhas e conta as linhas armazenadas em cada role." },
            { correct: false, text: "Incorreta. `OperationName` descreve a operação, não a application role." },
            { correct: false, text: "Incorreta. Isso conta todas as linhas armazenadas, incluindo requisições bem-sucedidas." }
        ],
        glossary: [
            "AppRequests: tabela de requisições no Log Analytics.",
            "AppRoleName: coluna de application role no workspace.",
            "cloud_RoleName: nome clássico no Application Insights.",
            "Workspace scope: consulta no escopo do workspace.",
            "Sampling: amostragem de telemetria."
        ],
        generalExplanation: [
            "No escopo do workspace, `AppRequests` expõe `Success` e `AppRoleName`.",
            "Conte as linhas de falha armazenadas com `count()`; estimar o volume original a partir de amostragem é outro requisito.",
            "Referência oficial: https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/apprequests"
        ],
        realWorld: [
            "Use `AppRoleName` em consultas de workspace para agrupar por serviço.",
            "Evite `cloud_RoleName` em tabelas de workspace."
        ]
    },
    {
        id: 37,
        title: "Invalidar cache na escrita com cache-aside",
        domain: "D3.1 | Implement Azure Managed Redis caching, expiration, an",
        prompt: "Um comando atualiza um registro de produto no PostgreSQL. O serviço usa cache-aside e não deve servir o valor anterior por horas. O que o caminho de escrita deve fazer?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Retaggear a imagem da aplicação", correct: false },
            { letter: "B", text: "Aumentar o TTL do Redis indefinidamente", correct: false },
            { letter: "C", text: "Mudar a consistência do Cosmos DB para strong", correct: false },
            { letter: "D", text: "Invalidar ou atualizar a entrada correspondente no Redis", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Uma tag de imagem não atualiza dados em cache." },
            { correct: false, text: "Incorreta. Um TTL maior aumenta o risco de dados obsoletos." },
            { correct: false, text: "Incorreta. O Cosmos DB não é o store neste cenário." },
            { correct: true, text: "Correta. A cópia em cache deve ser removida ou atualizada quando os dados autoritativos mudam." }
        ],
        glossary: [
            "Cache-aside: padrão em que o app consulta o cache e, em miss, busca na fonte.",
            "Invalidation: remoção da entrada de cache.",
            "TTL: tempo de expiração.",
            "System of record: armazenamento autoritativo.",
            "Stale data: dados obsoletos."
        ],
        generalExplanation: [
            "No cache-aside, a cópia em cache deve ser invalidada ou atualizada após escritas na fonte autoritativa.",
            "Isso evita servir dados obsoletos por horas.",
            "Referência oficial: Caching guidance — https://learn.microsoft.com/en-us/azure/architecture/best-practices/caching (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Invalide o cache após o commit da transação no banco.",
            "Use versões ou timestamps para detectar inconsistências."
        ]
    },
    {
        id: 38,
        title: "Desabilitar escrita na tag de produção no ACR",
        domain: "C1.1 | Build, store, version, and manage container images by",
        prompt: "A Juniper Transit precisa impedir que uma tag de imagem de produção seja sobrescrita após o release, mantendo a imagem no ACR. O que o pipeline de release deve fazer?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Definir o atributo write-enabled da imagem como `false`", correct: true },
            { letter: "B", text: "Habilitar acesso de pull anônimo", correct: false },
            { letter: "C", text: "Excluir o manifest e manter a tag", correct: false },
            { letter: "D", text: "Mover a imagem para um store do App Configuration", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Desabilitar escritas bloqueia a imagem/tag implantada contra modificação." },
            { correct: false, text: "Incorreta. Pull anônimo altera o acesso de leitura, não a mutabilidade." },
            { correct: false, text: "Incorreta. Uma tag não preserva a imagem após a exclusão do manifest." },
            { correct: false, text: "Incorreta. O App Configuration armazena settings, não manifests de container." }
        ],
        glossary: [
            "write-enabled: atributo que controla mutabilidade da tag no ACR.",
            "Locked tag: tag protegida contra sobrescrita.",
            "Anonymous pull: acesso de leitura sem autenticação.",
            "Manifest: descrição do conteúdo de uma imagem.",
            "Release: versão publicada."
        ],
        generalExplanation: [
            "O ACR permite desabilitar escritas em uma tag/imagem, bloqueando modificações.",
            "Isso preserva a integridade da imagem de produção.",
            "Referência oficial: Recommendations for tagging and versioning container images — https://learn.microsoft.com/en-us/azure/container-registry/container-registry-image-tag-version (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Bloqueie tags de produção no pipeline de release.",
            "Use tags imutáveis por release para rastreabilidade."
        ]
    },
    {
        id: 39,
        title: "project seleciona colunas específicas",
        domain: "S2.2 | Write KQL queries to analyze logs and metrics",
        prompt: "Uma consulta deve retornar apenas `TimeGenerated`, `RevisionName_s` e `Log_s` de uma tabela mais ampla. Qual operador é mais direto?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`mv-expand`", correct: false },
            { letter: "B", text: "`summarize`", correct: false },
            { letter: "C", text: "`union`", correct: false },
            { letter: "D", text: "`project`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. `mv-expand` expande arrays ou property bags dinâmicos." },
            { correct: false, text: "Incorreta. `summarize` agrega linhas." },
            { correct: false, text: "Incorreta. `union` combina tabelas de entrada." },
            { correct: true, text: "Correta. `project` seleciona e ordena as colunas de saída desejadas." }
        ],
        glossary: [
            "project: operador KQL que seleciona colunas.",
            "mv-expand: operador que expande arrays.",
            "summarize: operador de agregação.",
            "union: operador que combina tabelas.",
            "TimeGenerated: coluna de timestamp."
        ],
        generalExplanation: [
            "`project` seleciona e ordena as colunas desejadas no resultado.",
            "É o operador mais direto para limitar a saída a colunas específicas.",
            "Referência oficial: Get started with Azure Monitor log queries — https://learn.microsoft.com/en-us/azure/azure-monitor/logs/get-started-queries (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use `project` para reduzir volume de dados retornados.",
            "Combine com `where` para filtrar antes de projetar."
        ]
    },
    {
        id: 40,
        title: "Base-image update trigger reconstrói imagem dependente",
        domain: "C1.2 | Build and run images by using Azure Container Registr",
        prompt: "Um worker implantado é construído `FROM` uma imagem base mantida centralmente. A imagem do worker deve ser reconstruída quando essa imagem base for atualizada. O que deve ser configurado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um change feed processor do Cosmos DB", correct: false },
            { letter: "B", text: "Um base-image update trigger do ACR", correct: true },
            { letter: "C", text: "Uma dead-letter queue do Service Bus", correct: false },
            { letter: "D", text: "Um slot swap do App Service", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Change feed responde a alterações de itens do Cosmos DB." },
            { correct: true, text: "Correta. ACR Tasks podem rastrear atualizações de imagem base e disparar builds dependentes." },
            { correct: false, text: "Incorreta. Uma DLQ isola mensagens não entregáveis." },
            { correct: false, text: "Incorreta. Slot swaps movem deployments do App Service, não builds de imagem." }
        ],
        glossary: [
            "Base image: imagem de origem de um Dockerfile.",
            "Base-image update trigger: gatilho do ACR para atualizações da imagem base.",
            "FROM: instrução do Dockerfile que define a imagem base.",
            "Build dependente: build disparado por mudança em dependência.",
            "Slot swap: troca de slots do App Service."
        ],
        generalExplanation: [
            "O ACR Tasks oferece triggers de atualização de imagem base.",
            "Quando a imagem base muda, o build da imagem dependente é disparado automaticamente.",
            "Referência oficial: ACR Tasks overview — https://learn.microsoft.com/en-us/azure/container-registry/container-registry-tasks-overview (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use base-image triggers para aplicar patches de segurança rapidamente.",
            "Mantenha imagens base versionadas e monitoradas."
        ]
    },
    {
        id: 41,
        title: "Console logs contêm stdout da aplicação",
        domain: "C2.4 | Monitor and troubleshoot AKS and Container Apps",
        prompt: "Onde um engenheiro deve procurar primeiro por texto escrito por um processo de Container App em stdout?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Logs do ACR Tasks", correct: false },
            { letter: "B", text: "Console logs", correct: true },
            { letter: "C", text: "System logs", correct: false },
            { letter: "D", text: "Configurações de auditoria do Key Vault", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Logs do ACR Tasks descrevem execução de tarefas de imagem." },
            { correct: true, text: "Correta. Console logs contêm stdout e stderr da aplicação." },
            { correct: false, text: "Incorreta. System logs descrevem eventos de plataforma." },
            { correct: false, text: "Incorreta. Dados de auditoria do Key Vault não têm relação com stdout da aplicação." }
        ],
        glossary: [
            "stdout: fluxo padrão de saída.",
            "Console logs: logs de saída padrão e de erro da aplicação.",
            "System logs: logs de eventos de plataforma.",
            "ACR Tasks: tarefas automatizadas do registry.",
            "Auditoria: registro de acessos e operações."
        ],
        generalExplanation: [
            "Console logs capturam stdout e stderr do processo da aplicação.",
            "Para texto escrito em stdout, consulte primeiro os console logs.",
            "Referência oficial: Log monitoring in Azure Container Apps — https://learn.microsoft.com/en-us/azure/container-apps/log-monitoring (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Padronize logs em JSON para consultas estruturadas.",
            "Separe logs de aplicação de eventos de plataforma."
        ]
    },
    {
        id: 42,
        title: "Criar índice ANN após o bulk load",
        domain: "D2.3 | Optimize pgvector indexes for latency and compute",
        prompt: "Uma migração fará bulk load de 40 milhões de embeddings em uma nova tabela PostgreSQL. Quando o índice ANN normalmente deve ser criado para o processo de carga mais eficiente?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Após o bulk load dos dados", correct: true },
            { letter: "B", text: "Antes de criar a tabela", correct: false },
            { letter: "C", text: "Apenas após dropar a coluna vetorial", correct: false },
            { letter: "D", text: "Antes de cada instrução INSERT", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. A orientação da Microsoft recomenda carregar os dados antes de criar o índice vetorial." },
            { correct: false, text: "Incorreta. Um índice não pode preceder sua tabela." },
            { correct: false, text: "Incorreta. Dropar a coluna vetorial remove os dados indexados." },
            { correct: false, text: "Incorreta. Criar o índice repetidamente é inválido e ineficiente." }
        ],
        glossary: [
            "Bulk load: carga massiva de dados.",
            "Índice ANN: índice aproximado de vizinhos mais próximos.",
            "CREATE INDEX: comando de criação de índice.",
            "Migração: movimentação de dados entre sistemas.",
            "Embedding: representação vetorial densa."
        ],
        generalExplanation: [
            "Carregar os dados antes de criar o índice vetorial evita manutenção incremental custosa durante a carga.",
            "A orientação da Microsoft recomenda essa ordem.",
            "Referência oficial: Optimize pgvector performance — https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-optimize-performance-pgvector (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Faça bulk load com índice ausente e crie o índice ao final.",
            "Ajuste `maintenance_work_mem` durante a criação do índice."
        ]
    },
    {
        id: 43,
        title: "Change feed exige processamento idempotente",
        domain: "D1.4 | Implement a Cosmos DB change feed processor",
        prompt: "Um change feed processor ocasionalmente entrega a mesma alteração novamente após falha de um worker. Como o handler deve ser projetado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar modo receive-and-delete", correct: false },
            { letter: "B", text: "Assumir entrega exactly-once", correct: false },
            { letter: "C", text: "Tornar o processamento idempotente", correct: true },
            { letter: "D", text: "Excluir o container de lease após cada lote", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Receive-and-delete é um modo do Service Bus, não uma setting do change feed." },
            { correct: false, text: "Incorreta. Exactly-once não é garantido." },
            { correct: true, text: "Correta. O processor fornece entrega at-least-once, então o processamento repetido deve ser seguro." },
            { correct: false, text: "Incorreta. Excluir leases destrói checkpoints e coordenação." }
        ],
        glossary: [
            "Idempotência: propriedade que permite reprocessar sem efeitos colaterais.",
            "At-least-once: entrega no mínimo uma vez.",
            "Lease container: container que armazena checkpoints.",
            "Change feed: fluxo de alterações do Cosmos DB.",
            "Checkpoint: marcador de progresso."
        ],
        generalExplanation: [
            "O change feed processor oferece entrega at-least-once.",
            "Por isso, handlers devem ser idempotentes para tolerar reprocessamento.",
            "Referência oficial: Change feed processor in Azure Cosmos DB — https://learn.microsoft.com/en-us/azure/cosmos-db/change-feed-processor (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use chaves de idempotência em operações de escrita.",
            "Persista checkpoints após o processamento bem-sucedido."
        ]
    },
    {
        id: 44,
        title: "WatchKey dispara reload da configuração carregada",
        domain: "S1.2 | Store and retrieve application configuration with Azu",
        prompt: "Um serviço Python usa o provider do Azure App Configuration com duas entradas em WatchKey e sem sentinel. O intervalo de refresh já passou, uma chave monitorada mudou e o serviço chama `refresh()`. O que acontece?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "O provider atualiza apenas a chave monitorada que mudou.", correct: false },
            { letter: "B", text: "O provider ignora a lista a menos que a aplicação também configure um sentinel.", correct: false },
            { letter: "C", text: "O provider recarrega as settings carregadas quando detecta uma mudança em chave monitorada.", correct: true },
            { letter: "D", text: "O provider recarrega apenas quando as duas chaves configuradas mudam.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Uma mudança monitorada dispara um reload da configuração, não a substituição de uma única chave." },
            { correct: false, text: "Incorreta. Uma watch list funciona sem sentinel; o sentinel é um padrão de coordenação separado." },
            { correct: true, text: "Correta. Uma mudança em qualquer WatchKey configurada pode disparar o reload da configuração carregada." },
            { correct: false, text: "Incorreta. A lista não é um gate que exige todas as chaves." }
        ],
        glossary: [
            "WatchKey: chave monitorada para refresh.",
            "refresh(): método que recarrega a configuração.",
            "Sentinel: padrão de coordenação para releases em lote.",
            "Provider: biblioteca que integra App Configuration ao app.",
            "Reload: recarga da configuração."
        ],
        generalExplanation: [
            "Uma lista de chaves monitoradas detecta mudanças independentes.",
            "Uma mudança em qualquer WatchKey pode disparar o reload da configuração carregada.",
            "Referência oficial: https://learn.microsoft.com/en-us/azure/azure-app-configuration/reference-python-provider#configuration-refresh"
        ],
        realWorld: [
            "Use sentinel para coordenar releases em lote de várias chaves.",
            "Ajuste o intervalo de refresh conforme a tolerância a mudanças."
        ]
    },
    {
        id: 45,
        title: "Multiple-revision mode com pesos somando 100",
        domain: "C2.1 | Deploy applications to Azure Container Apps and manag",
        prompt: "A Lumen Harbor quer enviar 10% das requisições para uma revisão candidata do Container Apps e 90% para a revisão estável. O que ela deve habilitar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um topic do Service Bus com duas subscriptions", correct: false },
            { letter: "B", text: "Uma task agendada do ACR", correct: false },
            { letter: "C", text: "Multiple-revision mode com traffic weights somando 100", correct: true },
            { letter: "D", text: "Single-revision mode com duas tags de imagem", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Fan-out de mensageria não divide tráfego HTTP de ingress." },
            { correct: false, text: "Incorreta. Uma task do ACR constrói imagens em vez de rotear requisições." },
            { correct: true, text: "Correta. Multiple-revision mode suporta tráfego ponderado entre revisões ativas." },
            { correct: false, text: "Incorreta. Single-revision mode direciona tráfego para uma única revisão ativa." }
        ],
        glossary: [
            "Multiple-revision mode: modo com várias revisões ativas.",
            "Traffic weight: percentual de tráfego por revisão.",
            "Canary: liberação gradual para uma revisão candidata.",
            "Ingress: entrada de tráfego HTTP.",
            "Revision: instância imutável do Container App."
        ],
        generalExplanation: [
            "Multiple-revision mode permite distribuir tráfego por pesos entre revisões ativas.",
            "Os pesos devem somar 100 para serem válidos.",
            "Referência oficial: Traffic splitting in Azure Container Apps — https://learn.microsoft.com/en-us/azure/container-apps/traffic-splitting (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use 90/10 para canary e evolua gradualmente.",
            "Valide a soma dos pesos no pipeline de deploy."
        ]
    },
    {
        id: 46,
        title: "HTTP 400 não é retentado pelo Event Grid",
        domain: "M1.2 | Implement event-driven workflows with Azure Event Gri",
        prompt: "Um webhook retorna HTTP 400 para um evento. Como o Event Grid trata essa resposta?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Envia o evento ao ACR", correct: false },
            { letter: "B", text: "Tenta novamente para sempre", correct: false },
            { letter: "C", text: "Não tenta novamente; envia ao dead-letter se configurado, caso contrário descarta", correct: true },
            { letter: "D", text: "Trata 400 como sucesso", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. O ACR não é fallback de eventos." },
            { correct: false, text: "Incorreta. Retries são limitados e 400 não é retentado." },
            { correct: true, text: "Correta. HTTP 400 é uma resposta não retentável para entrega do Event Grid." },
            { correct: false, text: "Incorreta. Respostas de sucesso são 200 a 204." }
        ],
        glossary: [
            "HTTP 400: resposta de requisição inválida.",
            "Nonretryable: resposta que não dispara nova tentativa.",
            "Dead-letter: destino para eventos não entregues.",
            "Webhook: endpoint HTTP que recebe eventos.",
            "Retry: nova tentativa de entrega."
        ],
        generalExplanation: [
            "O Event Grid trata HTTP 400 como falha não retentável.",
            "O evento vai ao dead-letter se configurado; caso contrário, é descartado.",
            "Referência oficial: Event Grid delivery and retry — https://learn.microsoft.com/en-us/azure/event-grid/delivery-and-retry (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Configure dead-letter para não perder eventos com falha não retentável.",
            "Monitore respostas 4xx para corrigir payloads inválidos."
        ]
    },
    {
        id: 47,
        title: "Double underscores para chaves hierárquicas no Linux",
        domain: "C1.3 | Deploy containers to Azure App Service and supply env",
        prompt: "Um container Linux no App Service espera a setting hierárquica `Storage:Vector:Endpoint`. Qual chave de application setting deve ser usada para que o App Service mapeie corretamente o nome delimitado por dois-pontos?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`Storage__Vector__Endpoint`", correct: true },
            { letter: "B", text: "`Storage--Vector--Endpoint`", correct: false },
            { letter: "C", text: "`Storage/Vector/Endpoint`", correct: false },
            { letter: "D", text: "`Storage.Vector.Endpoint`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Para variáveis de ambiente no App Service Linux, dois-pontos em chaves aninhadas são representados por double underscores." },
            { correct: false, text: "Incorreta. Double hyphens não são o mapeamento documentado." },
            { correct: false, text: "Incorreta. Slashes não são o mapeamento documentado." },
            { correct: false, text: "Incorreta. Pontos são substituídos por underscores e não preservam essa hierarquia." }
        ],
        glossary: [
            "Double underscore: representação de dois-pontos em variáveis de ambiente.",
            "Chave hierárquica: chave com níveis separados por delimitador.",
            "Application setting: par chave-valor do App Service.",
            "Container Linux: container executado no App Service Linux.",
            "Variável de ambiente: valor disponível ao processo."
        ],
        generalExplanation: [
            "No App Service Linux, dois-pontos em chaves aninhadas são representados por `__` nas variáveis de ambiente.",
            "Use `Storage__Vector__Endpoint` para mapear `Storage:Vector:Endpoint`.",
            "Referência oficial: Configure an App Service app — https://learn.microsoft.com/en-us/azure/app-service/configure-common (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Padronize a convenção `__` em settings hierárquicas de containers Linux.",
            "Valide o mapeamento em ambiente de teste antes de produção."
        ]
    },
    {
        id: 48,
        title: "Um trigger e bindings adicionais",
        domain: "M2.1 | Build serverless APIs with Azure Functions triggers a",
        prompt: "Uma função inicia a partir de uma mensagem de fila e precisa tanto de um valor de configuração quanto de um destino de saída. Quais DUAS afirmações são válidas?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Cada binding deve ser um segundo trigger", correct: false },
            { letter: "B", text: "A função ainda tem exatamente um trigger", correct: true },
            { letter: "C", text: "Bindings exigem que a função rode no AKS", correct: false },
            { letter: "D", text: "A função pode usar bindings adicionais de entrada ou saída", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Bindings e triggers têm papéis diferentes." },
            { correct: true, text: "Correta. Apenas o evento de fila inicia a função." },
            { correct: false, text: "Incorreta. O Azure Functions é um serviço gerenciado e não exige AKS." },
            { correct: true, text: "Correta. Bindings podem fornecer entradas ou publicar saídas em torno do trigger." }
        ],
        glossary: [
            "Trigger: evento que dispara a função.",
            "Binding: ligação declarativa a recursos externos.",
            "Input binding: binding de entrada de dados.",
            "Output binding: binding de saída de dados.",
            "Queue message: mensagem de fila."
        ],
        generalExplanation: [
            "Apenas o evento de fila inicia a função; ela mantém exatamente um trigger.",
            "Bindings adicionais fornecem entradas e saídas em torno do trigger.",
            "Referência oficial: Azure Functions triggers and bindings — https://learn.microsoft.com/en-us/azure/azure-functions/functions-triggers-bindings (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use input bindings para ler configuração e output bindings para publicar resultados.",
            "Separe funções por trigger para clareza."
        ]
    },
    {
        id: 49,
        title: "Point read exige id e partition key",
        domain: "D1.1 | Connect to Azure Cosmos DB for NoSQL by using the SDK",
        prompt: "Um item do Cosmos DB tem `id` `invoice-42` e partition key `tenant-7`. Quais informações a chamada de point read do SDK Python deve fornecer?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Apenas `id`", correct: false },
            { letter: "B", text: "Apenas a partition key", correct: false },
            { letter: "C", text: "Uma cláusula SQL `ORDER BY`", correct: false },
            { letter: "D", text: "Ambos `id` e partition key", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Apenas o `id` não roteia a requisição para uma partição lógica." },
            { correct: false, text: "Incorreta. Apenas a partition key não identifica o item." },
            { correct: false, text: "Incorreta. `ORDER BY` faz parte de uma query, não de um point read." },
            { correct: true, text: "Correta. Um point read usa o `id` e a partition key do item." }
        ],
        glossary: [
            "Point read: leitura de um único item por chave.",
            "id: identificador do item.",
            "Partition key: chave que distribui itens entre partições.",
            "Query: consulta que pode retornar vários itens.",
            "ORDER BY: cláusula de ordenação."
        ],
        generalExplanation: [
            "O point read no Cosmos DB exige o `id` do item e sua partition key.",
            "Isso roteia a leitura diretamente para a partição correta.",
            "Referência oficial: Azure Cosmos DB for NoSQL Python quickstart — https://learn.microsoft.com/en-us/azure/cosmos-db/quickstart-python (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use point reads para leituras por chave, mais baratas em RUs.",
            "Evite queries para recuperar itens por id e partition key."
        ]
    },
    {
        id: 50,
        title: "HTTP 204 está na faixa de sucesso do Event Grid",
        domain: "M1.2 | Implement event-driven workflows with Azure Event Gri",
        prompt: "Um webhook processa um evento com sucesso. Qual status HTTP está na faixa de sucesso do Event Grid?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "400", correct: false },
            { letter: "B", text: "300", correct: false },
            { letter: "C", text: "500", correct: false },
            { letter: "D", text: "204", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. 400 é falha não retentável." },
            { correct: false, text: "Incorreta. 300 está fora da faixa de sucesso documentada." },
            { correct: false, text: "Incorreta. 500 indica falha e pode ser retentado." },
            { correct: true, text: "Correta. O Event Grid trata HTTP 200 a 204 como entrega bem-sucedida." }
        ],
        glossary: [
            "HTTP 204: resposta sem conteúdo.",
            "Faixa de sucesso: status que indicam entrega bem-sucedida.",
            "Event Grid: serviço de roteamento de eventos.",
            "Webhook: endpoint HTTP que recebe eventos.",
            "Retry: nova tentativa de entrega."
        ],
        generalExplanation: [
            "O Event Grid considera entrega bem-sucedida respostas HTTP 200 a 204.",
            "HTTP 204 está dentro dessa faixa.",
            "Referência oficial: Event Grid delivery and retry — https://learn.microsoft.com/en-us/azure/event-grid/delivery-and-retry (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Retorne 200–204 de webhooks para evitar retries desnecessários.",
            "Trate respostas fora da faixa como falha e configure dead-letter."
        ]
    },
    {
        id: 51,
        title: "kubectl apply -f api.yaml aplica o manifest",
        domain: "C2.3 | Deploy and manage AKS applications by using manifest",
        prompt: "Após obter as credenciais do AKS, qual comando aplica as definições de Deployment e Service armazenadas em `api.yaml`?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`kubectl apply -f api.yaml`", correct: true },
            { letter: "B", text: "`az keyvault secret set --file api.yaml`", correct: false },
            { letter: "C", text: "`func azure functionapp publish api.yaml`", correct: false },
            { letter: "D", text: "`az acr task logs api.yaml`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. `kubectl apply` submete recursos de manifest do Kubernetes ao cluster." },
            { correct: false, text: "Incorreta. O Key Vault armazena segredos, não deployments do Kubernetes." },
            { correct: false, text: "Incorreta. O Core Tools publica um Function App, não um manifest do AKS." },
            { correct: false, text: "Incorreta. `az acr task logs` lê logs de build." }
        ],
        glossary: [
            "kubectl: CLI do Kubernetes.",
            "apply: comando que cria ou atualiza recursos a partir de manifest.",
            "Deployment: recurso que gerencia pods.",
            "Service: recurso que expõe pods.",
            "Manifest: arquivo YAML que descreve recursos."
        ],
        generalExplanation: [
            "`kubectl apply -f` envia o manifest ao cluster, criando ou atualizando os recursos.",
            "É o comando padrão para aplicar Deployments e Services.",
            "Referência oficial: Deploy an application to AKS with a manifest — https://learn.microsoft.com/en-us/azure/aks/learn/quick-kubernetes-deploy-cli (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use `kubectl apply` em pipelines GitOps para manter o cluster sincronizado.",
            "Valide manifests com `kubectl diff` antes de aplicar."
        ]
    },
    {
        id: 52,
        title: "PgBouncer centralizado para grandes estates",
        domain: "D2.6 | Optimize PostgreSQL connections for throughput and la",
        prompt: "Um grande estate Kubernetes tem milhares de pods. Um sidecar PgBouncer separado em cada pod ainda criaria conexões de banco demais. Qual alternativa melhor endereça o teto de conexões?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar um serviço de pooling centralizado e considerar a latência de rede adicional", correct: true },
            { letter: "B", text: "Criar um banco PostgreSQL por pod", correct: false },
            { letter: "C", text: "Rotear SQL por um topic do Event Grid", correct: false },
            { letter: "D", text: "Desabilitar pooling e deixar cada requisição abrir uma conexão", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Pooling centralizado consolida conexões em grande escala, com tradeoff de latência de rede." },
            { correct: false, text: "Incorreta. Um banco por pod é operacionalmente excessivo e não faz pooling." },
            { correct: false, text: "Incorreta. O Event Grid não é um proxy SQL." },
            { correct: false, text: "Incorreta. Conexões diretas pioram o teto." }
        ],
        glossary: [
            "PgBouncer: pooler de conexões PostgreSQL.",
            "Sidecar: container auxiliar no mesmo pod.",
            "Connection ceiling: limite máximo de conexões.",
            "Pooling centralizado: pool compartilhado como serviço.",
            "Tradeoff: compensação entre benefícios e custos."
        ],
        generalExplanation: [
            "Para grandes estates no AKS, a Microsoft recomenda avaliar o PgBouncer como serviço standalone em vez de sidecar por pod.",
            "O padrão centralizado consolida conexões e melhora o gerenciamento, mas adiciona latência de rede.",
            "Referência oficial: Connection pooling strategy using PgBouncer — https://learn.microsoft.com/en-us/azure/postgresql/connectivity/concepts-connection-pooling-best-practices#centralized-pgbouncer-deployed-as-a-service-within-aks (verificado em 2026-10-05)."
        ],
        realWorld: [
            "Use PgBouncer centralizado em clusters com muitos pods e conexões curtas.",
            "Monitore latência adicional introduzida pelo pool central."
        ]
    },
    {
        id: 53,
        title: "Output binding do Service Bus na função",
        domain: "M2.1 | Build serverless APIs with Azure Functions triggers a",
        prompt: "Uma função disparada por HTTP deve gravar um resultado em uma fila do Service Bus sem embutir o plumbing do cliente de fila na lógica principal. O que deve ser adicionado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um token de consistência do Cosmos DB", correct: false },
            { letter: "B", text: "Um output binding do Service Bus", correct: true },
            { letter: "C", text: "Um trigger de imagem base do ACR", correct: false },
            { letter: "D", text: "Um segundo trigger", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um token de consistência não envia mensagens de fila." },
            { correct: true, text: "Correta. Um output binding conecta declarativamente a saída da função ao Service Bus." },
            { correct: false, text: "Incorreta. Triggers do ACR constroem imagens." },
            { correct: false, text: "Incorreta. Uma função tem apenas um trigger." }
        ],
        glossary: [
            "Output binding: binding que publica dados em um recurso externo.",
            "Plumbing: código de infraestrutura de conexão.",
            "Service Bus: serviço de mensageria da Azure.",
            "Trigger: evento que dispara a função.",
            "Fila: entidade ponto a ponto do Service Bus."
        ],
        generalExplanation: [
            "Um output binding do Service Bus permite publicar na fila de forma declarativa.",
            "Isso evita embutir o cliente de fila na lógica principal.",
            "Referência oficial: Azure Functions triggers and bindings — https://learn.microsoft.com/en-us/azure/azure-functions/functions-triggers-bindings (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use output bindings para reduzir boilerplate de SDK.",
            "Combine com input bindings para ler configuração."
        ]
    },
    {
        id: 54,
        title: "Cloud role names distintos distinguem serviços",
        domain: "S2.1 | Trace distributed systems with OpenTelemetry SDKs",
        prompt: "Dois serviços enviam telemetria para o mesmo recurso do Application Insights e aparecem como um único componente no Application Map. O que deve ser atribuído para distingui-los?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "O mesmo nome de aplicação PostgreSQL apenas", correct: false },
            { letter: "B", text: "O mesmo id de mensagem do Service Bus", correct: false },
            { letter: "C", text: "Tags idênticas do ACR", correct: false },
            { letter: "D", text: "Cloud role names distintos", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um nome de cliente de banco não rotula todos os componentes de telemetria." },
            { correct: false, text: "Incorreta. Um id de mensagem correlaciona uma mensagem, não a identidade do serviço." },
            { correct: false, text: "Incorreta. Tags de imagem não definem roles de telemetria." },
            { correct: true, text: "Correta. Cloud role names identificam serviços separados em telemetria compartilhada do Application Insights." }
        ],
        glossary: [
            "Cloud role name: nome do serviço na telemetria.",
            "Application Map: visualização de dependências entre componentes.",
            "Componente: nó no Application Map.",
            "Telemetria compartilhada: mesma instância de Application Insights.",
            "service.name: atributo que define o cloud role name."
        ],
        generalExplanation: [
            "Cloud role names distintos fazem cada serviço aparecer como componente separado no Application Map.",
            "Defina `OTEL_SERVICE_NAME` ou `service.name` distinto por serviço.",
            "Referência oficial: Enable Azure Monitor OpenTelemetry — https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-enable (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Padronize nomes de serviço por domínio para mapas claros.",
            "Evite reutilizar o mesmo cloud role name em serviços distintos."
        ]
    },
    {
        id: 55,
        title: "Filtrar tenant e categoria antes do ORDER BY vetorial",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RA",
        prompt: "Um retriever RAG armazena `tenant_id`, `category`, `content` e `embedding` no PostgreSQL. Ele deve retornar os cinco documentos de política mais próximos para um tenant e categoria. Qual padrão SQL é correto?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Ordenar todos os tenants por `tenant_id` e omitir o operador vetorial", correct: false },
            { letter: "B", text: "Filtrar `tenant_id` e `category` no `WHERE`, depois `ORDER BY embedding <=> vetor da consulta` e `LIMIT 5`", correct: true },
            { letter: "C", text: "Retornar a tabela inteira e confiar que o modelo de linguagem aplicará isolamento de tenant", correct: false },
            { letter: "D", text: "Filtrar apenas depois que `LIMIT 5` selecionar resultados vetoriais sem escopo", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Isso não realiza recuperação por similaridade semântica." },
            { correct: true, text: "Correta. Uma cláusula `WHERE` de metadados restringe linhas antes da ordenação por distância vetorial e do top-k." },
            { correct: false, text: "Incorreta. O isolamento de tenant deve ser aplicado na recuperação, não delegado ao texto gerado." },
            { correct: false, text: "Incorreta. Limitar antes de aplicar metadados seletivos pode omitir linhas válidas e arriscar recuperação entre tenants." }
        ],
        glossary: [
            "RAG: retrieval-augmented generation.",
            "Metadata filter: filtro por colunas de metadados.",
            "Top-k: k resultados mais próximos.",
            "Isolamento de tenant: garantia de que dados de um tenant não vazam para outro.",
            "<=>: operador de distância de cosseno no pgvector."
        ],
        generalExplanation: [
            "A cláusula `WHERE` de metadados restringe as linhas antes da ordenação por distância vetorial e do `LIMIT`.",
            "Isso garante isolamento de tenant e recuperação dos vizinhos válidos.",
            "Referência oficial: Use pgvector in Azure Database for PostgreSQL — https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-use-pgvector (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Sempre filtre por tenant antes do ranking vetorial em sistemas multi-tenant.",
            "Use índices compostos para acelerar filtros de metadados."
        ]
    },
    {
        id: 56,
        title: "quantizedFlat para compressão e eficiência",
        domain: "D1.3 | Store embeddings and execute vector similarity search",
        prompt: "Um container do Cosmos DB usa vetores de 1.536 dimensões. A equipe quer menor RU e latência que uma varredura exata e aceita um pequeno tradeoff de recall por compressão vetorial. Qual índice deve avaliar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`quantizedFlat`", correct: true },
            { letter: "B", text: "Nenhuma indexing policy", correct: false },
            { letter: "C", text: "Apenas um índice escalar de range", correct: false },
            { letter: "D", text: "`flat`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. `quantizedFlat` suporta até 4.096 dimensões e comprime vetores para eficiência." },
            { correct: false, text: "Incorreta. Desabilitar índices não atende ao objetivo de performance vetorial." },
            { correct: false, text: "Incorreta. Um índice escalar de range não fornece indexação por similaridade vetorial." },
            { correct: false, text: "Incorreta. O índice `flat` suporta apenas até 505 dimensões e é exato." }
        ],
        glossary: [
            "quantizedFlat: índice vetorial que comprime vetores.",
            "flat: índice vetorial exato.",
            "RU: Request Unit do Cosmos DB.",
            "Recall: proporção de vizinhos relevantes recuperados.",
            "Compressão vetorial: redução do tamanho dos vetores."
        ],
        generalExplanation: [
            "`quantizedFlat` comprime vetores para reduzir custo e latência, com pequeno tradeoff de recall.",
            "Suporta embeddings de até 4.096 dimensões.",
            "Referência oficial: Indexing policies in Azure Cosmos DB — https://learn.microsoft.com/en-us/azure/cosmos-db/index-policy (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Avalie `quantizedFlat` quando o volume de vetores crescer e RUs importarem.",
            "Meça recall antes e depois da compressão."
        ]
    },
    {
        id: 57,
        title: "Excluir /rawPayload/* da indexing policy",
        domain: "D1.2 | Optimize Cosmos DB query performance and RU consumpti",
        prompt: "Documentos de telemetria contêm uma propriedade `rawPayload` grande que nunca é filtrada, ordenada ou projetada por consultas. As escritas consomem muitas RUs. Qual mudança provavelmente reduz o trabalho de indexação?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Excluir `/rawPayload/*` da indexing policy", correct: true },
            { letter: "B", text: "Adicionar uma segunda propriedade `id`", correct: false },
            { letter: "C", text: "Aumentar a contagem de leases do change feed", correct: false },
            { letter: "D", text: "Mudar todas as leituras para consistência strong", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Excluir um caminho não usado reduz a manutenção de índice nas escritas." },
            { correct: false, text: "Incorreta. Outra propriedade `id` adiciona dados e não mira o caminho não usado." },
            { correct: false, text: "Incorreta. A contagem de leases afeta a distribuição do change feed, não a indexação de documentos." },
            { correct: false, text: "Incorreta. Consistência strong pode aumentar o custo de leitura e não remove trabalho de indexação." }
        ],
        glossary: [
            "Indexing policy: definição de caminhos indexados.",
            "rawPayload: propriedade grande não consultada.",
            "RU: Request Unit do Cosmos DB.",
            "Change feed lease: registro de coordenação do change feed.",
            "Excluded path: caminho não indexado."
        ],
        generalExplanation: [
            "Caminhos não consultados podem ser excluídos da indexing policy.",
            "Isso reduz o trabalho de manutenção de índice em cada escrita.",
            "Referência oficial: Indexing policies in Azure Cosmos DB — https://learn.microsoft.com/en-us/azure/cosmos-db/index-policy (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Revise a indexing policy para excluir payloads grandes não consultados.",
            "Monitore RUs de escrita após ajustes de índice."
        ]
    },
    {
        id: 58,
        title: "Latest-version change feed não preserva histórico nem deletes",
        domain: "D1.4 | Implement a Cosmos DB change feed processor",
        prompt: "Um container NoSQL usa o change feed latest-version padrão para atualizar um índice de busca. Um item é atualizado duas vezes antes do consumidor alcançar. Outro item é hard-deleted. Qual garantia de entrega o consumidor pode assumir nesse modo?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Recebe ambas as atualizações como registros separados, além de um evento de delete.", correct: false },
            { letter: "B", text: "Recebe um evento de delete se começar a ler do início.", correct: false },
            { letter: "C", text: "Não recebe creates nem updates até habilitar backup contínuo.", correct: false },
            { letter: "D", text: "Pode processar a versão mais recente disponível de um item criado ou atualizado, mas não deve depender de versões intermediárias nem de eventos de hard-delete.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. O modo latest-version não garante todas as atualizações intermediárias e não emite hard deletes." },
            { correct: false, text: "Incorreta. A posição inicial não altera os dados capturados pelo modo selecionado." },
            { correct: false, text: "Incorreta. O modo latest-version lida com creates e updates sem habilitar backup contínuo." },
            { correct: true, text: "Correta. O modo latest-version é adequado para consumir alterações atuais, não para reconstruir histórico item a item nem observar hard deletes." }
        ],
        glossary: [
            "Latest-version change feed: modo que entrega a versão mais recente.",
            "Hard delete: exclusão física do item.",
            "Histórico: sequência de versões intermediárias.",
            "Backup contínuo: backup com point-in-time restore.",
            "Change feed: fluxo de alterações."
        ],
        generalExplanation: [
            "Use o feed latest-version quando precisar dos valores atuais de creates e updates, não de um histórico completo.",
            "Para sincronização sensível a deletes, projete explicitamente o tratamento de exclusão.",
            "Referência oficial: https://learn.microsoft.com/en-us/azure/cosmos-db/change-feed-modes"
        ],
        realWorld: [
            "Trate deletes com soft delete ou tombstone para sincronizar índices de busca.",
            "Não assuma versões intermediárias no modo latest-version."
        ]
    },
    {
        id: 59,
        title: "Mudança de variável cria nova revisão",
        domain: "C2.1 | Deploy applications to Azure Container Apps and manag",
        prompt: "Um engenheiro altera uma variável de ambiente do ambiente do Container Apps usada pelo inference gateway. Qual artefato de deploy o Azure cria?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Uma nova revisão", correct: true },
            { letter: "B", text: "Um novo ambiente do Container Apps", correct: false },
            { letter: "C", text: "Um novo registry do ACR", correct: false },
            { letter: "D", text: "Um novo namespace do Service Bus", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Variáveis de ambiente são configuração de escopo de revisão, então a mudança cria uma revisão." },
            { correct: false, text: "Incorreta. O ambiente compartilhado não é recriado por uma mudança de revisão." },
            { correct: false, text: "Incorreta. O registry é independente." },
            { correct: false, text: "Incorreta. A infraestrutura de mensageria é independente." }
        ],
        glossary: [
            "Revision: instância imutável do Container App.",
            "Variável de ambiente: valor de configuração do processo.",
            "Revision-scope: configuração que pertence a uma revisão.",
            "ACR: Azure Container Registry.",
            "Service Bus namespace: contêiner lógico de entidades do Service Bus."
        ],
        generalExplanation: [
            "Variáveis de ambiente são configuração de escopo de revisão no Container Apps.",
            "Alterá-las cria uma nova revisão do app.",
            "Referência oficial: Revisions in Azure Container Apps — https://learn.microsoft.com/en-us/azure/container-apps/revisions (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use revisões para rastrear mudanças de configuração.",
            "Ative multiple-revision mode para validar antes de promover."
        ]
    },
    {
        id: 60,
        title: "Readiness probe mantém pod fora dos endpoints",
        domain: "C2.4 | Monitor and troubleshoot AKS and Container Apps",
        prompt: "Um pod está em Running, mas nunca aparece como backend pronto para seu Service. A aplicação escuta corretamente. O que a equipe deve inspecionar em seguida?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "O nível de consistência do Cosmos DB", correct: false },
            { letter: "B", text: "A região de geo-replicação do ACR", correct: false },
            { letter: "C", text: "A readiness probe do pod e seus eventos recentes", correct: true },
            { letter: "D", text: "O reason da dead-letter do Service Bus", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Consistência de banco não define readiness do Kubernetes." },
            { correct: false, text: "Incorreta. Replicação de registry não determina readiness de pod." },
            { correct: true, text: "Correta. Uma readiness probe com falha mantém um pod em Running fora dos endpoints prontos." },
            { correct: false, text: "Incorreta. Um reason de DLQ diz respeito a mensageria." }
        ],
        glossary: [
            "Readiness probe: verificação que indica se o pod está pronto para tráfego.",
            "Endpoint: destino de rede de um Service.",
            "Pod: menor unidade executável no Kubernetes.",
            "Running: estado do pod em execução.",
            "DLQ: dead-letter queue."
        ],
        generalExplanation: [
            "Um pod em Running só entra nos endpoints do Service se passar na readiness probe.",
            "Falhas na probe mantêm o pod fora do balanceamento.",
            "Referência oficial: Troubleshoot connectivity issues in AKS — https://learn.microsoft.com/en-us/troubleshoot/azure/azure-kubernetes/connectivity/connection-issues-application-hosted-aks-cluster (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Use `kubectl describe pod` para inspecionar eventos de readiness.",
            "Ajuste timeouts e thresholds da probe conforme o tempo de inicialização."
        ]
    }
];