const originalQuestions = [
    {
        id: 1,
        title: "Python v2 HTTP trigger with Service Bus output binding",
        domain: "D1.1 | Connect to and consume Azure services",
        prompt: "A Python v2 HTTP-triggered Function must return an HTTP response and also enqueue the request ID to Service Bus queue `audit` through an output binding.\n\nWhich TWO pieces are required in the function definition?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "A `service_bus_queue_output` decorator whose `arg_name` matches an `Out[...]` parameter in the function signature.", correct: true },
            { letter: "B", text: "A timer trigger that periodically flushes the HTTP response.", correct: false },
            { letter: "C", text: "A second Service Bus queue trigger on the same function.", correct: false },
            { letter: "D", text: "An HTTP route trigger decorator for the incoming request.", correct: true },
            { letter: "E", text: "A Kubernetes Service object for the Function.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. The Service Bus output binding is defined by the decorator and populated through the matching output parameter." },
            { correct: false, text: "Incorrect. The response is returned by the HTTP invocation; a timer is unrelated to the output binding requirement." },
            { correct: false, text: "Incorrect. A queue trigger would add another input trigger rather than define the required output." },
            { correct: true, text: "Correct. The HTTP request must be represented by an HTTP trigger/binding." },
            { correct: false, text: "Incorrect. Azure Functions bindings do not require a Kubernetes Service object." }
        ],
        glossary: [
            "HTTP trigger: Function binding that invokes the function in response to an HTTP request.",
            "Output binding: Declarative connection that writes data from a function to an external service without explicit client code.",
            "`service_bus_queue_output`: Python v2 decorator that defines a Service Bus queue output binding.",
            "`arg_name`: Decorator property that binds the decorator to a named function parameter.",
            "`Out[...]`: Type annotation used in Python v2 function signatures for output binding parameters."
        ],
        generalExplanation: [
            "The Function needs its HTTP trigger and a Service Bus queue output binding.",
            "In Python v2, the output decorator and matching output parameter define the additional Service Bus write.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-service-bus-output?tabs=python-v2"
        ],
        realWorld: [
            "An API endpoint receives a request, returns a 202 response immediately, and enqueues the request ID to a Service Bus queue for asynchronous downstream processing.",
            "Separating synchronous HTTP responses from asynchronous queue writes is a common pattern for resilient, decoupled microservices."
        ]
    },
    {
        id: 2,
        title: "Container App versionless Key Vault secret rotation",
        domain: "D2.2 | Develop containerized solutions on Azure",
        prompt: "A Container App references Key Vault secret `ModelKey` with a versionless URI. The user-assigned identity has permission to read the secret. A new enabled version is created in Key Vault and no application configuration is changed.\n\nWhat behavior should you expect?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "The Container App must be deleted and recreated because Key Vault references cannot rotate.", correct: false },
            { letter: "B", text: "The app receives both old and new secret values in two environment variables.", correct: false },
            { letter: "C", text: "The app automatically retrieves the newer version within the documented refresh window, and active revisions using it as an environment variable are restarted to pick it up.", correct: true },
            { letter: "D", text: "The reference remains permanently pinned to the version that existed when the Container App was created.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Versionless Key Vault references support following new secret versions without recreating the app." },
            { correct: false, text: "Incorrect. A single secret reference resolves to one current value; Container Apps does not inject every secret version." },
            { correct: true, text: "Correct. Versionless Key Vault secret references are periodically refreshed and active revisions using the secret through environment variables are restarted when the newer value is resolved." },
            { correct: false, text: "Incorrect. A versionless Key Vault reference is designed to follow the latest version rather than pinning one version forever." }
        ],
        glossary: [
            "Versionless Key Vault reference: Secret URI without a version segment that resolves to the latest enabled version.",
            "User-assigned managed identity: Azure identity assigned to a resource to access Key Vault without credentials in code.",
            "Revision: Immutable snapshot of a Container App configuration and image.",
            "Secret refresh window: Documented interval within which Container Apps re-resolves versionless secret references.",
            "Environment variable injection: Mechanism that populates container environment variables from secret references at replica start."
        ],
        generalExplanation: [
            "A versionless Key Vault reference in Container Apps can follow the latest secret version.",
            "The platform refreshes the reference and restarts active revisions that need the new environment-variable value.",
            "Reference: https://learn.microsoft.com/en-us/azure/container-apps/manage-secrets"
        ],
        realWorld: [
            "Rotating an API key in Key Vault without redeploying the Container App: the platform picks up the new version and restarts replicas that consume it as an environment variable.",
            "Versionless references reduce operational overhead for secret rotation but require awareness of the restart behavior for environment-variable consumers."
        ]
    },
    {
        id: 3,
        title: "Azure Managed Redis hybrid tenant-aware vector search schema",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "An Azure Managed Redis search index stores documents for many tenants. Each item has a string field such as `tenant = \"contoso\"` and an embedding field. A query must restrict candidates to one tenant before nearest-neighbor ranking.\n\nWhich TWO schema/query choices support this hybrid search design?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Rely on one Redis client connection per tenant while omitting tenant metadata from the index.", correct: false },
            { letter: "B", text: "Index `embedding` as a vector field and apply KNN/vector search after the tenant filter.", correct: true },
            { letter: "C", text: "Use the tenant string as the vector distance metric.", correct: false },
            { letter: "D", text: "Store the tenant identifier only inside the vector bytes and decode it after KNN ranking.", correct: false },
            { letter: "E", text: "Index `tenant` as a TAG field used by an exact metadata filter.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Connection separation does not provide a tenant predicate inside a shared search index." },
            { correct: true, text: "Correct. The vector field supplies nearest-neighbor ranking over the candidate set selected by the metadata predicate." },
            { correct: false, text: "Incorrect. Tenant identity is categorical metadata, not a vector similarity metric." },
            { correct: false, text: "Incorrect. That prevents the search engine from filtering candidates by tenant before vector ranking." },
            { correct: true, text: "Correct. A TAG field is suited to exact categorical filtering such as tenant identifiers." }
        ],
        glossary: [
            "TAG field: RediSearch schema field type for exact categorical metadata filtering.",
            "Vector field: RediSearch schema field type that stores embeddings for KNN search.",
            "KNN: K-nearest neighbors approximate vector search.",
            "Hybrid search: Combining metadata filtering with vector similarity ranking.",
            "RediSearch: Redis module providing secondary indexing, full-text search, and vector search."
        ],
        generalExplanation: [
            "Hybrid tenant-aware vector search needs searchable tenant metadata and a vector field.",
            "Apply the exact tenant filter to the indexed TAG field and perform KNN ranking on the vector field.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-cache-for-redis/cache-tutorial-vector-similarity"
        ],
        realWorld: [
            "A multi-tenant RAG service filters candidates by tenant TAG before running KNN on embeddings, preventing cross-tenant data leakage in results.",
            "TAG filtering reduces the candidate set and improves recall quality for tenant-scoped retrieval."
        ]
    },
    {
        id: 4,
        title: "Cosmos DB change feed pull model per partition key",
        domain: "D3.1 | Develop AI solutions by using Azure data management services",
        prompt: "A Python worker uses the Cosmos DB change feed pull model. It should process changes only for tenant partition key `contoso`, not for the rest of the container.\n\nWhich approach is most appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Read the full container change feed and rely on a SQL `WHERE` clause inside the change-feed API.", correct: false },
            { letter: "B", text: "Create a composite index on `/tenantId` and expect the change feed to emit only that tenant.", correct: false },
            { letter: "C", text: "Use a Service Bus subscription filter against Cosmos DB change-feed records without reading Cosmos DB.", correct: false },
            { letter: "D", text: "Call `query_items_change_feed(..., partition_key=\"contoso\")` for that partition key.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. The change-feed pull API does not use a normal SQL WHERE clause for this purpose; use the partition-key parameter." },
            { correct: false, text: "Incorrect. A composite index does not change which logical partitions the change feed reader consumes." },
            { correct: false, text: "Incorrect. Service Bus filters operate on Service Bus messages and do not directly filter Cosmos DB change feed." },
            { correct: true, text: "Correct. The pull model supports scoping change-feed reads to a specific partition-key value." }
        ],
        glossary: [
            "Change feed pull model: Cosmos DB API where the client pulls changes on demand instead of using a trigger.",
            "Partition key: Logical partition identifier that determines data distribution and change-feed range ownership.",
            "`query_items_change_feed`: Python SDK method that reads the change feed.",
            "Logical partition: Set of items sharing the same partition-key value.",
            "Composite index: Index over multiple paths used for query performance, not change-feed scoping."
        ],
        generalExplanation: [
            "The Cosmos DB pull model can read changes for a specific partition key by supplying the partition-key value to the change-feed request.",
            "Reference: https://learn.microsoft.com/en-us/azure/cosmos-db/change-feed-pull-model"
        ],
        realWorld: [
            "A tenant-scoped audit worker reads only its tenant's partition-key changes, avoiding processing unrelated tenants' data.",
            "Partition-key-scoped change-feed reads reduce RU consumption and worker workload in multi-tenant systems."
        ]
    },
    {
        id: 5,
        title: "Cosmos DB bounded staleness consistency level",
        domain: "D3.1 | Develop AI solutions by using Azure data management services",
        prompt: "A Cosmos DB for NoSQL account replicates data across multiple regions. The application does not require every read to return the absolute latest committed write, but the business requires a deterministic upper bound on cross-region staleness expressed as either a maximum number of item versions or a maximum time interval.\n\nWhich consistency level is designed for this requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Eventual", correct: false },
            { letter: "B", text: "Strong", correct: false },
            { letter: "C", text: "Bounded staleness", correct: true },
            { letter: "D", text: "Session", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Eventual consistency provides no deterministic maximum number of versions or time interval by which reads must catch up." },
            { correct: false, text: "Incorrect. Strong consistency provides linearizable reads rather than allowing a configured staleness window, and it has different availability and latency trade-offs." },
            { correct: true, text: "Correct. Bounded staleness guarantees that replication lag stays within configured K versions or T time, whichever bound is reached first." },
            { correct: false, text: "Incorrect. Session consistency provides read-your-writes and related guarantees within a session, but it does not define a global K-or-T upper bound on cross-region staleness." }
        ],
        glossary: [
            "Bounded staleness: Cosmos DB consistency level with configurable K-version or T-time staleness bounds.",
            "Eventual consistency: Weakest level where reads may return stale data with no bound.",
            "Strong consistency: Linearizable reads across all regions.",
            "Session consistency: Read-your-writes guarantees scoped to a client session.",
            "Replication lag: Delay between a write committing in one region and being visible in another."
        ],
        generalExplanation: [
            "Use Bounded staleness when the application can tolerate stale reads but requires a deterministic maximum staleness bound in versions (K) or time (T).",
            "Reference: https://learn.microsoft.com/en-us/azure/cosmos-db/consistency-levels"
        ],
        realWorld: [
            "A global inventory system accepts slightly stale reads but must guarantee that no read is more than 5 seconds or 100 versions behind the latest write.",
            "Bounded staleness balances latency and consistency for geo-replicated applications with explicit staleness budgets."
        ]
    },
    {
        id: 6,
        title: "Event Grid NumberInRange advanced filter",
        domain: "D1.2 | Connect to and consume Azure services",
        prompt: "Custom Event Grid events contain numeric field `data.confidence`. The subscription should deliver only events with confidence from 0.80 through 0.95 inclusive.\n\nWhich advanced filter is the most direct fit?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "A `StringContains` filter on the text representation of confidence.", correct: false },
            { letter: "B", text: "A subject prefix of `0.80` and suffix of `0.95`.", correct: false },
            { letter: "C", text: "A `NumberInRange` advanced filter on `data.confidence` for the range 0.80–0.95.", correct: true },
            { letter: "D", text: "A TrueFilter and filter the events only after every event reaches the webhook.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. String matching is not the correct way to apply numeric range semantics." },
            { correct: false, text: "Incorrect. Subject filters operate on the event subject string, not on a numeric data field." },
            { correct: true, text: "Correct. Event Grid advanced filters support numeric range matching on event data fields." },
            { correct: false, text: "Incorrect. That sends all events and does not use the Event Grid subscription filter to enforce the requested selection." }
        ],
        glossary: [
            "Advanced filter: Event Grid subscription filter that evaluates event data fields with operators like NumberInRange.",
            "`NumberInRange`: Advanced filter operator matching numeric values within an inclusive range.",
            "Subject filter: Event Grid filter on the event subject string using prefix/suffix.",
            "TrueFilter: Default Event Grid filter that matches all events.",
            "Event Grid subscription: Configuration that routes selected events from a topic to an endpoint."
        ],
        generalExplanation: [
            "Use a numeric Event Grid advanced filter for a numeric range requirement on event data.",
            "Reference: https://learn.microsoft.com/en-us/azure/event-grid/event-filtering"
        ],
        realWorld: [
            "A subscription delivers only high-confidence ML inference events (0.80–0.95) to a review queue, filtering out low-confidence and over-confident outliers at the source.",
            "Server-side filtering reduces webhook traffic and downstream processing costs."
        ]
    },
    {
        id: 7,
        title: "Container App multiple-revision mode with revision label",
        domain: "D2.2 | Develop containerized solutions on Azure",
        prompt: "A team needs revision `api--v1` and revision `api--v2` of the same Container App to remain active simultaneously. QA must access v2 through a stable label-specific URL while production traffic continues to use v1.\n\nWhich configuration best supports this?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use multiple-revision mode and assign a label to v2 while keeping production traffic on v1.", correct: true },
            { letter: "B", text: "Disable ingress and use an ACR repository tag as the QA endpoint.", correct: false },
            { letter: "C", text: "Create two KEDA scale rules with different names.", correct: false },
            { letter: "D", text: "Use single-revision mode and deactivate v1 as soon as v2 is created.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Multiple-revision mode allows multiple active revisions, and labels can provide stable revision-specific endpoints." },
            { correct: false, text: "Incorrect. An image tag is not a network endpoint for a running revision." },
            { correct: false, text: "Incorrect. Scale rules affect replica counts, not revision-specific routing or URLs." },
            { correct: false, text: "Incorrect. Single-revision mode does not keep both versions active for separate routing." }
        ],
        glossary: [
            "Multiple-revision mode: Container Apps mode allowing several revisions to run and receive traffic simultaneously.",
            "Revision label: Stable DNS label that routes to a specific revision.",
            "Revision: Immutable snapshot of a Container App configuration and image.",
            "Traffic split: Percentage-based routing of requests across active revisions.",
            "KEDA scale rule: Autoscaling rule based on event sources."
        ],
        generalExplanation: [
            "Multiple-revision mode is appropriate when old and new revisions must be active concurrently.",
            "A revision label can expose a stable label-specific endpoint for QA.",
            "Reference: https://learn.microsoft.com/en-us/azure/container-apps/revisions"
        ],
        realWorld: [
            "Blue-green and canary deployments use multiple-revision mode with labels to give QA and production separate stable endpoints during validation.",
            "Revision labels avoid changing client URLs when promoting or rolling back revisions."
        ]
    },
    {
        id: 8,
        title: "AKS immutable image references for deterministic rollouts",
        domain: "D2.3 | Develop containerized solutions on Azure",
        prompt: "An AKS Deployment uses image `contosoacr.azurecr.io/api:prod` with `imagePullPolicy: IfNotPresent`. The `prod` tag is moved to a new image, but some nodes continue running the previously cached image after Pods are recreated.\n\nWhich deployment practice best removes this ambiguity?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Change the ConfigMap name on every deployment while keeping the image reference unchanged.", correct: false },
            { letter: "B", text: "Set `restartPolicy: Never` on the Deployment Pods.", correct: false },
            { letter: "C", text: "Keep reusing `prod` and delete the Service before every rollout.", correct: false },
            { letter: "D", text: "Publish immutable version tags or digests and update the Deployment to the exact new image reference for each release.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Changing configuration names does not identify the new image artifact." },
            { correct: false, text: "Incorrect. Deployments expect restartable Pods; this does not solve mutable-image identity or caching." },
            { correct: false, text: "Incorrect. Deleting the Service does not control which image manifest the kubelet selects from its cache." },
            { correct: true, text: "Correct. Unique immutable references make the intended image explicit and avoid relying on a mutable tag with a cache-permitting pull policy." }
        ],
        glossary: [
            "Image digest: Content-addressed SHA256 identifier for an image manifest.",
            "Mutable tag: Image tag whose referenced manifest can change over time.",
            "`imagePullPolicy`: Kubelet setting controlling when to pull an image.",
            "`IfNotPresent`: Pull policy that uses a cached image if present locally.",
            "Immutable tag: Version tag whose referenced image never changes."
        ],
        generalExplanation: [
            "Use immutable image references for releases.",
            "Updating the Deployment to a unique version tag or digest makes the selected image explicit across nodes.",
            "Reference: https://learn.microsoft.com/en-us/azure/container-registry/container-registry-image-tag-version"
        ],
        realWorld: [
            "CI pipelines tag images with the Git SHA or push by digest, ensuring every rollout runs exactly the approved artifact regardless of node cache state.",
            "Digest references are also required for reproducible rollbacks and audit trails."
        ]
    },
    {
        id: 9,
        title: "KQL arg_max for latest row per ProblemId",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "Application Insights exceptions are stored in `AppExceptions`. Operations wants one representative row per `ProblemId`: specifically, the most recently recorded exception row for each problem during the last 24 hours, including that row's other columns.\n\nWhich KQL query pattern best satisfies the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`AppExceptions | where TimeGenerated > ago(24h) | summarize Total=sum(ItemCount) by ProblemId`", correct: false },
            { letter: "B", text: "`AppExceptions | where TimeGenerated > ago(24h) | top 1 by TimeGenerated desc`", correct: false },
            { letter: "C", text: "`AppExceptions | where TimeGenerated > ago(24h) | summarize Latest=max(TimeGenerated) by ProblemId`", correct: false },
            { letter: "D", text: "`AppExceptions | where TimeGenerated > ago(24h) | summarize arg_max(TimeGenerated, *) by ProblemId`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Summing ItemCount measures exception frequency and does not select the most recent record for each problem." },
            { correct: false, text: "Incorrect. top 1 returns only the single latest exception across the entire result set rather than one latest row for every ProblemId." },
            { correct: false, text: "Incorrect. max(TimeGenerated) returns the latest timestamp per problem but not the other columns from the row that produced that timestamp." },
            { correct: true, text: "Correct. arg_max(TimeGenerated, *) by ProblemId returns the row with the maximum timestamp for each problem and includes the other columns from that row." }
        ],
        glossary: [
            "`arg_max`: KQL aggregation returning the row with the maximum value of a specified expression.",
            "`ProblemId`: Application Insights exception grouping identifier.",
            "`AppExceptions`: Application Insights table storing exception telemetry.",
            "`summarize`: KQL operator that groups and aggregates rows.",
            "`TimeGenerated`: Timestamp column in Application Insights tables."
        ],
        generalExplanation: [
            "Use summarize arg_max(TimeGenerated, *) by ProblemId when you need the entire latest row for each group rather than only the maximum timestamp or an aggregate count.",
            "Reference: https://learn.microsoft.com/en-us/azure/data-explorer/kusto/query/arg-max-aggregation-function"
        ],
        realWorld: [
            "Operations dashboards show the most recent exception details per problem ID to triage regressions without writing complex joins.",
            "arg_max is the standard pattern for 'latest row per group' queries in Log Analytics and Application Insights."
        ]
    },
    {
        id: 10,
        title: "App Service app settings for environment-specific configuration",
        domain: "D2.4 | Develop containerized solutions on Azure",
        prompt: "A Python API runs in a Linux App Service custom container. The same image is promoted through dev, staging, and production, but `MODEL_ENDPOINT` must differ in each environment. The value must not be baked into the image.\n\nWhich approach best meets the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Write the value into the image layer during `docker build` and override only when debugging.", correct: false },
            { letter: "B", text: "Add `ENV MODEL_ENDPOINT=...` to the Dockerfile separately for each environment.", correct: false },
            { letter: "C", text: "Store the value only in the ACR repository description.", correct: false },
            { letter: "D", text: "Set `MODEL_ENDPOINT` as an App Service app setting for each app or slot and read it with `os.getenv`.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. The requirement is to keep environment-specific configuration outside the image." },
            { correct: false, text: "Incorrect. This requires environment-specific image builds and bakes configuration into the image." },
            { correct: false, text: "Incorrect. ACR repository metadata is not injected into the running App Service container as application configuration." },
            { correct: true, text: "Correct. App Service app settings are injected into the custom container as environment variables and can vary by environment without rebuilding the image." }
        ],
        glossary: [
            "App setting: App Service configuration injected into the container as an environment variable.",
            "Deployment slot: Isolated App Service instance for staging and swap-based releases.",
            "`os.getenv`: Python function that reads environment variables.",
            "Custom container: App Service hosting mode using a user-provided container image.",
            "Image promotion: Moving the same immutable image through environments."
        ],
        generalExplanation: [
            "Use App Service app settings for environment-specific configuration.",
            "The same container image can then be promoted unchanged across environments.",
            "Reference: https://learn.microsoft.com/en-us/azure/app-service/configure-common"
        ],
        realWorld: [
            "A single container image is promoted from dev to staging to production while endpoint URLs and feature toggles are injected via app settings per slot.",
            "Keeping configuration outside the image enables reproducible builds and simplifies rollbacks."
        ]
    },
    {
        id: 11,
        title: "pgvector inner-product operator and index operator class",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A pgvector application uses inner-product search. Which query/operator and index operator class are aligned with each other?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Query with `<#>` and index with `vector_ip_ops`.", correct: true },
            { letter: "B", text: "Query with `<+>` and index with `vector_ip_ops`.", correct: false },
            { letter: "C", text: "Query with `<->` and index with `vector_cosine_ops`.", correct: false },
            { letter: "D", text: "Query with `<=>` and index with `vector_l2_ops`.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Pgvector uses `<#>` for negative inner product, and `vector_ip_ops` is the matching operator class for ANN indexes." },
            { correct: false, text: "Incorrect. `<+>` is L1 distance, not inner product." },
            { correct: false, text: "Incorrect. `<->` is L2 distance and does not match the cosine operator class." },
            { correct: false, text: "Incorrect. `<=>` is cosine distance and does not match the L2 operator class." }
        ],
        glossary: [
            "`<#>`: pgvector operator for negative inner product distance.",
            "`vector_ip_ops`: pgvector operator class for inner-product ANN indexes.",
            "`<->`: pgvector operator for L2 distance.",
            "`<=>`: pgvector operator for cosine distance.",
            "Operator class: Index configuration that tells PostgreSQL which operators the index supports."
        ],
        generalExplanation: [
            "For inner-product retrieval, use the inner-product distance operator and the matching pgvector operator class so the ANN index can support the intended query.",
            "Reference: https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-use-pgvector"
        ],
        realWorld: [
            "RAG pipelines using normalized embeddings often use inner product; mismatching operator and operator class silently disables index usage and degrades performance.",
            "Always align the query operator with the index operator class to ensure ANN index eligibility."
        ]
    },
    {
        id: 12,
        title: "App Configuration Python provider feature flag loading",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "A Python application loads normal App Configuration settings successfully but `config[\"feature_management\"]` is missing even though feature flags exist in the store.\n\nWhat provider option is required to load feature flags?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Enable feature flag loading, for example with `feature_flag_enabled=True` in the provider configuration.", correct: true },
            { letter: "B", text: "Set `secret_refresh_interval=0`.", correct: false },
            { letter: "C", text: "Set the normal key filter to `*` only.", correct: false },
            { letter: "D", text: "Create a Key Vault reference for every feature flag.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Feature flags are not loaded by default; the provider must be configured to include them." },
            { correct: false, text: "Incorrect. Secret refresh controls Key Vault reference refresh, not whether feature flags are loaded." },
            { correct: false, text: "Incorrect. Normal configuration selectors do not implicitly enable feature-flag loading." },
            { correct: false, text: "Incorrect. Feature flags are a native App Configuration feature and do not need to be stored as Key Vault secrets." }
        ],
        glossary: [
            "Feature flag: App Configuration key prefixed with `.appconfig` used for feature management.",
            "`feature_flag_enabled`: Python provider option that enables loading feature flags.",
            "App Configuration provider: Client library that loads settings from an App Configuration store.",
            "`secret_refresh_interval`: Provider option controlling refresh of Key Vault references.",
            "Feature management: Runtime evaluation of feature flags."
        ],
        generalExplanation: [
            "The Python provider must explicitly enable feature-flag loading.",
            "Normal key-value loading does not automatically include feature flags.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-app-configuration/quickstart-feature-flag-python"
        ],
        realWorld: [
            "A service uses feature flags from App Configuration to toggle model rollout; forgetting to enable feature-flag loading leaves the feature management section missing at runtime.",
            "Explicit opt-in prevents accidental loading of large flag sets when only key-values are needed."
        ]
    },
    {
        id: 13,
        title: "pgvector HNSW 2,000-dimension index limit",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A PostgreSQL table stores 3,072-dimensional embeddings in a pgvector `vector(3072)` column. The team tries to create an HNSW index and receives an error that the indexed column cannot have more than 2,000 dimensions.\n\nWhat is the best explanation and next step?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Direct HNSW indexing of the `vector` type supports up to 2,000 dimensions. Reduce the embedding dimensions or evaluate an alternative representation/indexing approach supported by the installed pgvector version.", correct: true },
            { letter: "B", text: "Increase `maintenance_work_mem`; this removes the dimension limit.", correct: false },
            { letter: "C", text: "Switch from cosine distance to L1 distance; all dimensions will then be indexable.", correct: false },
            { letter: "D", text: "HNSW requires exactly 1,536 dimensions, so recreate the column as `vector(1536)` regardless of the model.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. The 2,000-dimension limit applies to ANN indexing of the `vector` representation. Where supported by the installed pgvector version, half-precision indexing with `halfvec` can support up to 4,000 dimensions, with a precision trade-off." },
            { correct: false, text: "Incorrect. Memory can affect index build performance, but it does not change the maximum supported indexed dimension count." },
            { correct: false, text: "Incorrect. Changing the distance metric does not remove the ANN vector-dimension limit." },
            { correct: false, text: "Incorrect. The relevant pgvector index limit is not an exact 1,536-dimension requirement." }
        ],
        glossary: [
            "HNSW: Hierarchical Navigable Small World approximate nearest-neighbor index.",
            "`vector(n)`: pgvector type for fixed-dimension embeddings.",
            "`halfvec`: pgvector half-precision vector type supporting higher dimension limits.",
            "`maintenance_work_mem`: PostgreSQL setting controlling memory for index builds.",
            "ANN index: Approximate nearest-neighbor index trading recall for speed."
        ],
        generalExplanation: [
            "The failure is a limit of the indexed vector representation, not a general statement that every pgvector ANN representation is limited to 2,000 dimensions.",
            "Reduce dimensions or evaluate a supported alternative representation/indexing design, such as half-precision indexing where the installed pgvector version supports it.",
            "Reference: https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-use-pgvector"
        ],
        realWorld: [
            "Teams using 3,072-dimension OpenAI embeddings must reduce dimensionality or use halfvec indexing to stay within pgvector ANN limits.",
            "Dimensionality reduction also lowers storage and query cost, with a potential recall trade-off."
        ]
    },
    {
        id: 14,
        title: "App Configuration selector precedence for duplicate keys",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "A Python App Configuration provider combines an approved snapshot with a small set of production overrides. The provider is configured with selectors in this order:\n\n1. `SettingSelector(snapshot_name=\"approved-v12\")`\n2. `SettingSelector(key_filter=\"override.*\", label_filter=\"prod\")`\n\nBoth sources contain `override.timeout`.\n\nWhich value wins?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "The value from the later production override selector.", correct: true },
            { letter: "B", text: "Both values are returned as a two-element array.", correct: false },
            { letter: "C", text: "The snapshot value always wins because snapshots are immutable.", correct: false },
            { letter: "D", text: "The load fails because snapshots cannot be mixed with regular selectors.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. When selectors load duplicate keys, later selectors take precedence over earlier ones." },
            { correct: false, text: "Incorrect. The provider resolves duplicate keys according to selector precedence rather than returning an array of duplicates." },
            { correct: false, text: "Incorrect. Snapshot immutability prevents the snapshot itself from changing, but it does not force snapshot values to override later selectors in the provider composition." },
            { correct: false, text: "Incorrect. Snapshots can be combined with regular selectors; a single selector cannot combine `snapshot_name` with its own key/label filters." }
        ],
        glossary: [
            "Snapshot: Immutable point-in-time copy of App Configuration key-values.",
            "`SettingSelector`: Provider configuration object selecting which settings to load.",
            "Selector precedence: Rule that later selectors override duplicate keys loaded earlier.",
            "`snapshot_name`: Selector property that loads settings from a named snapshot.",
            "`key_filter`: Selector property that limits which keys are loaded."
        ],
        generalExplanation: [
            "The Python App Configuration provider can combine snapshot and regular selectors, and later selectors override duplicate keys loaded earlier.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-app-configuration/concept-snapshots"
        ],
        realWorld: [
            "A release loads an approved snapshot as a baseline and layers a small set of environment-specific overrides, relying on selector order to define precedence.",
            "Understanding selector precedence avoids subtle configuration bugs when composing snapshots with live overrides."
        ]
    },
    {
        id: 15,
        title: "Transaction-scoped ivfflat.probes for exact-search diagnostics",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "An IVFFlat index has 200 lists. For one diagnostic transaction, you want to test exact-search behavior by probing all lists, without changing the session setting after the transaction finishes.\n\nWhich SQL sequence best matches the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`ALTER INDEX ... SET (probes = 200)` before every query.", correct: false },
            { letter: "B", text: "`SET ivfflat.probes = 200; SELECT ...;` and keep the connection in the pool indefinitely.", correct: false },
            { letter: "C", text: "`SET LOCAL hnsw.ef_search = 200; SELECT ...;`", correct: false },
            { letter: "D", text: "`BEGIN; SET LOCAL ivfflat.probes = 200; SELECT ... ORDER BY embedding <=> $1 LIMIT 10; COMMIT;`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. probes is a query-time setting rather than an index-storage option changed this way for each request." },
            { correct: false, text: "Incorrect. A normal SET persists for the session and does not satisfy the request to automatically restore the prior setting after the transaction." },
            { correct: false, text: "Incorrect. That setting belongs to HNSW, not IVFFlat." },
            { correct: true, text: "Correct. SET LOCAL scopes the setting to the current transaction. Setting ivfflat.probes to the number of lists enables exact-neighbor search behavior; at that point the planner does not use the IVFFlat index. The previous setting is restored when the transaction ends." }
        ],
        glossary: [
            "IVFFlat: pgvector inverted-file approximate nearest-neighbor index.",
            "`ivfflat.probes`: Query-time setting controlling how many IVFFlat lists are probed.",
            "`SET LOCAL`: PostgreSQL command scoping a setting to the current transaction.",
            "lists: Number of inverted lists in an IVFFlat index.",
            "Exact-neighbor search: Brute-force search returning true nearest neighbors."
        ],
        generalExplanation: [
            "Use SET LOCAL ivfflat.probes inside a transaction for a transaction-scoped diagnostic.",
            "Setting probes equal to the number of lists gives exact-neighbor search behavior, at which point the planner does not use the IVFFlat index.",
            "Reference: https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-use-pgvector"
        ],
        realWorld: [
            "During incident triage, engineers compare ANN results against exact search by running a transaction with probes set to the list count, without affecting pooled connections.",
            "SET LOCAL prevents setting leakage across pooled connections, a common source of production surprises."
        ]
    },
    {
        id: 16,
        title: "Cache invalidation ordering with PostgreSQL and Redis",
        domain: "D3.1 | Develop AI solutions by using Azure data management services",
        prompt: "A document update commits to PostgreSQL and the application then refreshes a corresponding Redis cache entry. The team wants to minimize the risk of exposing a cache value that describes a database update that later rolls back.\n\nWhich ordering is safest?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Never invalidate the cache; rely only on a long TTL.", correct: false },
            { letter: "B", text: "Write the new cache value first, then attempt the database transaction.", correct: false },
            { letter: "C", text: "Commit the database transaction first, then invalidate or refresh the affected cache key.", correct: true },
            { letter: "D", text: "Update the cache and database concurrently and ignore which completes first.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A long TTL allows stale data to persist and does not address commit ordering." },
            { correct: false, text: "Incorrect. If the database transaction fails, the cache can expose a state that never committed." },
            { correct: true, text: "Correct. Updating the source of truth first prevents the cache from advertising an uncommitted database state." },
            { correct: false, text: "Incorrect. Concurrent unsynchronized writes can leave the cache inconsistent with the system of record after partial failure." }
        ],
        glossary: [
            "Cache-aside: Pattern where the application loads data into the cache on demand.",
            "TTL: Time-to-live expiration for cache entries.",
            "System of record: Authoritative data store, here PostgreSQL.",
            "Invalidation: Removing or marking a cache entry stale after a source update.",
            "Read-through: Pattern where cache misses load from the source and populate the cache."
        ],
        generalExplanation: [
            "Treat the database as the source of truth: commit it first, then invalidate or refresh the corresponding cache entry.",
            "Reference: https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside"
        ],
        realWorld: [
            "Content management systems commit edits to PostgreSQL and then delete the affected Redis key so the next read rebuilds the cache from committed data.",
            "Ordering matters under failure: cache-before-commit can serve phantom data after a rollback."
        ]
    },
    {
        id: 17,
        title: "Cosmos DB streamable query continuation token paging",
        domain: "D3.1 | Develop AI solutions by using Azure data management services",
        prompt: "A Cosmos DB for NoSQL container is partitioned by `/tenantId`. A Python API runs a streamable query for one known tenant and returns results to a client in pages of at most 50 items.\n\nThe API must return an opaque continuation token so the client can request the next page without using page numbers or re-scanning earlier results.\n\nWhich implementation pattern is most appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Enable cross-partition querying, store a numeric page number in the client, and replay all prior pages on every request.", correct: false },
            { letter: "B", text: "Increase an `OFFSET` value by 50 for every request and use `OFFSET ... LIMIT 50` as the paging mechanism.", correct: false },
            { letter: "C", text: "Call `query_items(..., partition_key=tenant_id, max_item_count=50)`, iterate with `by_page(continuation_token=token)`, and return the resulting continuation token for the next request.", correct: true },
            { letter: "D", text: "Call `read_all_items()` and use the last item's `id` as a replacement for the Cosmos DB continuation token.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. The query is already scoped to a known partition. Cross-partition execution and replaying prior pages add unnecessary work and do not provide efficient continuation-based paging." },
            { correct: false, text: "Incorrect. OFFSET-based paging requires the service to process skipped results again and does not use Cosmos DB's opaque query continuation state." },
            { correct: true, text: "Correct. For a streamable single-partition query, the Python SDK can page results with by_page() and resume from the opaque continuation token while max_item_count limits the requested page size." },
            { correct: false, text: "Incorrect. An item ID is application data, not the opaque continuation state that represents progress through a Cosmos DB query." }
        ],
        glossary: [
            "Continuation token: Opaque Cosmos DB state representing query progress.",
            "`by_page`: Python SDK method that pages query results.",
            "`max_item_count`: SDK option limiting the number of items per page.",
            "Streamable query: Query whose results can be consumed incrementally.",
            "Cross-partition query: Query executed across multiple logical partitions."
        ],
        generalExplanation: [
            "Use Cosmos DB continuation tokens to resume a streamable query.",
            "Keep the query and partition context consistent, pass the prior token to by_page(), and return the new opaque token to the caller.",
            "max_item_count is a maximum rather than a guarantee that every page contains exactly that many items.",
            "Reference: https://learn.microsoft.com/en-us/azure/cosmos-db/nosql/query/pagination"
        ],
        realWorld: [
            "APIs returning large tenant-scoped result sets page with continuation tokens to avoid OFFSET rescanning and to keep latency predictable.",
            "Opaque tokens decouple clients from query implementation details and allow server-side optimizations."
        ]
    },
    {
        id: 18,
        title: "pgvector fixed-dimension vector column for HNSW indexing",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A PostgreSQL RAG table should support pgvector HNSW cosine search over 1,536-dimensional embeddings. Which column definition best supports a directly indexable pgvector embedding column?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`embedding vector(1536)`", correct: true },
            { letter: "B", text: "`embedding jsonb`", correct: false },
            { letter: "C", text: "`embedding double precision[]`", correct: false },
            { letter: "D", text: "`embedding text` containing a comma-separated vector.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. The pgvector vector type with fixed dimensions supports the corresponding ANN index operator classes." },
            { correct: false, text: "Incorrect. JSONB is useful for flexible metadata but is not the pgvector vector type used by HNSW vector operator classes." },
            { correct: false, text: "Incorrect. A PostgreSQL float array can store numbers but does not directly provide the pgvector vector type and ANN operator classes." },
            { correct: false, text: "Incorrect. Text storage prevents direct pgvector ANN indexing and distance operators without conversion." }
        ],
        glossary: [
            "`vector(n)`: pgvector type for fixed-dimension embeddings.",
            "`jsonb`: PostgreSQL binary JSON type.",
            "`double precision[]`: PostgreSQL array of double-precision floats.",
            "ANN operator class: Index configuration mapping pgvector operators to index behavior.",
            "HNSW cosine search: Approximate nearest-neighbor search using cosine distance."
        ],
        generalExplanation: [
            "Use a fixed-dimension pgvector vector(n) column for embeddings that need pgvector distance operators and ANN indexing.",
            "Reference: https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-use-pgvector"
        ],
        realWorld: [
            "RAG schemas define embedding vector(1536) columns with matching HNSW vector_cosine_ops indexes for cosine similarity search.",
            "Using the wrong storage type prevents index creation and forces expensive runtime conversions."
        ]
    },
    {
        id: 19,
        title: "Event Grid synchronous validation handshake response",
        domain: "D1.2 | Connect to and consume Azure services",
        prompt: "You are creating an Event Grid subscription to a custom webhook by using the Event Grid event schema. During subscription validation, the endpoint receives a `Microsoft.EventGrid.SubscriptionValidationEvent` containing `data.validationCode`.\n\nHow should the synchronous validation handshake respond?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Return HTTP 202 with an empty body and wait for normal events.", correct: false },
            { letter: "B", text: "Return HTTP 200 and include the received validation code in the expected validation response body.", correct: true },
            { letter: "C", text: "Publish the validation code to Service Bus instead of responding to the HTTP request.", correct: false },
            { letter: "D", text: "Return HTTP 401 so Event Grid retries with credentials.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Event Grid does not accept 202 as the synchronous validation response." },
            { correct: true, text: "Correct. For synchronous validation, the webhook returns 200 OK with the validation code so Event Grid can verify endpoint ownership." },
            { correct: false, text: "Incorrect. The validation handshake is completed with the Event Grid webhook response, not through a separate message broker." },
            { correct: false, text: "Incorrect. A validation endpoint must successfully complete the ownership handshake rather than reject it." }
        ],
        glossary: [
            "Subscription validation event: Event Grid event sent to verify webhook ownership.",
            "`validationCode`: Value that the webhook must echo to complete validation.",
            "Synchronous validation: Handshake completed in the HTTP response to the validation event.",
            "Event Grid event schema: Schema using subject, eventType, and data fields.",
            "Webhook: HTTP endpoint that receives Event Grid deliveries."
        ],
        generalExplanation: [
            "For the synchronous Event Grid webhook handshake, return 200 OK and echo the validation code in the expected response payload.",
            "Reference: https://learn.microsoft.com/en-us/azure/event-grid/receive-event-grid-events"
        ],
        realWorld: [
            "Webhook endpoints implement a validation branch that returns the validation code before processing normal events, enabling automatic subscription creation.",
            "Proper validation prevents denial-of-service from unverified subscriptions and enables seamless CI/CD subscription setup."
        ]
    },
    {
        id: 20,
        title: "Indexes for tenant-filtered pgvector RAG query",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A tenant-filtered RAG query in PostgreSQL is:\n\n`SELECT id, content FROM chunks WHERE tenant_id = $1 ORDER BY embedding <=> $2 LIMIT 10;`\n\nThe table is large. Which TWO indexes target the two major access needs in this query?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "A unique index on `content`.", correct: false },
            { letter: "B", text: "A GIN full-text index on `content` only.", correct: false },
            { letter: "C", text: "A B-tree index on the raw vector value.", correct: false },
            { letter: "D", text: "An HNSW or IVFFlat index on `embedding vector_cosine_ops`.", correct: true },
            { letter: "E", text: "A B-tree index on `tenant_id`.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Uniqueness of content does not support the tenant predicate or vector nearest-neighbor ordering." },
            { correct: false, text: "Incorrect. This query does not perform full-text search on the content column." },
            { correct: false, text: "Incorrect. A normal B-tree is not the pgvector ANN index needed for vector-distance ordering." },
            { correct: true, text: "Correct. The cosine-distance nearest-neighbor ordering can use a pgvector ANN index with the matching cosine operator class." },
            { correct: true, text: "Correct. The equality metadata filter can benefit from a standard B-tree index on the tenant column." }
        ],
        glossary: [
            "B-tree index: Standard PostgreSQL index for equality and range predicates.",
            "`vector_cosine_ops`: pgvector operator class for cosine-distance ANN indexes.",
            "GIN: PostgreSQL inverted index for full-text and array search.",
            "Metadata filter: Predicate on scalar columns such as tenant_id.",
            "ANN index: Approximate nearest-neighbor index for vector ordering."
        ],
        generalExplanation: [
            "The query combines a scalar metadata filter and vector nearest-neighbor ordering.",
            "Index the metadata column appropriately and add the matching pgvector ANN index for the embedding distance.",
            "Reference: https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-use-pgvector"
        ],
        realWorld: [
            "Multi-tenant RAG tables create a B-tree index on tenant_id and an HNSW index on embedding with vector_cosine_ops to support both filter selectivity and ANN search.",
            "Index design directly determines whether the planner can combine metadata filtering with vector ranking efficiently."
        ]
    },
    {
        id: 21,
        title: "FLAT vector index for exact nearest-neighbor recall",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A small Azure Managed Redis index contains only a few thousand embeddings. The business requires exact nearest-neighbor results and accepts higher CPU cost in exchange for avoiding approximate recall loss.\n\nWhich vector-index algorithm is the better fit?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "HNSW because every HNSW query is exact.", correct: false },
            { letter: "B", text: "A TAG index on the vector bytes.", correct: false },
            { letter: "C", text: "No vector field; sort vectors lexicographically as strings.", correct: false },
            { letter: "D", text: "FLAT", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. HNSW is an approximate nearest-neighbor method and does not provide an exact-recall guarantee." },
            { correct: false, text: "Incorrect. TAG indexes are for categorical metadata, not numeric vector-distance search." },
            { correct: false, text: "Incorrect. Lexicographic string order does not represent vector similarity." },
            { correct: true, text: "Correct. A flat vector index performs exact brute-force comparisons and is appropriate when exact results are more important than ANN efficiency for a small search space." }
        ],
        glossary: [
            "FLAT index: Brute-force vector index with exact recall.",
            "HNSW: Approximate nearest-neighbor index.",
            "Recall: Fraction of true nearest neighbors returned by a search.",
            "TAG index: Index for exact categorical metadata.",
            "Brute-force search: Exhaustive comparison of the query vector against all indexed vectors."
        ],
        generalExplanation: [
            "For a small search space with an exact-neighbor requirement, a flat vector search is more appropriate than an approximate HNSW index.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-cache-for-redis/cache-tutorial-vector-similarity"
        ],
        realWorld: [
            "Small reference datasets (e.g., a few thousand embeddings) use FLAT indexes because brute-force cost is acceptable and exact recall matters for compliance.",
            "As the corpus grows, teams typically migrate to HNSW and accept a tunable recall trade-off."
        ]
    },
    {
        id: 22,
        title: "Duplicate OpenTelemetry HTTP spans from overlapping instrumentation",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "An HTTP client is already automatically instrumented with OpenTelemetry. A developer also manually wraps every request in another client span with the same semantic operation, producing duplicate dependency spans.\n\nWhat is the best fix?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Keep both spans and rename one to `duplicate` so Application Insights merges them.", correct: false },
            { letter: "B", text: "Remove the redundant manual span or disable the overlapping auto-instrumentation so only one instrumentation layer creates the dependency span.", correct: true },
            { letter: "C", text: "Create a new tracer provider for each HTTP request.", correct: false },
            { letter: "D", text: "Turn the dependency call into an App Configuration key.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Renaming does not merge duplicate telemetry or remove the double-counted operation." },
            { correct: true, text: "Correct. Avoid overlapping instrumentation for the same operation because it creates duplicate spans and misleading telemetry." },
            { correct: false, text: "Incorrect. Multiple providers per request do not solve duplicate instrumentation and add unnecessary overhead." },
            { correct: false, text: "Incorrect. Configuration storage is unrelated to duplicate tracing instrumentation." }
        ],
        glossary: [
            "Span: Unit of work in a distributed trace.",
            "Auto-instrumentation: Library that creates spans automatically for common operations.",
            "Tracer provider: OpenTelemetry component that creates tracers and exporters.",
            "Dependency span: Span representing an outbound call to another service.",
            "Semantic operation: Standardized span name/attributes describing the operation."
        ],
        generalExplanation: [
            "Use one instrumentation layer per operation.",
            "Overlapping automatic and manual instrumentation of the same client call produces duplicate spans.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-overview"
        ],
        realWorld: [
            "Teams enabling OpenTelemetry auto-instrumentation for HTTP clients often forget to remove manual client spans, inflating dependency counts and skewing latency metrics.",
            "Auditing instrumentation layers during observability rollouts prevents telemetry duplication."
        ]
    },
    {
        id: 23,
        title: "Cache-aside invalidation after source document update",
        domain: "D3.1 | Develop AI solutions by using Azure data management services",
        prompt: "A generated summary is cached in Azure Managed Redis as `summary:{documentId}`. The source document is updated successfully in the system of record, and the next request must not receive the stale cached summary.\n\nWhich cache action best fits the cache-aside pattern?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Disable expiration on the cache entry.", correct: false },
            { letter: "B", text: "Rename the source document but leave the existing cache key untouched.", correct: false },
            { letter: "C", text: "Extend the existing cache TTL so the old summary remains available longer.", correct: false },
            { letter: "D", text: "Delete or invalidate `summary:{documentId}` after the source update commits.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Removing expiration makes stale data persist longer rather than invalidating it." },
            { correct: false, text: "Incorrect. The stale cache entry remains addressable under the existing key." },
            { correct: false, text: "Incorrect. Extending the TTL increases the period during which stale content can be served." },
            { correct: true, text: "Correct. Invalidating the cached value after the source-of-truth update ensures the next read misses the cache and recomputes or reloads the summary." }
        ],
        glossary: [
            "Cache-aside: Pattern where the application manages cache population and invalidation.",
            "TTL: Time-to-live expiration for cache entries.",
            "Invalidation: Removing a cache entry after its source changes.",
            "System of record: Authoritative data store for the document.",
            "Cache key: Identifier under which a cached value is stored."
        ],
        generalExplanation: [
            "In cache-aside, invalidate the affected key after the source update so subsequent reads rebuild the cache from current data.",
            "Reference: https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside"
        ],
        realWorld: [
            "A RAG service deletes summary:{documentId} after committing a document edit, ensuring the next query regenerates a fresh summary.",
            "Invalidation rather than TTL-only expiration prevents long-lived stale content after updates."
        ]
    },
    {
        id: 24,
        title: "App Service deployment slot setting for sticky configuration",
        domain: "D2.4 | Develop containerized solutions on Azure",
        prompt: "An App Service application has `staging` and `production` deployment slots. Each slot must keep its own `BACKEND_URL` when the slots are swapped.\n\nHow should `BACKEND_URL` be configured?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "As a normal app setting in both slots so it swaps with the application content.", correct: false },
            { letter: "B", text: "As a custom domain binding because domain bindings are not swapped.", correct: false },
            { letter: "C", text: "Only as an environment variable inside the container image.", correct: false },
            { letter: "D", text: "As a deployment slot setting so it remains with its current slot.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Normal swappable app settings move during a slot swap, which would exchange the environment-specific endpoint values." },
            { correct: false, text: "Incorrect. A domain binding is not an application configuration value for the backend endpoint." },
            { correct: false, text: "Incorrect. That would make the image environment-specific and would not provide slot-specific configuration." },
            { correct: true, text: "Correct. A deployment slot setting is sticky to the slot and is not swapped with the application content." }
        ],
        glossary: [
            "Deployment slot: Isolated App Service instance used for staging and swap-based releases.",
            "Slot setting: App setting marked sticky so it stays with its slot during a swap.",
            "Slot swap: Operation that exchanges content and swappable settings between slots.",
            "Custom domain binding: DNS/SSL binding not swapped by default.",
            "App setting: Configuration injected into the app as an environment variable."
        ],
        generalExplanation: [
            "Mark environment-specific App Service settings as deployment slot settings when they must remain with a slot during a swap.",
            "Reference: https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots"
        ],
        realWorld: [
            "A staging slot points to a staging backend while production points to the production backend; marking BACKEND_URL as a slot setting keeps each value with its slot during swaps.",
            "Slot settings are essential for environment-specific endpoints, connection strings, and feature toggles."
        ]
    },
    {
        id: 25,
        title: "ACR Task retry configuration for transient failures",
        domain: "D2.1 | Develop containerized solutions on Azure",
        prompt: "An ACR multi-step task runs a security scanner in a `cmd` step. The scanner can fail with a nonzero exit code because of a transient network problem.\n\nThe step should retry up to three times, wait 10 seconds between retries, and still fail the task if all attempts fail.\n\nWhich TWO step properties should you configure?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "`retries: 3`", correct: true },
            { letter: "B", text: "`startDelay: 10`", correct: false },
            { letter: "C", text: "`timeout: 10`", correct: false },
            { letter: "D", text: "`retryDelay: 10`", correct: true },
            { letter: "E", text: "`ignoreErrors: true`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. `retries: 3` tells ACR Tasks to retry the container step after a nonzero exit code up to three times." },
            { correct: false, text: "Incorrect. `startDelay: 10` delays the initial execution of the step rather than the interval between retries." },
            { correct: false, text: "Incorrect. `timeout: 10` limits how long an attempt may run; it does not configure the pause between retry attempts." },
            { correct: true, text: "Correct. `retryDelay: 10` adds a 10-second delay between retry attempts." },
            { correct: false, text: "Incorrect. `ignoreErrors: true` would mark the step successful even after a final failure, which would defeat the required failure behavior." }
        ],
        glossary: [
            "ACR Task: Azure Container Registry task for building and running containerized steps.",
            "`retries`: Step property specifying the number of retry attempts.",
            "`retryDelay`: Step property specifying the delay between retries.",
            "`startDelay`: Step property delaying the initial execution.",
            "`ignoreErrors`: Step property that treats failures as success."
        ],
        generalExplanation: [
            "Use retries for the number of retry attempts and retryDelay for the interval between them.",
            "Leave ignoreErrors false so a step that still fails after its retries remains failed.",
            "Reference: https://learn.microsoft.com/en-us/azure/container-registry/container-registry-tasks-reference-yaml"
        ],
        realWorld: [
            "Security scanners with flaky network dependencies are wrapped in retry-enabled ACR Task steps so transient failures do not fail the whole build.",
            "Retry settings should be paired with alerting to avoid masking persistent failures."
        ]
    },
    {
        id: 26,
        title: "Event Grid subject prefix and suffix filtering",
        domain: "D1.2 | Connect to and consume Azure services",
        prompt: "Event Grid event subjects look like `/models/{modelId}/files/{filename}`. A subscription should receive only events for model `m42` whose subject ends in `.json`.\n\nWhich filtering combination is designed for this?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`subjectBeginsWith = \"*/m42/*\"` and no suffix filter.", correct: false },
            { letter: "B", text: "A Service Bus CorrelationFilter on the Event Grid subject.", correct: false },
            { letter: "C", text: "A numeric advanced filter against `subject`.", correct: false },
            { letter: "D", text: "`subjectBeginsWith = \"/models/m42/\"` and `subjectEndsWith = \".json\"`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Wildcard characters are not supported in the subject prefix filter." },
            { correct: false, text: "Incorrect. Event Grid subscription filters are configured in Event Grid; a Service Bus rule is not used to select Event Grid events before delivery." },
            { correct: false, text: "Incorrect. The subject is a string path; numeric filtering is not appropriate for this requirement." },
            { correct: true, text: "Correct. Event Grid supports subject prefix and suffix filters that can be combined for this path pattern." }
        ],
        glossary: [
            "`subjectBeginsWith`: Event Grid filter matching a subject prefix.",
            "`subjectEndsWith`: Event Grid filter matching a subject suffix.",
            "Event subject: String path identifying the event source.",
            "CorrelationFilter: Service Bus filter for property equality matching.",
            "Wildcard: Pattern character not supported in Event Grid prefix/suffix filters."
        ],
        generalExplanation: [
            "Use Event Grid subject prefix and suffix filters for path-like subjects.",
            "Wildcards are not required or supported in these prefix/suffix values.",
            "Reference: https://learn.microsoft.com/en-us/azure/event-grid/event-filtering"
        ],
        realWorld: [
            "Storage event subscriptions filter BlobCreated events under a specific model path and .json suffix to trigger ingestion only for relevant files.",
            "Prefix and suffix filters reduce event volume and downstream processing costs."
        ]
    },
    {
        id: 27,
        title: "Key Vault RBAC least-privilege role assignments",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "A Key Vault uses the Azure RBAC permission model. Two managed identities require different access:\n\n- `runtime-mi` must read secret values but must not create, update, or delete secrets.\n- `inventory-mi` must list secret metadata such as names and expiration dates but must not read secret values.\n\nWhich TWO role assignments best implement least privilege?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Assign **Key Vault Secrets Officer** to `runtime-mi`.", correct: false },
            { letter: "B", text: "Assign **Key Vault Secrets User** to `runtime-mi`.", correct: true },
            { letter: "C", text: "Assign **Key Vault Reader** to `inventory-mi`.", correct: true },
            { letter: "D", text: "Assign **Key Vault Secrets User** to `inventory-mi`.", correct: false },
            { letter: "E", text: "Assign **Owner** to both identities.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Secrets Officer includes secret-management operations and is broader than the runtime requirement." },
            { correct: true, text: "Correct. Secrets User allows the runtime identity to read secret contents without granting secret-management operations." },
            { correct: true, text: "Correct. Key Vault Reader can read vault and object metadata but does not grant access to secret values." },
            { correct: false, text: "Incorrect. This would allow the inventory identity to retrieve secret values, exceeding its metadata-only requirement." },
            { correct: false, text: "Incorrect. Owner is broad management-plane access and is far beyond either least-privilege requirement." }
        ],
        glossary: [
            "Key Vault Secrets User: Built-in role granting read access to secret contents.",
            "Key Vault Reader: Built-in role granting read access to vault metadata without secret values.",
            "Key Vault Secrets Officer: Built-in role granting full management of secrets.",
            "RBAC permission model: Key Vault access model using Azure role assignments.",
            "Managed identity: Azure identity used by workloads without credentials in code."
        ],
        generalExplanation: [
            "Separate value access from metadata-only access.",
            "Use Key Vault Secrets User for the runtime reader and Key Vault Reader for the metadata inventory identity.",
            "Reference: https://learn.microsoft.com/en-us/azure/key-vault/general/rbac-guide"
        ],
        realWorld: [
            "Runtime services receive Key Vault Secrets User to read credentials, while inventory or compliance tools receive Key Vault Reader to enumerate metadata without exposing secret values.",
            "Least-privilege role assignments reduce blast radius if an identity is compromised."
        ]
    },
    {
        id: 28,
        title: "Event Grid StringIn filter on primitive array elements",
        domain: "D1.2 | Connect to and consume Azure services",
        prompt: "Custom Event Grid events contain a primitive string array such as:\n\n`data.tags = [\"finance\", \"urgent\", \"external\"]`\n\nA subscription should match an event when ANY element of `data.tags` exactly equals `urgent`.\n\nWhich TWO filter settings are required?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Serialize the entire `data` object to a string and use `StringContains` against that serialization.", correct: false },
            { letter: "B", text: "Use a `NumberIn` advanced filter on `data.tags`.", correct: false },
            { letter: "C", text: "Use a `StringIn` advanced filter on key `data.tags` with value `urgent`.", correct: true },
            { letter: "D", text: "Set `enableAdvancedFilteringOnArrays` to `true`.", correct: true },
            { letter: "E", text: "Set `subjectEndsWith` to `urgent`.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Advanced filtering can target the structured event field directly; string-searching a serialized payload is unnecessary and less precise." },
            { correct: false, text: "Incorrect. NumberIn is for numeric values and does not match a primitive string array containing urgent." },
            { correct: true, text: "Correct. StringIn performs exact string matching, and with array filtering enabled Event Grid checks the primitive array elements against the configured filter values." },
            { correct: true, text: "Correct. Event Grid requires advanced filtering on arrays to be explicitly enabled before advanced filters are evaluated against primitive array elements." },
            { correct: false, text: "Incorrect. The required value is in data.tags, not in the event subject." }
        ],
        glossary: [
            "`StringIn`: Event Grid advanced filter matching exact string values.",
            "`enableAdvancedFilteringOnArrays`: Subscription setting enabling advanced filters on primitive arrays.",
            "Advanced filter: Event Grid filter evaluating structured event data.",
            "Primitive array: JSON array of scalar values.",
            "`subjectEndsWith`: Subject suffix filter."
        ],
        generalExplanation: [
            "For a primitive array field, enable advanced filtering on arrays and apply the appropriate advanced filter to the array key.",
            "StringIn on data.tags matches when any array element equals the configured string.",
            "Reference: https://learn.microsoft.com/en-us/azure/event-grid/event-filtering"
        ],
        realWorld: [
            "Event subscriptions route only events tagged urgent to an on-call processing queue, reducing noise for lower-priority tags.",
            "Array filtering prevents false positives that string-based serialization matching would introduce."
        ]
    },
    {
        id: 29,
        title: "Manual W3C trace-context propagation in custom HTTP services",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "Two custom Python services communicate over a home-grown HTTP client/server wrapper that is not auto-instrumented. Spans from the downstream service appear as separate traces even though both services use OpenTelemetry.\n\nWhich TWO actions are required for manual W3C trace-context propagation?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Send both services to the same Application Insights resource and rely on the backend to infer parentage.", correct: false },
            { letter: "B", text: "Generate a new random trace ID in the downstream service for every request.", correct: false },
            { letter: "C", text: "Extract the propagated trace context from incoming HTTP headers on the downstream service and create downstream spans with that context.", correct: true },
            { letter: "D", text: "Copy only the HTTP status code into a span attribute.", correct: false },
            { letter: "E", text: "Inject the current trace context into the outgoing HTTP headers on the caller.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Using the same telemetry destination does not create trace parent-child relationships without context propagation." },
            { correct: false, text: "Incorrect. A new trace ID intentionally breaks continuity with the upstream trace." },
            { correct: true, text: "Correct. The receiver must restore the incoming context so new spans continue the same distributed trace." },
            { correct: false, text: "Incorrect. Status metadata does not carry the W3C parent trace context across services." },
            { correct: true, text: "Correct. The caller must serialize the active trace context into the transport carrier, typically HTTP headers." }
        ],
        glossary: [
            "W3C trace-context: Standard headers (traceparent, tracestate) for distributed tracing.",
            "Context propagation: Passing trace context between services.",
            "Inject: Serialize active context into outgoing carrier.",
            "Extract: Restore context from incoming carrier.",
            "Trace ID: Identifier shared by all spans in a distributed trace."
        ],
        generalExplanation: [
            "Manual propagation requires both sides: inject the current context into the outgoing carrier and extract it at the receiver before creating downstream spans.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-overview"
        ],
        realWorld: [
            "Custom HTTP wrappers must propagate traceparent headers so downstream spans attach to the upstream trace instead of appearing as orphan traces.",
            "Missing propagation is a common cause of fragmented traces in microservice observability."
        ]
    },
    {
        id: 30,
        title: "AKS OOMKilled container memory limit",
        domain: "D2.3 | Develop containerized solutions on Azure",
        prompt: "An AKS inference container is repeatedly restarted. `kubectl describe pod` shows `Last State: Terminated`, `Reason: OOMKilled`. The container has `resources.limits.memory: 1Gi`, and metrics show normal peak usage around 1.4 GiB.\n\nWhich change most directly addresses the observed failure?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Lower the memory limit to 512 MiB so the scheduler places the Pod faster.", correct: false },
            { letter: "B", text: "Change the Service selector so fewer requests are sent to the Pod.", correct: false },
            { letter: "C", text: "Increase the container memory limit to a justified value above its normal peak usage and continue monitoring.", correct: true },
            { letter: "D", text: "Increase only the liveness-probe timeout.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A lower limit makes OOM termination more likely and does not address the runtime memory requirement." },
            { correct: false, text: "Incorrect. The Pod is being killed for exceeding its memory limit; selector changes are not the direct resource fix described by the evidence." },
            { correct: true, text: "Correct. OOMKilled indicates the container exceeded its memory limit; a justified higher limit directly addresses that failure mode." },
            { correct: false, text: "Incorrect. The termination reason is memory exhaustion, not a probe timeout." }
        ],
        glossary: [
            "OOMKilled: Kubernetes termination reason when a container exceeds its memory limit.",
            "`resources.limits.memory`: Maximum memory a container may use.",
            "Liveness probe: Health check that restarts unhealthy containers.",
            "Service selector: Label selector routing traffic to Pods.",
            "Working set: Actual memory actively used by a process."
        ],
        generalExplanation: [
            "Use the observed OOMKilled state and measured working-set requirement to correct the container memory limit.",
            "Resource requests can also be reviewed separately for scheduling, but the immediate failure is the memory limit.",
            "Reference: https://learn.microsoft.com/en-us/azure/aks/developer-best-practices-resource-management"
        ],
        realWorld: [
            "Inference containers with model loading spikes often need memory limits above steady-state usage to avoid OOMKilled restarts during startup.",
            "Monitoring working-set trends informs right-sizing limits without over-provisioning."
        ]
    },
    {
        id: 31,
        title: "Key Vault secret metadata listing without values",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "A diagnostic tool should list secret names, enabled state, and expiration dates from Key Vault, but it must not retrieve the secret values themselves.\n\nWhich SDK operation best matches the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Download the Key Vault access policy JSON and parse secret names from it.", correct: false },
            { letter: "B", text: "Use `KeyClient.list_properties_of_keys()`.", correct: false },
            { letter: "C", text: "`SecretClient.list_properties_of_secrets()`", correct: true },
            { letter: "D", text: "Call `get_secret()` for every secret and discard the values after reading them.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Access-control configuration does not contain the set of secret objects and their runtime metadata." },
            { correct: false, text: "Incorrect. That lists cryptographic keys, not secret metadata." },
            { correct: true, text: "Correct. Listing secret properties returns metadata for secrets without retrieving the secret values." },
            { correct: false, text: "Incorrect. This unnecessarily retrieves sensitive values and violates the stated requirement." }
        ],
        glossary: [
            "`SecretClient.list_properties_of_secrets()`: SDK method listing secret metadata without values.",
            "`KeyClient.list_properties_of_keys()`: SDK method listing cryptographic key metadata.",
            "Secret properties: Metadata such as name, enabled state, and expiration.",
            "`get_secret()`: SDK method retrieving a secret value.",
            "Access policy: Legacy Key Vault permission configuration."
        ],
        generalExplanation: [
            "Use the secret-properties listing API when the application needs secret metadata but not secret contents.",
            "Reference: https://learn.microsoft.com/en-us/python/api/azure-keyvault-secrets/azure.keyvault.secrets.secretclient"
        ],
        realWorld: [
            "Compliance dashboards enumerate secret expiration dates and enabled states without ever reading secret values, reducing exposure risk.",
            "Listing metadata also requires less privileged RBAC roles than reading secret contents."
        ]
    },
    {
        id: 32,
        title: "Redis SET NX EX for single-worker recomputation marker",
        domain: "D3.1 | Develop AI solutions by using Azure data management services",
        prompt: "An AI API uses Azure Managed Redis to cache expensive generated summaries. When a cached summary expires, many concurrent requests can try to regenerate the same value at once.\n\nA worker should acquire a short-lived recomputation marker only if that marker does not already exist, and the marker must expire automatically after 30 seconds if the worker crashes.\n\nWhich TWO `SET` modifiers implement that behavior in one command?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "`NX`", correct: true },
            { letter: "B", text: "`KEEPTTL`", correct: false },
            { letter: "C", text: "`GET`", correct: false },
            { letter: "D", text: "`EX 30`", correct: true },
            { letter: "E", text: "`XX`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. NX makes the SET succeed only when the recomputation marker does not already exist, allowing one worker to claim the work." },
            { correct: false, text: "Incorrect. KEEPTTL preserves an existing TTL; the requirement is to create a new 30-second expiration on the marker." },
            { correct: false, text: "Incorrect. GET can return the previous value during SET, but it does not provide the required create-if-absent condition or expiration by itself." },
            { correct: true, text: "Correct. EX 30 assigns a 30-second expiration as part of the same SET command, preventing an abandoned marker from remaining indefinitely." },
            { correct: false, text: "Incorrect. XX updates a key only when it already exists, which is the opposite of the required first-worker claim behavior." }
        ],
        glossary: [
            "`NX`: SET modifier that succeeds only if the key does not exist.",
            "`EX 30`: SET modifier assigning a 30-second expiration.",
            "`KEEPTTL`: SET modifier preserving an existing TTL.",
            "`XX`: SET modifier that succeeds only if the key already exists.",
            "Cache stampede: Thundering herd when many requests recompute an expired cache entry."
        ],
        generalExplanation: [
            "A common single-command claim pattern is SET NX EX 30: NX acquires the marker only if absent and EX 30 makes it self-expire.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-cache-for-redis/cache-best-practices"
        ],
        realWorld: [
            "Distributed locks for cache recomputation use SET key value NX EX 30 so only one worker regenerates an expensive summary while others serve stale or wait.",
            "Self-expiring markers prevent deadlocks if the claiming worker crashes."
        ]
    },
    {
        id: 33,
        title: "Kubernetes Secret namespace scoping",
        domain: "D2.3 | Develop containerized solutions on Azure",
        prompt: "A Pod in namespace `ai-prod` references `secretKeyRef.name: model-credentials`. The only Secret named `model-credentials` exists in namespace `ai-dev`. The Pod fails to start because the Secret cannot be found.\n\nWhat is the most direct fix?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Change the Pod ServiceAccount name to `ai-dev`.", correct: false },
            { letter: "B", text: "Create an appropriate `model-credentials` Secret in `ai-prod` and reference it there.", correct: true },
            { letter: "C", text: "Add the label `namespace=ai-dev` to the Secret.", correct: false },
            { letter: "D", text: "Expose the Secret through a Kubernetes Service of type ClusterIP.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A ServiceAccount name does not change the namespace in which a Secret reference is resolved." },
            { correct: true, text: "Correct. Kubernetes Secrets are namespaced, so the Pod must reference a Secret available in its own namespace." },
            { correct: false, text: "Incorrect. Labels do not make a namespaced Secret available to Pods in another namespace." },
            { correct: false, text: "Incorrect. Services route network traffic and do not provide cross-namespace Secret lookup." }
        ],
        glossary: [
            "Namespace: Kubernetes scope isolating resources such as Secrets and Pods.",
            "`secretKeyRef`: Pod spec field referencing a Secret key as an environment variable.",
            "ServiceAccount: Kubernetes identity used by Pods.",
            "ClusterIP: Kubernetes Service type for internal virtual IP routing.",
            "Label: Key-value metadata used for selection, not namespace access."
        ],
        generalExplanation: [
            "A Pod resolves a normal Secret reference within its own namespace.",
            "Provide the required Secret in ai-prod or use a supported external secret mechanism designed for cross-environment secret delivery.",
            "Reference: https://learn.microsoft.com/en-us/azure/aks/concepts-clusters-workloads"
        ],
        realWorld: [
            "Deployments promoted across namespaces must include namespace-local Secrets or use external secret operators to sync them.",
            "Misconfigured cross-namespace Secret references are a common cause of CrashLoopBackOff at startup."
        ]
    },
    {
        id: 34,
        title: "ACR base-image trigger on stable tag update",
        domain: "D2.1 | Develop containerized solutions on Azure",
        prompt: "An ACR Task builds `api:prod` from a Dockerfile whose base image is `contoso/base:stable`. Base-image triggers are enabled and the task has already run successfully once so dependencies are tracked.\n\nWhich change can trigger a rebuild through the base-image trigger without changing the task definition?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Publishing a separate image only under the new tag `contoso/base:v2` while `stable` remains unchanged.", correct: false },
            { letter: "B", text: "Publishing a new manifest under the existing `contoso/base:stable` tag.", correct: true },
            { letter: "C", text: "Adding a repository description in ACR.", correct: false },
            { letter: "D", text: "Renaming the application image tag from `api:prod` to `api:release` without rebuilding.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A new unrelated tag is not the tracked base-image reference used by the Dockerfile." },
            { correct: true, text: "Correct. A stable base-image tag whose referenced image changes can trigger a dependent ACR Task." },
            { correct: false, text: "Incorrect. Repository metadata does not update the base-image manifest used by the task." },
            { correct: false, text: "Incorrect. Changing the target application tag does not constitute an update to the tracked base image." }
        ],
        glossary: [
            "ACR Task: Azure Container Registry task for building container images.",
            "Base-image trigger: ACR Task trigger that fires when a tracked base image changes.",
            "Manifest: Content-addressed image definition referenced by a tag.",
            "Mutable tag: Tag whose referenced manifest can change.",
            "Dependency tracking: ACR Task record of base images used in prior runs."
        ],
        generalExplanation: [
            "ACR base-image triggers track the base image used by a prior task run.",
            "Updating the image behind the stable referenced tag can trigger the dependent rebuild.",
            "Reference: https://learn.microsoft.com/en-us/azure/container-registry/container-registry-tutorial-base-image-update"
        ],
        realWorld: [
            "Security patches published to a stable base tag automatically trigger rebuilds of dependent application images, keeping them current without manual intervention.",
            "Base-image triggers reduce drift between application images and patched base layers."
        ]
    },
    {
        id: 35,
        title: "Service Bus SQL filter for numeric range predicate",
        domain: "D1.3 | Connect to and consume Azure services",
        prompt: "A Service Bus topic subscription should receive messages where numeric application property `riskScore` is greater than 80 and string property `region` equals `eu`. Range comparison is required.\n\nWhich filter type is appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "A CorrelationFilter only.", correct: false },
            { letter: "B", text: "A SQL rule filter that expresses both predicates.", correct: true },
            { letter: "C", text: "A dead-letter reason filter.", correct: false },
            { letter: "D", text: "The default TrueFilter plus a second filter.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Correlation filters are optimized for equality matching and do not express an arbitrary numeric range comparison such as greater than 80." },
            { correct: true, text: "Correct. SQL filters support logical expressions and comparisons such as a numeric greater-than predicate together with equality." },
            { correct: false, text: "Incorrect. Dead-letter metadata is not the topic subscription filter mechanism for normal incoming message application properties." },
            { correct: false, text: "Incorrect. Keeping the default TrueFilter would continue matching every message, defeating the restrictive subscription requirement." }
        ],
        glossary: [
            "SQL filter: Service Bus subscription rule using SQL-like expressions.",
            "CorrelationFilter: Service Bus filter for equality matching on properties.",
            "TrueFilter: Default Service Bus filter matching all messages.",
            "Application property: Custom message metadata used in filtering.",
            "Dead-letter queue: Subqueue for messages that cannot be processed."
        ],
        generalExplanation: [
            "Use a Service Bus SQL filter when the subscription rule needs range comparisons or richer Boolean expressions than exact correlation matching.",
            "Reference: https://learn.microsoft.com/en-us/azure/service-bus-messaging/topic-filters"
        ],
        realWorld: [
            "Risk-scoring pipelines route only high-risk EU messages to a compliance subscription using a SQL filter with numeric and string predicates.",
            "SQL filters enable server-side routing without consuming messages in a receiver."
        ]
    },
    {
        id: 36,
        title: "Cosmos DB change feed feed ranges for parallel workers",
        domain: "D3.1 | Develop AI solutions by using Azure data management services",
        prompt: "A high-throughput Python change-feed worker needs to process a large Cosmos DB container in parallel. The team wants multiple workers to own disjoint ranges of partition-key values without each worker scanning the whole feed.\n\nWhich pull-model capability is designed for this?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use feed ranges and assign different `feed_range` values to workers.", correct: true },
            { letter: "B", text: "Use a different consistency level for each worker.", correct: false },
            { letter: "C", text: "Create one composite index per worker.", correct: false },
            { letter: "D", text: "Give every worker the same continuation token and let Cosmos DB divide work automatically.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Feed ranges represent disjoint ranges of partition-key values and can be used to parallelize pull-model change-feed processing." },
            { correct: false, text: "Incorrect. Consistency level does not partition change-feed ownership among workers." },
            { correct: false, text: "Incorrect. Indexes affect query evaluation, not change-feed partition-range assignment." },
            { correct: false, text: "Incorrect. The same continuation position does not assign disjoint ownership; workers could duplicate reads." }
        ],
        glossary: [
            "Feed range: Contiguous range of partition-key values used to parallelize change-feed reads.",
            "`feed_range`: Pull-model parameter scoping a change-feed read to a partition-key range.",
            "Continuation token: Opaque change-feed position.",
            "Logical partition: Set of items sharing a partition-key value.",
            "Pull model: Change-feed consumption where the client pulls changes."
        ],
        generalExplanation: [
            "Use Cosmos DB feed ranges when implementing pull-model parallelism across partition-key ranges.",
            "Reference: https://learn.microsoft.com/en-us/azure/cosmos-db/change-feed-pull-model"
        ],
        realWorld: [
            "High-throughput change-feed processors assign disjoint feed ranges to workers, scaling throughput without duplicated processing.",
            "Feed ranges also enable rebalancing when workers are added or removed."
        ]
    },
    {
        id: 37,
        title: "Azure Functions Service Bus binding connection setting name",
        domain: "D1.4 | Connect to and consume Azure services",
        prompt: "A developer places the literal Service Bus connection string directly in the `connection` argument of `@app.service_bus_queue_trigger(...)`. The Functions runtime cannot resolve the binding configuration correctly.\n\nWhat should the `connection` argument contain?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "A Key Vault secret version GUID only.", correct: false },
            { letter: "B", text: "The Function App hostname.", correct: false },
            { letter: "C", text: "The name of an app setting or setting collection that contains the Service Bus connection configuration.", correct: true },
            { letter: "D", text: "The queue name repeated a second time.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A raw version GUID is not the Functions binding connection-setting name." },
            { correct: false, text: "Incorrect. The Function App hostname does not identify the Service Bus namespace credentials or identity-based configuration." },
            { correct: true, text: "Correct. Functions binding decorators use the connection property as the configuration-setting name, not normally as the literal secret value." },
            { correct: false, text: "Incorrect. Queue name and connection configuration are separate properties." }
        ],
        glossary: [
            "`connection`: Binding property naming the app setting holding connection configuration.",
            "App setting: Function App configuration value exposed as an environment variable.",
            "Setting collection: Group of app settings such as ServiceBusConnection__fullyQualifiedNamespace.",
            "Identity-based connection: Functions connection using managed identity instead of connection strings.",
            "Binding decorator: Python v2 attribute defining a trigger or binding."
        ],
        generalExplanation: [
            "For Azure Functions bindings, connection identifies the application setting or setting collection from which the runtime resolves the service connection configuration.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-service-bus?tabs=python-v2"
        ],
        realWorld: [
            "Binding decorators reference app setting names like ServiceBusConnection so credentials are managed outside source code and can use managed identity.",
            "Hardcoding connection strings in decorators leaks secrets and breaks identity-based connection patterns."
        ]
    },
    {
        id: 38,
        title: "Deployment by image digest for approved artifact identity",
        domain: "D2.3 | Develop containerized solutions on Azure",
        prompt: "A release pipeline deploys a container image from ACR. The tag `api:prod` may be moved to a newer image after approval, but production must always run the exact image that was approved during the release review.\n\nWhat should the deployment reference?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "The mutable tag `api:prod` and rely on the node image cache.", correct: false },
            { letter: "B", text: "The approved image manifest by digest, such as `api@sha256:...`.", correct: true },
            { letter: "C", text: "The newest tag returned by listing the repository at deployment time.", correct: false },
            { letter: "D", text: "The repository name without any tag.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A mutable tag can later resolve to different image content and caching does not provide an approval guarantee." },
            { correct: true, text: "Correct. A content digest identifies the exact image manifest and remains stable even if tags move." },
            { correct: false, text: "Incorrect. Selecting the newest tag changes the artifact selection at deployment and does not preserve the approved image identity." },
            { correct: false, text: "Incorrect. A repository name alone does not identify the exact approved image manifest." }
        ],
        glossary: [
            "Image digest: Content-addressed SHA256 identifier for an image manifest.",
            "Mutable tag: Tag whose referenced manifest can change.",
            "Manifest: JSON document describing image layers and configuration.",
            "ACR: Azure Container Registry.",
            "Reproducible deployment: Deployment referencing an immutable artifact identity."
        ],
        generalExplanation: [
            "For deterministic deployment, reference the approved image by digest rather than a mutable tag.",
            "Reference: https://learn.microsoft.com/en-us/azure/container-registry/container-registry-image-tag-version"
        ],
        realWorld: [
            "Release pipelines record the approved digest and deploy that digest to production, guaranteeing the reviewed artifact runs even if tags are later moved.",
            "Digest-based deployments support auditability and safe rollbacks."
        ]
    },
    {
        id: 39,
        title: "Function HTTP route AuthLevel.FUNCTION",
        domain: "D1.1 | Connect to and consume Azure services",
        prompt: "A Python v2 Azure Function exposes `/api/admin/status`. The endpoint must require a Functions access key but does not require the host master key.\n\nWhich route configuration is appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`@app.route(route=\"admin/status\", auth_level=func.AuthLevel.ANONYMOUS)`", correct: false },
            { letter: "B", text: "`@app.route(route=\"admin/status\", auth_level=func.AuthLevel.FUNCTION)`", correct: true },
            { letter: "C", text: "`@app.route(route=\"admin/status\", auth_level=func.AuthLevel.ADMIN)`", correct: false },
            { letter: "D", text: "`@app.timer_trigger(schedule=\"admin/status\", arg_name=\"req\")`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Anonymous requires no Functions key and does not satisfy the access-key requirement." },
            { correct: true, text: "Correct. Function authorization level requires a function or host key and is less privileged than the admin/master-key level." },
            { correct: false, text: "Incorrect. Admin requires the master key, which is stronger than the stated requirement." },
            { correct: false, text: "Incorrect. A timer trigger does not define an HTTP route or HTTP authorization level." }
        ],
        glossary: [
            "`AuthLevel.FUNCTION`: HTTP trigger authorization requiring a function or host key.",
            "`AuthLevel.ADMIN`: HTTP trigger authorization requiring the master key.",
            "`AuthLevel.ANONYMOUS`: HTTP trigger authorization requiring no key.",
            "Host key: Function App-level key.",
            "Timer trigger: Function trigger invoked on a schedule."
        ],
        generalExplanation: [
            "Use AuthLevel.FUNCTION when the HTTP-triggered Function should require a Functions key without requiring the host master key.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-http-webhook-trigger?tabs=python-v2"
        ],
        realWorld: [
            "Internal admin endpoints use AuthLevel.FUNCTION so callers need a function key rather than the more powerful master key.",
            "Choosing the least-privileged authorization level reduces risk if a key is leaked."
        ]
    },
    {
        id: 40,
        title: "Service Bus sender.create_message_batch for safe batching",
        domain: "D1.3 | Connect to and consume Azure services",
        prompt: "A producer sends many small Service Bus messages. It should pack as many messages as safely possible into each SDK batch without manually calculating protocol overhead.\n\nWhich Python SDK pattern is best?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Create a batch with `sender.create_message_batch()` and add messages until `add_message` raises `MessageSizeExceededError`, then send the current batch.", correct: true },
            { letter: "B", text: "Instantiate `ServiceBusMessageBatch` directly with no sender and ignore its size.", correct: false },
            { letter: "C", text: "Concatenate all message bodies into one string and send it regardless of encoded size.", correct: false },
            { letter: "D", text: "Set an arbitrary 1 MB Python list limit and assume it equals the broker batch limit.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. The SDK-created batch knows the allowed encoded size and add_message accounts for message overhead when enforcing the batch limit." },
            { correct: false, text: "Incorrect. The documented pattern is to create the batch from the sender so the maximum size is aligned with the entity/client." },
            { correct: false, text: "Incorrect. This bypasses message boundaries and can still exceed Service Bus message-size limits." },
            { correct: false, text: "Incorrect. Application object size is not the same as the encoded Service Bus batch size." }
        ],
        glossary: [
            "`create_message_batch()`: SDK method that creates a size-aware message batch.",
            "`add_message`: Batch method that enforces encoded size limits.",
            "`MessageSizeExceededError`: Exception raised when adding a message would exceed batch size.",
            "Encoded size: Serialized AMQP message size including headers.",
            "Batch: Group of messages sent in a single operation."
        ],
        generalExplanation: [
            "Use the sender-created ServiceBusMessageBatch and let add_message enforce the encoded batch-size limit.",
            "Reference: https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-python-how-to-use-queues"
        ],
        realWorld: [
            "High-volume producers batch messages using create_message_batch and catch MessageSizeExceededError to flush and start a new batch, maximizing throughput without oversize failures.",
            "SDK-managed batching avoids hardcoded size assumptions that break under different message schemas."
        ]
    },
    {
        id: 41,
        title: "Service Bus prefetch and lock renewal for Peek-Lock",
        domain: "D1.3 | Connect to and consume Azure services",
        prompt: "A Service Bus receiver uses Peek-Lock with a 60-second lock and `prefetch_count=1000`. The worker processes only about five messages per second. Some messages sit in the prefetch cache so long that their locks expire, and a few individual message handlers can also take longer than 60 seconds. Delivery semantics must remain Peek-Lock.\n\nWhich TWO changes directly address these two lock-expiration risks?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Switch the receiver to ReceiveAndDelete.", correct: false },
            { letter: "B", text: "Set `maxDeliveryCount` to 1.", correct: false },
            { letter: "C", text: "Reduce prefetch to a volume the worker can normally drain within the lock interval.", correct: true },
            { letter: "D", text: "Use automatic lock renewal for messages that are actively being processed and may exceed the initial lock duration.", correct: true },
            { letter: "E", text: "Increase prefetch further so more locked messages are always waiting locally.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. ReceiveAndDelete avoids locks by changing delivery semantics and can lose messages if processing fails, violating the requirement." },
            { correct: false, text: "Incorrect. Delivery count controls dead-letter behavior after delivery attempts; it does not keep a current message lock valid." },
            { correct: true, text: "Correct. Prefetched messages are already locked, so bounding the cache to realistic processing capacity reduces lock aging before processing begins." },
            { correct: true, text: "Correct. Lock renewal addresses long-running handlers after a message is being processed while preserving Peek-Lock settlement semantics." },
            { correct: false, text: "Incorrect. A larger cache makes more messages age under lock before the worker reaches them." }
        ],
        glossary: [
            "Peek-Lock: Receive mode where messages are locked until settled or lock expires.",
            "`prefetch_count`: Number of messages fetched into a local cache ahead of processing.",
            "Lock renewal: Extending a message lock before it expires.",
            "`maxDeliveryCount`: Maximum deliveries before dead-lettering.",
            "ReceiveAndDelete: Receive mode that removes messages on receipt."
        ],
        generalExplanation: [
            "Control both phases of lock exposure: size prefetch to the worker throughput and lock interval, and renew locks for messages whose active processing can legitimately exceed the initial lock duration.",
            "Reference: https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-performance-improvements"
        ],
        realWorld: [
            "Workers with slow handlers set prefetch to roughly throughput × lock duration and enable automatic lock renewal to avoid duplicate deliveries.",
            "Excessive prefetch is a common cause of lock-expiration redelivery storms in Service Bus consumers."
        ]
    },
    {
        id: 42,
        title: "KQL time series of failed requests by result code",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "You need a 5-minute time series of failed incoming requests grouped by HTTP result code for the last hour. `Success` is Boolean.\n\nWhich KQL query best matches the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`AppRequests | where TimeGenerated > ago(1h) and Success == false | summarize Failures=sum(ItemCount) by ResultCode, bin(TimeGenerated, 5m) | render timechart`", correct: true },
            { letter: "B", text: "`AppDependencies | where TimeGenerated > ago(1h) and Success == false | summarize Failures=sum(ItemCount) by ResultCode`", correct: false },
            { letter: "C", text: "`AppRequests | where TimeGenerated > ago(1h) | summarize Failures=avg(DurationMs) by bin(TimeGenerated, 5m)`", correct: false },
            { letter: "D", text: "`AppRequests | where ResultCode == \"200\" | summarize Failures=count()`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. This selects failed incoming requests, uses sampling-aware counts, groups by result code and 5-minute time bins, and renders the requested time series." },
            { correct: false, text: "Incorrect. AppDependencies is outbound dependency telemetry and does not answer the incoming-request requirement." },
            { correct: false, text: "Incorrect. Average duration is not a count of failed requests and does not group by result code." },
            { correct: false, text: "Incorrect. HTTP 200 is normally successful and the query lacks the required time window and time series." }
        ],
        glossary: [
            "`AppRequests`: Application Insights table for incoming request telemetry.",
            "`ItemCount`: Sampling weight representing original items per retained row.",
            "`bin(TimeGenerated, 5m)`: KQL function grouping timestamps into 5-minute buckets.",
            "`render timechart`: KQL visualization operator for time series.",
            "`ResultCode`: HTTP status code recorded on request telemetry."
        ],
        generalExplanation: [
            "Filter failed AppRequests, aggregate the sampling-aware request count by result code and 5-minute bins, then render a time chart.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-monitor/logs/log-analytics-tutorial"
        ],
        realWorld: [
            "Operations dashboards plot failed-request rates by status code in 5-minute buckets to spot incident onset and recovery.",
            "Using sum(ItemCount) instead of count() preserves accuracy under sampling."
        ]
    },
    {
        id: 43,
        title: "KQL join of failed requests and exceptions on OperationId",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "A troubleshooting query needs to find failed requests during the last hour and show the exception types correlated with those request operations. `AppRequests` and `AppExceptions` share `OperationId`.\n\nWhich query pattern is appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Join on `ResultCode` because exceptions and requests use the same HTTP code.", correct: false },
            { letter: "B", text: "Filter failed `AppRequests`, inner join `AppExceptions` on `OperationId`, then project the request and exception fields.", correct: true },
            { letter: "C", text: "Union the two tables and sort by `DurationMs` without a correlation key.", correct: false },
            { letter: "D", text: "Join on `ItemCount` because sampled rows with the same weight belong to one operation.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Exception correlation is based on operation identifiers, not result-code equality." },
            { correct: true, text: "Correct. OperationId correlation plus an inner join connects exceptions to the failed request operations that actually have matching exception telemetry." },
            { correct: false, text: "Incorrect. Union appends rows from both tables but does not establish which exception belongs to which request." },
            { correct: false, text: "Incorrect. ItemCount is a sampling weight, not a distributed-trace correlation identifier." }
        ],
        glossary: [
            "`OperationId`: Correlation identifier shared by telemetry in one distributed operation.",
            "Inner join: KQL join returning only matching rows from both tables.",
            "`AppExceptions`: Application Insights table for exception telemetry.",
            "`union`: KQL operator appending result sets.",
            "Correlation: Linking related telemetry using shared identifiers."
        ],
        generalExplanation: [
            "Correlate failed requests with their exception telemetry by joining the relevant tables on OperationId.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-overview"
        ],
        realWorld: [
            "Incident triage queries join failed requests with exceptions on OperationId to identify which exception types cause which endpoint failures.",
            "OperationId-based joins are the standard approach for correlating Application Insights tables."
        ]
    },
    {
        id: 44,
        title: "ConfigMap environment variables require Pod restart",
        domain: "D2.3 | Develop containerized solutions on Azure",
        prompt: "A Deployment reads `MODEL_NAME` from a ConfigMap by using `env.valueFrom.configMapKeyRef`. The ConfigMap is updated from `v1` to `v2`, but the running application processes still report `v1`.\n\nWhat should you do to make the Pods use the new value?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Add a second key with the same name to the ConfigMap.", correct: false },
            { letter: "B", text: "Wait for the kubelet to rewrite the environment variable inside the already running process.", correct: false },
            { letter: "C", text: "Change the Service from ClusterIP to LoadBalancer.", correct: false },
            { letter: "D", text: "Restart or roll out the Pods so the environment variable is populated again from the updated ConfigMap.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A ConfigMap cannot contain duplicate keys, and it would not update the already running process environment anyway." },
            { correct: false, text: "Incorrect. Kubernetes does not mutate a running process environment variable when the referenced ConfigMap changes." },
            { correct: false, text: "Incorrect. Service type affects networking, not environment-variable refresh." },
            { correct: true, text: "Correct. Environment variables sourced from a ConfigMap are resolved when the container starts; replacing the Pods reloads the value." }
        ],
        glossary: [
            "ConfigMap: Kubernetes object storing non-confidential configuration.",
            "`configMapKeyRef`: Pod spec field referencing a ConfigMap key as an environment variable.",
            "Rollout: Deployment update creating new Pods and terminating old ones.",
            "Kubelet: Node agent that starts containers.",
            "Environment variable: Process-level configuration resolved at container start."
        ],
        generalExplanation: [
            "ConfigMap-backed environment variables are not updated in place inside a running process.",
            "Restart or roll out the Pods to reload them.",
            "Reference: https://learn.microsoft.com/en-us/azure/aks/concepts-clusters-workloads"
        ],
        realWorld: [
            "ConfigMap updates are picked up by rollouts triggered via checksum annotations or kubectl rollout restart.",
            "Volume-mounted ConfigMaps refresh eventually, but environment variables never do without Pod replacement."
        ]
    },
    {
        id: 45,
        title: "App Configuration label filter for production value",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "Azure App Configuration stores the same key `Model:Endpoint` with labels `dev` and `prod`. A production Python service must load only the production value.\n\nWhich provider selection is appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use a Key Vault version ID as the App Configuration label.", correct: false },
            { letter: "B", text: "Load all labels and choose the lexicographically greatest label.", correct: false },
            { letter: "C", text: "Use `SettingSelector(key_filter=\"Model:Endpoint\", label_filter=\"prod\")`.", correct: true },
            { letter: "D", text: "Rename the production key to include the secret value.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. App Configuration labels can be used directly for environments; a Key Vault version ID is unrelated to selecting this setting." },
            { correct: false, text: "Incorrect. Labels are environment selectors, not version strings that should be sorted to determine the active value." },
            { correct: true, text: "Correct. A label filter selects the desired labeled setting while keeping the same logical key name." },
            { correct: false, text: "Incorrect. Changing key names is unnecessary and mixing a value into the key is not a configuration-selection mechanism." }
        ],
        glossary: [
            "Label: App Configuration attribute used to separate environments or variants of a key.",
            "`SettingSelector`: Provider configuration selecting keys and labels to load.",
            "`label_filter`: Selector property restricting which labels are loaded.",
            "`key_filter`: Selector property restricting which keys are loaded.",
            "App Configuration store: Azure resource holding key-value settings."
        ],
        generalExplanation: [
            "Use App Configuration labels to maintain environment-specific values under the same key and select the intended label in the provider.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-app-configuration/concept-key-value"
        ],
        realWorld: [
            "A production service selects label prod so it loads production endpoints while dev and staging services select their own labels.",
            "Label-based selection keeps a single key name across environments while values differ."
        ]
    },
    {
        id: 46,
        title: "Disable a compromised Key Vault secret version",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "Key Vault secret `ModelApiKey` has a specific version that is known to be compromised. Security wants to disable that existing version immediately without creating a new secret value and without deleting the entire secret.\n\nWhich Python SDK operation best matches the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`secret_client.begin_delete_secret(\"ModelApiKey\")`", correct: false },
            { letter: "B", text: "`secret_client.list_properties_of_secret_versions(\"ModelApiKey\")` and ignore the compromised version only in local code", correct: false },
            { letter: "C", text: "`secret_client.update_secret_properties(\"ModelApiKey\", compromised_version, enabled=False)`", correct: true },
            { letter: "D", text: "`secret_client.set_secret(\"ModelApiKey\", current_value, enabled=False)`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. begin_delete_secret starts deletion of the secret rather than disabling only one existing version." },
            { correct: false, text: "Incorrect. Listing versions is read-only metadata access and does not change whether Key Vault permits the compromised version to be retrieved." },
            { correct: true, text: "Correct. update_secret_properties changes metadata for the specified existing version, including its enabled state, without changing the secret value." },
            { correct: false, text: "Incorrect. set_secret sets a value and creates a new version when the secret name already exists; it does not disable the specified compromised version." }
        ],
        glossary: [
            "`update_secret_properties`: SDK method updating metadata of an existing secret version.",
            "`begin_delete_secret`: SDK method starting deletion of a secret.",
            "`set_secret`: SDK method setting a secret value and creating a new version.",
            "Secret version: Immutable value identified by a version GUID.",
            "Enabled state: Metadata flag controlling whether a secret version can be retrieved."
        ],
        generalExplanation: [
            "Use update_secret_properties with the specific version and enabled=False to disable an existing secret version without changing its value or deleting the entire secret.",
            "Reference: https://learn.microsoft.com/en-us/python/api/azure-keyvault-secrets/azure.keyvault.secrets.secretclient"
        ],
        realWorld: [
            "When a secret version is compromised, security teams disable that version immediately and rotate to a new version, preserving audit history.",
            "Disabling a version blocks retrieval without destroying the secret or its other versions."
        ]
    },
    {
        id: 47,
        title: "Cosmos DB composite index matching two-property ORDER BY",
        domain: "D3.1 | Develop AI solutions by using Azure data management services",
        prompt: "A Cosmos DB query must sort tickets by `tenantId` ascending and, within each tenant, by `createdAt` descending:\n\n`SELECT * FROM c ORDER BY c.tenantId ASC, c.createdAt DESC`\n\nWhich composite index matches the query order?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`tenantId ASC, createdAt ASC`", correct: false },
            { letter: "B", text: "`createdAt DESC, tenantId ASC`", correct: false },
            { letter: "C", text: "`tenantId ASC, createdAt DESC`", correct: true },
            { letter: "D", text: "A range index on `createdAt` only.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Only one sort direction matches; composite ORDER BY support requires matching directions or the exact opposite direction on all paths." },
            { correct: false, text: "Incorrect. The property sequence differs from the ORDER BY sequence, so it does not match this query." },
            { correct: true, text: "Correct. The composite paths and sort directions match the two-property ORDER BY exactly." },
            { correct: false, text: "Incorrect. An ORDER BY on two properties requires an appropriate composite index rather than only a single-property range index." }
        ],
        glossary: [
            "Composite index: Cosmos DB index over multiple paths with specified sort orders.",
            "ORDER BY: SQL clause specifying result sort order.",
            "Range index: Default Cosmos DB index type for scalar properties.",
            "Sort direction: ASC or DESC specification in an index or query.",
            "Index policy: Cosmos DB container configuration defining indexes."
        ],
        generalExplanation: [
            "Multi-property ORDER BY queries require a composite index whose property sequence and sort direction align with the query.",
            "Reference: https://learn.microsoft.com/en-us/azure/cosmos-db/index-policy"
        ],
        realWorld: [
            "Ticket-listing queries sorted by tenant then recency need a composite index tenantId ASC, createdAt DESC to avoid expensive cross-partition sorts.",
            "Mismatched composite indexes cause query failures or high RU consumption."
        ]
    },
    {
        id: 48,
        title: "OpenTelemetry parent-based sampling with 10% root ratio",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "A distributed system wants to sample approximately 10% of new traces while respecting an upstream sampling decision for child spans. Which OpenTelemetry sampler configuration best matches that behavior?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "AlwaysOff on roots and AlwaysOn on all children.", correct: false },
            { letter: "B", text: "A parent-based sampler whose root sampler uses a 0.10 trace-ID ratio.", correct: true },
            { letter: "C", text: "AlwaysOn for every span and discard 90% of exported spans independently afterward.", correct: false },
            { letter: "D", text: "Create a separate random sampler for every child span with no parent awareness.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Unsampled root traces would not provide the intended approximately 10% root-trace sample." },
            { correct: true, text: "Correct. Parent-based sampling preserves the parent decision for child spans while applying the ratio sampler to root traces." },
            { correct: false, text: "Incorrect. Independent post-hoc span dropping can break trace completeness and does not express the requested parent-aware sampling behavior." },
            { correct: false, text: "Incorrect. Independent child decisions can fragment traces and ignore the upstream sampled flag." }
        ],
        glossary: [
            "Parent-based sampler: Sampler that follows the parent span's sampling decision.",
            "Trace-ID ratio sampler: Sampler deciding based on a ratio of the trace ID.",
            "Root span: First span in a trace without a parent.",
            "Sampling decision: Sampled or unsampled flag propagated in trace context.",
            "AlwaysOn/AlwaysOff: Samplers that always sample or never sample."
        ],
        generalExplanation: [
            "Use parent-based sampling with a probability/trace-ID ratio sampler for root spans when child spans should follow the established parent sampling decision.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-configuration"
        ],
        realWorld: [
            "High-volume services sample 10% of root traces and propagate the decision so child spans remain consistent, balancing cost and visibility.",
            "Parent-based sampling avoids fragmented traces that independent child sampling would produce."
        ]
    },
    {
        id: 49,
        title: "Container App secret update requires revision restart or new revision",
        domain: "D2.2 | Develop containerized solutions on Azure",
        prompt: "A Container App revision reads `API_KEY` from an app-level Container Apps secret through an environment variable. An operator manually updates the stored secret value. The application must begin using the new value immediately, without changing application code.\n\nWhich TWO actions can make the running workload pick up the changed secret?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Restart the existing revision that references the secret.", correct: true },
            { letter: "B", text: "Only change the secret value; existing running replicas automatically replace their environment variable in place.", correct: false },
            { letter: "C", text: "Add a traffic label to the existing revision without restarting it.", correct: false },
            { letter: "D", text: "Change the ingress target port.", correct: false },
            { letter: "E", text: "Deploy a new revision that references the same secret.", correct: true }
        ],
        explanations: [
            { correct: true, text: "Correct. Restarting the revision recreates its replicas so the environment variable is populated from the updated secret." },
            { correct: false, text: "Incorrect. Updating an app-level secret does not automatically update environment variables in already running revision replicas." },
            { correct: false, text: "Incorrect. A label changes routing, not the process environment of already running replicas." },
            { correct: false, text: "Incorrect. Ingress routing does not cause a secret-backed environment variable to refresh." },
            { correct: true, text: "Correct. A new revision starts new replicas and resolves the current secret value." }
        ],
        glossary: [
            "Container Apps secret: App-level secret stored by Container Apps and injected as environment variables.",
            "Revision: Immutable snapshot of a Container App configuration and image.",
            "Replica: Running instance of a revision.",
            "Restart: Operation recreating replicas of a revision.",
            "Environment variable injection: Populating container environment variables from secret references at start."
        ],
        generalExplanation: [
            "Updating a Container Apps secret does not automatically affect existing revisions.",
            "Restart the existing revision or deploy a new revision so replicas resolve the updated secret.",
            "Reference: https://learn.microsoft.com/en-us/azure/container-apps/manage-secrets"
        ],
        realWorld: [
            "Operators rotating API keys in Container Apps restart revisions or deploy new ones so replicas pick up the updated secret without code changes.",
            "Automation often combines secret updates with revision restarts to minimize downtime."
        ]
    },
    {
        id: 50,
        title: "KQL dynamic Properties model extraction in AppTraces",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "Application traces store custom property `model` in the dynamic `Properties` column of `AppTraces`. You need counts by model name for the last hour.\n\nWhich KQL query is appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`AppTraces | where TimeGenerated > ago(1h) | summarize Traces=sum(ItemCount) by Properties`", correct: false },
            { letter: "B", text: "`AppTraces | where TimeGenerated > ago(1h) | extend Model=tostring(Properties[\"model\"]) | summarize Traces=sum(ItemCount) by Model`", correct: true },
            { letter: "C", text: "`AppRequests | extend Model=DurationMs | summarize count() by Model`", correct: false },
            { letter: "D", text: "`AppTraces | project Model=OperationId | summarize count() by Model`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Grouping by the entire dynamic property bag does not specifically extract the requested model field." },
            { correct: true, text: "Correct. The query converts the dynamic custom property to a string and groups sampling-aware trace counts by that value." },
            { correct: false, text: "Incorrect. Request duration is unrelated to the custom trace property." },
            { correct: false, text: "Incorrect. OperationId identifies trace correlation, not the application-defined model property." }
        ],
        glossary: [
            "`AppTraces`: Application Insights table for trace telemetry.",
            "`Properties`: Dynamic column holding custom key-value properties.",
            "`tostring`: KQL function converting a dynamic value to string.",
            "`extend`: KQL operator adding computed columns.",
            "Dynamic column: KQL column type holding JSON-like values."
        ],
        generalExplanation: [
            "Use KQL dynamic-property access and tostring to extract a custom AppTraces property before grouping or filtering on it.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-monitor/logs/log-analytics-tutorial"
        ],
        realWorld: [
            "Teams track model usage by extracting Properties.model from trace telemetry and aggregating counts per model.",
            "Extracting dynamic properties into typed columns improves query readability and performance."
        ]
    },
    {
        id: 51,
        title: "App Configuration snapshot for immutable release configuration",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "A release requires an immutable set of App Configuration key-values that was approved yesterday. Later edits to the live configuration store must not change what this release loads.\n\nWhich feature best fits the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Load all unlabeled settings on every request.", correct: false },
            { letter: "B", text: "Load the approved App Configuration snapshot by `snapshot_name`.", correct: true },
            { letter: "C", text: "Use a wildcard key filter without a snapshot.", correct: false },
            { letter: "D", text: "Enable feature flag refresh every 30 seconds.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. That reads the current mutable state of the store rather than the approved point-in-time set." },
            { correct: true, text: "Correct. A snapshot captures a point-in-time set of configuration settings that can be loaded as an immutable release configuration." },
            { correct: false, text: "Incorrect. A wildcard selects keys but does not freeze their values against future edits." },
            { correct: false, text: "Incorrect. Dynamic refresh intentionally follows current changes and is the opposite of an immutable release snapshot." }
        ],
        glossary: [
            "Snapshot: Immutable point-in-time copy of App Configuration key-values.",
            "`snapshot_name`: Selector property loading a named snapshot.",
            "Key filter: Selector property restricting which keys load.",
            "Dynamic refresh: Provider behavior re-reading current store values.",
            "Point-in-time configuration: Configuration frozen at a specific moment."
        ],
        generalExplanation: [
            "Use an App Configuration snapshot when a release must consume an approved point-in-time configuration set rather than mutable live values.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-app-configuration/concept-snapshots"
        ],
        realWorld: [
            "Release pipelines create a snapshot at approval time and deploy that snapshot name, ensuring later store edits do not alter the approved release.",
            "Snapshots support auditability and safe configuration rollback."
        ]
    },
    {
        id: 52,
        title: "AKS init container for schema check prerequisite",
        domain: "D2.3 | Develop containerized solutions on Azure",
        prompt: "An AKS Deployment must run a database schema check before the main API container starts. If the check fails, the API must not start in that Pod.\n\nWhich manifest feature is designed for this requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "An init container that performs the schema check.", correct: true },
            { letter: "B", text: "A sidecar container with the same restart policy as the API.", correct: false },
            { letter: "C", text: "A readiness probe on the Kubernetes Service object.", correct: false },
            { letter: "D", text: "A second Service selector dedicated to the database.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Init containers run to completion before regular application containers start, so a failing check blocks API startup." },
            { correct: false, text: "Incorrect. A sidecar runs alongside the application and does not inherently gate startup of the main container on successful completion." },
            { correct: false, text: "Incorrect. Readiness probes are defined on containers/Pods, not on the Service object, and they do not perform a one-time startup prerequisite step." },
            { correct: false, text: "Incorrect. Service selectors control Pod routing and do not execute prerequisite logic before container startup." }
        ],
        glossary: [
            "Init container: Container that runs to completion before app containers start.",
            "Sidecar container: Container running alongside the main app container.",
            "Readiness probe: Health check controlling whether a Pod receives traffic.",
            "Service selector: Label selector routing traffic to Pods.",
            "Pod: Smallest deployable Kubernetes unit."
        ],
        generalExplanation: [
            "Use an init container for prerequisite work that must finish successfully before the main application container starts.",
            "Reference: https://learn.microsoft.com/en-us/azure/aks/concepts-clusters-workloads"
        ],
        realWorld: [
            "Database migration or schema-check init containers prevent API Pods from starting against an incompatible schema, failing fast during rollouts.",
            "Init containers are also used for configuration fetch and dependency waits."
        ]
    },
    {
        id: 53,
        title: "Cosmos DB flat vector index for exact recall",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A Cosmos DB vector workload has 384-dimensional embeddings and a relatively small candidate set. The business requires exact nearest-neighbor recall rather than approximate results, and the dimension count is within the supported limit.\n\nWhich vector index type best fits this requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`flat`", correct: true },
            { letter: "B", text: "`diskANN`", correct: false },
            { letter: "C", text: "`quantizedFlat`", correct: false },
            { letter: "D", text: "A scalar composite index on the embedding array.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Flat performs brute-force vector search through the index and provides exact recall, and 384 dimensions are within its supported maximum." },
            { correct: false, text: "Incorrect. DiskANN is an approximate nearest-neighbor index optimized for scale and efficiency, not guaranteed exact recall." },
            { correct: false, text: "Incorrect. QuantizedFlat compresses vectors and trades a small amount of accuracy for efficiency, so it does not provide the exact-recall guarantee requested." },
            { correct: false, text: "Incorrect. A scalar composite index does not implement Cosmos DB vector-distance search." }
        ],
        glossary: [
            "`flat`: Cosmos DB vector index type performing brute-force exact search.",
            "`diskANN`: Cosmos DB approximate nearest-neighbor vector index.",
            "`quantizedFlat`: Cosmos DB vector index storing quantized vectors for efficiency.",
            "Exact recall: Returning all true nearest neighbors.",
            "Composite index: Scalar index over multiple paths, not a vector index."
        ],
        generalExplanation: [
            "For exact recall on a supported low-dimensional vector path, the flat vector index is the appropriate choice.",
            "Reference: https://learn.microsoft.com/en-us/azure/cosmos-db/nosql/vector-search"
        ],
        realWorld: [
            "Compliance-sensitive retrieval over small 384-dimensional corpora uses flat indexes to guarantee exact nearest-neighbor results.",
            "Larger corpora typically switch to diskANN for scale at the cost of approximate recall."
        ]
    },
    {
        id: 54,
        title: "Python v2 Service Bus session-enabled queue trigger",
        domain: "D1.4 | Connect to and consume Azure services",
        prompt: "A Python v2 Azure Function consumes messages from a Service Bus queue named `workflows`. The queue requires sessions and publishers set `SessionId` so related workflow messages are processed under the same session.\n\nWhich trigger configuration is required to tell the Functions binding that the entity is session-enabled?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`@app.route(route=\"workflows\", auth_level=func.AuthLevel.FUNCTION)`", correct: false },
            { letter: "B", text: "`@app.service_bus_queue_trigger(arg_name=\"msg\", queue_name=\"workflows\", connection=\"ServiceBusConnection\", is_sessions_enabled=True)`", correct: true },
            { letter: "C", text: "`@app.queue_trigger(arg_name=\"msg\", queue_name=\"workflows\", connection=\"ServiceBusConnection\")`", correct: false },
            { letter: "D", text: "`@app.service_bus_queue_trigger(arg_name=\"msg\", queue_name=\"workflows\", connection=\"ServiceBusConnection\", cardinality=\"many\")`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. An HTTP route does not consume messages from a Service Bus session-enabled queue." },
            { correct: true, text: "Correct. is_sessions_enabled=True configures the Service Bus trigger for a session-aware queue or subscription." },
            { correct: false, text: "Incorrect. queue_trigger is the Azure Queue Storage trigger rather than the Service Bus queue trigger." },
            { correct: false, text: "Incorrect. Batch cardinality controls whether multiple messages can be delivered to an invocation; it does not enable Service Bus sessions." }
        ],
        glossary: [
            "Service Bus session: Ordered message group processed by a single receiver at a time.",
            "`is_sessions_enabled`: Python v2 trigger property enabling session-aware processing.",
            "`SessionId`: Application property identifying the session a message belongs to.",
            "Cardinality: Trigger property controlling single or batched message delivery.",
            "Service Bus queue trigger: Function trigger invoked by queue messages."
        ],
        generalExplanation: [
            "For a Service Bus entity that requires sessions, configure the Python v2 Service Bus trigger with is_sessions_enabled=True and use the normal connection-setting name for the Service Bus connection.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-service-bus-trigger?tabs=python-v2"
        ],
        realWorld: [
            "Workflow orchestration systems use session-enabled queues so related messages are processed in order by a single consumer session.",
            "Forgetting is_sessions_enabled causes the trigger to fail against a session-enabled entity."
        ]
    },
    {
        id: 55,
        title: "KQL sampling-aware request count time chart",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "Operations wants a time chart showing the sampling-aware number of incoming requests every 10 minutes during the last 6 hours. `ItemCount` represents how many original request telemetry items each retained row stands for.\n\nWhich KQL query is most appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`AppRequests | where TimeGenerated > ago(6h) | summarize Requests=sum(ItemCount) by bin(TimeGenerated, 10m) | render timechart`", correct: true },
            { letter: "B", text: "`AppRequests | where TimeGenerated > ago(6h) | summarize Requests=count() by OperationName`", correct: false },
            { letter: "C", text: "`AppRequests | where TimeGenerated > ago(6h) | summarize Requests=avg(DurationMs) by bin(TimeGenerated, 10m) | render timechart`", correct: false },
            { letter: "D", text: "`AppDependencies | where TimeGenerated > ago(6h) | summarize Requests=sum(ItemCount) by bin(TimeGenerated, 10m)`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Summing ItemCount makes the count sampling-aware, and binning TimeGenerated creates the required 10-minute time series." },
            { correct: false, text: "Incorrect. This neither uses the requested time bins nor accounts for sampling weights." },
            { correct: false, text: "Incorrect. Average duration is a latency metric, not request count." },
            { correct: false, text: "Incorrect. AppDependencies contains outbound dependency telemetry, not incoming server requests." }
        ],
        glossary: [
            "`ItemCount`: Sampling weight representing original items per retained row.",
            "`bin(TimeGenerated, 10m)`: KQL grouping into 10-minute buckets.",
            "`render timechart`: KQL visualization operator for time series.",
            "Sampling-aware count: Count using sum(ItemCount) rather than row count.",
            "`AppRequests`: Application Insights table for incoming request telemetry."
        ],
        generalExplanation: [
            "For sampled Application Insights request telemetry, sum ItemCount in time bins and render the resulting series as a time chart.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-monitor/logs/log-analytics-tutorial"
        ],
        realWorld: [
            "Capacity dashboards use sampling-aware request counts in 10-minute bins to track traffic patterns over 6-hour windows.",
            "Ignoring ItemCount underreports traffic when sampling is enabled."
        ]
    },
    {
        id: 56,
        title: "Service Bus ReceiveAndDelete for at-most-once telemetry",
        domain: "D1.3 | Connect to and consume Azure services",
        prompt: "A telemetry pipeline uses Service Bus for low-value, high-volume status samples. The business explicitly accepts losing a sample if the receiver crashes after receiving it, and it wants to avoid settlement and redelivery overhead.\n\nWhich receive mode best matches this requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Session receive", correct: false },
            { letter: "B", text: "Deferred receive", correct: false },
            { letter: "C", text: "ReceiveAndDelete", correct: true },
            { letter: "D", text: "Peek-Lock", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Sessions group ordered messages but do not by themselves provide the requested at-most-once receive semantics." },
            { correct: false, text: "Incorrect. Deferral keeps a message in the queue for later retrieval and is unrelated to removing settlement overhead." },
            { correct: true, text: "Correct. ReceiveAndDelete removes the message as it is received, providing at-most-once behavior with the acknowledged risk of loss on receiver failure." },
            { correct: false, text: "Incorrect. Peek-Lock is designed for reliable processing with settlement and possible redelivery, which is more than the stated at-most-once requirement needs." }
        ],
        glossary: [
            "ReceiveAndDelete: Receive mode that removes messages on receipt.",
            "Peek-Lock: Receive mode locking messages until settlement.",
            "At-most-once: Delivery semantics where a message is delivered at most once.",
            "Deferred receive: Keeping a message for later retrieval.",
            "Session receive: Session-scoped ordered message consumption."
        ],
        generalExplanation: [
            "ReceiveAndDelete is appropriate only when at-most-once processing and possible loss on receiver failure are explicitly acceptable.",
            "Reference: https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-queues-topics-subscriptions"
        ],
        realWorld: [
            "High-volume, low-value telemetry samples use ReceiveAndDelete to maximize throughput and avoid settlement overhead.",
            "Business-critical messages use Peek-Lock to guarantee at-least-once processing."
        ]
    },
    {
        id: 57,
        title: "Service Bus dead-lettering on message expiration",
        domain: "D1.3 | Connect to and consume Azure services",
        prompt: "A Service Bus queue should automatically move messages to its dead-letter subqueue when their TTL expires, so operations can inspect expired work instead of silently losing it from the active queue.\n\nWhich queue configuration is required in addition to setting TTL?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Enable dead-lettering on message expiration for the queue.", correct: true },
            { letter: "B", text: "Enable duplicate detection.", correct: false },
            { letter: "C", text: "Enable sessions.", correct: false },
            { letter: "D", text: "Set the lock duration equal to the TTL.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. This option causes expired messages to be moved to the entity DLQ." },
            { correct: false, text: "Incorrect. Duplicate detection handles repeated message IDs and does not control expiration handling." },
            { correct: false, text: "Incorrect. Sessions provide ordered grouped processing and do not determine what happens when TTL expires." },
            { correct: false, text: "Incorrect. Message lock duration and message TTL are different concepts; equal values do not automatically dead-letter expired messages." }
        ],
        glossary: [
            "Dead-letter subqueue: Subqueue storing messages that cannot be processed.",
            "TTL: Time-to-live duration for messages in an entity.",
            "Dead-lettering on message expiration: Queue option moving expired messages to the DLQ.",
            "Duplicate detection: Queue option suppressing repeated message IDs.",
            "Lock duration: Duration a Peek-Lock message remains locked."
        ],
        generalExplanation: [
            "Enable dead-lettering on message expiration when expired Service Bus messages must be retained in the DLQ for inspection.",
            "Reference: https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-dead-letter-queues"
        ],
        realWorld: [
            "Compliance workflows enable dead-lettering on expiration so time-sensitive tasks that expire are preserved for audit and re-drive.",
            "Without this option, expired messages are silently removed from the active queue."
        ]
    },
    {
        id: 58,
        title: "Cosmos DB vector policy matching int8 256-dim dotproduct",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A Cosmos DB vector policy is being defined for `/embedding`. The embedding model produces 256 signed 8-bit integer values for every item, and dot-product distance is required.\n\nWhich vector-policy definition is aligned with the stored data?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`dataType: int8`, `dimensions: 256`, `distanceFunction: dotproduct`", correct: true },
            { letter: "B", text: "`dataType: int8`, `dimensions: 128`, `distanceFunction: dotproduct`", correct: false },
            { letter: "C", text: "`dataType: float32`, `dimensions: 1536`, `distanceFunction: cosine`", correct: false },
            { letter: "D", text: "`dataType: uint8`, `dimensions: 256`, `distanceFunction: cosine`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. The policy matches the vector element type, fixed dimensionality, and required distance function." },
            { correct: false, text: "Incorrect. The data type and metric match, but the dimensionality is wrong." },
            { correct: false, text: "Incorrect. All three settings conflict with the stored vector representation and required metric." },
            { correct: false, text: "Incorrect. The signed vector type and distance function do not match the stated data and requirement." }
        ],
        glossary: [
            "Vector policy: Cosmos DB container policy describing vector fields.",
            "`dataType`: Vector element type such as int8, uint8, or float32.",
            "`distanceFunction`: Vector distance metric such as dotproduct, cosine, or euclidean.",
            "`dimensions`: Fixed number of elements per vector.",
            "Signed 8-bit integer: int8 vector element type."
        ],
        generalExplanation: [
            "The Cosmos vector policy must describe the actual vector path consistently: data type, dimension count, and distance function must match the stored embeddings and retrieval design.",
            "Reference: https://learn.microsoft.com/en-us/azure/cosmos-db/nosql/vector-search"
        ],
        realWorld: [
            "Teams storing quantized int8 embeddings define matching int8 vector policies with the correct dimension count to enable index creation and search.",
            "Mismatched policy and stored data causes index creation failures or incorrect search results."
        ]
    },
    {
        id: 59,
        title: "Event Grid includedEventTypes subscription filter",
        domain: "D1.2 | Connect to and consume Azure services",
        prompt: "A system topic emits several Azure resource event types. Your subscriber needs only `Microsoft.Storage.BlobCreated` and `Microsoft.Storage.BlobDeleted` events and does not need to filter on data properties.\n\nWhich Event Grid subscription setting is the simplest fit?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Set `includedEventTypes` to the two required event types.", correct: true },
            { letter: "B", text: "Set `subjectBeginsWith` to the event type names.", correct: false },
            { letter: "C", text: "Create a dead-letter destination for each unwanted event type.", correct: false },
            { letter: "D", text: "Use two numeric advanced filters.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Included event types directly restrict delivery to the named event types." },
            { correct: false, text: "Incorrect. The event type and subject are separate fields; subject-prefix filtering is not the direct tool for event-type selection." },
            { correct: false, text: "Incorrect. Dead-lettering handles delivery failure, not routine filtering of unwanted event types." },
            { correct: false, text: "Incorrect. Numeric filters are unnecessary because the selection is based only on event type names." }
        ],
        glossary: [
            "`includedEventTypes`: Subscription setting listing event types to deliver.",
            "Event type: String identifying the kind of event, such as Microsoft.Storage.BlobCreated.",
            "Subject: String path describing the event source.",
            "Dead-letter destination: Storage location for undeliverable events.",
            "System topic: Event Grid topic for Azure resource events."
        ],
        generalExplanation: [
            "Use includedEventTypes when the requirement is simply to subscribe to a defined subset of Event Grid event types.",
            "Reference: https://learn.microsoft.com/en-us/azure/event-grid/event-filtering"
        ],
        realWorld: [
            "Storage subscribers set includedEventTypes to BlobCreated and BlobDeleted so only relevant events are delivered, reducing processing volume.",
            "Event-type filtering is the simplest and cheapest way to select a subset of events."
        ]
    },
    {
        id: 60,
        title: "Azure Managed Redis embedding dimension migration",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "An Azure Managed Redis vector index was built for 768-dimensional embeddings. The application is being upgraded to a model that produces 1,536-dimensional embeddings, and the new vectors must be compared consistently with documents generated by the new model.\n\nWhat is the best migration approach?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Create a new vector index/schema for 1,536-dimensional embeddings, regenerate or re-index the document embeddings with the new model, validate it, and then cut traffic over.", correct: true },
            { letter: "B", text: "Keep the existing vector field and change only the distance metric from COSINE to L2; the dimension mismatch will then be ignored.", correct: false },
            { letter: "C", text: "Keep the 768-dimension index and silently truncate every 1,536-dimension query vector to 768 elements.", correct: false },
            { letter: "D", text: "Base64-encode the 1,536-dimensional vectors so they fit the existing 768-dimension vector schema.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Vector schema dimensions must match the vectors being indexed and queried. A parallel 1,536-dimensional index with re-embedded documents provides a consistent migration path and allows validation before cutover." },
            { correct: false, text: "Incorrect. Changing the distance metric does not reconcile vectors whose dimensions do not match the vector index schema." },
            { correct: false, text: "Incorrect. Truncating vectors changes their semantic representation and does not preserve the embedding model's intended 1,536-dimensional search space." },
            { correct: false, text: "Incorrect. Encoding the same values as text or Base64 changes serialization, not the vector dimension expected by the search index." }
        ],
        glossary: [
            "Vector schema: Index definition specifying vector dimensions and distance metric.",
            "Re-embedding: Regenerating document vectors with a new embedding model.",
            "Cutover: Switching traffic from the old index to the new index.",
            "Truncation: Dropping vector elements, changing semantic representation.",
            "Cosine/L2 distance: Vector similarity metrics."
        ],
        generalExplanation: [
            "Treat an embedding-model dimension change as an index/schema migration.",
            "Build a compatible 1,536-dimensional vector index, repopulate it with embeddings from the new model, validate retrieval quality, and then switch traffic.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-cache-for-redis/cache-tutorial-vector-similarity"
        ],
        realWorld: [
            "Teams upgrading embedding models build a parallel index with re-embedded documents, run A/B retrieval quality checks, then cut over traffic with a rollback path.",
            "Dimension changes cannot be applied in place; parallel indexes minimize downtime and risk."
        ]
    }
];