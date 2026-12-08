const originalQuestions = [
    {
        id: 1,
        title: "Ordenação por distância cosine com pgvector",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "Uma query precisa ordenar documentos por distância cosine a partir de um embedding fornecido.\n\nQual expressão pgvector pertence ao ORDER BY?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`tenant_id <=> $1`", correct: false },
            { letter: "B", text: "`embedding = $1`", correct: false },
            { letter: "C", text: "`embedding <=> $1`", correct: true },
            { letter: "D", text: "`embedding <-> $1`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. tenant_id é metadado estruturado, não a coluna de embedding." },
            { correct: false, text: "Incorreta. Igualdade não ranqueia vizinhos mais próximos." },
            { correct: true, text: "Correta. `<=>` calcula distância cosine entre vetores." },
            { correct: false, text: "Incorreta. `<->` calcula distância euclidiana." }
        ],
        glossary: [
            "pgvector: extensão do PostgreSQL para vetores.",
            "distância cosine: métrica baseada no cosseno entre vetores.",
            "ORDER BY: cláusula SQL de ordenação.",
            "embedding: representação vetorial de um dado.",
            "nearest neighbor: vizinho mais próximo."
        ],
        generalExplanation: [
            "Use o operador vetorial que corresponde à métrica de similaridade usada pela workload de embeddings.",
            "`<=>` é o operador de distância cosine do pgvector.",
            "`<->` seria distância euclidiana e `=` não ranqueia similaridade."
        ],
        realWorld: [
            "Uma busca semântica pode ordenar chunks por similaridade cosine com o embedding da pergunta.",
            "Escolher o operador correto garante resultados relevantes."
        ]
    },
    {
        id: 2,
        title: "Risco de work_mem global muito alto no PostgreSQL",
        domain: "D2.4 | Configure compute, memory, and storage for PostgreSQL",
        prompt: "Um administrador considera definir work_mem com um valor global muito alto em um servidor com muitas queries vetoriais e sorts concorrentes.\n\nQual é o principal risco?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "O valor reduz automaticamente toda dimensão de vetor.", correct: false },
            { letter: "B", text: "A setting converte HNSW em IVFFlat.", correct: false },
            { letter: "C", text: "A setting desabilita SSL.", correct: false },
            { letter: "D", text: "Cada operação pode alocar work_mem, criando pressão agregada de out-of-memory.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Settings de memória não alteram dimensões armazenadas de vetores." },
            { correct: false, text: "Incorreta. Tipos de índice não são convertidos alterando work_mem." },
            { correct: false, text: "Incorreta. Criptografia de transporte é configurada separadamente." },
            { correct: true, text: "Correta. work_mem pode ser alocado por operação e por worker paralelo, então a concorrência multiplica o uso de memória." }
        ],
        glossary: [
            "work_mem: parâmetro de memória por operação de sort/hash no PostgreSQL.",
            "out-of-memory: condição de esgotamento de memória.",
            "parallel worker: processo paralelo de execução de query.",
            "HNSW: algoritmo de índice ANN.",
            "IVFFlat: índice ANN baseado em listas invertidas."
        ],
        generalExplanation: [
            "Parâmetros de memória devem ser dimensionados para a concorrência, não apenas para a necessidade de uma query.",
            "work_mem é alocado por operação e por worker.",
            "Valores globais muito altos podem causar OOM sob carga."
        ],
        realWorld: [
            "Um servidor com muitas queries vetoriais simultâneas pode esgotar memória se work_mem for superdimensionado.",
            "Ajustar por sessão ou por workload é mais seguro."
        ]
    },
    {
        id: 3,
        title: "Política de evicção allkeys-lru no Azure Managed Redis",
        domain: "D3.1 | Implement Azure Managed Redis caching, expiration, and eviction",
        prompt: "Um cache usa volatile-lru, mas a maior parte da memória é consumida por chaves sem TTL e, portanto, não elegíveis para evicção.\n\nQual política permite evicção LRU em todas as chaves?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`noeviction`", correct: false },
            { letter: "B", text: "`allkeys-lru`", correct: true },
            { letter: "C", text: "`allkeys-random` apenas porque LRU não é suportado", correct: false },
            { letter: "D", text: "`volatile-lru`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. noeviction rejeita escritas em vez de liberar chaves." },
            { correct: true, text: "Correta. allkeys-lru considera todas as chaves para evicção least-recently-used." },
            { correct: false, text: "Incorreta. LRU em todas as chaves é suportado." },
            { correct: false, text: "Incorreta. volatile-lru considera apenas chaves com expiração." }
        ],
        glossary: [
            "eviction policy: política de remoção de chaves quando a memória está cheia.",
            "LRU: Least Recently Used.",
            "TTL: Time To Live.",
            "volatile-lru: evicção LRU apenas em chaves com expiração.",
            "allkeys-lru: evicção LRU em todas as chaves."
        ],
        generalExplanation: [
            "Escolha uma política de evicção cujo conjunto de candidatos corresponda à forma como a expiração é aplicada às chaves.",
            "allkeys-lru considera todas as chaves.",
            "volatile-lru ignora chaves sem TTL."
        ],
        realWorld: [
            "Um cache com muitas chaves persistentes deve usar allkeys-lru para evitar esgotamento de memória.",
            "A política correta mantém o cache operacional sob pressão."
        ]
    },
    {
        id: 4,
        title: "Filtro de metadados e ordenação vetorial em RAG",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "Uma query RAG deve retornar cinco chunks de política para o tenant t17 e document_type='manual'.\n\nQual sequência é correta?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Ordenar apenas por document_type e omitir a distância vetorial", correct: false },
            { letter: "B", text: "Filtrar tenant e document type no WHERE, ordenar por distância do embedding e então LIMIT 5", correct: true },
            { letter: "C", text: "Retornar linhas de todos os tenants e pedir ao modelo que as descarte", correct: false },
            { letter: "D", text: "LIMIT 5 antes de qualquer restrição de metadados", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Ordenação apenas por metadados não é recuperação semântica." },
            { correct: true, text: "Correta. A query SQL deve impor escopo estruturado e ranquear linhas correspondentes por distância vetorial." },
            { correct: false, text: "Incorreta. O modelo não deve ser responsável pelo isolamento de tenant." },
            { correct: false, text: "Incorreta. Limitar candidatos sem filtro pode excluir as linhas válidas mais próximas." }
        ],
        glossary: [
            "RAG: Retrieval-Augmented Generation.",
            "metadata filter: filtro por metadados estruturados.",
            "LIMIT: cláusula que restringe o número de resultados.",
            "tenant: cliente isolado logicamente.",
            "chunk: fragmento de documento usado como contexto."
        ],
        generalExplanation: [
            "Aplique filtros de metadados na query de recuperação antes de retornar o contexto top-k para a camada de geração.",
            "Filtre tenant e document_type no WHERE.",
            "Ordene por distância e aplique LIMIT 5."
        ],
        realWorld: [
            "Um assistente de políticas pode recuperar apenas chunks do tenant correto e do tipo de documento desejado.",
            "O filtro no banco garante isolamento e relevância."
        ]
    },
    {
        id: 5,
        title: "Nível de consistência Session no Cosmos DB",
        domain: "D1.2 | Optimize Cosmos DB query performance and RU consumption",
        prompt: "Uma sessão de compra precisa ler suas próprias atualizações recentes de carrinho, aceitando que outros usuários possam ver dados ligeiramente desatualizados.\n\nQual nível de consistência é o melhor encaixe?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Eventual", correct: false },
            { letter: "B", text: "Bounded staleness com um limite global desnecessariamente estrito", correct: false },
            { letter: "C", text: "Session", correct: true },
            { letter: "D", text: "Strong", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Eventual não garante leitura imediata da própria escrita." },
            { correct: false, text: "Incorreta. Um limite global de staleness não é necessário para esse requisito de sessão." },
            { correct: true, text: "Correta. Session consistency oferece read-your-writes dentro do token de sessão." },
            { correct: false, text: "Incorreta. Strong fornece garantias mais amplas que o necessário, com maior tradeoff." }
        ],
        glossary: [
            "consistency level: nível de garantia de leitura no Cosmos DB.",
            "Session: consistência com read-your-writes por sessão.",
            "read-your-writes: ler as próprias gravações.",
            "bounded staleness: atraso máximo configurável.",
            "Strong: consistência linearizável."
        ],
        generalExplanation: [
            "Session consistency é a escolha comum para comportamento read-your-writes por usuário.",
            "Ela garante que a sessão veja suas próprias escritas.",
            "Strong seria mais caro do que o necessário."
        ],
        realWorld: [
            "Um carrinho de compras pode usar Session para mostrar atualizações imediatas ao próprio usuário.",
            "Outros usuários podem ver dados ligeiramente antigos sem impacto."
        ]
    },
    {
        id: 6,
        title: "Cache de credenciais e connection pool no PostgreSQL",
        domain: "D2.6 | Optimize PostgreSQL connections for throughput and latency",
        prompt: "Uma API Python obtém um novo token Microsoft Entra e abre uma nova conexão PostgreSQL para cada pequena query.\n\nQual design melhora o caminho da request?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Abrir mais conexões sem limite", correct: false },
            { letter: "B", text: "Hard-code de um token expirado na imagem", correct: false },
            { letter: "C", text: "Desabilitar SSL para encurtar o handshake", correct: false },
            { letter: "D", text: "Fazer cache de credenciais adequadamente e usar um connection pool limitado", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Conexões sem limite aumentam a pressão de recursos." },
            { correct: false, text: "Incorreta. Tokens embutidos expirados são inseguros e falham na autenticação." },
            { correct: false, text: "Incorreta. Segurança de transporte não deve ser enfraquecida." },
            { correct: true, text: "Correta. Reuso de credenciais e pooling reduzem autenticação e setup repetidos, limitando o uso de recursos." }
        ],
        glossary: [
            "connection pool: pool reutilizável de conexões de banco.",
            "token Microsoft Entra: credencial de acesso do Entra ID.",
            "handshake: negociação inicial de conexão.",
            "throughput: taxa de processamento.",
            "latency: latência de resposta."
        ],
        generalExplanation: [
            "Otimize tanto a aquisição de credenciais quanto o reuso de conexões em vez de reconstruir o caminho completo a cada query.",
            "Cache de token evita autenticação repetida.",
            "Pooling limita e reutiliza conexões."
        ],
        realWorld: [
            "Uma API de alta frequência pode reduzir latência com cache de token e pool de conexões.",
            "Isso também protege o banco de excesso de conexões."
        ]
    },
    {
        id: 7,
        title: "Índice vetorial DiskANN no Cosmos DB",
        domain: "D1.3 | Store embeddings and execute vector similarity search",
        prompt: "Uma coleção de 2.048 dimensões contém milhões de vetores e precisa de recuperação approximate nearest-neighbor de baixa latência com baixo consumo de RU.\n\nQual índice vetorial do Cosmos DB é o melhor ponto de partida?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um índice scalar hash", correct: false },
            { letter: "B", text: "Sem índice vetorial", correct: false },
            { letter: "C", text: "flat", correct: false },
            { letter: "D", text: "DiskANN", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Índice scalar não ranqueia similaridade vetorial." },
            { correct: false, text: "Incorreta. Omitir índice vetorial não atende à meta de latência e RU." },
            { correct: false, text: "Incorreta. flat é exato e limitado a dimensões menores." },
            { correct: true, text: "Correta. DiskANN é projetado para busca approximate eficiente em coleções maiores de vetores." }
        ],
        glossary: [
            "DiskANN: índice vetorial approximate do Cosmos DB.",
            "RU: Request Unit, unidade de custo do Cosmos DB.",
            "ANN: Approximate Nearest Neighbor.",
            "flat: índice vetorial exato.",
            "vector index: índice para busca por similaridade."
        ],
        generalExplanation: [
            "Para recuperação approximate de grande escala e alta dimensionalidade, avalie DiskANN em vez de busca flat exata.",
            "DiskANN equilibra latência e custo de RU.",
            "flat não escala bem para milhões de vetores de alta dimensão."
        ],
        realWorld: [
            "Um catálogo com milhões de embeddings pode usar DiskANN para busca rápida e econômica.",
            "Isso mantém o consumo de RU controlado."
        ]
    },
    {
        id: 8,
        title: "Configurações de conexão com Microsoft Entra no PostgreSQL",
        domain: "D2.1 | Connect and query Azure Database for PostgreSQL by using the SDK",
        prompt: "Uma workload Python usa autenticação Microsoft Entra no Azure Database for PostgreSQL.\n\nQuais DUAS configurações de conexão são exigidas pelo padrão documentado?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Solicitar um access token para `https://ossrdbms-aad.database.windows.net/.default`", correct: true },
            { letter: "B", text: "Exigir SSL para a conexão de banco", correct: true },
            { letter: "C", text: "Desabilitar criptografia para permitir autenticação por token", correct: false },
            { letter: "D", text: "Usar um session token do Cosmos DB como senha", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Esse escopo solicita um access token PostgreSQL do Microsoft Entra ID." },
            { correct: true, text: "Correta. SSL protege a conexão do cliente e faz parte do padrão de conexão." },
            { correct: false, text: "Incorreta. Autenticação por token não exige desabilitar segurança de transporte." },
            { correct: false, text: "Incorreta. Session tokens do Cosmos DB não autenticam no PostgreSQL." }
        ],
        glossary: [
            "Microsoft Entra ID: serviço de identidade do Azure.",
            "access token: credencial de acesso emitida pelo Entra ID.",
            "SSL: protocolo de segurança de transporte.",
            "scope: escopo do recurso para o qual o token é solicitado.",
            "PostgreSQL: banco relacional open source."
        ],
        generalExplanation: [
            "Use o escopo de token do Azure PostgreSQL e uma conexão protegida por SSL ao autenticar com Microsoft Entra ID.",
            "O token deve ser solicitado para `ossrdbms-aad.database.windows.net`.",
            "SSL é exigido no padrão documentado."
        ],
        realWorld: [
            "Uma aplicação Python pode autenticar no PostgreSQL sem senha usando Microsoft Entra ID.",
            "O token e o SSL garantem segurança e compatibilidade."
        ]
    },
    {
        id: 9,
        title: "Mismatch de dimensões na vector policy do Cosmos DB",
        domain: "D1.3 | Store embeddings and execute vector similarity search",
        prompt: "Uma vector policy do Cosmos DB define /embedding com 768 dimensões, mas a aplicação agora envia vetores com 1.536 valores.\n\nQual propriedade da policy conflita com os novos embeddings?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`dimensions`", correct: true },
            { letter: "B", text: "`path`", correct: false },
            { letter: "C", text: "`distanceFunction`", correct: false },
            { letter: "D", text: "`dataType`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. O valor de dimensions deve corresponder ao número de valores em cada vetor armazenado no path." },
            { correct: false, text: "Incorreta. path identifica onde o vetor é armazenado; não define o comprimento do vetor." },
            { correct: false, text: "Incorreta. distanceFunction seleciona a métrica de similaridade e não define o comprimento do vetor." },
            { correct: false, text: "Incorreta. dataType define a representação numérica dos elementos, não o número de elementos." }
        ],
        glossary: [
            "vector policy: configuração do Cosmos DB para embeddings.",
            "dimensions: número de valores de um vetor.",
            "distanceFunction: métrica de similaridade (cosine, euclidean, dotproduct).",
            "path: caminho JSON da propriedade vetorial.",
            "dataType: tipo numérico dos elementos do vetor."
        ],
        generalExplanation: [
            "Alterar configuração vetorial imutável exige um novo container e uma migração de dados controlada.",
            "A propriedade dimensions deve corresponder ao tamanho real dos embeddings.",
            "As demais propriedades não definem o comprimento do vetor."
        ],
        realWorld: [
            "Trocar o modelo de embedding de 768 para 1.536 dimensões exige recriar o container.",
            "A migração deve ser planejada para evitar inconsistências."
        ]
    },
    {
        id: 10,
        title: "Ajuste de probes no IVFFlat para melhorar recall",
        domain: "D2.3 | Optimize pgvector indexes for latency and compute",
        prompt: "Uma query IVFFlat é rápida, mas perde muitas linhas relevantes. A equipe pode aceitar mais trabalho de query.\n\nQual parâmetro deve ser aumentado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`secret_refresh_interval`", correct: false },
            { letter: "B", text: "`probes`", correct: true },
            { letter: "C", text: "`maxDeliveryCount`", correct: false },
            { letter: "D", text: "`minReplicas`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Controla refresh de referências do Key Vault em providers do App Configuration." },
            { correct: true, text: "Correta. Um valor maior de probes pesquisa mais listas do IVFFlat e normalmente melhora o recall." },
            { correct: false, text: "Incorreta. É uma setting do Service Bus." },
            { correct: false, text: "Incorreta. É uma setting de scaling do Container Apps." }
        ],
        glossary: [
            "IVFFlat: índice ANN baseado em listas invertidas.",
            "probes: número de listas consultadas em uma busca IVFFlat.",
            "recall: proporção de vizinhos verdadeiros recuperados.",
            "ANN: Approximate Nearest Neighbor.",
            "pgvector: extensão vetorial do PostgreSQL."
        ],
        generalExplanation: [
            "IVFFlat probes troca trabalho de busca e latência adicionais por melhor recall.",
            "Aumentar probes melhora a qualidade dos resultados.",
            "As demais opções pertencem a outros serviços."
        ],
        realWorld: [
            "Uma equipe pode aumentar probes para melhorar a qualidade da busca vetorial.",
            "O tradeoff é maior latência de query."
        ]
    },
    {
        id: 11,
        title: "Point read com partition key no Cosmos DB",
        domain: "D1.1 | Connect to Azure Cosmos DB for NoSQL by using the SDK",
        prompt: "Um container é particionado por /customerId. A aplicação conhece o id e o customerId de um item.\n\nQual operação é normalmente a recuperação mais eficiente?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Uma query SELECT * cross-partition", correct: false },
            { letter: "B", text: "Um point read com id e partition key", correct: true },
            { letter: "C", text: "Uma query de similaridade vetorial", correct: false },
            { letter: "D", text: "Um change feed processor", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um scan cross-partition faz mais trabalho que o necessário." },
            { correct: true, text: "Correta. Um point read endereça diretamente um item em uma partição lógica." },
            { correct: false, text: "Incorreta. Busca vetorial ranqueia por distância de embedding." },
            { correct: false, text: "Incorreta. Change feed processa mudanças de itens em vez de recuperar um item conhecido." }
        ],
        glossary: [
            "point read: leitura direta de um item por id e partition key.",
            "partition key: chave que define a partição lógica.",
            "cross-partition: operação que varre múltiplas partições.",
            "change feed: fluxo de mudanças do Cosmos DB.",
            "Cosmos DB: banco NoSQL multimodelo do Azure."
        ],
        generalExplanation: [
            "Quando ambos os identificadores são conhecidos, use point read em vez de emitir uma query.",
            "Point read é a operação mais eficiente e econômica em RU.",
            "As demais opções fazem trabalho desnecessário."
        ],
        realWorld: [
            "Uma API pode recuperar um pedido específico de um cliente com point read.",
            "Isso minimiza latência e consumo de RU."
        ]
    },
    {
        id: 12,
        title: "Cache-aside após miss no Redis",
        domain: "D3.1 | Implement Azure Managed Redis caching, expiration, and eviction",
        prompt: "Uma API usa cache-aside para features de produto armazenadas no PostgreSQL.\n\nO que deve acontecer após um cache miss no Redis?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Tratar a entrada ausente como prova de que o produto não existe", correct: false },
            { letter: "B", text: "Ler o PostgreSQL, colocar o resultado no Redis com expiração apropriada e retorná-lo", correct: true },
            { letter: "C", text: "Criar uma revision do Container Apps", correct: false },
            { letter: "D", text: "Retornar erro sem consultar o PostgreSQL", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. O cache não é autoritativo para existência." },
            { correct: true, text: "Correta. Cache-aside carrega o valor autoritativo sob demanda e popula o cache." },
            { correct: false, text: "Incorreta. Deployment de aplicação não tem relação com recuperação de dados." },
            { correct: false, text: "Incorreta. Um cache miss é esperado e deve cair para a fonte." }
        ],
        glossary: [
            "cache-aside: padrão que carrega dados no cache sob demanda.",
            "cache miss: ausência de uma chave no cache.",
            "TTL: Time To Live.",
            "Redis: armazenamento em memória usado como cache.",
            "PostgreSQL: banco relacional de origem."
        ],
        generalExplanation: [
            "Cache-aside mantém o store durável como autoritativo enquanto usa o Redis para acelerar leituras repetidas.",
            "Após um miss, leia a fonte e popule o cache.",
            "As demais opções tratam o cache como autoritativo ou ignoram a fonte."
        ],
        realWorld: [
            "Uma API de catálogo pode buscar features no PostgreSQL e cacheá-las no Redis.",
            "Isso reduz latência em leituras repetidas."
        ]
    },
    {
        id: 13,
        title: "Pooling centralizado com PgBouncer no Kubernetes",
        domain: "D2.6 | Optimize PostgreSQL connections for throughput and latency",
        prompt: "Uma plataforma Kubernetes tem milhares de pods. Um sidecar PgBouncer por pod ainda produz conexões de banco demais.\n\nQual topologia o arquiteto deve avaliar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um tópico do Event Grid como proxy SQL", correct: false },
            { letter: "B", text: "Sem pooling e uma nova conexão de banco por request", correct: false },
            { letter: "C", text: "Um serviço de pooling centralizado, aceitando um hop de rede extra", correct: true },
            { letter: "D", text: "Um servidor PostgreSQL separado por pod", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Event Grid não faz proxy de tráfego PostgreSQL." },
            { correct: false, text: "Incorreta. Conexões diretas por request aumentam o problema original." },
            { correct: true, text: "Correta. Pooling centralizado consolida muitas conexões de clientes, com um tradeoff de latência." },
            { correct: false, text: "Incorreta. Um servidor por pod é operacionalmente excessivo." }
        ],
        glossary: [
            "PgBouncer: pooler de conexões PostgreSQL.",
            "sidecar: container auxiliar executado junto ao principal.",
            "connection pooling: reuso de conexões de banco.",
            "network hop: salto adicional de rede.",
            "Kubernetes: orquestrador de containers."
        ],
        generalExplanation: [
            "Escolha a topologia de pooling equilibrando consolidação de conexões contra latência de rede e disponibilidade.",
            "Pooling centralizado reduz o número total de conexões ao banco.",
            "O custo é um hop de rede adicional."
        ],
        realWorld: [
            "Um cluster com milhares de pods pode usar um pooler central para proteger o banco.",
            "Isso evita esgotamento de conexões."
        ]
    },
    {
        id: 14,
        title: "HNSW para query speed e recall com build custoso",
        domain: "D2.3 | Optimize pgvector indexes for latency and compute",
        prompt: "Uma equipe pode aceitar builds de índice mais lentos e intensivos em memória em troca de query speed e recall fortes.\n\nQual índice approximate pgvector é o melhor ponto de partida?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "HNSW", correct: true },
            { letter: "B", text: "B-tree na coluna vetorial", correct: false },
            { letter: "C", text: "IVFFlat", correct: false },
            { letter: "D", text: "Nenhum índice, independentemente do tamanho da tabela", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. HNSW geralmente oferece um tradeoff melhor de query speed/recall a custo maior de build e memória." },
            { correct: false, text: "Incorreta. Uma B-tree não implementa busca vetorial nearest-neighbor." },
            { correct: false, text: "Incorreta. IVFFlat é mais leve de construir, mas tipicamente troca performance de query ou recall." },
            { correct: false, text: "Incorreta. Workloads grandes de busca approximate podem se beneficiar de índices vetoriais." }
        ],
        glossary: [
            "HNSW: algoritmo de índice ANN baseado em grafos hierárquicos.",
            "IVFFlat: índice ANN baseado em listas invertidas.",
            "B-tree: índice de árvore balanceada para dados escalares.",
            "recall: proporção de vizinhos verdadeiros recuperados.",
            "ANN: Approximate Nearest Neighbor."
        ],
        generalExplanation: [
            "Escolha HNSW quando a qualidade e a velocidade de retrieval em runtime justificarem maior custo de build e memória.",
            "HNSW oferece melhor recall a custo maior.",
            "As demais opções não atendem ao tradeoff desejado."
        ],
        realWorld: [
            "Uma workload de busca semântica de alto tráfego pode se beneficiar de HNSW.",
            "O custo de build é compensado pela qualidade em produção."
        ]
    },
    {
        id: 15,
        title: "Partition key e query parametrizada no Cosmos DB",
        domain: "D1.1 | Connect to Azure Cosmos DB for NoSQL by using the SDK",
        prompt: "Um serviço Python consulta pedidos de um tenant e de um status fornecido pelo usuário.\n\nQuais DUAS escolhas melhoram segurança e direcionamento da request?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Omitir a partition key para que todas as partições sejam varridas", correct: false },
            { letter: "B", text: "Concatenar o status diretamente na string SQL", correct: false },
            { letter: "C", text: "Passar a partition key do tenant nas query options", correct: true },
            { letter: "D", text: "Usar um named query parameter para o valor de status", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um scan cross-partition é desnecessário quando o tenant é conhecido." },
            { correct: false, text: "Incorreta. Concatenação de string é mais difícil de validar e manter." },
            { correct: true, text: "Correta. Fornecer a partition key direciona a execução para uma partição lógica." },
            { correct: true, text: "Correta. Um valor parametrizado evita construir texto de query a partir de entrada do usuário." }
        ],
        glossary: [
            "partition key: chave que define a partição lógica.",
            "query options: opções que incluem partition key na execução.",
            "named parameter: parâmetro nomeado em query parametrizada.",
            "cross-partition scan: varredura de múltiplas partições.",
            "SQL injection: ataque que explora concatenação de entrada."
        ],
        generalExplanation: [
            "Combine execução partition-aware com valores de query parametrizados para queries previsíveis e seguras no SDK.",
            "A partition key direciona a execução.",
            "O parâmetro nomeado protege contra injeção."
        ],
        realWorld: [
            "Uma API pode consultar pedidos de um tenant específico com segurança e eficiência.",
            "Isso reduz RU e evita riscos de segurança."
        ]
    },
    {
        id: 16,
        title: "Restrições de vector search no Azure Managed Redis Flash",
        domain: "D3.2 | Implement vector indexing in Azure Managed Redis",
        prompt: "Uma equipe planeja vector search em uma camada Flash do Azure Managed Redis e espera evicção sob pressão de memória.\n\nQuais restrições documentadas tornam esse design inválido?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Vector search exige volatile-lru no Flash", correct: false },
            { letter: "B", text: "Vector search não é suportado no Flash e exige NoEviction", correct: true },
            { letter: "C", text: "Vector search exige uma fila do Service Bus", correct: false },
            { letter: "D", text: "Vector search funciona apenas com acesso anônimo", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Flash e evicção volatile não atendem aos requisitos documentados." },
            { correct: true, text: "Correta. O recurso vetorial é suportado em camadas Memory, Balanced ou Compute compatíveis e usa NoEviction." },
            { correct: false, text: "Incorreta. Mensageria não tem relação com indexação no Redis." },
            { correct: false, text: "Incorreta. Modo de autenticação não é o requisito do índice vetorial." }
        ],
        glossary: [
            "Flash tier: camada de Redis otimizada para custo.",
            "NoEviction: política que não remove chaves automaticamente.",
            "vector index: índice para busca por similaridade.",
            "Azure Managed Redis: oferta gerenciada de Redis do Azure.",
            "RediSearch: módulo de busca do Redis."
        ],
        generalExplanation: [
            "Selecione uma camada suportada do Azure Managed Redis e uma política de memória adequada antes de criar a workload vetorial.",
            "Flash não é suportado para vector search.",
            "NoEviction é exigido."
        ],
        realWorld: [
            "Uma workload vetorial deve usar camadas Memory, Balanced ou Compute.",
            "Escolher a camada errada inviabiliza o índice vetorial."
        ]
    },
    {
        id: 17,
        title: "Invalidação de cache após atualização no PostgreSQL",
        domain: "D3.1 | Implement Azure Managed Redis caching, expiration, and eviction",
        prompt: "Um comando atualiza a entitlement de um cliente no PostgreSQL. A entitlement cacheada não pode permanecer stale até o TTL de uma hora expirar.\n\nO que o write path deve fazer?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Alterar a consistência do Cosmos DB", correct: false },
            { letter: "B", text: "Re-taggear a imagem da API", correct: false },
            { letter: "C", text: "Estender o TTL da chave stale", correct: false },
            { letter: "D", text: "Invalidar ou atualizar a chave Redis correspondente", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Cosmos DB não é o store neste cenário." },
            { correct: false, text: "Incorreta. Versionamento de imagem não atualiza valores cacheados." },
            { correct: false, text: "Incorreta. Um TTL maior aumenta a duração de dados stale." },
            { correct: true, text: "Correta. A entrada de cache deve ser removida ou atualizada quando o dado autoritativo muda." }
        ],
        glossary: [
            "cache invalidation: remoção ou atualização de entradas de cache.",
            "stale data: dado desatualizado no cache.",
            "TTL: Time To Live.",
            "write path: caminho de escrita da aplicação.",
            "entitlement: direito ou permissão de um cliente."
        ],
        generalExplanation: [
            "A invalidação de cache deve fazer parte do workflow de mudança de dados quando valores stale são inaceitáveis.",
            "O write path deve remover ou atualizar a chave correspondente.",
            "As demais opções não atualizam o cache."
        ],
        realWorld: [
            "Após atualizar uma entitlement no banco, a API deve invalidar o cache para evitar dados stale.",
            "Isso garante consistência percebida pelo usuário."
        ]
    },
    {
        id: 18,
        title: "Vector embedding policy no Cosmos DB",
        domain: "D1.3 | Store embeddings and execute vector similarity search",
        prompt: "Um container armazena embeddings em /embedding.\n\nQual configuração do container informa ao Cosmos DB o path, as dimensões, o data type e a distance function desses vetores?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Uma retention policy do ACR", correct: false },
            { letter: "B", text: "Uma vector embedding policy", correct: true },
            { letter: "C", text: "Um change feed lease prefix", correct: false },
            { letter: "D", text: "Uma rule de subscription do Service Bus", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Retention policy do registry gerencia manifests de imagem." },
            { correct: true, text: "Correta. A vector policy descreve o path do embedding e suas características vetoriais." },
            { correct: false, text: "Incorreta. Um lease prefix identifica deployments do change feed processor." },
            { correct: false, text: "Incorreta. Subscription rules filtram mensagens." }
        ],
        glossary: [
            "vector policy: configuração que descreve embeddings no Cosmos DB.",
            "embedding path: caminho JSON da propriedade vetorial.",
            "distance function: métrica de similaridade.",
            "data type: tipo numérico dos elementos do vetor.",
            "dimensions: número de valores do vetor."
        ],
        generalExplanation: [
            "Vector search exige uma vector policy que corresponda a como os embeddings são armazenados.",
            "A policy define path, dimensions, data type e distance function.",
            "As demais opções pertencem a outros serviços."
        ],
        realWorld: [
            "Um container com embeddings deve declarar uma vector policy para permitir busca vetorial.",
            "Sem a policy, o Cosmos DB não indexa os vetores corretamente."
        ]
    },
    {
        id: 19,
        title: "Efeito de capacidade ao mudar para Strong no Cosmos DB",
        domain: "D1.2 | Optimize Cosmos DB query performance and RU consumption",
        prompt: "Uma workload read-heavy do Cosmos DB muda de Session para Strong consistency sem aumentar RUs provisionadas.\n\nQual efeito de capacidade deve ser antecipado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "A partition key muda automaticamente", correct: false },
            { letter: "B", text: "O throughput de leitura dobra", correct: false },
            { letter: "C", text: "As operações de escrita param", correct: false },
            { letter: "D", text: "O throughput máximo de leitura é aproximadamente reduzido pela metade", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Consistência não modifica o particionamento do container." },
            { correct: false, text: "Incorreta. A garantia mais forte não dobra a capacidade." },
            { correct: false, text: "Incorreta. Escritas continuam suportadas." },
            { correct: true, text: "Correta. Leituras Strong usam duas réplicas, reduzindo o throughput máximo de leitura para a mesma alocação de RU." }
        ],
        glossary: [
            "Strong consistency: consistência linearizável.",
            "Session consistency: consistência por sessão.",
            "RU: Request Unit.",
            "replica: cópia de dados em uma partição.",
            "throughput: taxa de processamento."
        ],
        generalExplanation: [
            "Leituras Strong e bounded-staleness têm custo de réplica maior que níveis mais fracos de consistência.",
            "Isso reduz o throughput máximo de leitura.",
            "Planeje capacidade ao mudar de consistência."
        ],
        realWorld: [
            "Mudar para Strong pode exigir mais RUs para manter o mesmo throughput.",
            "Avalie o tradeoff antes da mudança."
        ]
    },
    {
        id: 20,
        title: "Coluna vector(1024) no pgvector",
        domain: "D2.2 | Model PostgreSQL schemas and choose data types and indexes",
        prompt: "Uma tabela deve garantir que todo embedding armazenado tenha exatamente 1.024 dimensões.\n\nQual tipo de coluna pgvector deve ser declarado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`bytea[]`", correct: false },
            { letter: "B", text: "`vector(1024)`", correct: true },
            { letter: "C", text: "`text(1024)`", correct: false },
            { letter: "D", text: "`jsonb` sem coluna vetorial", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um array de bytes não fornece operadores de similaridade do pgvector." },
            { correct: true, text: "Correta. vector(1024) declara o tipo pgvector com dimensão fixa." },
            { correct: false, text: "Incorreta. Um comprimento de texto não define um vetor de embedding." },
            { correct: false, text: "Incorreta. JSONB sozinho não fornece a coluna tipada de embedding exigida." }
        ],
        glossary: [
            "vector(n): tipo pgvector com dimensão fixa n.",
            "bytea: tipo binário do PostgreSQL.",
            "jsonb: tipo JSON binário do PostgreSQL.",
            "embedding: representação vetorial.",
            "pgvector: extensão vetorial do PostgreSQL."
        ],
        generalExplanation: [
            "Declare uma coluna vetorial de dimensão fixa que corresponda à saída do modelo de embedding.",
            "vector(1024) impõe a dimensão correta.",
            "As demais opções não fornecem tipagem vetorial adequada."
        ],
        realWorld: [
            "Uma tabela de RAG pode usar vector(1024) para garantir consistência dimensional.",
            "Isso evita erros de dimensão em runtime."
        ]
    },
    {
        id: 21,
        title: "Índice B-tree em tenant_id para filtros de igualdade",
        domain: "D2.2 | Model PostgreSQL schemas and choose data types and indexes",
        prompt: "A recuperação semântica sempre filtra por tenant_id antes de ranquear por distância vetorial.\n\nQual índice adicional suporta o predicado estruturado de tenant?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um segundo índice HNSW em tenant_id text", correct: false },
            { letter: "B", text: "Uma rule de tópico do Service Bus", correct: false },
            { letter: "C", text: "Um índice B-tree em tenant_id", correct: true },
            { letter: "D", text: "Um índice de manifest do ACR", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Índices HNSW indexam valores vetoriais, não igualdade de texto comum." },
            { correct: false, text: "Incorreta. Regras de mensageria não otimizam SQL." },
            { correct: true, text: "Correta. Uma B-tree é apropriada para filtros de igualdade em um identificador escalar de tenant." },
            { correct: false, text: "Incorreta. O ACR não indexa colunas de banco." }
        ],
        glossary: [
            "B-tree: índice de árvore balanceada.",
            "HNSW: algoritmo de índice ANN.",
            "tenant_id: identificador escalar de tenant.",
            "predicado: condição de filtro em SQL.",
            "metadata column: coluna usada em filtros estruturados."
        ],
        generalExplanation: [
            "Combine um índice vetorial com índices convencionais em colunas de metadados frequentemente filtradas.",
            "B-tree em tenant_id acelera a igualdade.",
            "HNSW não serve para igualdade textual."
        ],
        realWorld: [
            "Uma workload RAG multitenant pode filtrar por tenant antes da busca vetorial.",
            "O índice B-tree reduz o custo do filtro."
        ]
    },
    {
        id: 22,
        title: "Busca vetorial exata para perfect recall",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "Um pequeno conjunto de avaliação exige perfect recall e a latência é aceitável.\n\nQual plano de recuperação é o mais simples?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Converter todo embedding para texto puro", correct: false },
            { letter: "B", text: "Definir probes do IVFFlat como zero", correct: false },
            { letter: "C", text: "Executar busca vetorial exata sem índice approximate", correct: true },
            { letter: "D", text: "Usar HNSW e alegar perfect recall garantido", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Texto remove o comportamento de similaridade do pgvector." },
            { correct: false, text: "Incorreta. Zero probes não atende ao requisito de busca." },
            { correct: true, text: "Correta. Sem índice ANN, o pgvector pode executar busca exata com perfect recall." },
            { correct: false, text: "Incorreta. HNSW é approximate e não garante perfect recall." }
        ],
        glossary: [
            "exact search: busca que compara todos os vetores.",
            "ANN: Approximate Nearest Neighbor.",
            "perfect recall: recuperação de todos os vizinhos verdadeiros.",
            "IVFFlat: índice ANN baseado em listas invertidas.",
            "HNSW: algoritmo de índice ANN."
        ],
        generalExplanation: [
            "Busca exata é apropriada para workloads menores onde recall garantido importa mais que latência.",
            "Sem índice ANN, a busca é exata.",
            "HNSW e IVFFlat são approximate."
        ],
        realWorld: [
            "Um conjunto de avaliação pequeno pode usar busca exata para medir recall de índices approximate.",
            "Isso fornece um baseline confiável."
        ]
    },
    {
        id: 23,
        title: "RediSearch não pode ser adicionado após a criação da instância",
        domain: "D3.2 | Implement vector indexing in Azure Managed Redis",
        prompt: "Uma instância do Azure Managed Redis foi criada sem o módulo RediSearch. A equipe agora precisa de índices vetoriais nativos.\n\nO que ela deve planejar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Adicionar uma ACR task", correct: false },
            { letter: "B", text: "Habilitar o módulo alterando o TTL de uma chave", correct: false },
            { letter: "C", text: "Criar uma instância compatível com RediSearch habilitado, porque o módulo não pode ser adicionado depois", correct: true },
            { letter: "D", text: "Executar CREATE EXTENSION vector no Redis via PostgreSQL", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Uma ACR task constrói imagens de container." },
            { correct: false, text: "Incorreta. Expiração de chave não instala módulos." },
            { correct: true, text: "Correta. A seleção de módulo é uma decisão tomada na criação da instância Redis." },
            { correct: false, text: "Incorreta. Comandos de extensão do PostgreSQL não configuram o Redis." }
        ],
        glossary: [
            "RediSearch: módulo de busca do Redis.",
            "Azure Managed Redis: oferta gerenciada de Redis do Azure.",
            "vector index: índice para busca por similaridade.",
            "module: extensão de funcionalidade do Redis.",
            "instance: recurso provisionado do Redis."
        ],
        generalExplanation: [
            "Habilite RediSearch ao provisionar a instância Redis que hospedará índices vetoriais.",
            "O módulo não pode ser adicionado depois.",
            "Planeje a criação corretamente."
        ],
        realWorld: [
            "Uma equipe que precisa de vector search deve criar a instância Redis com RediSearch desde o início.",
            "Recriar a instância é necessário se o módulo estiver ausente."
        ]
    },
    {
        id: 24,
        title: "PgBouncer para reduzir connection churn",
        domain: "D2.6 | Optimize PostgreSQL connections for throughput and latency",
        prompt: "Um servidor é sobrecarregado por milhares de conexões curtas de uma API, muitas delas ociosas.\n\nQual recurso deve ser avaliado primeiro?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Pooling de conexões com PgBouncer", correct: true },
            { letter: "B", text: "Dead-lettering do Event Grid", correct: false },
            { letter: "C", text: "Change feed do Cosmos DB", correct: false },
            { letter: "D", text: "Geo-replication do ACR", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. PgBouncer reutiliza conexões de backend e reduz o churn de conexões." },
            { correct: false, text: "Incorreta. Dead-lettering retém eventos com falha." },
            { correct: false, text: "Incorreta. Change feed processa atualizações do Cosmos DB." },
            { correct: false, text: "Incorreta. Replicação de registry distribui imagens." }
        ],
        glossary: [
            "PgBouncer: pooler de conexões PostgreSQL.",
            "connection churn: criação e destruição frequente de conexões.",
            "idle connection: conexão ociosa.",
            "backend connection: conexão ao servidor de banco.",
            "pooling: reuso de conexões."
        ],
        generalExplanation: [
            "Pooling de conexões melhora throughput quando estabelecimento de conexão e sessões ociosas se tornam gargalos.",
            "PgBouncer reduz o churn.",
            "As demais opções pertencem a outros serviços."
        ],
        realWorld: [
            "Uma API com muitas conexões curtas pode se beneficiar de PgBouncer.",
            "Isso protege o banco de sobrecarga."
        ]
    },
    {
        id: 25,
        title: "Change feed processor com mesmo processor name e instance names únicos",
        domain: "D1.4 | Implement a Cosmos DB change feed processor",
        prompt: "Três hosts .NET v3 do change feed processor do Cosmos DB leem o mesmo container monitorado. Eles devem compartilhar o trabalho de um deployment e retomar de checkpoints armazenados após um restart.\n\nComo os hosts devem ser configurados?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar o mesmo instance name para todos os hosts, mas um processor name diferente para cada um.", correct: false },
            { letter: "B", text: "Usar o mesmo processor name e a mesma configuração de lease container, mas um instance name diferente para cada host.", correct: true },
            { letter: "C", text: "Manter um continuation token compartilhado em memória fora do processor e desabilitar leases.", correct: false },
            { letter: "D", text: "Dar a cada host um lease container separado e confiar no instance name para coordenar com os outros.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Mudar processor names separa escopos de lease, e instance names duplicados prejudicam a identidade dos hosts." },
            { correct: true, text: "Correta. A configuração compartilhada de processor e lease identifica um deployment; instance names únicos distinguem as instâncias participantes. O lease state armazena ownership e progresso." },
            { correct: false, text: "Incorreta. O change feed processor gerenciado usa leases duráveis, não um checkpoint em memória compartilhado." },
            { correct: false, text: "Incorreta. Containers separados não compartilham o estado necessário para balancear o trabalho como um único deployment." }
        ],
        glossary: [
            "change feed processor: componente que processa mudanças do Cosmos DB.",
            "lease container: container que armazena leases de processamento.",
            "processor name: identificador do deployment do processor.",
            "instance name: identificador de um host participante.",
            "checkpoint: marca de progresso armazenada."
        ],
        generalExplanation: [
            "Um change feed processor .NET v3 gerenciado coordena trabalho e salva progresso no lease container.",
            "Use um processor name e uma configuração de lease compartilhados com instance names únicos.",
            "Isso permite balanceamento e retomada após restart."
        ],
        realWorld: [
            "Três instâncias de um serviço podem processar o change feed em paralelo.",
            "O lease container coordena a distribuição de trabalho."
        ]
    },
    {
        id: 26,
        title: "Schema relacional com coluna vetorial para RAG multitenant",
        domain: "D2.2 | Model PostgreSQL schemas and choose data types and indexes",
        prompt: "Uma tabela RAG multitenant precisa de identificador durável, escopo de tenant, texto recuperável, metadados estruturados e busca por similaridade.\n\nQual schema é o mais apropriado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`tenant_id vector(1536), content integer`, sem identificador", correct: false },
            { letter: "B", text: "Uma tabela por query com todos os valores no nome da tabela", correct: false },
            { letter: "C", text: "`id primary key, tenant_id text, content text, metadata jsonb, embedding vector(1536)`", correct: true },
            { letter: "D", text: "`embedding text` como única coluna", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Tipos de tenant e content são inadequados e a linha não tem identidade." },
            { correct: false, text: "Incorreta. Tabelas dinâmicas por query não são um modelo de dados sólido." },
            { correct: true, text: "Correta. O schema separa identidade, metadados de segurança, conteúdo, metadados flexíveis e embeddings tipados." },
            { correct: false, text: "Incorreta. Um embedding em texto não pode usar operadores do pgvector e omite dados necessários." }
        ],
        glossary: [
            "primary key: chave primária da tabela.",
            "jsonb: tipo JSON binário do PostgreSQL.",
            "vector(1536): coluna vetorial de dimensão fixa.",
            "tenant_id: identificador escalar de tenant.",
            "metadata: metadados estruturados adicionais."
        ],
        generalExplanation: [
            "Um schema vetorial útil retém metadados relacionais e conteúdo de origem ao lado de um embedding corretamente dimensionado.",
            "O schema deve incluir id, tenant_id, content, metadata e embedding.",
            "As demais opções omitem partes essenciais."
        ],
        realWorld: [
            "Uma tabela RAG multitenant pode armazenar chunks com metadados e embeddings.",
            "O schema suporta filtros e busca vetorial."
        ]
    },
    {
        id: 27,
        title: "Indexação padrão ampla no Cosmos DB",
        domain: "D1.2 | Optimize Cosmos DB query performance and RU consumption",
        prompt: "Um novo container do Cosmos DB for NoSQL usa a indexing policy padrão.\n\nQual comportamento de propriedades a equipe deve esperar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Apenas a propriedade id é indexada", correct: false },
            { letter: "B", text: "Apenas propriedades vetoriais são indexadas", correct: false },
            { letter: "C", text: "Nenhuma propriedade é indexada até que cada path seja adicionado", correct: false },
            { letter: "D", text: "Todas as propriedades do item são indexadas automaticamente, a menos que excluídas", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. O padrão inclui mais que id." },
            { correct: false, text: "Incorreta. Propriedades escalares também são indexadas por padrão." },
            { correct: false, text: "Incorreta. Isso descreve um design opt-in, não o padrão." },
            { correct: true, text: "Correta. A policy padrão indexa toda propriedade com índices range." }
        ],
        glossary: [
            "indexing policy: configuração de indexação do Cosmos DB.",
            "range index: tipo de índice padrão do Cosmos DB.",
            "path: caminho JSON de uma propriedade.",
            "opt-in: modelo em que paths precisam ser adicionados.",
            "default policy: policy aplicada quando nenhuma é especificada."
        ],
        generalExplanation: [
            "Comece a partir do índice amplo padrão e então exclua paths que não suportam padrões de consulta.",
            "A policy padrão indexa todas as propriedades.",
            "Ajustes devem ser guiados por queries reais."
        ],
        realWorld: [
            "Um container novo indexa tudo por padrão, consumindo RU em escritas.",
            "Excluir paths não usados reduz custo."
        ]
    },
    {
        id: 28,
        title: "vector_cosine_ops para operador <=>",
        domain: "D2.3 | Optimize pgvector indexes for latency and compute",
        prompt: "Uma query usa distância cosine com `embedding <=> $1`.\n\nQual operator class de índice deve corresponder a essa métrica de distância?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`vector_cosine_ops`", correct: true },
            { letter: "B", text: "`text_pattern_ops`", correct: false },
            { letter: "C", text: "`vector_l2_ops`", correct: false },
            { letter: "D", text: "`jsonb_path_ops`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. vector_cosine_ops corresponde ao operador de distância cosine." },
            { correct: false, text: "Incorreta. Essa operator class é para padrões de texto." },
            { correct: false, text: "Incorreta. vector_l2_ops suporta distância euclidiana com `<->`." },
            { correct: false, text: "Incorreta. Essa operator class é para indexação de JSONB." }
        ],
        glossary: [
            "operator class: classe de operador de um índice PostgreSQL.",
            "vector_cosine_ops: operator class para distância cosine.",
            "vector_l2_ops: operator class para distância euclidiana.",
            "pgvector: extensão vetorial do PostgreSQL.",
            "cosine distance: métrica de similaridade por cosseno."
        ],
        generalExplanation: [
            "O operador da query e a operator class do índice vetorial devem usar a mesma métrica de distância.",
            "`<=>` requer vector_cosine_ops.",
            "Métricas diferentes exigem operator classes diferentes."
        ],
        realWorld: [
            "Um índice HNSW criado com vector_cosine_ops acelera queries com `<=>`.",
            "Usar operator class incompatível inviabiliza o uso do índice."
        ]
    },
    {
        id: 29,
        title: "Capacidade de compute e storage para workload vetorial",
        domain: "D2.4 | Configure compute, memory, and storage for PostgreSQL",
        prompt: "O monitoramento mostra saturação sustentada de CPU durante queries de similaridade e storage quase cheio durante o crescimento do índice.\n\nQuais DUAS ações de capacidade são diretamente relevantes?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Adicionar um revision label do Container Apps", correct: false },
            { letter: "B", text: "Aumentar o storage provisionado antes que a capacidade se esgote", correct: true },
            { letter: "C", text: "Escalar compute para fornecer CPU adicional", correct: true },
            { letter: "D", text: "Aumentar o TTL de retry do Event Grid", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Revision labels são um recurso de roteamento de aplicação." },
            { correct: true, text: "Correta. Dados vetoriais e índices exigem headroom adequado de storage." },
            { correct: true, text: "Correta. Compute adicional pode aliviar pressão de CPU em queries vetoriais." },
            { correct: false, text: "Incorreta. Settings de entrega de eventos não alteram capacidade de banco." }
        ],
        glossary: [
            "compute: recursos de CPU/memória de um servidor.",
            "storage: armazenamento persistente.",
            "headroom: margem de capacidade disponível.",
            "CPU saturation: uso sustentado próximo ao limite.",
            "vector index growth: crescimento de índices vetoriais."
        ],
        generalExplanation: [
            "Workloads vetoriais devem ser dimensionadas em compute, memória e storage com base na pressão observada de recursos.",
            "Escale compute para aliviar CPU.",
            "Aumente storage antes do esgotamento."
        ],
        realWorld: [
            "Uma workload de busca vetorial pode precisar de mais CPU e storage conforme cresce.",
            "O monitoramento guia o dimensionamento."
        ]
    },
    {
        id: 30,
        title: "Ajuste de TTL para equilibrar frescor e hit rate",
        domain: "D3.1 | Implement Azure Managed Redis caching, expiration, and eviction",
        prompt: "Um TTL de cinco segundos mantém os dados muito frescos, mas faz quase toda request atingir o banco.\n\nQual ajuste deve ser avaliado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Remover o banco durável", correct: false },
            { letter: "B", text: "Definir todas as chaves para expirar imediatamente", correct: false },
            { letter: "C", text: "Aumentar o TTL para corresponder à janela aceitável de staleness", correct: true },
            { letter: "D", text: "Usar o modo ReceiveAndDelete", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. O Redis não deve se tornar a única cópia durável." },
            { correct: false, text: "Incorreta. Expiração imediata elimina o benefício do cache." },
            { correct: true, text: "Correta. Um TTL maior pode melhorar o hit rate quando o negócio aceita esse período de staleness." },
            { correct: false, text: "Incorreta. ReceiveAndDelete é um modo do Service Bus." }
        ],
        glossary: [
            "TTL: Time To Live.",
            "hit rate: proporção de requisições atendidas pelo cache.",
            "staleness: grau de desatualização aceitável.",
            "cache: armazenamento temporário de dados.",
            "durable store: armazenamento autoritativo e persistente."
        ],
        generalExplanation: [
            "A expiração equilibra frescor contra efetividade do cache e carga no sistema de origem.",
            "Aumentar o TTL melhora o hit rate.",
            "O valor deve refletir a janela de staleness aceitável."
        ],
        realWorld: [
            "Uma API pode ajustar o TTL para reduzir carga no banco.",
            "O tradeoff é maior staleness dos dados."
        ]
    },
    {
        id: 31,
        title: "Índice HNSW no Azure Managed Redis",
        domain: "D3.2 | Implement vector indexing in Azure Managed Redis",
        prompt: "Uma coleção grande no Redis precisa de busca approximate de baixa latência e pode aceitar um tradeoff de recall.\n\nQual índice é apropriado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "FLAT", correct: false },
            { letter: "B", text: "Uma B-tree do PostgreSQL", correct: false },
            { letter: "C", text: "Um lease index do Cosmos DB", correct: false },
            { letter: "D", text: "HNSW", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. FLAT realiza comparação exata e é geralmente melhor para conjuntos menores." },
            { correct: false, text: "Incorreta. Um índice PostgreSQL não indexa valores do Redis." },
            { correct: false, text: "Incorreta. Lease containers coordenam o processamento de change feed." },
            { correct: true, text: "Correta. HNSW fornece busca approximate nearest-neighbor para coleções maiores." }
        ],
        glossary: [
            "HNSW: algoritmo de índice ANN.",
            "FLAT: índice vetorial exato.",
            "ANN: Approximate Nearest Neighbor.",
            "recall: proporção de vizinhos verdadeiros recuperados.",
            "RediSearch: módulo de busca do Redis."
        ],
        generalExplanation: [
            "Use HNSW para recuperação vetorial approximate escalável no Redis e FLAT quando busca exata em conjuntos menores for aceitável.",
            "HNSW equilibra latência e recall.",
            "FLAT é exato mas custoso."
        ],
        realWorld: [
            "Uma coleção grande no Redis pode usar HNSW para busca rápida.",
            "O tradeoff de recall é aceitável para o caso de uso."
        ]
    },
    {
        id: 32,
        title: "Idempotência no change feed processor",
        domain: "D1.4 | Implement a Cosmos DB change feed processor",
        prompt: "Um processor escreve uma projeção downstream, falha antes do checkpoint e depois recebe a mesma mudança novamente.\n\nQual propriedade do handler previne efeitos de negócio duplicados?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Idempotência", correct: true },
            { letter: "B", text: "Acesso anônimo", correct: false },
            { letter: "C", text: "Modo ReceiveAndDelete", correct: false },
            { letter: "D", text: "Uma tag de imagem mutável", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Processamento idempotente torna a entrega repetida segura." },
            { correct: false, text: "Incorreta. Modo de autenticação não previne efeitos duplicados." },
            { correct: false, text: "Incorreta. ReceiveAndDelete é um modo do Service Bus e arriscaria perda." },
            { correct: false, text: "Incorreta. Comportamento de tag de imagem não tem relação." }
        ],
        glossary: [
            "idempotência: propriedade de uma operação que pode ser executada múltiplas vezes sem efeitos adicionais.",
            "change feed processor: componente que processa mudanças do Cosmos DB.",
            "at-least-once: garantia de entrega ao menos uma vez.",
            "checkpoint: marca de progresso armazenada.",
            "downstream projection: visão derivada consumida por outros sistemas."
        ],
        generalExplanation: [
            "O change feed processor é at-least-once, então consumidores devem tolerar reprocessamento.",
            "Handlers idempotentes evitam efeitos duplicados.",
            "As demais opções não tratam reprocessamento."
        ],
        realWorld: [
            "Uma projeção downstream pode ser reprocessada com segurança usando idempotência.",
            "Isso evita duplicação de dados."
        ]
    },
    {
        id: 33,
        title: "Hashes e JSON documents para RediSearch",
        domain: "D3.2 | Implement vector indexing in Azure Managed Redis",
        prompt: "Quais DUAS representações de documento no Redis podem armazenar vetores e metadados filtráveis para queries do RediSearch?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Manifests do ACR", correct: false },
            { letter: "B", text: "JSON documents", correct: true },
            { letter: "C", text: "Mensagens dead-letter do Service Bus", correct: false },
            { letter: "D", text: "Hashes", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Manifests de container não são documentos do Redis." },
            { correct: true, text: "Correta. Documentos JSON do Redis podem ser indexados para busca vetorial e de metadados." },
            { correct: false, text: "Incorreta. Mensagens dead-letter ficam no Service Bus." },
            { correct: true, text: "Correta. Hashes do Redis podem armazenar campos vetoriais e de metadados." }
        ],
        glossary: [
            "RediSearch: módulo de busca do Redis.",
            "Hash: estrutura de campos e valores do Redis.",
            "JSON document: documento JSON estruturado no Redis.",
            "metadata: campos filtráveis adicionais.",
            "vector field: campo que armazena vetores."
        ],
        generalExplanation: [
            "RediSearch pode indexar vetores e metadados armazenados em hashes ou documentos JSON do Redis.",
            "Hashes e JSON são as representações suportadas.",
            "As demais opções pertencem a outros serviços."
        ],
        realWorld: [
            "Uma workload vetorial no Redis pode usar hashes ou JSON para armazenar embeddings e metadados.",
            "A escolha depende do modelo de dados."
        ]
    },
    {
        id: 34,
        title: "Exclusão de path não usado na indexing policy",
        domain: "D1.2 | Optimize Cosmos DB query performance and RU consumption",
        prompt: "Documentos incluem /diagnosticBlob, uma propriedade grande nunca usada em filtros ou ordenações. As escritas consomem mais RUs que o esperado.\n\nQual mudança de indexação é mais relevante?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Aumentar o número de workers do change feed", correct: false },
            { letter: "B", text: "Adicionar a propriedade a todo índice composto", correct: false },
            { letter: "C", text: "Mudar toda leitura para strong consistency", correct: false },
            { letter: "D", text: "Excluir `/diagnosticBlob/*`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Workers do change feed não alteram a policy de indexação da origem." },
            { correct: false, text: "Incorreta. Indexação adicional aumenta o trabalho sem suportar uma query." },
            { correct: false, text: "Incorreta. Consistência não elimina manutenção de índice." },
            { correct: true, text: "Correta. Excluir um path não usado evita manter seu índice em escritas." }
        ],
        glossary: [
            "indexing policy: configuração de indexação do Cosmos DB.",
            "excluded path: path excluído da indexação.",
            "RU: Request Unit.",
            "composite index: índice composto por múltiplos campos.",
            "write cost: custo de RU em operações de escrita."
        ],
        generalExplanation: [
            "Indexação seletiva pode reduzir o custo de escrita quando propriedades grandes não participam de queries.",
            "Exclua `/diagnosticBlob/*`.",
            "As demais opções aumentam custo ou não tratam indexação."
        ],
        realWorld: [
            "Um container com campos grandes não usados em queries pode excluí-los da indexação.",
            "Isso reduz o consumo de RU em escritas."
        ]
    },
    {
        id: 35,
        title: "Backfill do change feed com lease scope independente",
        domain: "D1.4 | Implement a Cosmos DB change feed processor",
        prompt: "Uma aplicação .NET v3 já processa o change feed de latest-version do Cosmos DB em produção. Para um backfill único, ela precisa ler desde o início sem alterar o lease state de produção.\n\nO que o desenvolvedor deve fazer?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Mudar o processor existente para o modo all versions and deletes para ler desde o início do lifetime.", correct: false },
            { letter: "B", text: "Parar a produção, deletar seus leases e reiniciar com o mesmo processor name.", correct: false },
            { letter: "C", text: "Definir o start time no processor de produção já inicializado; ele pausará e rebobinará automaticamente.", correct: false },
            { letter: "D", text: "Criar um deployment de processor separado com um lease scope novo e configurar o start time from-beginning antes da primeira execução.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. O modo all versions and deletes tem regras de início e retenção diferentes; ele não fornece replay do lifetime." },
            { correct: false, text: "Incorreta. Deletar leases de produção destrói o estado de checkpoint que deve ser preservado." },
            { correct: false, text: "Incorreta. Opções de início são aplicadas na inicialização, não a um processor com leases existentes." },
            { correct: true, text: "Correta. Um novo deployment com lease scope novo não tem continuation salvo, então o start time configurado é aplicado sem mover o checkpoint de produção." }
        ],
        glossary: [
            "backfill: reprocessamento histórico de dados.",
            "lease scope: escopo de leases de um deployment.",
            "from-beginning: leitura desde o início do feed.",
            "checkpoint: marca de progresso armazenada.",
            "all versions and deletes: modo que captura todas as versões e exclusões."
        ],
        generalExplanation: [
            "Use um lease scope independente e inicialize um processor latest-version com o start time definido como DateTime.MinValue.ToUniversalTime().",
            "O progresso de lease existente tem precedência sobre um start time recém-configurado.",
            "Isso preserva a produção."
        ],
        realWorld: [
            "Um backfill pode reprocessar o change feed desde o início sem afetar o processamento de produção.",
            "O lease scope separado garante isolamento."
        ]
    },
    {
        id: 36,
        title: "Query parametrizada com psycopg",
        domain: "D2.1 | Connect and query Azure Database for PostgreSQL by using the SDK",
        prompt: "Uma query psycopg filtra registros por um valor recebido de uma requisição de API.\n\nQual padrão de chamada o desenvolvedor deve usar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Construir SQL concatenando o valor bruto da requisição", correct: false },
            { letter: "B", text: "Passar o valor separadamente como query parameter", correct: true },
            { letter: "C", text: "Armazenar a instrução SQL em uma tag do ACR", correct: false },
            { letter: "D", text: "Colocar o valor no nome da tabela", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Concatenação de string pode criar riscos de correção e injeção." },
            { correct: true, text: "Correta. Parâmetros do psycopg fazem bind seguro de valores sem construir texto SQL." },
            { correct: false, text: "Incorreta. Metadados de container não têm relação com execução SQL." },
            { correct: false, text: "Incorreta. Identificadores e valores têm papéis diferentes e isso não resolve o binding." }
        ],
        glossary: [
            "psycopg: driver PostgreSQL para Python.",
            "query parameter: valor passado separadamente da query.",
            "SQL injection: ataque que explora concatenação de entrada.",
            "binding: associação segura de valores a parâmetros.",
            "identifier: nome de tabela ou coluna."
        ],
        generalExplanation: [
            "Use parameter binding para valores de dados em queries do SDK PostgreSQL.",
            "Isso evita injeção e problemas de correção.",
            "As demais opções são inseguras ou incorretas."
        ],
        realWorld: [
            "Uma API pode filtrar registros com segurança usando parâmetros.",
            "O binding protege contra injeção."
        ]
    },
    {
        id: 37,
        title: "Reuso de CosmosClient no SDK Python",
        domain: "D1.1 | Connect to Azure Cosmos DB for NoSQL by using the SDK",
        prompt: "Uma API Python de alto throughput cria um novo CosmosClient para cada request.\n\nQual mudança segue melhor a orientação do SDK e reduz overhead de conexão?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Criar um CosmosClient e reutilizá-lo durante o lifetime da aplicação", correct: true },
            { letter: "B", text: "Criar dois clients para cada leitura de item", correct: false },
            { letter: "C", text: "Substituir o client por chamadas HTTP anônimas diretas", correct: false },
            { letter: "D", text: "Abrir um novo client para cada página de query", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. CosmosClient é projetado para reuso e gerencia conexões eficientemente." },
            { correct: false, text: "Incorreta. Clients adicionais por request aumentam o overhead." },
            { correct: false, text: "Incorreta. Operações de dados do Cosmos DB exigem clients autenticados." },
            { correct: false, text: "Incorreta. Paginação não exige um novo client." }
        ],
        glossary: [
            "CosmosClient: classe do SDK Python do Cosmos DB.",
            "lifetime: tempo de vida da aplicação.",
            "throughput: taxa de processamento.",
            "overhead: custo adicional de recursos.",
            "paging: paginação de resultados."
        ],
        generalExplanation: [
            "Reutilize um CosmosClient de longa duração em vez de construir clients repetidamente no request path.",
            "Isso reduz overhead de conexão.",
            "Clients por request são ineficientes."
        ],
        realWorld: [
            "Uma API de alta frequência pode reduzir latência reutilizando um único CosmosClient.",
            "O client gerencia conexões e pools internamente."
        ]
    },
    {
        id: 38,
        title: "Criação de índice vetorial após bulk load",
        domain: "D2.3 | Optimize pgvector indexes for latency and compute",
        prompt: "Uma migração fará bulk-load de milhões de linhas de embedding em uma tabela vazia.\n\nQuando o índice vetorial deve normalmente ser construído para a carga mais eficiente?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Após o bulk load", correct: true },
            { letter: "B", text: "Antes de a tabela existir", correct: false },
            { letter: "C", text: "Antes de cada INSERT individual", correct: false },
            { letter: "D", text: "Apenas após deletar a coluna de embedding", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Carregar primeiro evita manter o índice vetorial para cada linha inserida durante a operação em massa." },
            { correct: false, text: "Incorreta. Um índice não pode ser criado antes de sua tabela." },
            { correct: false, text: "Incorreta. Criação repetida de índice não é válida nem eficiente." },
            { correct: false, text: "Incorreta. Deletar a coluna vetorial remove os dados indexados." }
        ],
        glossary: [
            "bulk load: carga em massa de dados.",
            "vector index: índice para busca por similaridade.",
            "INSERT: comando SQL de inserção.",
            "pgvector: extensão vetorial do PostgreSQL.",
            "migration: migração de dados."
        ],
        generalExplanation: [
            "Para ingestão em massa, carregue os dados primeiro e crie o índice vetorial depois.",
            "Isso reduz o custo total da carga.",
            "As demais opções são inválidas ou ineficientes."
        ],
        realWorld: [
            "Uma migração inicial de embeddings pode carregar dados rapidamente e criar índices ao final.",
            "O tempo total de carga é reduzido."
        ]
    },
    {
        id: 39,
        title: "Rollback de transação em falha parcial",
        domain: "D2.1 | Connect and query Azure Database for PostgreSQL by using the SDK",
        prompt: "Uma transação insere uma linha de documento e sua linha de metadados. O segundo insert falha.\n\nO que a aplicação deve fazer para evitar commit de um resultado parcial?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Fazer commit do primeiro insert", correct: false },
            { letter: "B", text: "Criar uma nova ACR task", correct: false },
            { letter: "C", text: "Mover o erro para um filtro de subscription do Service Bus", correct: false },
            { letter: "D", text: "Fazer rollback da transação", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Fazer commit persistiria uma operação de negócio incompleta." },
            { correct: false, text: "Incorreta. Builds de imagem não controlam transações de banco." },
            { correct: false, text: "Incorreta. Filtros de subscription não desfazem escritas SQL." },
            { correct: true, text: "Correta. Rollback retorna a transação ao estado anterior às duas escritas." }
        ],
        glossary: [
            "transaction: unidade atômica de trabalho no banco.",
            "rollback: desfazimento de uma transação.",
            "commit: confirmação de uma transação.",
            "partial result: resultado incompleto de uma operação.",
            "unit of work: conjunto de operações tratadas como uma unidade."
        ],
        generalExplanation: [
            "Agrupe escritas relacionadas em uma transação e faça rollback quando a unidade de trabalho falhar.",
            "Isso evita resultados parciais.",
            "As demais opções não desfazem a escrita."
        ],
        realWorld: [
            "Uma operação que insere documento e metadados deve ser atômica.",
            "O rollback garante consistência."
        ]
    },
    {
        id: 40,
        title: "maintenance_work_mem para CREATE INDEX",
        domain: "D2.4 | Configure compute, memory, and storage for PostgreSQL",
        prompt: "Uma operação CREATE INDEX HNSW está fazendo spill e progredindo lentamente.\n\nQual parâmetro controla especificamente a memória disponível para operações de manutenção como CREATE INDEX?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`effective_cache_size` como RAM alocada", correct: false },
            { letter: "B", text: "`statement_timeout` como memória", correct: false },
            { letter: "C", text: "Apenas `work_mem`", correct: false },
            { letter: "D", text: "`maintenance_work_mem`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. effective_cache_size é uma estimativa do planner, não memória alocada para build de índice." },
            { correct: false, text: "Incorreta. statement_timeout controla duração, não memória." },
            { correct: false, text: "Incorreta. work_mem é usado principalmente por operações de query como sorts e hashes." },
            { correct: true, text: "Correta. maintenance_work_mem é usado por criação de índice e outras operações de manutenção." }
        ],
        glossary: [
            "maintenance_work_mem: memória para operações de manutenção no PostgreSQL.",
            "CREATE INDEX: comando SQL para criar índice.",
            "spill: derramamento de dados para disco por falta de memória.",
            "work_mem: memória por operação de query.",
            "effective_cache_size: estimativa do planner sobre cache do sistema."
        ],
        generalExplanation: [
            "Ajuste maintenance_work_mem com cautela quando a criação de índice vetorial estiver limitada por memória.",
            "Isso reduz spill e acelera o build.",
            "As demais opções não controlam memória de manutenção."
        ],
        realWorld: [
            "Um build HNSW lento pode ser acelerado aumentando maintenance_work_mem.",
            "O ajuste deve considerar a memória disponível no servidor."
        ]
    }
];