const originalQuestions = [
    {
        id: 1,
        title: "Key Vault reference para signing key gerenciada centralmente no App Service",
        domain: "Deploy containers to Azure App Service and supply env (C1.3)",
        prompt: "Um custom container precisa de uma signing key que deve permanecer gerenciada centralmente e rotacionável.\n\nO que a setting do App Service deve conter?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Uma Key Vault reference", correct: true },
            { letter: "B", text: "A signing key em stdout", correct: false },
            { letter: "C", text: "A signing key no nome do repositório de imagens", correct: false },
            { letter: "D", text: "A signing key literal", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Uma Key Vault reference permite que o App Service resolva o valor protegido em runtime." },
            { correct: false, text: "Incorreta. Stdout é coletado em logs." },
            { correct: false, text: "Incorreta. Nomes de repositório são visíveis e não protegem secrets." },
            { correct: false, text: "Incorreta. Uma setting literal duplica material sensível." }
        ],
        glossary: [
            "Key Vault reference: referência a um secret armazenado no Azure Key Vault, resolvida em runtime.",
            "signing key: chave criptográfica usada para assinar dados.",
            "App Service: serviço PaaS para hospedar aplicações web.",
            "custom container: container fornecido pelo usuário executado no App Service.",
            "rotação: troca periódica de credenciais ou chaves."
        ],
        generalExplanation: [
            "Key Vault references separam o ciclo de vida do secret da imagem da aplicação e da configuração comum.",
            "Referência oficial: Configure an App Service app — https://learn.microsoft.com/en-us/azure/app-service/configure-common (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Uma signing key usada para validar tokens pode ser rotacionada no Key Vault sem reconstruir a imagem.",
            "O App Service resolve a referência em runtime, mantendo a chave fora da configuração visível."
        ]
    },
    {
        id: 2,
        title: "Efeito operacional de alterar application setting no App Service custom container",
        domain: "Deploy containers to Azure App Service and supply env (C1.3)",
        prompt: "Uma application setting de produção é alterada para um custom container do App Service.\n\nQual efeito operacional o plano de deployment deve incluir?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "O app reinicia para aplicar a nova setting", correct: true },
            { letter: "B", text: "O processo existente recebe a nova environment variable sem restart", correct: false },
            { letter: "C", text: "A setting permanece indisponível até a DNS zone ser recriada", correct: false },
            { letter: "D", text: "A imagem do ACR é reconstruída automaticamente", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. O App Service reinicia o app quando configuration settings mudam." },
            { correct: false, text: "Incorreta. Environment variables são fornecidas quando o processo inicia." },
            { correct: false, text: "Incorreta. Recriar DNS é irrelevante." },
            { correct: false, text: "Incorreta. Alterar configuração de runtime não reconstrói a imagem." }
        ],
        glossary: [
            "application setting: par chave-valor de configuração exposto como environment variable.",
            "restart: reinício do processo da aplicação.",
            "environment variable: variável de ambiente fornecida ao processo.",
            "ACR: Azure Container Registry.",
            "DNS zone: zona de resolução de nomes."
        ],
        generalExplanation: [
            "Trate alterações de configuração do App Service como mudanças de deployment que causam restart.",
            "Referência oficial: Configure an App Service app — https://learn.microsoft.com/en-us/azure/app-service/configure-common (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Uma equipe deve planejar janelas de manutenção ao alterar settings de produção.",
            "O restart pode causar breve indisponibilidade se não houver múltiplas instâncias."
        ]
    },
    {
        id: 3,
        title: "Deployment label para hostname estável entre revisions no Container Apps",
        domain: "Deploy applications to Azure Container Apps and manag (C2.1)",
        prompt: "A equipe aceita usar um recurso que a Microsoft documenta atualmente como Preview. Testes automatizados precisam de um hostname estável que possa ser reatribuído da revision blue para a revision green.\n\nQual recurso do Container Apps a equipe deve usar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um image manifest digest como DNS", correct: false },
            { letter: "B", text: "Um Event Grid subject filter", correct: false },
            { letter: "C", text: "Um KEDA secret", correct: false },
            { letter: "D", text: "Um Container Apps deployment label", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um digest não é um hostname de aplicação." },
            { correct: false, text: "Incorreta. Um event filter não roteia requisições de app." },
            { correct: false, text: "Incorreta. Um scaler secret autentica regras de scaling." },
            { correct: true, text: "Correta. Um deployment label fornece uma URL dedicada e pode ser movido entre revisions." }
        ],
        glossary: [
            "deployment label: rótulo do Container Apps que fornece URL estável e movível entre revisions.",
            "revision: versão imutável de um Container App.",
            "hostname: nome de host usado para acesso.",
            "Preview: recurso ainda não GA documentado pela Microsoft.",
            "blue/green: estratégia de deployment com dois ambientes paralelos."
        ],
        generalExplanation: [
            "Revision labels fornecem endpoints estáveis e movíveis para testes ou promoção staged.",
            "Referência oficial: Revisions in Azure Container Apps — https://learn.microsoft.com/en-us/azure/container-apps/revisions (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Testes automatizados podem apontar para um label estável enquanto a revision por trás muda.",
            "Isso evita reconfigurar DNS a cada promoção."
        ]
    },
    {
        id: 4,
        title: "kubectl logs --previous para container que reinicia em crash loop",
        domain: "Monitor and troubleshoot AKS and Container Apps (C2.4)",
        prompt: "Um pod reinicia repetidamente antes que um engenheiro possa inspecionar a saída da aplicação.\n\nQual comando é a primeira verificação mais direta para os logs da instância anterior do container?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "`psql SELECT logs FROM pod`", correct: false },
            { letter: "B", text: "`az acr repository delete <pod>`", correct: false },
            { letter: "C", text: "`kubectl apply -f <pod>`", correct: false },
            { letter: "D", text: "`kubectl logs <pod> --previous`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Pod logs não são uma tabela PostgreSQL." },
            { correct: false, text: "Incorreta. Deletar um repositório é irrelevante e destrutivo." },
            { correct: false, text: "Incorreta. `kubectl apply` requer um manifest e não lê logs." },
            { correct: true, text: "Correta. A flag `--previous` recupera logs da instância anterior do container encerrada." }
        ],
        glossary: [
            "crash loop: ciclo de reinício contínuo de um container.",
            "pod: menor unidade de computação no Kubernetes.",
            "kubectl: CLI do Kubernetes.",
            "--previous: flag que acessa logs da instância anterior do container.",
            "container: unidade de execução empacotada."
        ],
        generalExplanation: [
            "Logs da instância anterior são valiosos quando crash loops substituem o container ativo antes da inspeção.",
            "Referência oficial: Troubleshoot connectivity issues in AKS — https://learn.microsoft.com/en-us/troubleshoot/azure/azure-kubernetes/connectivity/connection-issues-application-hosted-aks-cluster (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Um container que falha na inicialização tem seus logs preservados na instância anterior.",
            "O `--previous` permite diagnosticar a causa antes que o novo container sobrescreva os logs."
        ]
    },
    {
        id: 5,
        title: "Correção de targetPort em Service do AKS com endpoints saudáveis",
        domain: "Monitor and troubleshoot AKS and Container Apps (C2.4)",
        prompt: "Um Service tem endpoints saudáveis, mas seu targetPort é 9000 enquanto o container escuta na 8080.\n\nQual é a correção mais direta?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Definir targetPort como 8080", correct: true },
            { letter: "B", text: "Alterar os labels do pod", correct: false },
            { letter: "C", text: "Habilitar dead-lettering do Event Grid", correct: false },
            { letter: "D", text: "Aumentar o período de retenção do ACR", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. A porta de destino do Service deve corresponder à porta de escuta exposta pelo container da aplicação." },
            { correct: false, text: "Incorreta. Endpoints já existem, então os labels do selector estão funcionando." },
            { correct: false, text: "Incorreta. Configurações de entrega de eventos são irrelevantes." },
            { correct: false, text: "Incorreta. Retenção do registry não afeta roteamento em runtime." }
        ],
        glossary: [
            "targetPort: porta do container para a qual o Service encaminha tráfego.",
            "Service: recurso Kubernetes que expõe um conjunto de pods.",
            "endpoints: conjunto de pods selecionados por um Service.",
            "container: unidade de execução empacotada.",
            "selector: campo que define quais pods o Service seleciona."
        ],
        generalExplanation: [
            "Quando endpoints existem mas conexões falham, verifique o alinhamento entre port e targetPort antes de alterar recursos não relacionados.",
            "Referência oficial: Troubleshoot connectivity issues in AKS — https://learn.microsoft.com/en-us/troubleshoot/azure/azure-kubernetes/connectivity/connection-issues-application-hosted-aks-cluster (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Um Service que aponta para a porta errada causa timeouts mesmo com pods saudáveis.",
            "Corrigir o targetPort restaura a conectividade imediatamente."
        ]
    },
    {
        id: 6,
        title: "ACR geo-replication em Premium para deployment global",
        domain: "Build, store, version, and manage container images (C1.1)",
        prompt: "Um deployment global precisa de um nome de registry único, réplicas regionais próximas às workloads e pulls de imagem resilientes por região.\n\nQual recurso e tier do ACR o arquiteto deve avaliar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Geo-replication no Premium", correct: true },
            { letter: "B", text: "Service Bus partitioning no Premium", correct: false },
            { letter: "C", text: "Anonymous pull no Basic", correct: false },
            { letter: "D", text: "Container Apps labels no Standard", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. O ACR Premium suporta geo-replicar um registry para múltiplas regiões do Azure." },
            { correct: false, text: "Incorreta. Service Bus partitioning é irrelevante para ACR." },
            { correct: false, text: "Incorreta. Anonymous pull não cria réplicas regionais do registry." },
            { correct: false, text: "Incorreta. Labels do Container Apps não replicam imagens." }
        ],
        glossary: [
            "geo-replication: replicação de um registry para múltiplas regiões.",
            "ACR Premium: tier do Azure Container Registry que suporta geo-replication.",
            "registry: repositório de imagens de container.",
            "réplica regional: cópia do registry em uma região do Azure.",
            "pull: operação de baixar uma imagem do registry."
        ],
        generalExplanation: [
            "ACR geo-replication coloca réplicas gerenciadas do registry mais próximas dos deployments regionais.",
            "Referência oficial: Introduction to Azure Container Registry — https://learn.microsoft.com/en-us/azure/container-registry/container-registry-intro (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Workloads em múltiplas regiões podem puxar imagens da réplica mais próxima.",
            "Isso reduz latência e melhora a resiliência regional."
        ]
    },
    {
        id: 7,
        title: "Tabelas de diagnóstico resource-specific no Container Apps",
        domain: "Monitor and troubleshoot AKS and Container Apps (C2.4)",
        prompt: "Um Container Apps environment usa diagnostic settings do Azure Monitor com tabelas resource-specific. Um container escreve um traceback Python em stderr. Em uma revision separada, a plataforma registra uma falha de ativação antes de o container executar.\n\nQuais DUAS tabelas contêm os respectivos registros?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "AppExceptions", correct: false },
            { letter: "B", text: "ContainerAppConsoleLogs", correct: true },
            { letter: "C", text: "ContainerAppConsoleLogs_CL", correct: false },
            { letter: "D", text: "ContainerAppSystemLogs", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Isso é telemetria do Application Insights, não o destino de diagnóstico de console e plataforma do Container Apps neste cenário." },
            { correct: true, text: "Correta. A tabela resource-specific de console coleta stdout e stderr da aplicação, incluindo o traceback." },
            { correct: false, text: "Incorreta. Tabelas terminadas em `_CL` pertencem a um schema de ingestão diferente; o cenário usa diagnósticos resource-specific." },
            { correct: true, text: "Correta. A tabela resource-specific de sistema captura eventos de plataforma como ativação de revision." }
        ],
        glossary: [
            "resource-specific diagnostics: modo de diagnóstico do Azure Monitor com tabelas por recurso.",
            "ContainerAppConsoleLogs: tabela de logs de console do Container Apps.",
            "ContainerAppSystemLogs: tabela de eventos de plataforma do Container Apps.",
            "stderr: saída de erro padrão de um processo.",
            "revision: versão imutável de um Container App."
        ],
        generalExplanation: [
            "Use a tabela de console para saída da aplicação e a tabela de sistema para eventos de plataforma. Esses nomes se aplicam a diagnósticos resource-specific.",
            "Referências: https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/containerappconsolelogs e https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/containerappsystemlogs"
        ],
        realWorld: [
            "Uma equipe pode correlacionar erros da aplicação com eventos de plataforma em revisions separadas.",
            "As tabelas resource-specific facilitam consultas KQL direcionadas."
        ]
    },
    {
        id: 8,
        title: "Nova revision ao alterar environment variable no Container App template",
        domain: "Deploy applications to Azure Container Apps and manag (C2.1)",
        prompt: "Um engenheiro altera apenas uma environment variable no template de um Container App.\n\nO que a plataforma cria?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Uma nova revision", correct: true },
            { letter: "B", text: "Um novo registry ACR", correct: false },
            { letter: "C", text: "Uma nova subscription", correct: false },
            { letter: "D", text: "Um novo managed environment", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Environment variables são settings de escopo de revision, então alterar uma cria uma revision." },
            { correct: false, text: "Incorreta. Container registries são recursos separados." },
            { correct: false, text: "Incorreta. Uma subscription do Azure não é criada por uma atualização de app." },
            { correct: false, text: "Incorreta. O managed environment ao redor é compartilhado e permanece." }
        ],
        glossary: [
            "revision: versão imutável de um Container App.",
            "environment variable: variável de ambiente fornecida ao container.",
            "template: definição de configuração de um Container App.",
            "managed environment: ambiente compartilhado do Container Apps.",
            "ACR: Azure Container Registry."
        ],
        generalExplanation: [
            "Alterações de configuração no nível de template produzem novas revisions no Container Apps.",
            "Referência oficial: Revisions in Azure Container Apps — https://learn.microsoft.com/en-us/azure/container-apps/revisions (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Alterar uma env var em produção cria uma revision que pode ser promovida ou revertida.",
            "Isso permite rollback rápido se a mudança causar problemas."
        ]
    },
    {
        id: 9,
        title: "Cálculo de réplicas KEDA para queue scaler",
        domain: "Implement event-driven scaling with KEDA in Azure Con (C2.2)",
        prompt: "Um queue scaler observa 361 mensagens com target de 80 mensagens por réplica.\n\nIgnorando limites configurados, qual contagem de réplicas é alvo?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "80", correct: false },
            { letter: "B", text: "5", correct: true },
            { letter: "C", text: "361", correct: false },
            { letter: "D", text: "4", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Esse é o target por réplica, não a contagem." },
            { correct: true, text: "Correta. KEDA arredonda 361 dividido por 80 para cima, resultando em cinco réplicas." },
            { correct: false, text: "Incorreta. O valor da métrica não é usado diretamente como contagem de réplicas." },
            { correct: false, text: "Incorreta. Quatro réplicas cobrem apenas 320 mensagens." }
        ],
        glossary: [
            "KEDA: Kubernetes Event-driven Autoscaling.",
            "queue scaler: scaler que escala com base no tamanho de uma fila.",
            "réplica: instância de um container.",
            "target: valor desejado por réplica.",
            "scaling rule: regra que define o sinal de scaling."
        ],
        generalExplanation: [
            "Cálculos de réplica de event scaler arredondam para cima a métrica dividida pelo target.",
            "Referência oficial: Set scaling rules in Azure Container Apps — https://learn.microsoft.com/en-us/azure/container-apps/scale-app (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Uma fila com 361 mensagens e target 80 requer 5 réplicas para processar o backlog.",
            "O arredondamento para cima garante que nenhuma mensagem fique sem processamento."
        ]
    },
    {
        id: 10,
        title: "Service tipo LoadBalancer para endereço público no AKS",
        domain: "Deploy and manage AKS applications by using manifest (C2.3)",
        prompt: "Uma API no AKS precisa receber um endereço público de Azure load balancer.\n\nQual tipo de Service o manifest deve especificar?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "ExternalName", correct: false },
            { letter: "B", text: "ClusterIP", correct: false },
            { letter: "C", text: "LoadBalancer", correct: true },
            { letter: "D", text: "Headless only", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. ExternalName faz alias de um nome DNS externo." },
            { correct: false, text: "Incorreta. ClusterIP é alcançável apenas dentro do cluster por padrão." },
            { correct: true, text: "Correta. LoadBalancer solicita um Azure load balancer externo para o Service." },
            { correct: false, text: "Incorreta. Um Service headless não provisiona load balancer." }
        ],
        glossary: [
            "LoadBalancer: tipo de Service que provisiona um load balancer externo.",
            "ClusterIP: tipo de Service acessível apenas internamente.",
            "ExternalName: tipo de Service que faz alias de DNS externo.",
            "AKS: Azure Kubernetes Service.",
            "manifest: arquivo YAML que descreve recursos Kubernetes."
        ],
        generalExplanation: [
            "Use um Service LoadBalancer quando o requisito é acesso público direto com load balancing.",
            "Referência oficial: Deploy an application to AKS with a manifest — https://learn.microsoft.com/en-us/azure/aks/learn/quick-kubernetes-deploy-cli (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Uma API pública no AKS usa Service LoadBalancer para obter IP público.",
            "O Azure provisiona o load balancer automaticamente."
        ]
    },
    {
        id: 11,
        title: "ABAC Repository Reader escopado para pull de imagem específica",
        domain: "Build, store, version, and manage container images (C1.1)",
        prompt: "Um Azure Container Registry usa RBAC Registry + ABAC Repository Permissions. A identidade kubelet do AKS deve puxar imagens do repositório `inference/ranker`, mas não deve listar outros repositórios, fazer push, retag ou deletar imagens.\n\nQual atribuição fornece o menor privilégio?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Container Registry Repository Reader com uma condição ABAC escopada para `inference/ranker`", correct: true },
            { letter: "B", text: "Container Registry Repository Writer com a mesma condição", correct: false },
            { letter: "C", text: "Container Registry Repository Contributor", correct: false },
            { letter: "D", text: "AcrPull", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Repository Reader concede acesso de leitura e pull, e a condição restringe ao repositório necessário." },
            { correct: false, text: "Incorreta. Writer também permite push e atualização de conteúdo, sendo mais amplo que o necessário." },
            { correct: false, text: "Incorreta. Contributor inclui permissões de escrita e exclusão, sendo mais amplo que o necessário." },
            { correct: false, text: "Incorreta. AcrPull legado não é honrado em um registry com ABAC habilitado." }
        ],
        glossary: [
            "ABAC: Attribute-Based Access Control.",
            "Repository Reader: role que permite leitura e pull de repositórios.",
            "kubelet identity: identidade usada pelo kubelet no AKS.",
            "AcrPull: role legada de pull do ACR.",
            "least privilege: princípio de conceder apenas o necessário."
        ],
        generalExplanation: [
            "Use a role de pull do ACR quando uma workload só precisa recuperar imagens.",
            "Referência oficial: Introduction to Azure Container Registry — https://learn.microsoft.com/en-us/azure/container-registry/container-registry-intro (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Uma identidade kubelet pode puxar apenas a imagem necessária sem acesso a outros repositórios.",
            "A condição ABAC restringe o escopo ao repositório específico."
        ]
    },
    {
        id: 12,
        title: "Managed identity para autenticação do queue scaler do Service Bus",
        domain: "Implement event-driven scaling with KEDA in Azure Con (C2.2)",
        prompt: "Um queue scaler do Service Bus deve autenticar sem armazenar uma connection string no Container App.\n\nQual opção é preferível quando o scaler a suporta?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Um revision label", correct: false },
            { letter: "B", text: "Managed identity", correct: true },
            { letter: "C", text: "Uma Docker tag", correct: false },
            { letter: "D", text: "Acesso anônimo", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Um label roteia tráfego HTTP." },
            { correct: true, text: "Correta. Managed identity fornece credenciais do Azure sem uma connection string armazenada." },
            { correct: false, text: "Incorreta. Uma tag de imagem não autentica em mensageria." },
            { correct: false, text: "Incorreta. O Service Bus não deve ser exposto anonimamente." }
        ],
        glossary: [
            "managed identity: identidade gerenciada usada para autenticação sem secrets.",
            "connection string: string com credenciais de conexão.",
            "queue scaler: scaler KEDA baseado em fila.",
            "Service Bus: serviço de mensageria do Azure.",
            "revision label: rótulo de revision do Container Apps."
        ],
        generalExplanation: [
            "Use managed identity para scalers do Azure baseados em KEDA quando suportado.",
            "Referência oficial: Set scaling rules in Azure Container Apps — https://learn.microsoft.com/en-us/azure/container-apps/scale-app (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Um scaler pode autenticar no Service Bus via managed identity sem armazenar credenciais.",
            "Isso elimina a necessidade de rotação de connection strings."
        ]
    },
    {
        id: 13,
        title: "Redução de exposição de credenciais em ACR Tasks multi-step",
        domain: "Build and run images by using Azure Container Registr (C1.2)",
        prompt: "Uma task multi-step do ACR constrói uma imagem, executa testes e publica a imagem.\n\nQuais DUAS escolhas de design reduzem a exposição acidental de credenciais?\n\nSelecione DUAS.",
        options: [
            { letter: "A", text: "Revisar logs da task sem imprimir valores de secrets", correct: true },
            { letter: "B", text: "Colocar a credencial na tag da imagem", correct: false },
            { letter: "C", text: "Referenciar credenciais via secrets suportados em vez de embuti-las no texto do comando", correct: true },
            { letter: "D", text: "Incluir a credencial em uma URL de repositório que aparece nos logs", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correta. Logs devem permanecer úteis sem conter valores de credenciais." },
            { correct: false, text: "Incorreta. Tags são metadados visíveis e não armazenamento de secrets." },
            { correct: true, text: "Correta. Referências de secret mantêm valores fora do texto visível do comando da task." },
            { correct: false, text: "Incorreta. Detalhes de URI e comando da task podem ser logados, expondo a credencial." }
        ],
        glossary: [
            "ACR Task: tarefa de build do Azure Container Registry.",
            "secret reference: referência a um secret sem expor o valor.",
            "multi-step task: task com múltiplas etapas.",
            "log: registro de execução.",
            "credencial: dado usado para autenticação."
        ],
        generalExplanation: [
            "Definições e logs de ACR tasks devem ser tratados como artefatos observáveis; credenciais devem ser injetadas com segurança e nunca impressas.",
            "Referência oficial: ACR Tasks overview — https://learn.microsoft.com/en-us/azure/container-registry/container-registry-tasks-overview (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Um pipeline de build pode usar secrets referenciados sem expor credenciais em logs.",
            "Revisar logs sem imprimir secrets evita vazamentos acidentais."
        ]
    },
    {
        id: 14,
        title: "Single-revision mode com falha de ativação da revision candidata",
        domain: "Deploy applications to Azure Container Apps and manag (C2.1)",
        prompt: "Um Container App usa single-revision mode. Uma revision candidata nunca fica saudável.\n\nQual revision continua servindo requisições?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Ambas as revisions a 50 por cento", correct: false },
            { letter: "B", text: "Nenhuma revision, porque o environment é deletado", correct: false },
            { letter: "C", text: "A revision previamente saudável", correct: true },
            { letter: "D", text: "A revision candidata com tráfego total", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorreta. Tráfego ponderado requer multiple-revision mode." },
            { correct: false, text: "Incorreta. Uma revision com falha não deleta o environment." },
            { correct: true, text: "Correta. A revision saudável existente mantém o tráfego quando a nova revision falha na ativação." },
            { correct: false, text: "Incorreta. A revision candidata não fica saudável e não recebe tráfego." }
        ],
        glossary: [
            "single-revision mode: modo do Container Apps com apenas uma revision ativa.",
            "revision: versão imutável de um Container App.",
            "activation: processo de ativação de uma revision.",
            "traffic weight: peso de tráfego entre revisions.",
            "healthy: estado saudável de uma revision."
        ],
        generalExplanation: [
            "Em single-revision mode, uma revision candidata que falha na ativação não substitui a revision saudável existente.",
            "Referência oficial: Revisions in Azure Container Apps — https://learn.microsoft.com/en-us/azure/container-apps/revisions (verificado em 2026-07-31)."
        ],
        realWorld: [
            "Uma falha de deployment não derruba a aplicação em produção se a revision anterior continuar saudável.",
            "Isso fornece uma proteção natural contra deployments quebrados."
        ]
    },
    {
        id: 15,
        title: "Cópia registry-to-registry por digest com az acr import",
        domain: "Build and run images by using Azure Container Registr (C1.2)",
        prompt: "Uma equipe de release precisa copiar o manifest exato da imagem `api@sha256:abc...` de um Azure Container Registry de desenvolvimento para um registry de produção. O build agent não deve fazer pull da imagem para o Docker local e enviá-la novamente.\n\nQual abordagem melhor atende ao requisito?\n\nSelecione UMA.",
        options: [
            { letter: "A", text: "Criar um novo repositório vazio no registry de produção com o mesmo digest", correct: false },
            { letter: "B", text: "Usar `az acr import` no registry de produção e identificar a imagem de origem por digest", correct: true },
            { letter: "C", text: "Executar `az acr build` no registry de produção usando apenas o digest da imagem de origem como build context", correct: false },
            { letter: "D", text: "Executar `docker pull`, retag da imagem localmente e `docker push` para o registry de produção", correct: false }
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
        title: "SQL filter e SQL action em subscription do Service Bus",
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
    }
];