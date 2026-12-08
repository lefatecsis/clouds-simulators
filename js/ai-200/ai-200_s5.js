const originalQuestions = [
    {
        id: 1,
        title: "Instalação de dependências Python via remote build no Azure Functions",
        domain: "Connect to and consume Azure services",
        prompt: "Um app Python Azure Functions roda no Linux Elastic Premium. O pipeline de CI cria um ZIP contendo o código-fonte da aplicação e `requirements.txt`, mas não inclui os pacotes de terceiros instalados.\n\nVocê quer que o Azure instale as dependências Python no ambiente de build Linux da plataforma durante o deploy do ZIP. O app não usa `WEBSITE_RUN_FROM_PACKAGE`.\n\nQual configuração você deve usar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Definir apenas `PYTHON_ISOLATE_WORKER_DEPENDENCIES=1` antes do deploy do ZIP.", correct: false },
            { letter: "B", text: "Definir `SCM_DO_BUILD_DURING_DEPLOYMENT=true` e `ENABLE_ORYX_BUILD=true` antes do deploy do ZIP.", correct: true },
            { letter: "C", text: "Adicionar os nomes dos pacotes Python à seção `extensionBundle` do `host.json`.", correct: false },
            { letter: "D", text: "Definir `WEBSITE_RUN_FROM_PACKAGE=1` e deixar as configurações de remote build desabilitadas.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. `PYTHON_ISOLATE_WORKER_DEPENDENCIES` afeta a resolução de dependências do Python worker; ele não solicita um remote build do Oryx que instale pacotes a partir do `requirements.txt`." },
            { correct: true, text: "Correta. Essas configurações solicitam um remote build Linux para que o Oryx instale as dependências declaradas no `requirements.txt` em um ambiente compatível com o runtime do Functions." },
            { correct: false, text: "Incorreta. O extension bundle fornece extensões de binding do Functions; ele não substitui a instalação de pacotes Python a partir do `requirements.txt`." },
            { correct: false, text: "Incorreta. Rodar diretamente do pacote enviado não instala, por si só, dependências ausentes no pacote." }
        ],
        glossary: [
            "Azure Functions: serviço serverless de computação do Azure.",
            "Linux Elastic Premium: plano de hospedagem do Functions com scaling elástico.",
            "remote build: build executado no ambiente do Azure durante o deploy.",
            "Oryx: sistema de build usado pelo App Service/Functions para instalar dependências.",
            "ZIP deployment: método de deploy que envia a aplicação como arquivo ZIP.",
            "requirements.txt: arquivo que declara dependências Python."
        ],
        generalExplanation: [
            "Para um Python Function App no Linux Elastic Premium que precisa que o Azure instale dependências durante o deploy, habilite o remote build com <strong>SCM_DO_BUILD_DURING_DEPLOYMENT=true</strong> e <strong>ENABLE_ORYX_BUILD=true</strong>.",
            "Não combine esse cenário com <strong>WEBSITE_RUN_FROM_PACKAGE</strong>."
        ],
        realWorld: [
            "Um pipeline que envia apenas o código-fonte sem dependências instaladas precisa do remote build.",
            "O Oryx instala os pacotes do requirements.txt no ambiente Linux compatível com o runtime."
        ]
    },
    {
        id: 2,
        title: "Montagem de volume Azure Files no Container Apps",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um Container App usa um volume Azure Files chamado `models-volume`. O volume está declarado corretamente no nível do template do app, mas a aplicação ainda grava no filesystem local.\n\nQual configuração no nível do container é necessária para expor esse volume em `/models`?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Definir a tag da imagem do container como `models-volume`.", correct: false },
            { letter: "B", text: "Adicionar `models-volume` como nome de regra de escala KEDA.", correct: false },
            { letter: "C", text: "Adicionar uma entrada `volumeMounts` com `volumeName: models-volume` e `mountPath: /models` ao container da aplicação.", correct: true },
            { letter: "D", text: "Definir a target port do ingress do Container Apps como `/models`.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. O nome da imagem não tem relação com a montagem de um volume declarado." },
            { correct: false, text: "Incorreta. Nomes de regras de escala configuram triggers de autoscaling, não mounts de filesystem." },
            { correct: true, text: "Correta. A declaração de volume no nível do app torna o storage disponível ao template, enquanto o volumeMount do container o mapeia para um caminho no filesystem." },
            { correct: false, text: "Incorreta. Target ports de ingress são portas numéricas de rede, não caminhos de mount de volume." }
        ],
        glossary: [
            "Container Apps: serviço serverless gerenciado para containers.",
            "volumeMounts: configuração que mapeia um volume para um caminho no container.",
            "Azure Files: serviço de file shares gerenciado do Azure.",
            "KEDA: Kubernetes Event-driven Autoscaling.",
            "ingress: componente que expõe o app à rede."
        ],
        generalExplanation: [
            "Um volume do Container Apps precisa ser referenciado pelo container específico através de <strong>volumeMounts</strong> para ficar acessível no caminho de mount desejado."
        ],
        realWorld: [
            "Modelos de IA armazenados em Azure Files podem ser montados em /models para uso por múltiplas réplicas.",
            "O volumeMount garante que o container acesse o compartilhamento de arquivos."
        ]
    },
    {
        id: 3,
        title: "Habilitação da extensão pgvector no PostgreSQL",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um novo servidor Azure Database for PostgreSQL tem o pgvector instalado no nível da plataforma, mas um banco de dados retorna `type \"vector\" does not exist` ao criar uma tabela com coluna vector.\n\nQual ação no nível do banco de dados é necessária?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Criar um índice HNSW antes de criar a tabela.", correct: false },
            { letter: "B", text: "Executar `CREATE TYPE vector AS TEXT;`.", correct: false },
            { letter: "C", text: "Executar `CREATE EXTENSION vector;` no banco de dados alvo, usando uma conta com privilégios suficientes.", correct: true },
            { letter: "D", text: "Definir `shared_buffers` como 25% da RAM.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um índice não pode ser criado em uma coluna vector até que o tipo pgvector esteja disponível e a tabela exista." },
            { correct: false, text: "Incorreta. Um tipo text definido pelo usuário não forneceria operadores de distância do pgvector nem suporte a índices ANN." },
            { correct: true, text: "Correta. A extensão pgvector precisa ser habilitada no banco de dados antes que os tipos e operadores vector estejam disponíveis nele." },
            { correct: false, text: "Incorreta. Tuning de memória pode afetar performance, mas não instala nem habilita a extensão vector em um banco de dados." }
        ],
        glossary: [
            "pgvector: extensão do PostgreSQL para armazenar e buscar vetores.",
            "CREATE EXTENSION: comando SQL que habilita uma extensão em um banco.",
            "vector: tipo de dados do pgvector para embeddings.",
            "HNSW: algoritmo de índice ANN.",
            "shared_buffers: parâmetro de memória do PostgreSQL."
        ],
        generalExplanation: [
            "Habilite a extensão pgvector em cada banco de dados que precisa dos tipos e operadores vector usando <strong>CREATE EXTENSION vector</strong>."
        ],
        realWorld: [
            "Uma aplicação que armazena embeddings precisa habilitar pgvector no banco antes de criar tabelas com colunas vector.",
            "O comando CREATE EXTENSION vector é necessário uma vez por banco de dados."
        ]
    },
    {
        id: 4,
        title: "Versionamento de secret no Key Vault para rollback",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Um serviço rotaciona o secret `PartnerToken` gravando um novo valor sob o mesmo nome de secret. A equipe quer que o Key Vault retenha o histórico de versões para que uma versão anterior ainda possa ser referenciada para rollback.\n\nQual operação melhor corresponde a esse design?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Criar um novo recurso Key Vault para cada valor de token.", correct: false },
            { letter: "B", text: "Chamar `set_secret(\"PartnerToken\", new_value)` usando o nome de secret existente, criando uma nova versão.", correct: true },
            { letter: "C", text: "Sobrescrever o valor na memória da aplicação sem atualizar o Key Vault.", correct: false },
            { letter: "D", text: "Armazenar o novo token como uma tag do Key Vault no secret antigo.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um vault separado por rotação é desnecessário e contraria o versionamento normal de secrets." },
            { correct: true, text: "Correta. Definir um novo valor para um nome de secret existente cria uma nova versão do secret, preservando o histórico de versões de acordo com o comportamento e os controles de retenção do Key Vault." },
            { correct: false, text: "Incorreta. Isso não rotaciona o secret gerenciado centralmente e não fornece histórico de versões no Key Vault." },
            { correct: false, text: "Incorreta. Tags são metadados e não versões de valor de secret." }
        ],
        glossary: [
            "Key Vault: serviço do Azure para armazenar secrets, chaves e certificados.",
            "secret version: versão de um secret criada a cada novo valor.",
            "set_secret: operação do SDK que define um valor de secret.",
            "secret rotation: processo de troca periódica de secrets.",
            "rollback: retorno a uma versão anterior."
        ],
        generalExplanation: [
            "Rotacione um valor de secret sob o mesmo nome de secret do Key Vault para criar uma nova versão, preservando versões anteriores para rollback controlado."
        ],
        realWorld: [
            "Uma equipe pode referenciar uma versão anterior do secret se a nova versão causar problemas.",
            "O histórico de versões do Key Vault permite rollback seguro."
        ]
    },
    {
        id: 5,
        title: "Publicação de imagem multi-arquitetura no ACR",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um registry deve publicar uma tag `inference:2026.09` que clientes possam puxar de máquinas `linux/amd64` ou `linux/arm64`. O build produz uma imagem separada para cada arquitetura.\n\nQuais DUAS ações são necessárias para publicar uma imagem multi-arquitetura sob a tag única?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Enviar os manifests de imagem específicos de cada arquitetura para o registry.", correct: true },
            { letter: "B", text: "Mesclar os dois Dockerfiles em um único arquivo de texto antes de enviar qualquer imagem.", correct: false },
            { letter: "C", text: "Armazenar ambos os root filesystems em uma camada de container e selecionar a arquitetura com uma variável de ambiente em runtime.", correct: false },
            { letter: "D", text: "Configurar dois registros DNS para o login server do ACR, um por arquitetura de CPU.", correct: false },
            { letter: "E", text: "Criar e enviar uma manifest list ou OCI image index que referencie os manifests amd64 e arm64.", correct: true }
        ],
        explanations: [
            { correct: true, text: "Correta. As imagens individuais de cada arquitetura precisam existir no registry para que o índice multi-arquitetura possa referenciar seus manifests." },
            { correct: false, text: "Incorreta. Um único Dockerfile não é necessário; a publicação multi-arquitetura é representada por uma manifest list/index, não pela concatenação de arquivos de build." },
            { correct: false, text: "Incorreta. Uma imagem multi-arquitetura usa manifests de plataforma separados; ela não combina root filesystems incompatíveis em uma camada." },
            { correct: false, text: "Incorreta. A seleção de arquitetura é feita a partir da manifest list da imagem pelo cliente de container, não via DNS." },
            { correct: true, text: "Correta. A manifest list ou image index mapeia a tag única para os manifests específicos de plataforma." }
        ],
        glossary: [
            "ACR: Azure Container Registry.",
            "manifest list: estrutura que agrupa manifests de múltiplas arquiteturas.",
            "OCI image index: equivalente OCI da manifest list.",
            "multi-architecture image: imagem que suporta múltiplas arquiteturas de CPU.",
            "linux/amd64: arquitetura x86_64.",
            "linux/arm64: arquitetura ARM 64-bit."
        ],
        generalExplanation: [
            "Publique os manifests específicos de plataforma e depois publique uma manifest list ou OCI image index que os referencie. O cliente de container seleciona a plataforma correspondente automaticamente."
        ],
        realWorld: [
            "Uma imagem que precisa rodar em servidores x86 e ARM pode ser publicada como multi-arquitetura.",
            "O cliente Docker seleciona automaticamente o manifest correto para sua plataforma."
        ]
    },
    {
        id: 6,
        title: "Startup timeout de container Linux no App Service",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um container customizado Linux no App Service precisa de cerca de 7 minutos para carregar um modelo grande antes de poder responder a requisições HTTP. O container está saudável após a inicialização, mas o App Service desiste durante o startup no timeout padrão e o reinicia repetidamente.\n\nQual app setting aborda diretamente esse requisito de tempo de startup?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Definir `WEBSITES_PORT` como 420 segundos.", correct: false },
            { letter: "B", text: "Aumentar o timeout de requisição HTTP apenas na aplicação cliente.", correct: false },
            { letter: "C", text: "Definir `SCM_DO_BUILD_DURING_DEPLOYMENT` como `420`.", correct: false },
            { letter: "D", text: "Aumentar `WEBSITES_CONTAINER_START_TIME_LIMIT` para um valor que cubra o período de inicialização esperado.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. WEBSITES_PORT especifica uma porta de escuta em cenários clássicos de container customizado, não uma duração de startup." },
            { correct: false, text: "Incorreta. A plataforma está encerrando a tentativa de startup antes de servir tráfego do usuário; alterar um timeout de cliente não muda o limite de startup do App Service." },
            { correct: false, text: "Incorreta. Essa setting está relacionada ao comportamento de build do deployment e não é o timeout de startup do container em runtime." },
            { correct: true, text: "Correta. Essa setting controla quanto tempo o App Service espera o container Linux ficar pronto durante o startup." }
        ],
        glossary: [
            "App Service: serviço PaaS do Azure para hospedar aplicações web.",
            "WEBSITES_CONTAINER_START_TIME_LIMIT: setting que define o tempo máximo de startup de container Linux.",
            "WEBSITES_PORT: setting que define a porta de escuta do container.",
            "startup timeout: tempo máximo de espera pela inicialização.",
            "custom container: container fornecido pelo usuário."
        ],
        generalExplanation: [
            "Aumente <strong>WEBSITES_CONTAINER_START_TIME_LIMIT</strong> quando um container Linux do App Service legitimamente precisa de mais tempo que a janela padrão de startup para ficar pronto."
        ],
        realWorld: [
            "Um container que carrega um modelo de IA grande na inicialização pode precisar de mais de 7 minutos.",
            "Aumentar o start time limit evita restarts prematuros."
        ]
    },
    {
        id: 7,
        title: "Parâmetro EF_CONSTRUCTION do índice HNSW no Redis",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma equipe está criando um novo índice vetorial HNSW no Redis. Benchmarks mostram que o grafo construído com as configurações atuais tem recall menor que o necessário. A equipe pode aceitar um build de índice mais lento e caro e não quer alterar o `EF_RUNTIME` de query-time.\n\nQual parâmetro de construção do índice deve ser aumentado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Aumentar o TTL de chave usado para documentos indexados.", correct: false },
            { letter: "B", text: "Diminuir o `DIM` do campo vector enquanto continua armazenando os mesmos embeddings.", correct: false },
            { letter: "C", text: "Aumentar `EF_CONSTRUCTION`.", correct: true },
            { letter: "D", text: "Diminuir `M` para zero para que o grafo não armazene links de vizinhos.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Expiração controla o tempo de vida dos dados e não melhora a qualidade de construção do grafo HNSW." },
            { correct: false, text: "Incorreta. As dimensões configuradas devem corresponder aos vetores armazenados/consultados; alterar DIM não é um mecanismo de tuning de qualidade do grafo." },
            { correct: true, text: "Correta. Um EF_CONSTRUCTION maior considera mais vizinhos candidatos ao construir o grafo HNSW, o que pode melhorar a qualidade/recall do índice ao custo de mais trabalho de indexação." },
            { correct: false, text: "Incorreta. HNSW depende de conexões do grafo; removê-las não melhoraria a qualidade do índice." }
        ],
        glossary: [
            "RediSearch: módulo do Redis que fornece busca vetorial.",
            "HNSW: Hierarchical Navigable Small World, algoritmo de índice ANN.",
            "EF_CONSTRUCTION: parâmetro de construção do índice HNSW.",
            "EF_RUNTIME: parâmetro de busca em query-time do HNSW.",
            "recall: proporção de vizinhos verdadeiros recuperados.",
            "M: número máximo de conexões por nó no grafo HNSW."
        ],
        generalExplanation: [
            "`EF_CONSTRUCTION` é um parâmetro de construção do índice HNSW. Aumentá-lo pode melhorar a qualidade do grafo e o recall, com maior tempo de build e custo de recursos; `EF_RUNTIME` é o trade-off separado de query-time."
        ],
        realWorld: [
            "Uma equipe que precisa de maior recall em busca vetorial pode aumentar EF_CONSTRUCTION.",
            "O custo é um build de índice mais longo."
        ]
    },
    {
        id: 8,
        title: "Idempotência e ordenação em consumer do Event Grid",
        domain: "Connect to and consume Azure services",
        prompt: "Um consumer do Event Grid atualiza uma projeção em um banco de dados. Durante testes de failover, eventos podem chegar mais de uma vez e fora de ordem. O negócio exige uma projeção final correta.\n\nQual design de consumer é mais defensável?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar o event ID como timestamp e ordenar lexicograficamente.", correct: false },
            { letter: "B", text: "Desabilitar retries para que duplicatas não ocorram.", correct: false },
            { letter: "C", text: "Assumir que o Event Grid preserva a ordem global dos eventos e processa cada entrega exactly-once.", correct: false },
            { letter: "D", text: "Tornar o tratamento de eventos idempotente e usar informações de versão/sequência no nível da aplicação onde a ordenação importa.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um identificador de evento não é automaticamente uma sequência de ordenação de negócio." },
            { correct: false, text: "Incorreta. Desabilitar retries sacrifica confiabilidade e ainda não estabelece uma garantia de ordenação." },
            { correct: false, text: "Incorreta. Confiar em entrega global ordenada e exactly-once cria risco de correção durante retries e entrega distribuída." },
            { correct: true, text: "Correta. A entrega do Event Grid não deve ser tratada como um stream exactly-once ordenado; o consumer deve tolerar duplicatas e lidar explicitamente com requisitos de ordenação." }
        ],
        glossary: [
            "Event Grid: serviço de roteamento de eventos do Azure.",
            "idempotência: propriedade de uma operação que pode ser executada múltiplas vezes sem efeitos colaterais adicionais.",
            "exactly-once: garantia de que uma operação é executada exatamente uma vez.",
            "failover: mudança para um sistema de backup.",
            "projeção: visão derivada dos dados."
        ],
        generalExplanation: [
            "Construa consumers do Event Grid para tolerar entrega duplicada e inclua informações de sequência/versão de negócio quando o estado final depende da ordem dos eventos."
        ],
        realWorld: [
            "Uma projeção de banco de dados pode receber o mesmo evento duas vezes durante failover.",
            "A idempotência garante que a projeção permaneça correta."
        ]
    },
    {
        id: 9,
        title: "Node affinity e tolerations para pods GPU no AKS",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um node pool do AKS está rotulado `workload=gpu` e com taint `sku=gpu:NoSchedule`. Apenas o Deployment de embedding deve rodar nesses nodes, e seus Pods devem poder agendar apesar do taint.\n\nQuais DUAS configurações de Pod-spec são necessárias?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Definir `imagePullPolicy: Never`.", correct: false },
            { letter: "B", text: "Adicionar um node selector ou node affinity correspondendo a `workload=gpu`.", correct: true },
            { letter: "C", text: "Definir `restartPolicy: Never` no Deployment.", correct: false },
            { letter: "D", text: "Adicionar uma toleration correspondendo ao taint `sku=gpu:NoSchedule`.", correct: true },
            { letter: "E", text: "Adicionar um Service selector correspondendo a `sku=gpu`.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Image pull policy não afeta taints, tolerations ou posicionamento de nodes do Kubernetes." },
            { correct: true, text: "Correta. Um selector ou required node affinity restringe os Pods aos nodes rotulados como GPU." },
            { correct: false, text: "Incorreta. Pods de Deployment usam o comportamento de restart apropriado para workloads de longa duração; restart policy não resolve seleção de node nem admissão de taint." },
            { correct: true, text: "Correta. A toleration permite que esses Pods sejam agendados em nodes que carregam o taint NoSchedule." },
            { correct: false, text: "Incorreta. Um Service selector controla quais Pods recebem tráfego do Service; ele não seleciona nodes para agendamento." }
        ],
        glossary: [
            "AKS: Azure Kubernetes Service.",
            "taint: marcação de node que impede agendamento de Pods sem toleration.",
            "toleration: configuração de Pod que permite agendar em nodes com taint.",
            "node affinity: regra que restringe Pods a nodes com determinados labels.",
            "NoSchedule: efeito de taint que impede agendamento."
        ],
        generalExplanation: [
            "Use seleção de node para direcionar ao pool desejado e uma toleration correspondente para permitir agendamento nos nodes com taint."
        ],
        realWorld: [
            "Pods que usam GPU devem ser agendados apenas em nodes GPU.",
            "A toleration permite que os Pods corretos ignorem o taint do pool GPU."
        ]
    },
    {
        id: 10,
        title: "Representação halfvec para embeddings de 3072 dimensões",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma tabela PostgreSQL deve armazenar embeddings de 3.072 dimensões e suportar um índice HNSW direto. A equipe pode aceitar armazenamento de meia precisão e um trade-off modesto de acurácia para reduzir o working set. A versão instalada do pgvector suporta `halfvec`.\n\nQual representação melhor atende ao requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Armazenar os embeddings como `halfvec(3072)` e construir o índice HNSW com a operator class halfvec correspondente.", correct: true },
            { letter: "B", text: "Armazenar os embeddings como `vector(3072)` e assumir que o limite de dimensão do HNSW direto para vector não se aplica.", correct: false },
            { letter: "C", text: "Dividir cada embedding em duas linhas não relacionadas e ordenar apenas pela primeira metade.", correct: false },
            { letter: "D", text: "Armazenar os embeddings como `text` e usar um índice B-tree.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. halfvec suporta dimensões indexadas mais altas que o tipo vector e reduz o working set usando meia precisão." },
            { correct: false, text: "Incorreta. A indexação HNSW direta do tipo vector tem um limite de dimensão menor que 3.072." },
            { correct: false, text: "Incorreta. Ranquear apenas parte do embedding altera o problema de similaridade e não preserva a busca de 3.072 dimensões pretendida." },
            { correct: false, text: "Incorreta. Armazenamento em texto e uma B-tree não fornecem semântica de busca nearest-neighbor do pgvector." }
        ],
        glossary: [
            "halfvec: tipo pgvector de meia precisão.",
            "HNSW: algoritmo de índice ANN.",
            "operator class: classe que define operadores suportados por um índice.",
            "working set: conjunto de dados ativamente usados.",
            "recall: proporção de vizinhos verdadeiros recuperados."
        ],
        generalExplanation: [
            "Onde a versão instalada do pgvector suporta, `halfvec` pode fornecer um working set menor e suportar indexação HNSW para um embedding de 3.072 dimensões com um trade-off de precisão."
        ],
        realWorld: [
            "Embeddings de alta dimensionalidade podem usar halfvec para reduzir uso de memória.",
            "O índice HNSW em halfvec permite busca eficiente."
        ]
    },
    {
        id: 11,
        title: "Remoção de chave grande com UNLINK no Redis",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um cache Redis contém um valor de artefato gerado de 500 MB. Quando o artefato é invalidado, deletá-lo sincronamente causa latência perceptível na requisição que realiza a exclusão. A aplicação não precisa que a memória seja recuperada antes do comando de delete retornar.\n\nQual comando Redis é o melhor encaixe?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar `PERSIST` antes de deletar a chave.", correct: false },
            { letter: "B", text: "Usar `UNLINK` para que a remoção da chave seja destacada e a memória possa ser recuperada assincronamente.", correct: true },
            { letter: "C", text: "Usar `SCAN` até a chave expirar naturalmente.", correct: false },
            { letter: "D", text: "Usar `GETDEL` para que o valor inteiro de 500 MB seja retornado à aplicação antes da exclusão.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. PERSIST remove a expiração e manteria a chave indefinidamente em vez de reduzir a latência de exclusão." },
            { correct: true, text: "Correta. UNLINK remove a chave do keyspace e realiza a recuperação de memória potencialmente cara de forma assíncrona." },
            { correct: false, text: "Incorreta. SCAN descobre chaves mas não invalida esta chave conhecida e esperar pela expiração viola o requisito de invalidação explícita." },
            { correct: false, text: "Incorreta. Retornar um valor grande adiciona trabalho de transferência e alocação desnecessário para pura invalidação." }
        ],
        glossary: [
            "Redis: banco de dados em memória usado como cache.",
            "UNLINK: comando Redis que remove chave de forma assíncrona.",
            "PERSIST: comando que remove a expiração de uma chave.",
            "GETDEL: comando que retorna e deleta uma chave.",
            "SCAN: comando que itera sobre chaves."
        ],
        generalExplanation: [
            "Use `UNLINK` para chaves muito grandes quando a exclusão deve retornar rapidamente e a recuperação assíncrona de memória é aceitável."
        ],
        realWorld: [
            "Artefatos gerados grandes em cache podem ser invalidados sem bloquear a requisição.",
            "UNLINK libera a memória em background."
        ]
    },
    {
        id: 12,
        title: "I/O assíncrono em Python Function HTTP",
        domain: "Connect to and consume Azure services",
        prompt: "Uma Python Function disparada por HTTP passa a maior parte do tempo aguardando várias chamadas HTTP independentes. O código atual usa a biblioteca síncrona `requests` dentro da função, limitando a concorrência útil dentro do Python worker.\n\nQual mudança de implementação é mais apropriada?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Aumentar `EF_RUNTIME` do HNSW.", correct: false },
            { letter: "B", text: "Envolver chamadas `requests.get()` síncronas em um `async def` sem alterar o cliente HTTP.", correct: false },
            { letter: "C", text: "Definir o modo de recebimento do Service Bus como ReceiveAndDelete.", correct: false },
            { letter: "D", text: "Implementar a Function como `async def` e usar um cliente HTTP assíncrono não bloqueante para o I/O aguardado.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Tuning de busca vetorial não tem relação com concorrência de I/O em Python Functions." },
            { correct: false, text: "Incorreta. Chamadas bloqueantes ainda bloqueiam o event loop mesmo se a função ao redor for declarada async." },
            { correct: false, text: "Incorreta. A função é disparada por HTTP, então o modo de settlement do Service Bus não aborda seu gargalo de cliente HTTP." },
            { correct: true, text: "Correta. Para trabalho I/O-bound, código async pode permitir que o Python worker progrida em outro trabalho enquanto aguarda operações de rede, desde que as bibliotecas usadas sejam realmente assíncronas." }
        ],
        glossary: [
            "async def: sintaxe Python para funções assíncronas.",
            "event loop: loop de eventos do asyncio.",
            "I/O-bound: workload limitado por operações de entrada/saída.",
            "requests: biblioteca HTTP síncrona do Python.",
            "aiohttp/httpx: bibliotecas HTTP assíncronas do Python."
        ],
        generalExplanation: [
            "Use I/O verdadeiramente assíncrono para uma Python Function I/O-bound; declarar async sozinho é insuficiente se as operações do cliente subjacente ainda bloqueiam."
        ],
        realWorld: [
            "Uma função que faz várias chamadas HTTP pode se beneficiar de async para melhorar throughput.",
            "O cliente HTTP deve ser assíncrono para não bloquear o event loop."
        ]
    },
    {
        id: 13,
        title: "Leitura de route params no Python v2 Functions",
        domain: "Connect to and consume Azure services",
        prompt: "Uma API Python v2 do Azure Functions expõe `GET /api/models/{model_id}` usando:\n\n`@app.route(route=\"models/{model_id}\", methods=[\"GET\"])`\n\nA função deve ler `model_id` do path da URL, não da query string nem do corpo da requisição.\n\nQual implementação está correta?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Ler `model_id = req.params.get(\"model_id\")`.", correct: false },
            { letter: "B", text: "Adicionar `model_id` como segundo argumento obrigatório da função ao lado de `req` e deixar o runtime preenchê-lo automaticamente.", correct: false },
            { letter: "C", text: "Ler `model_id = req.route_params.get(\"model_id\")` do objeto `HttpRequest`.", correct: true },
            { letter: "D", text: "Ler `model_id = req.get_json()[\"model_id\"]`.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. `req.params` contém parâmetros de query string, não valores capturados do path da rota." },
            { correct: false, text: "Incorreta. No modelo Python v2, parâmetros de rota devem ser lidos de `req.route_params` em vez de adicionados como argumentos extras da função." },
            { correct: true, text: "Correta. No modelo de programação Python v2, valores capturados por um template de rota HTTP ficam disponíveis através de `HttpRequest.route_params`." },
            { correct: false, text: "Incorreta. O corpo da requisição é independente do segmento de rota `{model_id}` e uma requisição GET não precisa carregar esse valor em JSON." }
        ],
        glossary: [
            "Python v2: modelo de programação de Functions baseado em decorators.",
            "route_params: dicionário com parâmetros extraídos da rota.",
            "HttpRequest: objeto que representa uma requisição HTTP.",
            "query string: parâmetros após ? na URL.",
            "route template: template que define segmentos variáveis da rota."
        ],
        generalExplanation: [
            "Defina o placeholder da rota no decorator e leia seu valor capturado de `req.route_params` na Python v2 Function."
        ],
        realWorld: [
            "Uma API REST que expõe recursos por ID usa route params para capturar o identificador.",
            "O acesso correto é via req.route_params no modelo v2."
        ]
    },
    {
        id: 14,
        title: "Spans aninhados com start_as_current_span",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Uma operação Python OpenTelemetry cria um span pai para uma requisição e depois realiza uma chamada de embedding aninhada. O desenvolvedor quer que o span de embedding se torne filho do span de requisição automaticamente e quer que ambos os spans terminem quando seus blocos `with` saírem.\n\nQual padrão é mais apropriado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar blocos `with tracer.start_as_current_span(...)` aninhados:\n\n`with tracer.start_as_current_span(\"request\"):`\n` with tracer.start_as_current_span(\"embed\"):`\n` ...`", correct: true },
            { letter: "B", text: "Criar ambos os spans com `tracer.start_span()` e nunca anexar nenhum span ao contexto atual.", correct: false },
            { letter: "C", text: "Reutilizar o mesmo span ID para a requisição e a operação de embedding.", correct: false },
            { letter: "D", text: "Criar o span de embedding em um segundo `TracerProvider` para que ele não veja o contexto da requisição.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. `start_as_current_span` torna o pai current dentro de seu bloco; o span aninhado portanto o usa como pai, e os context managers encerram/restauram spans automaticamente." },
            { correct: false, text: "Incorreta. `start_span()` pode criar spans sem torná-los current, então o aninhamento automático através do contexto atual não é estabelecido por esse padrão." },
            { correct: false, text: "Incorreta. Spans pai e filho requerem span IDs distintos; reutilizar um ID quebra a semântica de trace." },
            { correct: false, text: "Incorreta. Um provider/contexto não relacionado não cria o relacionamento automático pai-filho desejado." }
        ],
        glossary: [
            "OpenTelemetry: padrão aberto para observabilidade.",
            "span: unidade de trabalho em um trace.",
            "start_as_current_span: context manager que torna o span current.",
            "TracerProvider: provedor de tracer do OpenTelemetry.",
            "parent-child: relacionamento entre spans."
        ],
        generalExplanation: [
            "Use `start_as_current_span` quando trabalho aninhado comum deve herdar o span atual como seu pai. Blocos aninhados de context manager estabelecem o relacionamento pai-filho e fecham spans à medida que cada bloco sai."
        ],
        realWorld: [
            "Uma requisição que chama um serviço de embedding pode ter spans aninhados.",
            "O span de embedding aparece como filho do span de requisição no trace."
        ]
    },
    {
        id: 15,
        title: "Span kinds de messaging no OpenTelemetry",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Um wrapper customizado de messaging OpenTelemetry cria um span ao publicar uma mensagem do Service Bus e outro span quando um worker a consome. A equipe quer que os span kinds reflitam semântica de messaging em vez de trabalho local comum.\n\nQual pareamento é mais apropriado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar `SpanKind.PRODUCER` para a operação de envio e `SpanKind.CONSUMER` para a operação de recebimento/processamento.", correct: true },
            { letter: "B", text: "Usar `SpanKind.SERVER` para a operação de envio e `SpanKind.CLIENT` para o consumer.", correct: false },
            { letter: "C", text: "Usar `SpanKind.INTERNAL` para ambos porque mensagens cruzam uma rede.", correct: false },
            { letter: "D", text: "Não usar span kind e codificar `producer` no trace ID.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Producer e Consumer são os span kinds do OpenTelemetry destinados a descrever os dois lados de operações de messaging." },
            { correct: false, text: "Incorreta. Client/Server são primariamente semânticas de RPC request/response e invertem os papéis de messaging pretendidos aqui." },
            { correct: false, text: "Incorreta. INTERNAL descreve trabalho dentro de um processo; usar kinds específicos de messaging torna a semântica da operação mais clara." },
            { correct: false, text: "Incorreta. Trace IDs identificam traces e não devem codificar papéis de operação." }
        ],
        glossary: [
            "SpanKind: enumeração que define o tipo de span no OpenTelemetry.",
            "PRODUCER: span kind para operações de envio de mensagem.",
            "CONSUMER: span kind para operações de recebimento de mensagem.",
            "Service Bus: serviço de mensageria do Azure.",
            "messaging semantics: semântica de operações de mensageria."
        ],
        generalExplanation: [
            "Use span kinds semânticos de messaging: PRODUCER ao publicar e CONSUMER ao receber/processar uma mensagem."
        ],
        realWorld: [
            "Um trace distribuído de messaging mostra claramente quem produziu e quem consumiu a mensagem.",
            "Os span kinds corretos melhoram a análise de traces."
        ]
    },
    {
        id: 16,
        title: "Representação binária de vetores FLOAT32 no RediSearch",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um índice Redis Search é definido `ON HASH` com um campo vector `embedding` do tipo `FLOAT32` e `DIM 384`. Uma aplicação Python usa NumPy e redis-py.\n\nQuais DUAS representações são apropriadas ao armazenar um vetor no hash e fornecer um parâmetro de query vector?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Base64-encodar os bytes FLOAT32 e enviar o texto base64 diretamente como parâmetro vector sem decodificá-lo.", correct: false },
            { letter: "B", text: "Serializar o vetor como string UTF-8 separada por vírgulas, como `\"0.1,0.2,...\"`.", correct: false },
            { letter: "C", text: "Armazenar o vetor como uma lista Python de 384 floats diretamente no campo HASH.", correct: false },
            { letter: "D", text: "Fornecer o embedding de query como a mesma representação de bytes FLOAT32 no valor `PARAMS` usado pela query vector.", correct: true },
            { letter: "E", text: "Converter o vetor NumPy para `np.float32` e passar `vector.tobytes()` para o campo hash.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Texto base64 altera a representação de bytes e não é interpretado como o vetor FLOAT32 configurado a menos que a aplicação o decodifique primeiro." },
            { correct: false, text: "Incorreta. Uma representação em texto não corresponde ao layout binário FLOAT32 esperado pelo campo vector do HASH." },
            { correct: false, text: "Incorreta. Representações list/array são apropriadas para armazenamento JSON de vetores, não para um campo vector de HASH que espera o vetor binário codificado." },
            { correct: true, text: "Correta. O parâmetro de query para uma busca vector FLOAT32 baseada em HASH deve usar a representação binária correspondente e a dimensionalidade." },
            { correct: true, text: "Correta. Para campos vector de HASH do Redis, o vetor é armazenado como sua representação binária correspondente ao tipo de elemento configurado." }
        ],
        glossary: [
            "RediSearch: módulo do Redis para busca vetorial.",
            "FLOAT32: tipo de ponto flutuante de 32 bits.",
            "tobytes(): método NumPy que converte array para bytes.",
            "HASH: tipo de dados Redis que mapeia campos para valores.",
            "PARAMS: parâmetros de query do RediSearch."
        ],
        generalExplanation: [
            "Para campos vector do Redis Search armazenados em HASHes, codifique tanto os vetores armazenados quanto os de query como dados binários correspondentes ao tipo de vetor declarado e às dimensões, como NumPy FLOAT32 `.tobytes()`."
        ],
        realWorld: [
            "Uma aplicação Python que indexa embeddings no Redis deve usar a representação binária correta.",
            "Isso garante compatibilidade com o índice RediSearch."
        ]
    },
    {
        id: 17,
        title: "Restrição de delete em imagem do ACR",
        domain: "Develop containerized solutions on Azure",
        prompt: "Uma imagem de produção `api:2026.09` no Azure Container Registry deve permanecer pullable e sua tag pode ser atualizada se um rebuild de emergência for aprovado. No entanto, operadores não devem poder deletar essa imagem acidentalmente.\n\nQual configuração de atributo de repositório melhor corresponde ao requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Definir `--read-enabled false --write-enabled true` para a imagem.", correct: false },
            { letter: "B", text: "Definir `--list-enabled false --delete-enabled true` para a imagem.", correct: false },
            { letter: "C", text: "Definir `--write-enabled false --delete-enabled true` para a imagem.", correct: false },
            { letter: "D", text: "Definir `--delete-enabled false --write-enabled true` para a imagem.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Desabilitar leituras impediria clientes de puxar a imagem de produção, violando o requisito." },
            { correct: false, text: "Incorreta. Ocultar a imagem de operações de listagem não a protege de exclusão." },
            { correct: false, text: "Incorreta. Definir `writeEnabled=false` bloqueia atualizações de imagem e também impede exclusão. Portanto, falha no requisito de permitir uma atualização de emergência aprovada." },
            { correct: true, text: "Correta. Isso mantém a imagem gravável/atualizável enquanto previne exclusão através dos atributos de repositório do ACR." }
        ],
        glossary: [
            "ACR: Azure Container Registry.",
            "repository attributes: configurações de proteção de imagem no ACR.",
            "delete-enabled: atributo que permite ou bloqueia exclusão.",
            "write-enabled: atributo que permite ou bloqueia atualização.",
            "pullable: capacidade de ser baixada por clientes."
        ],
        generalExplanation: [
            "Use atributos de repositório/imagem do ACR para separar proteção contra exclusão do comportamento de atualização. `deleteEnabled=false` previne exclusão enquanto `writeEnabled=true` ainda permite atualizações aprovadas."
        ],
        realWorld: [
            "Imagens de produção podem ser protegidas contra exclusão acidental mantendo a capacidade de atualização.",
            "Os atributos do ACR garantem essa proteção."
        ]
    },
    {
        id: 18,
        title: "Batching de saída em subscription do Event Grid",
        domain: "Connect to and consume Azure services",
        prompt: "Uma subscription do Event Grid de alto throughput entrega para um webhook HTTPS. O endpoint é mais eficiente quando recebe arrays de eventos em vez de uma requisição HTTP por evento. O comportamento do publisher não deve mudar.\n\nQual recurso do Event Grid deve ser configurado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Habilitar output batching na subscription de evento para o destino webhook.", correct: true },
            { letter: "B", text: "Substituir o webhook por um CNAME DNS que contenha `batch`.", correct: false },
            { letter: "C", text: "Aumentar o batch size do ACR Task.", correct: false },
            { letter: "D", text: "Habilitar sessions do Service Bus no tópico do Event Grid.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. O Event Grid pode agrupar eventos para entrega via webhook no nível da subscription, reduzindo overhead de requisições HTTP sem exigir que o publisher envie de forma diferente." },
            { correct: false, text: "Incorreta. Nomenclatura DNS não altera o comportamento de batching de entrega do Event Grid." },
            { correct: false, text: "Incorreta. Batching de build de container não tem relação com entrega do Event Grid." },
            { correct: false, text: "Incorreta. Sessions do Service Bus não são um mecanismo de batching de webhook do Event Grid." }
        ],
        glossary: [
            "Event Grid: serviço de roteamento de eventos do Azure.",
            "output batching: agrupamento de eventos para entrega.",
            "webhook: endpoint HTTP que recebe eventos.",
            "subscription: entidade que recebe eventos de um tópico.",
            "publisher: componente que envia eventos."
        ],
        generalExplanation: [
            "Configure output batching do Event Grid na subscription de evento webhook quando a eficiência HTTP do subscriber se beneficia de receber múltiplos eventos por entrega."
        ],
        realWorld: [
            "Um webhook que processa eventos em lote reduz overhead de rede.",
            "O output batching do Event Grid agrupa eventos automaticamente."
        ]
    },
    {
        id: 19,
        title: "Preservação de TTL com SET KEEPTTL no Redis",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um valor em cache Redis ainda tem 12 minutos restantes de TTL. A aplicação recalculou o payload e deve substituir o valor preservando exatamente o deadline de expiração existente da chave; não deve remover nem resetar o TTL.\n\nQual padrão de comando Redis melhor corresponde ao requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar `SET cache:item new_value KEEPTTL`.", correct: true },
            { letter: "B", text: "Usar `SET cache:item new_value` simples.", correct: false },
            { letter: "C", text: "Executar `PERSIST cache:item` e depois `SET cache:item new_value`.", correct: false },
            { letter: "D", text: "Usar `SET cache:item new_value EX 900`.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. A opção KEEPTTL substitui o valor preservando o time to live existente da chave." },
            { correct: false, text: "Incorreta. Um SET normal substitui o valor e descarta o TTL existente a menos que uma opção de preservação de expiração seja usada." },
            { correct: false, text: "Incorreta. PERSIST remove a expiração, o que viola o requisito de reter o TTL existente." },
            { correct: false, text: "Incorreta. EX estabelece uma nova expiração de 15 minutos e portanto reseta o deadline existente em vez de preservá-lo exatamente." }
        ],
        glossary: [
            "TTL: Time To Live, tempo de vida de uma chave.",
            "KEEPTTL: opção do SET que preserva o TTL existente.",
            "PERSIST: comando que remove a expiração.",
            "EX: opção do SET que define expiração em segundos.",
            "deadline: momento exato de expiração."
        ],
        generalExplanation: [
            "Use SET com KEEPTTL quando atualizar um valor em cache não deve alterar o deadline de expiração existente da chave."
        ],
        realWorld: [
            "Uma aplicação que atualiza o valor de um cache sem resetar o TTL usa KEEPTTL.",
            "Isso preserva a política de expiração original."
        ]
    },
    {
        id: 20,
        title: "Computed property indexada no Cosmos DB",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma query do Cosmos DB filtra repetidamente com `UPPER(c.sku) = @sku`. As métricas de query mostram um scan custoso porque o resultado da função não está sendo servido eficientemente pelo índice escalar existente. A aplicação pode alterar o schema do container e a configuração de indexação.\n\nQual design melhor melhora esse padrão de acesso sem exigir que os callers escaneiem todos os itens?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Aumentar o tamanho do session consistency token.", correct: false },
            { letter: "B", text: "Habilitar o modo all-versions-and-deletes do change feed.", correct: false },
            { letter: "C", text: "Criar uma computed property indexada que armazene a expressão normalizada e consultar essa propriedade.", correct: true },
            { letter: "D", text: "Mover o vetor de embedding para um cache Redis.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Session tokens relacionam-se a consistência e não otimizam um predicado baseado em expressão." },
            { correct: false, text: "Incorreta. Change feed captura mutações e não torna uma expressão escalar em um filtro indexável." },
            { correct: true, text: "Correta. Computed properties podem materializar uma expressão para indexação, permitindo que uma query vise o valor normalizado em vez de calculá-lo em todos os itens em query-time." },
            { correct: false, text: "Incorreta. Um cache vetorial não aborda o filtro escalar do Cosmos DB e adicionaria outra preocupação de gerenciamento de dados." }
        ],
        glossary: [
            "Cosmos DB: banco de dados NoSQL distribuído do Azure.",
            "computed property: propriedade calculada e indexada no Cosmos DB.",
            "indexação: processo de criar índices para acelerar consultas.",
            "scan: varredura completa de itens.",
            "UPPER(): função SQL que converte para maiúsculas."
        ],
        generalExplanation: [
            "Quando uma expressão repetida impede o uso eficiente do índice, uma computed property indexada pode persistir a expressão normalizada e tornar a query index-friendly."
        ],
        realWorld: [
            "Uma query que usa UPPER(sku) pode se beneficiar de uma computed property que armazena o valor em maiúsculas.",
            "O índice na computed property acelera a consulta."
        ]
    },
    {
        id: 21,
        title: "Série temporal regular com make-series no KQL",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Operations precisa de uma série temporal regular de contagem de requisições a cada 5 minutos nas últimas duas horas, incluindo bins com zero requisições para que a lógica downstream de anomalias receba pontos igualmente espaçados.\n\nQual operador KQL é projetado para criar essa série regular diretamente?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar `distinct TimeGenerated`.", correct: false },
            { letter: "B", text: "Usar `mv-expand TimeGenerated`.", correct: false },
            { letter: "C", text: "Usar `top 5 by TimeGenerated`.", correct: false },
            { letter: "D", text: "Usar `make-series` com um step de 5 minutos e um valor default para bins vazios.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. distinct mantém timestamps observados e não gera intervalos ausentes." },
            { correct: false, text: "Incorreta. mv-expand desaninha arrays dinâmicos; ele não constrói uma série temporal a partir de linhas de evento." },
            { correct: false, text: "Incorreta. top seleciona linhas por ordem de classificação e não cria bins de tempo regulares." },
            { correct: true, text: "Correta. make-series constrói uma série temporal dinâmica regularmente espaçada e pode representar intervalos vazios com um valor default." }
        ],
        glossary: [
            "KQL: Kusto Query Language.",
            "make-series: operador KQL que cria séries temporais regulares.",
            "bin: intervalo de tempo para agrupamento.",
            "step: intervalo entre pontos da série.",
            "série temporal: sequência de valores ao longo do tempo."
        ],
        generalExplanation: [
            "Use `make-series` quando a análise downstream precisa de uma série temporal uniformemente espaçada incluindo intervalos vazios, em vez de apenas bins que têm linhas de origem."
        ],
        realWorld: [
            "Uma série temporal regular permite detecção de anomalias com pontos igualmente espaçados.",
            "make-series preenche bins vazios com um valor default."
        ]
    },
    {
        id: 22,
        title: "Armazenamento persistente compartilhado no Container Apps",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um Azure Container App grava artefatos de modelo gerados em `/models`. Os arquivos devem sobreviver à substituição de réplicas e ser visíveis para outras réplicas do mesmo app. Storage efêmero local não é aceitável.\n\nQual design de storage melhor satisfaz o requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Gravar os arquivos na camada gravável do container e definir `minReplicas` como 2.", correct: false },
            { letter: "B", text: "Armazenar os arquivos em `/tmp` e habilitar sticky sessions.", correct: false },
            { letter: "C", text: "Vincular um compartilhamento Azure Files ao ambiente do Container Apps e montá-lo no app com uma entrada `volumes` e uma entrada `volumeMounts` correspondente.", correct: true },
            { letter: "D", text: "Usar um volume `emptyDir` sem limite de tamanho.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. A camada gravável do container é efêmera e não é compartilhada entre réplicas." },
            { correct: false, text: "Incorreta. Sticky sessions afetam roteamento de requisições e não tornam o storage local do container durável ou compartilhado." },
            { correct: true, text: "Correta. Azure Files fornece storage compartilhado persistente; o link de storage do ambiente mais o volume do app e o mount do container o expõem no caminho desejado." },
            { correct: false, text: "Incorreta. Um volume emptyDir-style é vinculado ao ciclo de vida da réplica e não fornece storage compartilhado durável entre réplicas de substituição." }
        ],
        glossary: [
            "Container Apps: serviço serverless de containers do Azure.",
            "Azure Files: serviço de file shares do Azure.",
            "volumeMounts: configuração que mapeia volume para caminho no container.",
            "emptyDir: volume efêmero do Kubernetes.",
            "sticky sessions: afinidade de requisições a réplicas."
        ],
        generalExplanation: [
            "Para arquivos compartilhados persistentes no Container Apps, configure um storage link do Azure Files e monte o volume correspondente no container."
        ],
        realWorld: [
            "Modelos gerados por um Container App podem ser compartilhados entre réplicas via Azure Files.",
            "Isso garante persistência e visibilidade entre réplicas."
        ]
    },
    {
        id: 23,
        title: "Paralelismo de query com max_parallel_workers_per_gather",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um job de relatório executa intencionalmente busca exata nearest-neighbor com pgvector sem índice ANN. A query é CPU-intensive e o PostgreSQL atualmente usa pouca paralelização. A equipe quer aumentar os workers de query-plan paralelos para essa busca exata, não workers de index-build.\n\nQual setting é mais diretamente relevante?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`max_parallel_maintenance_workers`", correct: false },
            { letter: "B", text: "`default_transaction_read_only`", correct: false },
            { letter: "C", text: "`max_parallel_workers_per_gather`", correct: true },
            { letter: "D", text: "`statement_timeout`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Maintenance workers afetam operações como criação de índice em vez de execução normal de query." },
            { correct: false, text: "Incorreta. Isso controla se transações são read-only por default e não ajusta paralelismo de query." },
            { correct: true, text: "Correta. Esse setting controla o número de workers que um query plan paralelo pode usar abaixo de um nó Gather ou Gather Merge e é relevante para paralelismo de busca exata." },
            { correct: false, text: "Incorreta. Um statement timeout limita a duração de execução e não aumenta paralelismo." }
        ],
        glossary: [
            "pgvector: extensão do PostgreSQL para vetores.",
            "max_parallel_workers_per_gather: parâmetro de paralelismo de query.",
            "max_parallel_maintenance_workers: parâmetro de paralelismo de manutenção.",
            "Gather: nó de plano que coleta resultados de workers paralelos.",
            "ANN: Approximate Nearest Neighbor."
        ],
        generalExplanation: [
            "Para queries vetoriais exatas CPU-bound, o paralelismo de query-plan é controlado por settings como `max_parallel_workers_per_gather`, distinto do paralelismo de operações de manutenção."
        ],
        realWorld: [
            "Uma query exata de similaridade pode usar mais CPU com paralelismo configurado.",
            "O setting correto é max_parallel_workers_per_gather."
        ]
    },
    {
        id: 24,
        title: "Recuperação de secret soft-deleted no Key Vault",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "O Azure Key Vault tem soft delete habilitado. O secret `ModelApiKey` foi deletado acidentalmente e ainda está dentro do período de retenção. Você precisa recuperar o secret deletado em vez de criar um valor de substituição. A aplicação usa o `SecretClient` síncrono do Python e tem a permissão de recover necessária.\n\nQual operação do SDK você deve usar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`client.begin_recover_deleted_secret(\"ModelApiKey\").result()`", correct: true },
            { letter: "B", text: "`client.set_secret(\"ModelApiKey\", recovered_value)`", correct: false },
            { letter: "C", text: "`client.get_deleted_secret(\"ModelApiKey\")`", correct: false },
            { letter: "D", text: "`client.purge_deleted_secret(\"ModelApiKey\")`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. `begin_recover_deleted_secret` inicia a recuperação do secret soft-deleted. Aguardar no poller completa a recuperação antes que a aplicação continue." },
            { correct: false, text: "Incorreta. `set_secret` cria um novo valor de secret; ele não recupera o objeto de secret soft-deleted." },
            { correct: false, text: "Incorreta. `get_deleted_secret` recupera metadados sobre o secret deletado mas não o restaura." },
            { correct: false, text: "Incorreta. `purge_deleted_secret` remove permanentemente um secret soft-deleted e previne recuperação." }
        ],
        glossary: [
            "Key Vault: serviço de secrets do Azure.",
            "soft delete: recurso que permite recuperar recursos deletados.",
            "SecretClient: cliente SDK para secrets do Key Vault.",
            "begin_recover_deleted_secret: operação que inicia recuperação de secret deletado.",
            "purge: remoção permanente."
        ],
        generalExplanation: [
            "Com soft delete habilitado, use a operação síncrona `SecretClient.begin_recover_deleted_secret()` para recuperar o secret deletado. O poller retornado pode ser aguardado com `.result()` quando o secret deve estar disponível antes da próxima operação."
        ],
        realWorld: [
            "Um secret deletado acidentalmente pode ser recuperado dentro do período de retenção.",
            "A operação de recover restaura o secret sem criar um novo valor."
        ]
    },
    {
        id: 25,
        title: "Max item count em query do Cosmos DB",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma API Python consulta o Cosmos DB por uma partition key de tenant conhecida e espera centenas de resultados. Round trips de rede dominam a latência. A query já especifica a `partition_key` correta, e há memória disponível no processo da API.\n\nQual opção do SDK mais diretamente reduz o número de round trips de páginas de resultado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Alterar a partition key do container após cada página.", correct: false },
            { letter: "B", text: "Definir `populate_index_metrics=True` em toda requisição de produção.", correct: false },
            { letter: "C", text: "Remover o argumento `partition_key` para que a query se espalhe por todas as partições.", correct: false },
            { letter: "D", text: "Aumentar `max_item_count` para solicitar mais itens por página de query.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um continuation de query permanece vinculado à query e ao contexto de particionamento; alterar a partition key não é uma otimização de paginação." },
            { correct: false, text: "Incorreta. Index metrics adicionam overhead de diagnóstico e não controlam primariamente o tamanho da página de resultado." },
            { correct: false, text: "Incorreta. Cross-partition fan-out geralmente adicionaria trabalho e latência para uma query já escopada a uma partição conhecida." },
            { correct: true, text: "Correta. Um page size maior pode reduzir o número de round trips necessários para enumerar o mesmo conjunto de resultados, sujeito aos limites de resposta do serviço." }
        ],
        glossary: [
            "Cosmos DB: banco de dados NoSQL do Azure.",
            "max_item_count: número máximo de itens por página de query.",
            "partition_key: chave de partição lógica.",
            "round trip: ida e volta de uma requisição de rede.",
            "paginação: divisão de resultados em páginas."
        ],
        generalExplanation: [
            "Para um conjunto de resultados que requer múltiplas páginas, aumentar `max_item_count` pode reduzir trocas de página cliente/servidor quando memória e tamanhos de payload permitem."
        ],
        realWorld: [
            "Uma query que retorna centenas de documentos pode ser otimizada com max_item_count maior.",
            "Menos round trips resultam em menor latência total."
        ]
    },
    {
        id: 26,
        title: "Flush do provider OpenTelemetry em processo de curta duração",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Um processo batch de curta duração cria spans OpenTelemetry e sai imediatamente após o trabalho terminar. Com `BatchSpanProcessor`, os últimos spans às vezes estão ausentes porque o processo termina antes do intervalo de export do batch.\n\nQual comportamento de shutdown melhor aborda o problema?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Aumentar o comprimento da partition key do Cosmos DB.", correct: false },
            { letter: "B", text: "Reutilizar o mesmo span ID para todas as operações do batch.", correct: false },
            { letter: "C", text: "Chamar o caminho de shutdown/force-flush do tracer provider antes que o processo saia, permitindo que spans enfileirados sejam exportados.", correct: true },
            { letter: "D", text: "Desabilitar batching e deletar o exporter.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Particionamento de banco de dados não tem relação com buffering de exporter OpenTelemetry." },
            { correct: false, text: "Incorreta. Reutilização de span ID viola a semântica de identidade de trace e não faz flush da telemetria bufferizada." },
            { correct: true, text: "Correta. ForceFlush ou shutdown ordenado do provider pede a span processors/exporters que completem trabalho pendente antes da terminação do processo." },
            { correct: false, text: "Incorreta. Remover o exporter previne que a telemetria seja entregue e não satisfaz o requisito de observabilidade." }
        ],
        glossary: [
            "OpenTelemetry: padrão aberto para observabilidade.",
            "BatchSpanProcessor: processor que agrupa spans antes de exportar.",
            "ForceFlush: método que força export de spans pendentes.",
            "shutdown: método que encerra o provider ordenadamente.",
            "exporter: componente que envia telemetria para um backend."
        ],
        generalExplanation: [
            "Processos de curta duração devem fazer flush explícito ou shutdown do provider OpenTelemetry quando necessário para que spans enfileirados sejam exportados antes da terminação."
        ],
        realWorld: [
            "Um job batch que termina rapidamente pode perder spans se o provider não for flushado.",
            "O shutdown ordenado garante que toda telemetria seja exportada."
        ]
    },
    {
        id: 27,
        title: "imagePullSecrets para registry privado no AKS",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um workload do AKS puxa de um registry OCI privado de terceiros que não suporta autenticação Microsoft Entra. O registry requer usuário e senha.\n\nQuais DUAS etapas relacionadas ao manifesto são apropriadas?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Referenciar o Secret de registry do Pod template usando `imagePullSecrets`.", correct: true },
            { letter: "B", text: "Armazenar a senha como label do Pod para que o scheduler possa lê-la.", correct: false },
            { letter: "C", text: "Colocar a senha do registry no campo `clusterIP` do Service.", correct: false },
            { letter: "D", text: "Definir `imagePullPolicy: Never` para que a autenticação seja ignorada.", correct: false },
            { letter: "E", text: "Criar um Secret de credencial de registry do Kubernetes, como um Secret `kubernetes.io/dockerconfigjson`, contendo as credenciais do registry.", correct: true }
        ],
        explanations: [
            { correct: true, text: "Correta. imagePullSecrets informa ao kubelet qual Secret de credencial de registry usar ao puxar a imagem privada." },
            { correct: false, text: "Incorreta. Labels são metadados visíveis e não são um mecanismo seguro de credencial de registry." },
            { correct: false, text: "Incorreta. clusterIP é um endereço de rede e não um campo de credencial." },
            { correct: false, text: "Incorreta. Never previne pulls e depende de uma imagem já presente localmente; ele não autentica no registry." },
            { correct: true, text: "Correta. Um Secret Docker config é o objeto Kubernetes padrão para armazenar credenciais usadas para autenticar image pulls." }
        ],
        glossary: [
            "imagePullSecrets: referência a Secret com credenciais de registry.",
            "dockerconfigjson: formato de Secret para credenciais Docker.",
            "registry OCI: registry compatível com OCI.",
            "kubelet: agente do Kubernetes em cada node.",
            "imagePullPolicy: política que define quando puxar imagem."
        ],
        generalExplanation: [
            "Para um registry privado que usa autenticação usuário/senha, crie um Secret de credencial de registry e referencie-o com `imagePullSecrets` no Pod template."
        ],
        realWorld: [
            "Um workload AKS pode puxar de um registry privado usando credenciais armazenadas em Secret.",
            "O imagePullSecrets referencia o Secret correto."
        ]
    },
    {
        id: 28,
        title: "Rollback de Deployment no AKS",
        domain: "Develop containerized solutions on Azure",
        prompt: "Uma nova revision de Deployment no AKS está unhealthy após uma atualização de manifesto. A revision anterior do Deployment estava saudável, e a equipe quer que o Kubernetes restaure imediatamente aquela configuração anterior do Deployment.\n\nQual comando é mais apropriado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Executar `kubectl rollout undo deployment/embedding-api`.", correct: true },
            { letter: "B", text: "Executar `kubectl logs deployment/embedding-api --previous`.", correct: false },
            { letter: "C", text: "Executar `kubectl drain deployment/embedding-api`.", correct: false },
            { letter: "D", text: "Executar `kubectl delete service embedding-api`.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Deployment rollout history pode ser usada por rollout undo para restaurar uma configuração de revision anterior." },
            { correct: false, text: "Incorreta. Logs podem ajudar no diagnóstico mas não fazem rollback do Deployment para uma revision anterior." },
            { correct: false, text: "Incorreta. Drain opera em nodes, não no histórico de revision de Deployment." },
            { correct: false, text: "Incorreta. Deletar o Service não reverte o Deployment e removeria acesso de rede." }
        ],
        glossary: [
            "AKS: Azure Kubernetes Service.",
            "kubectl rollout undo: comando que reverte um Deployment.",
            "Deployment: recurso Kubernetes que gerencia réplicas.",
            "revision: versão de um Deployment.",
            "rollout history: histórico de revisions."
        ],
        generalExplanation: [
            "Use `kubectl rollout undo` quando um Deployment deve ser revertido para uma revision previamente registrada."
        ],
        realWorld: [
            "Uma atualização que causa problemas pode ser revertida para a versão anterior saudável.",
            "O rollout undo restaura a configuração anterior."
        ]
    },
    {
        id: 29,
        title: "Sequência reindex + VACUUM para índice HNSW lento",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma tabela com um índice HNSW grande tem manutenção VACUUM lenta. A equipe pode executar manutenção online e quer a sequência recomendada pelo pgvector que pode tornar o VACUUM do HNSW mais rápido.\n\nQuais DUAS operações devem ser realizadas nessa sequência?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Desabilitar autovacuum permanentemente para o banco de dados.", correct: false },
            { letter: "B", text: "Executar `VACUUM documents` após a reindexação ser concluída.", correct: true },
            { letter: "C", text: "Dropar a coluna vector antes do VACUUM.", correct: false },
            { letter: "D", text: "Executar `REINDEX INDEX CONCURRENTLY embedding_hnsw_idx` primeiro.", correct: true },
            { letter: "E", text: "Definir `ivfflat.probes` como o número de camadas do grafo HNSW.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Desabilitar autovacuum permanentemente cria riscos de manutenção mais amplos e não é a sequência HNSW recomendada." },
            { correct: true, text: "Correta. Após reconstruir o índice HNSW, faça vacuum na tabela para completar a sequência de manutenção." },
            { correct: false, text: "Incorreta. Dropar os dados destruiria o workload de embedding e não é uma otimização de manutenção." },
            { correct: true, text: "Correta. pgvector recomenda reindexar o índice HNSW primeiro quando a performance do VACUUM é ruim; CONCURRENTLY reduz bloqueio de escrita em cenários de produção." },
            { correct: false, text: "Incorreta. Settings de probe do IVFFlat não ajustam comportamento de VACUUM do HNSW." }
        ],
        glossary: [
            "pgvector: extensão do PostgreSQL para vetores.",
            "VACUUM: comando de manutenção do PostgreSQL.",
            "REINDEX: comando que reconstrói um índice.",
            "CONCURRENTLY: opção que evita bloqueio de escrita.",
            "HNSW: algoritmo de índice ANN."
        ],
        generalExplanation: [
            "Para operações VACUUM lentas em HNSW, pgvector recomenda reindexar o índice HNSW primeiro e depois fazer vacuum na tabela."
        ],
        realWorld: [
            "Índices HNSW grandes podem se beneficiar de reindexação periódica.",
            "O VACUUM após reindexação mantém a tabela saudável."
        ]
    },
    {
        id: 30,
        title: "Verificação de CPU requests para HPA no AKS",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um Deployment no AKS é escalado por um HPA com target de 70% de CPU utilization. O uso de CPU está visível nas métricas, mas o HPA reporta que não consegue calcular utilization para os Pods.\n\nQual configuração você deve verificar primeiro?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Alterar a estratégia do Deployment de RollingUpdate para Recreate.", correct: false },
            { letter: "B", text: "Aumentar o `targetPort` do Service para 70.", correct: false },
            { letter: "C", text: "Verificar se os containers definem valores apropriados de CPU `resources.requests`.", correct: true },
            { letter: "D", text: "Adicionar um image pull secret ao Deployment.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Estratégia de rollout do Deployment não fornece ao HPA os valores de CPU request por Pod." },
            { correct: false, text: "Incorreta. Roteamento de porta do Service não define a baseline de CPU usada por cálculos de utilization do HPA." },
            { correct: true, text: "Correta. Targets de CPU utilization são calculados relativos à CPU requisitada; requests ausentes podem impedir o HPA de calcular a métrica de utilization." },
            { correct: false, text: "Incorreta. Autenticação de registry não fornece CPU resource requests para cálculos do HPA." }
        ],
        glossary: [
            "AKS: Azure Kubernetes Service.",
            "HPA: Horizontal Pod Autoscaler.",
            "CPU utilization: porcentagem de uso de CPU relativa ao request.",
            "resources.requests: quantidade de recurso solicitada por um container.",
            "targetPort: porta do container para a qual o Service encaminha tráfego."
        ],
        generalExplanation: [
            "HPA baseado em recursos depende de resource requests dos containers. Verifique CPU requests antes de ajustar a porcentagem target."
        ],
        realWorld: [
            "Um HPA que não consegue calcular utilization geralmente indica CPU requests ausentes.",
            "Definir resources.requests corrige o problema."
        ]
    },
    {
        id: 31,
        title: "Index metrics do Cosmos DB para diagnóstico de query",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Uma query do Cosmos DB está inesperadamente cara. A equipe não tem certeza se a indexing policy atual suporta os paths de filtro e sort eficientemente. Eles querem informações de diagnóstico sobre índices usados e recomendações potenciais de índice para esta query, sem habilitar o diagnóstico extra permanentemente.\n\nO que o desenvolvedor Python deve habilitar para esta execução de troubleshooting?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Desabilitar indexação em toda propriedade antes de reexecutar a query.", correct: false },
            { letter: "B", text: "Definir o nível de consistência da conta para Strong para uma query.", correct: false },
            { letter: "C", text: "Executar a query com `populate_index_metrics=True` e inspecionar as métricas de index-utilization retornadas.", correct: true },
            { letter: "D", text: "Converter a query em um point read sem conhecer um item ID.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Remover índices geralmente aumentaria o custo de scan e não fornece os diagnósticos solicitados." },
            { correct: false, text: "Incorreta. Consistência controla garantias de leitura e não reporta utilização de índice." },
            { correct: true, text: "Correta. Index metrics mostram como índices existentes foram usados e podem identificar paths de índice potencialmente úteis; eles são destinados a troubleshooting direcionado porque adicionam overhead." },
            { correct: false, text: "Incorreta. Point reads requerem um identificador de item e partition key e não podem substituir uma query arbitrária apenas para obter diagnósticos de índice." }
        ],
        glossary: [
            "Cosmos DB: banco de dados NoSQL do Azure.",
            "indexing policy: configuração de indexação do container.",
            "populate_index_metrics: opção que retorna métricas de uso de índice.",
            "point read: leitura direta por ID e partition key.",
            "index-utilization: informações sobre quais índices foram usados."
        ],
        generalExplanation: [
            "Habilite Cosmos DB index metrics apenas enquanto diagnostica performance de query, depois inspecione as informações de index-utilization para orientar mudanças de indexação."
        ],
        realWorld: [
            "Uma query lenta pode se beneficiar de um índice adicional identificado pelas métricas.",
            "O diagnóstico é temporário e não afeta produção permanentemente."
        ]
    },
    {
        id: 32,
        title: "Expansão de arrays com mv-expand no KQL",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "`AppTraces.Properties` contém uma propriedade de array dinâmico chamada `models`, por exemplo `models = [\"embed-v3\", \"reranker-v2\"]`. Operations quer uma linha por valor de model para contar quantas vezes cada model aparece.\n\nQual operador KQL deve ser usado para expandir o array em linhas individuais?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar `mv-expand` no valor do array dinâmico.", correct: true },
            { letter: "B", text: "Usar `serialize` para converter o array em múltiplas tabelas de telemetria.", correct: false },
            { letter: "C", text: "Usar `distinct Properties` apenas.", correct: false },
            { letter: "D", text: "Usar `take 1` antes de ler `Properties`.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. mv-expand expande elementos de um array dinâmico ou property bag em registros separados que podem então ser sumarizados." },
            { correct: false, text: "Incorreta. serialize marca ordem de linhas e não expande arrays dinâmicos." },
            { correct: false, text: "Incorreta. distinct deduplica valores completos mas não emite uma linha por elemento do array." },
            { correct: false, text: "Incorreta. take limita linhas e não expande elementos de array." }
        ],
        glossary: [
            "KQL: Kusto Query Language.",
            "mv-expand: operador que expande arrays dinâmicos em linhas.",
            "array dinâmico: array em formato dinâmico do KQL.",
            "distinct: operador que remove duplicatas.",
            "summarize: operador de agregação."
        ],
        generalExplanation: [
            "Use `mv-expand` quando um array dinâmico deve ser desaninhado em uma linha por elemento antes da agregação."
        ],
        realWorld: [
            "Uma propriedade de array com múltiplos modelos pode ser expandida para contar ocorrências.",
            "O mv-expand cria uma linha por modelo."
        ]
    },
    {
        id: 33,
        title: "Python shared-memory data transfer em Functions",
        domain: "Connect to and consume Azure services",
        prompt: "Uma Python Function transfere frequentemente payloads de bytes grandes entre o Functions host e o Python worker, e o profiling mostra que serialização/cópia é um gargalo de throughput. O ambiente de hospedagem suporta transferência de memória compartilhada do Python.\n\nQuais DUAS app settings são usadas juntas para habilitar e dimensionar esse caminho de memória compartilhada?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Definir `FUNCTIONS_WORKER_RUNTIME=dotnet`.", correct: false },
            { letter: "B", text: "Definir `FUNCTIONS_WORKER_SHARED_MEMORY_DATA_TRANSFER_ENABLED=1`.", correct: true },
            { letter: "C", text: "Definir `DOCKER_SHM_SIZE` para um tamanho apropriado de memória compartilhada em bytes.", correct: true },
            { letter: "D", text: "Definir `AzureWebJobsFeatureFlags=EnableWorkerIndexing` apenas.", correct: false },
            { letter: "E", text: "Definir `WEBSITES_PORT` para o tamanho do payload.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Alterar o language worker para .NET não ajustaria o Python worker e conflitaria com a aplicação Python." },
            { correct: true, text: "Correta. Isso habilita shared-memory data transfer para o Python worker." },
            { correct: true, text: "Correta. Quando shared-memory transfer está habilitado, DOCKER_SHM_SIZE controla o tamanho de memória compartilhada disponível." },
            { correct: false, text: "Incorreta. Essa feature flag não é o par documentado para habilitar e dimensionar Python host-worker shared-memory transfer." },
            { correct: false, text: "Incorreta. WEBSITES_PORT configura rede para containers customizados clássicos e não tem relação com shared memory do Python worker." }
        ],
        glossary: [
            "shared memory: memória acessível por múltiplos processos.",
            "FUNCTIONS_WORKER_SHARED_MEMORY_DATA_TRANSFER_ENABLED: setting que habilita transferência via memória compartilhada.",
            "DOCKER_SHM_SIZE: setting que define tamanho de /dev/shm.",
            "Python worker: processo que executa código Python no Functions.",
            "payload: dados transmitidos."
        ],
        generalExplanation: [
            "Habilite Python shared-memory transfer com `FUNCTIONS_WORKER_SHARED_MEMORY_DATA_TRANSFER_ENABLED=1` e dimensione a memória compartilhada com `DOCKER_SHM_SIZE`."
        ],
        realWorld: [
            "Payloads grandes entre host e worker podem se beneficiar de shared memory.",
            "Isso reduz overhead de serialização e cópia."
        ]
    },
    {
        id: 34,
        title: "Respostas HTTP não-retryable no Event Grid",
        domain: "Connect to and consume Azure services",
        prompt: "Um webhook do Event Grid retorna HTTP 400 para um evento que viola o contrato do endpoint. O dead-lettering está habilitado. A equipe observa que o Event Grid não realiza a sequência normal de retry exponencial para esse evento.\n\nQual comportamento melhor explica esse resultado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Certas respostas de cliente/configuração não-retryable, como HTTP 400, são enviadas para dead-letter handling em vez de seguir o schedule normal de retry.", correct: true },
            { letter: "B", text: "O TTL do evento é ignorado sempre que o dead-lettering está configurado.", correct: false },
            { letter: "C", text: "O Event Grid sempre tenta HTTP 400 exatamente 30 vezes antes do dead-lettering.", correct: false },
            { letter: "D", text: "O evento foi completado automaticamente por um receiver do Service Bus.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. O Event Grid trata alguns erros de cliente/configuração como não-retryable porque repetir a mesma requisição provavelmente não corrigirá o problema." },
            { correct: false, text: "Incorreta. Dead-lettering não elimina a semântica de TTL e retry policy para falhas retryable." },
            { correct: false, text: "Incorreta. HTTP 400 não é tratado como um erro de servidor transiente retryable sob a sequência normal de retry." },
            { correct: false, text: "Incorreta. O destino é um webhook do Event Grid, então settlement do Service Bus não está envolvido." }
        ],
        glossary: [
            "Event Grid: serviço de roteamento de eventos do Azure.",
            "retry policy: política de tentativas adicionais.",
            "dead-lettering: envio de eventos não entregues para armazenamento.",
            "HTTP 400: Bad Request.",
            "retryable: erro para o qual retry pode resolver."
        ],
        generalExplanation: [
            "O Event Grid não faz retry de toda falha HTTP. Certos erros de cliente/configuração são tratados como não-retryable e são dead-lettered ou descartados conforme a configuração da subscription."
        ],
        realWorld: [
            "Um evento malformado que causa HTTP 400 vai para dead-letter em vez de retry infinito.",
            "A equipe pode inspecionar o evento no dead-letter storage."
        ]
    },
    {
        id: 35,
        title: "Desativação de revision antiga no Container Apps",
        domain: "Develop containerized solutions on Azure",
        prompt: "Um Azure Container App roda em multiple-revision mode. A revision `api--old` recebe 0% de tráfego, mas ainda está ativa e mantém réplicas em execução. A equipe quer parar essas réplicas sem deletar o Container App nem alterar a revision ativa de produção.\n\nQual ação a equipe deve tomar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Mudar o app para external ingress e deixar a revision ativa.", correct: false },
            { letter: "B", text: "Definir o traffic weight da revision de produção para 100% novamente.", correct: false },
            { letter: "C", text: "Executar `az containerapp revision deactivate` para `api--old`.", correct: true },
            { letter: "D", text: "Deletar o Container Apps environment.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Exposição de ingress não desativa uma revision nem para suas réplicas." },
            { correct: false, text: "Incorreta. A revision antiga já tem 0% de tráfego; traffic weight sozinho não desativa uma revision ativa." },
            { correct: true, text: "Correta. Desativar a revision não utilizada para suas réplicas em execução enquanto deixa o Container App e outras revisions intactas." },
            { correct: false, text: "Incorreta. Deletar o environment removeria muito mais recursos do que a revision não utilizada e não é uma ação apropriada de gerenciamento de revision." }
        ],
        glossary: [
            "Container Apps: serviço serverless de containers do Azure.",
            "revision: versão imutável de um Container App.",
            "multiple revision mode: modo com múltiplas revisions ativas.",
            "deactivate: desativar uma revision.",
            "traffic weight: porcentagem de tráfego para uma revision."
        ],
        generalExplanation: [
            "Em multiple-revision mode, uma revision antiga pode permanecer ativa mesmo sem tráfego. Desative essa revision específica para parar suas réplicas preservando o app e a revision de produção."
        ],
        realWorld: [
            "Revisions antigas sem tráfego podem consumir recursos desnecessariamente.",
            "A desativação libera recursos sem afetar produção."
        ]
    },
    {
        id: 36,
        title: "NetworkPolicy com namespaceSelector e podSelector combinados",
        domain: "Develop containerized solutions on Azure",
        prompt: "A aplicação de NetworkPolicy do AKS está habilitada. Pods de `vector-api` rodam no namespace `ai` e escutam na TCP 8080. Eles devem aceitar tráfego apenas de Pods rotulados `role=frontend` em namespaces rotulados `access=vector`.\n\nQual configuração de ingress `from` impõe AMBAS as condições para a mesma origem?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar apenas `podSelector: {matchLabels: {role: frontend}}` e definir `policyTypes: [Ingress, Egress]`.", correct: false },
            { letter: "B", text: "Usar uma entrada `from` contendo ambos os selectors:\n\n`- from:`\n` - namespaceSelector:`\n` matchLabels: {access: vector}`\n` podSelector:`\n` matchLabels: {role: frontend}`", correct: true },
            { letter: "C", text: "Usar apenas `namespaceSelector: {matchLabels: {access: vector}}` e confiar na porta 8080 para identificar Pods frontend.", correct: false },
            { letter: "D", text: "Usar duas entradas `from` separadas, uma com `namespaceSelector: {access: vector}` e outra com `podSelector: {role: frontend}`.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um Pod selector sozinho não impõe a condição de label de namespace de origem exigida." },
            { correct: true, text: "Correta. Quando `namespaceSelector` e `podSelector` estão no mesmo item `from`, ambas as condições se aplicam à origem: o namespace deve corresponder e o Pod nesse namespace deve corresponder." },
            { correct: false, text: "Incorreta. A porta limita tráfego de destino mas não identifica quais Pods de origem têm o label `role=frontend` exigido." },
            { correct: false, text: "Incorreta. Itens separados da lista `from` são alternativas (OR). Isso permitiria qualquer Pod dos namespaces correspondentes ou Pods correspondentes de outros namespaces aplicáveis, em vez de exigir ambas as condições." }
        ],
        glossary: [
            "NetworkPolicy: recurso Kubernetes que controla tráfego de rede.",
            "namespaceSelector: selector que corresponde a labels de namespace.",
            "podSelector: selector que corresponde a labels de Pod.",
            "from: campo que define origens permitidas.",
            "AKS: Azure Kubernetes Service."
        ],
        generalExplanation: [
            "Para exigir tanto um label de namespace de origem quanto um label de Pod de origem, coloque `namespaceSelector` e `podSelector` na mesma entrada de peer da NetworkPolicy. Entradas de peer separadas são ORed."
        ],
        realWorld: [
            "Uma política de rede pode restringir acesso a Pods específicos de namespaces específicos.",
            "A combinação de selectors garante a restrição correta."
        ]
    },
    {
        id: 37,
        title: "Change feed all-versions-and-deletes no Cosmos DB",
        domain: "Develop AI solutions by using Azure data management services",
        prompt: "Um processador de auditoria deve ver toda criação, atualização intermediária e exclusão que ocorreu dentro da janela de retenção de continuous-backup configurada da conta. A conta é Azure Cosmos DB for NoSQL.\n\nQual capacidade do change feed é necessária?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar Session consistency e preservar o session token.", correct: false },
            { letter: "B", text: "Executar uma query SQL normal com `ORDER BY _ts` uma vez por hora.", correct: false },
            { letter: "C", text: "Usar latest-version mode começando do início do container.", correct: false },
            { letter: "D", text: "Usar all-versions-and-deletes change feed mode com continuous backup configurado.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Session consistency fornece garantias read-your-writes dentro de uma sessão; não é um mecanismo de histórico de mudanças de item." },
            { correct: false, text: "Incorreta. Uma query sobre itens atuais não pode reconstruir itens deletados ou todas as versões intermediárias." },
            { correct: false, text: "Incorreta. Latest-version mode não expõe todas as versões intermediárias e não captura itens deletados." },
            { correct: true, text: "Correta. Esse modo registra criações, atualizações intermediárias e exclusões, e seu histórico é limitado pelo período de retenção de continuous-backup." }
        ],
        glossary: [
            "Cosmos DB: banco de dados NoSQL do Azure.",
            "change feed: feed de mudanças do Cosmos DB.",
            "all-versions-and-deletes: modo que captura todas as versões e exclusões.",
            "continuous backup: backup contínuo do Cosmos DB.",
            "retention window: janela de retenção de dados."
        ],
        generalExplanation: [
            "Use o modo all-versions-and-deletes quando o consumer precisa de versões intermediárias e registros de exclusão; esse modo requer continuous backup e é limitado a esse período de retenção."
        ],
        realWorld: [
            "Auditoria completa de mudanças requer captura de todas as versões e exclusões.",
            "O modo all-versions-and-deletes fornece esse histórico."
        ]
    },
    {
        id: 38,
        title: "Worker process count em Python Functions",
        domain: "Connect to and consume Azure services",
        prompt: "Um app Python Azure Functions é CPU-bound e atualmente tem um processo Python language worker por instância de host. O plano tem múltiplos núcleos de CPU disponíveis, e testes de carga mostram que um worker não consegue usar a CPU disponível efetivamente.\n\nQual app setting controla diretamente o número de processos Python language worker por host do Functions?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`FUNCTIONS_EXTENSION_VERSION`", correct: false },
            { letter: "B", text: "`AzureWebJobsStorage__queueServiceUri`", correct: false },
            { letter: "C", text: "`WEBSITE_WARMUP_PATH`", correct: false },
            { letter: "D", text: "`FUNCTIONS_WORKER_PROCESS_COUNT`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Isso fixa a versão major do runtime do Functions e não define o número de processos do Python worker." },
            { correct: false, text: "Incorreta. Isso configura um endpoint de serviço de storage baseado em identidade e não controla processos de language worker." },
            { correct: false, text: "Incorreta. Isso é uma setting de caminho de warm-up do App Service, não uma setting de concorrência do Python do Functions." },
            { correct: true, text: "Correta. Essa setting aumenta o número de processos de language worker por host, até o limite suportado, permitindo que o Functions distribua invocações concorrentes entre workers." }
        ],
        glossary: [
            "FUNCTIONS_WORKER_PROCESS_COUNT: setting que define número de worker processes.",
            "language worker: processo que executa código de uma linguagem no Functions.",
            "CPU-bound: workload limitado por CPU.",
            "host instance: instância do Functions host.",
            "concorrência: execução simultânea de múltiplas operações."
        ],
        generalExplanation: [
            "Use `FUNCTIONS_WORKER_PROCESS_COUNT` para ajustar o número de Python language workers em cada instância de host do Functions, validando o resultado com testes de carga."
        ],
        realWorld: [
            "Uma Function CPU-bound com múltiplos núcleos pode se beneficiar de mais workers.",
            "O tuning deve ser validado empiricamente."
        ]
    },
    {
        id: 39,
        title: "Filtragem e trim de prefixo no App Configuration provider",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "O Azure App Configuration contém as chaves:\n\n- `Ranking/Model`\n- `Ranking/Timeout`\n- `Billing/Endpoint`\n\nUm serviço Python deve carregar apenas as settings `Ranking/*` e expô-las no dicionário do provider como `Model` e `Timeout` sem o prefixo `Ranking/`.\n\nQuais DUAS configurações do provider são necessárias?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Usar `SettingSelector(key_filter=\"Ranking/*\")` (ou o filtro de prefixo equivalente suportado) para selecionar as chaves Ranking.", correct: true },
            { letter: "B", text: "Usar um selector com `key_filter=\"Billing/*\"`.", correct: false },
            { letter: "C", text: "Definir `feature_flag_enabled=True`.", correct: false },
            { letter: "D", text: "Passar `trim_prefixes=[\"Ranking/\"]` ao carregar o provider.", correct: true },
            { letter: "E", text: "Usar um snapshot selector e omitir todos os key filters.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Um key filter restringe as settings carregadas ao prefixo Ranking exigido." },
            { correct: false, text: "Incorreta. Isso seleciona as settings Billing não relacionadas em vez das chaves Ranking exigidas." },
            { correct: false, text: "Incorreta. Carregamento de feature flags não filtra nem renomeia chaves de configuração Ranking comuns." },
            { correct: true, text: "Correta. Prefix trimming remove `Ranking/` das chaves do dicionário carregado, expondo `Model` e `Timeout`." },
            { correct: false, text: "Incorreta. Um snapshot não é necessário para esta seleção de key-prefix e não faria o trim do prefixo por si só." }
        ],
        glossary: [
            "App Configuration: serviço de configuração centralizada do Azure.",
            "SettingSelector: classe que define filtros de chaves a carregar.",
            "key_filter: filtro de prefixo de chaves.",
            "trim_prefixes: lista de prefixos a remover das chaves carregadas.",
            "provider: biblioteca que carrega configurações do App Configuration."
        ],
        generalExplanation: [
            "Selecione o prefixo de chave exigido e faça trim desse mesmo prefixo durante o load do provider. Filtrar determina quais settings são carregadas; `trim_prefixes` altera como essas chaves aparecem no dicionário de configuração resultante."
        ],
        realWorld: [
            "Uma aplicação pode carregar apenas configurações de um módulo específico sem o prefixo.",
            "Isso simplifica o acesso às chaves no código."
        ]
    },
    {
        id: 40,
        title: "Replica discovery no App Configuration provider",
        domain: "Secure, monitor, troubleshoot Azure solutions",
        prompt: "Um store do Azure App Configuration tem geo-replicas. Um serviço Python conecta através do provider usando o endpoint do store e `DefaultAzureCredential`. A equipe quer que o provider descubra réplicas e as use quando o endpoint primário estiver indisponível, sem manter uma lista manual de endpoints de réplica no código da aplicação.\n\nQual comportamento do provider deve permanecer habilitado?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Usar uma versão de secret do Key Vault como replica selector.", correct: false },
            { letter: "B", text: "Replica discovery no provider Python do Azure App Configuration.", correct: true },
            { letter: "C", text: "Definir toda chave de configuração como read-only.", correct: false },
            { letter: "D", text: "Desabilitar replica discovery e hard-code apenas o endpoint primário.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Versionamento de secret do Key Vault não tem relação com replica discovery do App Configuration." },
            { correct: true, text: "Correta. Replica discovery permite que o provider descubra réplicas configuradas e as use para comportamento de resiliência/load-balancing sem uma lista de endpoints mantida manualmente." },
            { correct: false, text: "Incorreta. Status read-only de chave controla modificação de settings, não endpoint discovery ou failover de geo-réplica." },
            { correct: false, text: "Incorreta. Isso remove a capacidade do provider de descobrir e usar réplicas quando o endpoint primário tem um problema." }
        ],
        glossary: [
            "App Configuration: serviço de configuração do Azure.",
            "geo-replica: réplica geográfica de um store.",
            "replica discovery: descoberta automática de réplicas.",
            "DefaultAzureCredential: credencial que tenta múltiplos métodos de autenticação.",
            "failover: mudança para réplica de backup."
        ],
        generalExplanation: [
            "O provider Python do App Configuration suporta geo-replicação através de replica discovery. Manter replica discovery habilitado permite que o provider descubra e use réplicas do store em vez de exigir listas de endpoints na lógica da aplicação."
        ],
        realWorld: [
            "Uma aplicação resiliente pode usar réplicas geográficas do App Configuration automaticamente.",
            "O replica discovery simplifica a configuração de alta disponibilidade."
        ]
    },
    {
        id: 41,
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
        id: 42,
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
        id: 43,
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
        id: 44,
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
        id: 45,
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
        id: 46,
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
        id: 47,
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
        id: 48,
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
        id: 49,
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
        id: 50,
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
        id: 51,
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
        id: 52,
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
        id: 53,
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
        id: 54,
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
        id: 55,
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
        id: 56,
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
        id: 57,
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
        id: 58,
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
        id: 59,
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
        id: 60,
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
    }
]