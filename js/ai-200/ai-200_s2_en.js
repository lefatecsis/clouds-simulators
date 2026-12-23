const originalQuestions = [
    {
        id: 1,
        title: "pgvector schema for RAG chunks",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A PostgreSQL table will store RAG chunks with a 1,536-dimensional embedding plus tenant, document ID, chunk text, and creation time. Queries filter by tenant and then rank by cosine distance.\n\nWhich schema design is most appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Create 1,536 separate float columns and compute cosine distance with a hand-written expression over all columns.", correct: false },
            { letter: "B", text: "Use typed metadata columns and an `embedding vector(1536)` column, then index metadata and vector search according to the query pattern.", correct: true },
            { letter: "C", text: "Store the entire row, including the vector, in one text column and parse it in every query.", correct: false },
            { letter: "D", text: "Store only the embedding and derive tenant and document identifiers from the nearest-neighbor result position.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. This is unnecessarily complex and does not use pgvector as intended." },
            { correct: true, text: "Correct. A dimensional vector column plus normal typed metadata supports both vector operators and selective metadata filtering." },
            { correct: false, text: "Incorrect. Text serialization prevents native vector operators and makes metadata filtering inefficient." },
            { correct: false, text: "Incorrect. The application needs explicit metadata for filtering, identity, and RAG result handling." }
        ],
        glossary: [
            "pgvector: PostgreSQL extension for vector storage and similarity search.",
            "vector(1536): pgvector column type with fixed dimension 1536.",
            "metadata filter: SQL predicate on scalar columns restricting candidates before vector ranking.",
            "cosine distance: similarity metric based on vector angle.",
            "RAG: retrieval-augmented generation pattern using vector search over chunks."
        ],
        generalExplanation: [
            "Use pgvector for the embedding and ordinary relational columns for metadata. Indexing can then match both the metadata filter and vector ranking needs.",
            "A typed `vector(1536)` column enables native operators and ANN indexes; metadata columns support efficient `WHERE` filtering.",
            "Official reference: https://learn.microsoft.com/azure/postgresql/extensions/how-to-use-pgvector"
        ],
        realWorld: [
            "Multi-tenant RAG systems store embeddings in `vector(1536)` and tenant/document metadata in regular columns.",
            "This schema supports both `WHERE tenant_id = ?` and `ORDER BY embedding <=> ?`."
        ]
    },
    {
        id: 2,
        title: "AKS ImagePullBackOff first inspection",
        domain: "D1.4 | Troubleshoot containerized solutions on Azure",
        prompt: "An AKS Deployment references image `contoso.azurecr.io/rag-api:2026.09.13`, but new Pods show `ImagePullBackOff`. Existing older Pods continue serving traffic.\n\nWhich command is the best first step to inspect the Kubernetes-side reason for the pull failure?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`kubectl describe pod `", correct: true },
            { letter: "B", text: "`kubectl rollout status deployment/`", correct: false },
            { letter: "C", text: "`kubectl describe service `", correct: false },
            { letter: "D", text: "`kubectl logs --previous`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. `kubectl describe pod` shows Pod status and recent events such as registry authorization, image name, DNS, or manifest errors that caused the pull failure." },
            { correct: false, text: "Incorrect. Rollout status can confirm that the deployment is not progressing, but it does not give the detailed Pod image-pull event and reason as directly." },
            { correct: false, text: "Incorrect. A Service object does not control how the kubelet pulls a container image for a Pod." },
            { correct: false, text: "Incorrect. If the image never started, there may be no container logs to inspect; previous logs are for a previously running container instance." }
        ],
        glossary: [
            "ImagePullBackOff: Pod state where image pull failed and is being retried.",
            "kubectl describe pod: command showing Pod status and events.",
            "kubelet: node agent that pulls images and starts containers.",
            "rollout status: command reporting deployment progress.",
            "previous logs: logs from a prior container instance."
        ],
        generalExplanation: [
            "For ImagePullBackOff, inspect the affected Pod and its events first. `kubectl describe pod` commonly exposes the registry/image pull error that determines the next troubleshooting step.",
            "Events show registry authorization, image name, or DNS errors.",
            "Official reference: https://learn.microsoft.com/azure/aks/troubleshooting"
        ],
        realWorld: [
            "ImagePullBackOff is usually caused by wrong image name, missing registry credentials, or ACR authorization.",
            "`kubectl describe pod` events pinpoint the root cause."
        ]
    },
    {
        id: 3,
        title: "Event Grid retry stopping conditions",
        domain: "D2.3 | Implement event-driven messaging with Event Grid",
        prompt: "An Event Grid subscription has both a maximum delivery-attempt limit and an event time-to-live configured, plus a dead-letter destination. The endpoint consistently returns HTTP 503, so the failure is retryable.\n\nWhen does Event Grid stop normal delivery?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "When either configured retry limit is reached; the event is then dead-lettered if dead-lettering is configured.", correct: true },
            { letter: "B", text: "Only when the endpoint returns HTTP 200.", correct: false },
            { letter: "C", text: "Only after both the attempt count and TTL are exceeded simultaneously.", correct: false },
            { letter: "D", text: "Never; Event Grid retries failed events indefinitely when a dead-letter destination exists.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Event Grid uses both limits and stops when either the attempt count or event TTL limit is reached." },
            { correct: false, text: "Incorrect. A success response ends retry because delivery succeeded, not because a retry limit was reached." },
            { correct: false, text: "Incorrect. The limits are independent stopping conditions rather than a requirement that both expire together." },
            { correct: false, text: "Incorrect. Retry is bounded by the configured delivery policy." }
        ],
        glossary: [
            "retry policy: Event Grid policy controlling redelivery after failures.",
            "maximum delivery attempts: retry limit on delivery attempts.",
            "event TTL: time-to-live limit for event delivery.",
            "dead-letter destination: storage for events that cannot be delivered.",
            "503: transient HTTP failure that triggers retry."
        ],
        generalExplanation: [
            "Event Grid retry policy is bounded by both maximum attempts and event TTL. Reaching either limit ends normal retries and can route the event to dead-letter storage.",
            "The two limits are independent stopping conditions.",
            "Official reference: https://learn.microsoft.com/azure/event-grid/delivery-and-retry"
        ],
        realWorld: [
            "Subscriptions with bounded retry and TTL protect endpoints from infinite retries.",
            "Dead-lettering preserves undeliverable events for investigation."
        ]
    },
    {
        id: 4,
        title: "Azure Managed Redis vector design for large corpus",
        domain: "D2.3 | Implement event-driven messaging with Event Grid",
        prompt: "An Azure Managed Redis instance is being designed for 3 million embeddings. The application needs low-latency approximate nearest-neighbor search and can accept a small recall trade-off.\n\nWhich TWO design choices fit the requirement?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Use an HNSW vector index rather than a brute-force FLAT index for this large low-latency ANN workload.", correct: true },
            { letter: "B", text: "Enable the RediSearch capability when creating the Azure Managed Redis instance.", correct: true },
            { letter: "C", text: "Use only a normal Redis sorted set keyed by the first vector dimension.", correct: false },
            { letter: "D", text: "Choose FLAT specifically because it is always the lowest-latency option for millions of vectors.", correct: false },
            { letter: "E", text: "Disable RediSearch and perform cosine distance in the application by downloading all vectors on every query.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. HNSW is intended for approximate nearest-neighbor search and scales better for this type of latency-focused large dataset." },
            { correct: true, text: "Correct. RediSearch provides vector indexing and KNN search in Azure Managed Redis." },
            { correct: false, text: "Incorrect. A scalar sorted set cannot represent high-dimensional vector distance correctly." },
            { correct: false, text: "Incorrect. FLAT performs exhaustive comparison and is not generally the preferred low-latency choice at large scale." },
            { correct: false, text: "Incorrect. Transferring all vectors to the application defeats the purpose of server-side vector indexing and is not scalable." }
        ],
        glossary: [
            "HNSW: graph-based approximate nearest-neighbor index.",
            "FLAT: brute-force vector search index.",
            "RediSearch: Redis module providing vector search and secondary indexing.",
            "ANN: approximate nearest neighbor search.",
            "recall: fraction of true nearest neighbors returned."
        ],
        generalExplanation: [
            "Azure Managed Redis vector search requires RediSearch. For a large dataset where low latency is more important than exact recall, HNSW is the appropriate ANN strategy.",
            "RediSearch must be enabled at provisioning time.",
            "Official reference: https://learn.microsoft.com/azure/redis/overview"
        ],
        realWorld: [
            "Large embedding corpora on Managed Redis use HNSW for low-latency ANN search.",
            "FLAT is only suitable for small datasets."
        ]
    },
    {
        id: 5,
        title: "Cosmos DB single-tenant partition routing",
        domain: "D2.4 | Process Cosmos DB changes with the Change Feed",
        prompt: "A Python API queries a Cosmos DB container partitioned by `/tenantId`. Every request is for exactly one tenant, but the current SDK call lets the query fan out across all partitions.\n\nWhich change most directly reduces unnecessary cross-partition work?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use Strong consistency for the query while leaving cross-partition fan-out enabled.", correct: false },
            { letter: "B", text: "Add `ORDER BY c.tenantId` but do not pass a partition key to the SDK call.", correct: false },
            { letter: "C", text: "Run the query across all partitions, then discard rows from other tenants in Python.", correct: false },
            { letter: "D", text: "Pass `partition_key=tenant_id` to the query and keep the tenant predicate parameterized.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Consistency controls read guarantees, not whether the query is routed to one known logical partition." },
            { correct: false, text: "Incorrect. Sorting by tenant does not constrain the query to one partition and therefore does not remove fan-out." },
            { correct: false, text: "Incorrect. Application-side filtering still pays the RU and latency cost of querying unrelated partitions." },
            { correct: true, text: "Correct. Supplying the known partition key scopes the SDK query to the tenant partition and avoids unnecessary fan-out." }
        ],
        glossary: [
            "partition_key: actual partition key value used for single-partition routing.",
            "cross-partition query: query that fans out across partitions.",
            "RU: Cosmos DB Request Unit measure of operation cost.",
            "logical partition: partition defined by partition key value.",
            "fan-out: query execution across multiple partitions."
        ],
        generalExplanation: [
            "Use the known partition key at the SDK level for single-tenant queries. This limits the query to the relevant logical partition.",
            "Supplying `partition_key` avoids cross-partition fan-out and reduces RU cost.",
            "Official reference: https://learn.microsoft.com/azure/cosmos-db/nosql/query/parameterize-query"
        ],
        realWorld: [
            "Multi-tenant APIs should always pass `partition_key` when the tenant is known.",
            "Cross-partition queries are expensive and should be avoided when possible."
        ]
    },
    {
        id: 6,
        title: "Service Bus deferral for pending predecessor",
        domain: "D2.2 | Implement reliable messaging with Service Bus",
        prompt: "A workflow receives a Service Bus message for order 42, but a required predecessor event has not arrived yet. The worker wants to keep the message in the queue without immediately redelivering it, and later retrieve that exact message when the prerequisite exists.\n\nWhich settlement action should it use?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Abandon the message and store its lock token.", correct: false },
            { letter: "B", text: "Complete the message and send its body to the dead-letter queue manually.", correct: false },
            { letter: "C", text: "Peek the message and then renew its lock indefinitely.", correct: false },
            { letter: "D", text: "Defer the message and persist its sequence number for later retrieval.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Abandon makes the message available for normal redelivery; it does not set it aside for targeted later retrieval." },
            { correct: false, text: "Incorrect. Completing removes the original message; this is not deferral." },
            { correct: false, text: "Incorrect. Peeking does not lock or settle a message and is not a workflow deferral mechanism." },
            { correct: true, text: "Correct. Deferred messages stay in the main entity but must later be received explicitly by sequence number." }
        ],
        glossary: [
            "deferral: settlement that sets a message aside for later retrieval by sequence number.",
            "sequence number: unique identifier assigned to a message by Service Bus.",
            "lock token: token used to settle a locked message.",
            "abandon: settlement that releases the lock for redelivery.",
            "complete: settlement that removes the message."
        ],
        generalExplanation: [
            "Service Bus deferral is designed for temporarily setting aside a message while keeping it available for later explicit retrieval by sequence number.",
            "Deferred messages remain in the main entity and are retrieved by sequence number.",
            "Official reference: https://learn.microsoft.com/azure/service-bus-messaging/message-deferral"
        ],
        realWorld: [
            "Order workflows defer messages until prerequisites arrive, then retrieve them by sequence number.",
            "Abandoning would cause immediate redelivery loops."
        ]
    },
    {
        id: 7,
        title: "Service Bus Peek-Lock AutoLockRenewer",
        domain: "D2.2 | Implement reliable messaging with Service Bus",
        prompt: "A Service Bus queue has a 60-second lock duration. A Python worker sometimes takes three minutes to process one message, but processing must remain Peek-Lock so a crash can cause redelivery.\n\nWhich implementation is most appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use `AutoLockRenewer` during processing and complete the message only after success.", correct: true },
            { letter: "B", text: "Complete the message immediately, then keep processing for the remaining time.", correct: false },
            { letter: "C", text: "Switch the receiver to RECEIVE_AND_DELETE before starting the long-running work.", correct: false },
            { letter: "D", text: "Let the lock expire and rely on duplicate delivery as the normal control flow.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Automatic lock renewal keeps Peek-Lock valid for long processing while preserving settlement after successful work." },
            { correct: false, text: "Incorrect. Completing before the business work succeeds can lose the message if the worker later fails." },
            { correct: false, text: "Incorrect. Receive-and-delete removes broker redelivery protection if the worker crashes during processing." },
            { correct: false, text: "Incorrect. Deliberate lock loss causes avoidable redelivery and does not provide controlled long-running processing." }
        ],
        glossary: [
            "AutoLockRenewer: SDK component that renews message locks automatically.",
            "Peek-Lock: receive mode where the message stays locked until settled.",
            "lock duration: time a message stays locked before redelivery.",
            "RECEIVE_AND_DELETE: receive mode that removes the message immediately.",
            "settlement: operation that finalizes message handling."
        ],
        generalExplanation: [
            "Keep Peek-Lock and renew the lock for long-running processing. Settle the message only after the work has succeeded.",
            "`AutoLockRenewer` prevents lock expiry during long processing.",
            "Official reference: https://learn.microsoft.com/azure/service-bus-messaging/message-transfers-locks-settlement"
        ],
        realWorld: [
            "Long-running workers use `AutoLockRenewer` to avoid lock expiry and redelivery.",
            "Receive-and-delete would lose messages on crash."
        ]
    },
    {
        id: 8,
        title: "OpenTelemetry service.name for service identity",
        domain: "D3.2 | Monitor and troubleshoot Azure solutions",
        prompt: "Two Python services send OpenTelemetry data to the same Application Insights resource. Application Map groups both under one generic service name, making it difficult to distinguish the API from the worker.\n\nWhich telemetry metadata should be set differently for the two processes?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "The span attribute `http.request.method` on every operation.", correct: false },
            { letter: "B", text: "The Application Insights connection string, necessarily using two different resources.", correct: false },
            { letter: "C", text: "The OpenTelemetry resource attribute `service.name`.", correct: true },
            { letter: "D", text: "The trace ID prefix.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. HTTP method describes an individual request and cannot provide stable service identity for non-HTTP operations." },
            { correct: false, text: "Incorrect. Separate resources are not required merely to distinguish services; resource attributes can identify them within one telemetry backend." },
            { correct: true, text: "Correct. `service.name` describes the emitting service/process and is used for service identity and topology experiences." },
            { correct: false, text: "Incorrect. Trace IDs identify traces and should not be manually partitioned to represent service names." }
        ],
        glossary: [
            "service.name: OpenTelemetry resource attribute identifying the emitting service.",
            "resource attribute: telemetry metadata describing the process/service.",
            "span attribute: telemetry metadata describing one operation.",
            "Application Map: Application Insights topology view.",
            "trace ID: identifier correlating spans in one trace."
        ],
        generalExplanation: [
            "Use resource attributes for process/service-level identity. `service.name` should distinguish independently deployed services that export to the same backend.",
            "`service.name` drives Application Map service identity.",
            "Official reference: https://learn.microsoft.com/azure/azure-monitor/app/opentelemetry-enable?tabs=python"
        ],
        realWorld: [
            "Distinct `service.name` values separate API and worker in Application Map.",
            "Span attributes should not be used for service identity."
        ]
    },
    {
        id: 9,
        title: "Span attributes for operation-specific metadata",
        domain: "D3.2 | Monitor and troubleshoot Azure solutions",
        prompt: "A distributed trace contains a custom span for an expensive embedding call. The team wants the span to carry the model name and token count for only that operation, while the overall service identity remains unchanged.\n\nWhere should those values be recorded?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "In the Application Insights connection string.", correct: false },
            { letter: "B", text: "By generating a new trace ID for each attribute value.", correct: false },
            { letter: "C", text: "As attributes on the embedding-operation span.", correct: true },
            { letter: "D", text: "As the global `service.name` resource attribute.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. The connection string configures export destination and is not telemetry payload metadata." },
            { correct: false, text: "Incorrect. Trace IDs provide correlation, not application metadata storage." },
            { correct: true, text: "Correct. Span attributes describe properties of one operation and are appropriate for model name and token count for that call." },
            { correct: false, text: "Incorrect. `service.name` identifies the service/process and should not vary for each embedding call." }
        ],
        glossary: [
            "span attribute: key-value metadata attached to one span.",
            "resource attribute: metadata describing the emitting process/service.",
            "service.name: resource attribute for service identity.",
            "trace ID: identifier correlating spans in one trace.",
            "connection string: Application Insights export configuration."
        ],
        generalExplanation: [
            "Use span attributes for operation-specific dimensions; keep resource attributes for service/process identity.",
            "Model name and token count belong on the embedding span, not on `service.name`.",
            "Official reference: https://learn.microsoft.com/azure/azure-monitor/app/opentelemetry-enable?tabs=python"
        ],
        realWorld: [
            "Custom spans carry operation-specific attributes like model name and token count.",
            "Resource attributes stay stable for service identity."
        ]
    },
    {
        id: 10,
        title: "Cosmos DB VectorDistance nearest-neighbor query",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A Cosmos DB container has vector search enabled for `c.embedding`. You need the five nearest items to a query vector `@q` by cosine distance.\n\nWhich query shape is correct?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`SELECT TOP 5 * FROM c ORDER BY VectorDistance(c.embedding, @q)`", correct: true },
            { letter: "B", text: "`SELECT TOP 5 * FROM c ORDER BY c.embedding`", correct: false },
            { letter: "C", text: "`SELECT TOP 5 * FROM c WHERE c.embedding = @q`", correct: false },
            { letter: "D", text: "`SELECT TOP 5 * FROM c ORDER BY ARRAY_LENGTH(c.embedding)`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. `VectorDistance` is the vector similarity function and ordering by the distance returns nearest items first for a distance metric such as cosine." },
            { correct: false, text: "Incorrect. A vector array cannot be meaningfully ranked as a scalar field for nearest-neighbor retrieval." },
            { correct: false, text: "Incorrect. Exact array equality is not semantic vector similarity search." },
            { correct: false, text: "Incorrect. Vector length is not the similarity between the stored embedding and the query vector." }
        ],
        glossary: [
            "VectorDistance: Cosmos DB function computing vector distance.",
            "TOP: operator limiting returned documents.",
            "nearest-neighbor: items with smallest vector distance to the query.",
            "cosine distance: similarity metric based on vector angle.",
            "embedding: vector representation of content."
        ],
        generalExplanation: [
            "Cosmos DB vector search uses `VectorDistance` to compare the stored embedding with the query vector and rank nearest results.",
            "`ORDER BY VectorDistance(...)` returns nearest items first for a distance metric.",
            "Official reference: https://learn.microsoft.com/azure/cosmos-db/nosql/vector-search"
        ],
        realWorld: [
            "RAG queries on Cosmos DB use `VectorDistance` in `ORDER BY` with `TOP` to retrieve nearest chunks.",
            "Raw vector equality or scalar ordering does not perform similarity search."
        ]
    },
    {
        id: 11,
        title: "App Service Key Vault reference with managed identity",
        domain: "D1.2 | Build and push container images to Azure Container Registry",
        prompt: "A custom-container App Service must read `DbPassword` from Azure Key Vault. The password must not be stored in the image or committed to source control, and future rotations should not require a code change.\n\nWhich TWO actions are appropriate?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Write the current password into an `ENV` instruction in the Dockerfile.", correct: false },
            { letter: "B", text: "Enable a managed identity for the App Service and grant it permission to read the required secret.", correct: true },
            { letter: "C", text: "Configure the App Service setting as a Key Vault reference for `DbPassword`.", correct: true },
            { letter: "D", text: "Store the password in an ACR repository attribute and read it at container startup.", correct: false },
            { letter: "E", text: "Put the password in a public App Service connection-string example and override it only during local development.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. This embeds the secret in the image and defeats the security requirement." },
            { correct: true, text: "Correct. The app needs an Azure identity that is authorized to retrieve the secret." },
            { correct: true, text: "Correct. A Key Vault reference lets the application consume the secret through configuration without embedding the secret value." },
            { correct: false, text: "Incorrect. ACR repository metadata is not a secret-management mechanism for application credentials." },
            { correct: false, text: "Incorrect. Production secrets should not be exposed in public configuration or source-controlled examples." }
        ],
        glossary: [
            "Key Vault reference: App Service setting pointing to a Key Vault secret.",
            "managed identity: Azure identity used by the app to authenticate to Key Vault.",
            "ENV instruction: Dockerfile directive that embeds values into the image.",
            "secret rotation: periodic update of credentials.",
            "data-plane role: RBAC role granting secret read access."
        ],
        generalExplanation: [
            "Managed identity plus a Key Vault-backed setting keeps the secret out of the image and source while allowing rotation without application code changes.",
            "The app uses its managed identity to read the secret via the Key Vault reference.",
            "Official reference: https://learn.microsoft.com/azure/app-service/app-service-key-vault-references"
        ],
        realWorld: [
            "App Service apps use Key Vault references with managed identity for passwordless secret access.",
            "Embedding secrets in images or source is a security anti-pattern."
        ]
    },
    {
        id: 12,
        title: "ACR immutable image identity for rollback",
        domain: "D1.2 | Build and push container images to Azure Container Registry",
        prompt: "A release pipeline must support an exact rollback to the container image produced by a specific ACR Task run, even if a human later retags `latest`.\n\nWhich approach is most reliable?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Deploy `latest` and store only the time at which the deployment happened.", correct: false },
            { letter: "B", text: "Reuse the same semantic version tag for every hotfix in that release line.", correct: false },
            { letter: "C", text: "Store only the Dockerfile commit ID and rebuild the image during rollback.", correct: false },
            { letter: "D", text: "Tag each build with a unique run-specific tag and record the pushed image digest used by the deployment.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A mutable tag can later reference different content, making exact rollback unreliable." },
            { correct: false, text: "Incorrect. Reusing a mutable tag destroys the one-to-one mapping between a release and image content." },
            { correct: false, text: "Incorrect. A rebuild can produce different layers because base images and package repositories may have changed." },
            { correct: true, text: "Correct. A unique tag plus the content digest identifies the exact immutable image content used for that release." }
        ],
        glossary: [
            "image digest: immutable content hash of an image in a registry.",
            "mutable tag: tag that can be reassigned to different image content.",
            "unique tag: run-specific tag identifying one build.",
            "rollback: reverting to a previous release.",
            "ACR Task run: one execution of an ACR Task."
        ],
        generalExplanation: [
            "For exact rollback, preserve the identity of the built artifact itself. Unique tags help humans; the registry digest identifies the exact image content.",
            "Deploy by digest or record the digest used for each release.",
            "Official reference: https://learn.microsoft.com/azure/container-registry/container-registry-image-tag-version"
        ],
        realWorld: [
            "Release pipelines record image digests to enable exact rollback.",
            "Mutable tags like `latest` are unreliable for rollback."
        ]
    },
    {
        id: 13,
        title: "pgvector index-friendly ORDER BY shape",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A PostgreSQL table has an HNSW index on `embedding vector_cosine_ops`. The application asks for the ten most similar rows with:\n\n`ORDER BY 1 - (embedding <=> %s) DESC LIMIT 10`\n\n`EXPLAIN` shows that the approximate vector index is not being used. Which query shape is the best correction when the goal is to use the pgvector distance index?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`WHERE 1 - (embedding <=> %s) > 0.8` with no `ORDER BY` or `LIMIT`", correct: false },
            { letter: "B", text: "`ORDER BY embedding <=> %s ASC LIMIT 10`", correct: true },
            { letter: "C", text: "`ORDER BY embedding <=> %s DESC LIMIT 10`", correct: false },
            { letter: "D", text: "`ORDER BY 1 - (embedding <=> %s) DESC LIMIT 10`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A similarity threshold without the nearest-neighbor ORDER BY/LIMIT pattern does not express the requested top-ten indexed search." },
            { correct: true, text: "Correct. Pgvector approximate indexes can be used when `ORDER BY` is directly the distance operator in ascending order and the query includes `LIMIT`." },
            { correct: false, text: "Incorrect. Descending cosine distance puts farther vectors first and does not match the ascending distance index-scan requirement." },
            { correct: false, text: "Incorrect. Although this expresses cosine similarity, the `ORDER BY` is an expression rather than the indexed distance operator result, so it does not have the index-friendly ANN query shape." }
        ],
        glossary: [
            "<=>: pgvector cosine distance operator.",
            "ANN index: approximate nearest-neighbor index.",
            "index scan: query plan using an index.",
            "cosine similarity: 1 minus cosine distance.",
            "ORDER BY: clause ranking rows."
        ],
        generalExplanation: [
            "For pgvector ANN index scans, order directly by the distance operator in ascending order and use `LIMIT`. Compute `1 - distance` afterward if the application needs a cosine-similarity value for display.",
            "The `ORDER BY` must use the operator directly, not an expression wrapping it.",
            "Official reference: https://learn.microsoft.com/azure/postgresql/extensions/how-to-use-pgvector"
        ],
        realWorld: [
            "Wrapping the distance operator in an expression disables ANN index usage.",
            "Ordering by `embedding <=> %s ASC LIMIT 10` restores index scans."
        ]
    },
    {
        id: 14,
        title: "Container Apps minReplicas for warm worker",
        domain: "D1.3 | Configure scaling for containerized solutions",
        prompt: "A Container App processes Service Bus messages. The average processing time is short, but the business requirement says one warm worker must always be available to avoid cold-start latency when the first message arrives.\n\nWhich scaling setting directly satisfies that requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Increase the scale polling interval.", correct: false },
            { letter: "B", text: "Set the Service Bus message-count threshold to 0.", correct: false },
            { letter: "C", text: "Set `maxReplicas` to 1.", correct: false },
            { letter: "D", text: "Set `minReplicas` to 1 or higher.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Polling frequency affects responsiveness to events, not the minimum number of running replicas." },
            { correct: false, text: "Incorrect. A zero threshold is not the supported way to guarantee an always-running replica." },
            { correct: false, text: "Incorrect. A maximum of one limits scale-out but does not prevent scale-to-zero." },
            { correct: true, text: "Correct. A positive minimum replica count prevents the revision from scaling all the way to zero." }
        ],
        glossary: [
            "minReplicas: minimum number of replicas kept by Container Apps.",
            "maxReplicas: upper bound of replicas during scale-out.",
            "scale-to-zero: reducing to zero replicas when idle.",
            "warm worker: running replica ready to process work.",
            "scale polling interval: frequency of scale signal checks."
        ],
        generalExplanation: [
            "Use the minimum replica count to guarantee baseline capacity. Event-driven rules then scale above that baseline as needed.",
            "`minReplicas: 1` keeps one warm replica always running.",
            "Official reference: https://learn.microsoft.com/azure/container-apps/scale-app"
        ],
        realWorld: [
            "Latency-sensitive workers set `minReplicas` to avoid cold-start delays.",
            "`maxReplicas` alone does not guarantee warm capacity."
        ]
    },
    {
        id: 15,
        title: "App Service app settings for runtime config",
        domain: "D1.2 | Build and push container images to Azure Container Registry",
        prompt: "A Linux App Service runs a custom container that reads `MODEL_ENDPOINT` from the process environment. The endpoint must be changed in production without rebuilding the image.\n\nWhich command pattern should you use?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`az webapp config container set ... --docker-custom-image-name MODEL_ENDPOINT=https://new-endpoint`", correct: false },
            { letter: "B", text: "Add `ARG MODEL_ENDPOINT` to the Dockerfile and redeploy the same existing image.", correct: false },
            { letter: "C", text: "Set `DOCKER_REGISTRY_SERVER_URL` to the model endpoint.", correct: false },
            { letter: "D", text: "`az webapp config appsettings set ... --settings MODEL_ENDPOINT=https://new-endpoint`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Container configuration selects the image and registry settings; it is not the mechanism for defining application environment variables." },
            { correct: false, text: "Incorrect. Docker build arguments affect image creation and cannot modify an image that has already been built." },
            { correct: false, text: "Incorrect. That reserved setting is for container-registry access, not application configuration." },
            { correct: true, text: "Correct. App Service app settings are injected into the custom container as environment variables at runtime." }
        ],
        glossary: [
            "app settings: App Service environment variables injected at runtime.",
            "Dockerfile ARG: build-time argument for image creation.",
            "DOCKER_REGISTRY_SERVER_URL: reserved setting for container registry access.",
            "custom container: user-supplied container image running in App Service.",
            "az webapp config appsettings: CLI command for App Service settings."
        ],
        generalExplanation: [
            "Use App Service app settings for runtime configuration. They are made available to Linux custom containers as environment variables.",
            "Changing app settings does not require rebuilding the image.",
            "Official reference: https://learn.microsoft.com/azure/app-service/configure-custom-container"
        ],
        realWorld: [
            "Production endpoints and feature toggles are set via App Service app settings.",
            "Rebuilding images for config changes is unnecessary and slow."
        ]
    },
    {
        id: 16,
        title: "App Service persistent storage for model files",
        domain: "D1.2 | Build and push container images to Azure Container Registry",
        prompt: "A Linux custom container in App Service writes generated model files to `/tmp/models`. The files disappear after the app restarts. The files must persist across restarts and be visible to scaled-out instances.\n\nWhich change best addresses the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Enable App Service persistent storage and write the files under `/home` or a mounted Azure Storage path.", correct: true },
            { letter: "B", text: "Set `WEBSITES_CONTAINER_STOP_TIME_LIMIT` to 120 seconds.", correct: false },
            { letter: "C", text: "Write the files under `/usr/local` because it is part of the container image filesystem.", correct: false },
            { letter: "D", text: "Increase the container image size so `/tmp` has more capacity.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. For Linux custom containers, `/home` can use App Service persistent shared storage; paths such as `/tmp` are part of the nonpersistent container/host filesystem." },
            { correct: false, text: "Incorrect. The stop-time setting controls graceful shutdown time, not persistence." },
            { correct: false, text: "Incorrect. Writes outside the supported persistent paths do not become durable merely because the directory is inside the image filesystem." },
            { correct: false, text: "Incorrect. More writable-layer space does not make `/tmp` persistent across restarts." }
        ],
        glossary: [
            "/home: App Service persistent shared storage path for Linux containers.",
            "/tmp: nonpersistent container filesystem path.",
            "persistent storage: App Service storage shared across instances and restarts.",
            "scaled-out instance: additional replica of the app.",
            "writable layer: container filesystem layer that is discarded on restart."
        ],
        generalExplanation: [
            "App Service custom containers should write durable shared files to the platform-supported persistent path such as `/home`, with persistent storage enabled where required.",
            "`/tmp` is not persistent across restarts.",
            "Official reference: https://learn.microsoft.com/azure/app-service/configure-custom-container"
        ],
        realWorld: [
            "Model artifacts and generated files in App Service should live under `/home` or mounted Azure Storage.",
            "Writing to `/tmp` loses data on restart."
        ]
    },
    {
        id: 17,
        title: "IVFFlat probes tuning for recall",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A PostgreSQL pgvector workload uses an IVFFlat index. Recall is lower than required, while CPU and latency still have headroom.\n\nWhich tuning change should you test first?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Decrease `ivfflat.probes` to 1.", correct: false },
            { letter: "B", text: "Increase `ivfflat.probes` for the query session.", correct: true },
            { letter: "C", text: "Set `hnsw.ef_search` higher without changing the index type.", correct: false },
            { letter: "D", text: "Change the vector column to text.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Searching fewer lists usually reduces work but can further reduce recall." },
            { correct: true, text: "Correct. Searching more IVFFlat lists typically increases recall at the cost of more work and latency." },
            { correct: false, text: "Incorrect. `hnsw.ef_search` applies to HNSW, not an IVFFlat index." },
            { correct: false, text: "Incorrect. Text storage would remove native pgvector distance operations rather than tune recall." }
        ],
        glossary: [
            "ivfflat.probes: number of IVFFlat lists probed at query time.",
            "IVFFlat: inverted-file approximate index requiring training.",
            "recall: fraction of true nearest neighbors returned.",
            "hnsw.ef_search: HNSW search parameter for candidate breadth.",
            "pgvector: PostgreSQL vector extension."
        ],
        generalExplanation: [
            "IVFFlat recall can be traded against query work by changing how many lists are probed. Increase probes when recall must improve and latency budget allows it.",
            "`ivfflat.probes` is the query-time tuning knob for IVFFlat.",
            "Official reference: https://learn.microsoft.com/azure/postgresql/extensions/how-to-use-pgvector"
        ],
        realWorld: [
            "Teams tune `ivfflat.probes` to balance recall and latency for IVFFlat indexes.",
            "`hnsw.ef_search` is not relevant to IVFFlat."
        ]
    },
    {
        id: 18,
        title: "App Configuration refresh call requirement",
        domain: "D3.2 | Monitor and troubleshoot Azure solutions",
        prompt: "A Python service uses Azure App Configuration with:\n\n`refresh_on=[WatchKey(\"Sentinel\")]`\n`refresh_interval=60`\n\nThe team updates application settings and then changes `Sentinel`, but the running process never sees the new values. The code never calls `config.refresh()`.\n\nWhat is the missing step?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Call `config.refresh()` from an application activity path after the refresh interval can elapse.", correct: true },
            { letter: "B", text: "Replace the watched key with a Key Vault secret version.", correct: false },
            { letter: "C", text: "Recreate the App Configuration store every 60 seconds.", correct: false },
            { letter: "D", text: "Change the process timezone so the refresh timer runs in UTC.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Watch keys and refresh intervals define when values are eligible for refresh, but the Python provider still needs the refresh path to be invoked." },
            { correct: false, text: "Incorrect. Key Vault secret versioning does not replace App Configuration refresh behavior." },
            { correct: false, text: "Incorrect. The store does not need to be recreated to refresh client-side configuration." },
            { correct: false, text: "Incorrect. The refresh mechanism is not fixed by changing the application timezone." }
        ],
        glossary: [
            "refresh_on: provider setting listing watched keys that trigger refresh.",
            "refresh_interval: minimum interval between remote refresh checks.",
            "config.refresh(): provider method that rechecks watched keys.",
            "WatchKey: object representing a watched key.",
            "Sentinel key: watched key used as a refresh trigger."
        ],
        generalExplanation: [
            "`refresh_on` defines what to watch, but the Python provider still needs `refresh()` to be invoked. The interval throttles how often a remote refresh check can occur.",
            "Without calling `refresh()`, the running process never sees updated values.",
            "Official reference: https://learn.microsoft.com/azure/azure-app-configuration/use-key-vault-references-dotnet-core"
        ],
        realWorld: [
            "Python App Configuration services must call `config.refresh()` at request/worker boundaries to apply updates.",
            "Configuring `refresh_on` alone is not enough."
        ]
    },
    {
        id: 19,
        title: "Key Vault versionless retrieval with bounded cache",
        domain: "D3.1 | Secure Azure solutions with managed identity and Key Vault",
        prompt: "A Key Vault-backed application uses managed identity. The security team rotates a secret monthly. The application must pick up the latest version after rotation, but a short cache is allowed to reduce Key Vault calls.\n\nWhich design is most appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "List every historical version on each request and choose the lexicographically largest version ID.", correct: false },
            { letter: "B", text: "Copy the first retrieved value into the container image and reuse it for future deployments.", correct: false },
            { letter: "C", text: "Cache the value for a bounded interval; after expiry call `get_secret(\"ModelApiKey\")` without a version so a later lookup can follow rotation.", correct: true },
            { letter: "D", text: "Pin V1 permanently and expect Key Vault rotation to modify that version in place.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Version IDs are not intended to be application-sorted to determine the latest version, and querying all versions per request is unnecessary." },
            { correct: false, text: "Incorrect. Embedding a rotating secret in an image turns it into long-lived static configuration and defeats centralized rotation." },
            { correct: true, text: "Correct. A bounded cache reduces Key Vault calls while versionless retrieval can obtain the latest version after the cache expires." },
            { correct: false, text: "Incorrect. Secret versions are immutable; pinning one version prevents the application from following future rotation." }
        ],
        glossary: [
            "versionless retrieval: `get_secret` without a version, resolving the latest enabled version.",
            "bounded cache: cache with a finite time-to-live.",
            "rotation: periodic secret update creating a new version.",
            "secret version: immutable snapshot of a secret value.",
            "managed identity: Azure identity for passwordless authentication."
        ],
        generalExplanation: [
            "Use versionless secret retrieval when the application should follow rotation, combined with a deliberate bounded cache if call reduction is required.",
            "Versionless retrieval resolves the latest enabled version after cache expiry.",
            "Official reference: https://learn.microsoft.com/azure/key-vault/secrets/about-secrets"
        ],
        realWorld: [
            "Applications cache Key Vault secrets briefly and use versionless retrieval to follow rotations.",
            "Pinning a version prevents the app from seeing rotated values."
        ]
    },
    {
        id: 20,
        title: "HNSW build memory maintenance_work_mem",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "An HNSW index build on Azure Database for PostgreSQL is much slower than expected. The build output warns that the HNSW graph no longer fits in `maintenance_work_mem`, and the server has unused memory available during the maintenance window.\n\nWhich change is most directly relevant?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Increase `ivfflat.probes` during the HNSW index build.", correct: false },
            { letter: "B", text: "Increase `maintenance_work_mem` to a safe value for the HNSW build.", correct: true },
            { letter: "C", text: "Increase the client connection-pool size during the index build.", correct: false },
            { letter: "D", text: "Increase query `work_mem` while leaving `maintenance_work_mem` unchanged.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. `ivfflat.probes` is an IVFFlat query-time setting and does not address HNSW build memory." },
            { correct: true, text: "Correct. HNSW index creation can be faster when the graph fits in `maintenance_work_mem`, assuming the server has memory headroom." },
            { correct: false, text: "Incorrect. More client connections do not make the HNSW graph fit into the memory allocated for index maintenance." },
            { correct: false, text: "Incorrect. The warning specifically identifies maintenance memory used by index creation rather than ordinary query memory." }
        ],
        glossary: [
            "maintenance_work_mem: PostgreSQL memory for maintenance operations like index builds.",
            "work_mem: PostgreSQL memory for query operations.",
            "HNSW: graph-based approximate nearest-neighbor index.",
            "ivfflat.probes: IVFFlat query-time parameter.",
            "index build: process of constructing an index."
        ],
        generalExplanation: [
            "Index-build memory and query-time search tuning are different concerns. The warning specifically points to `maintenance_work_mem` for the HNSW build.",
            "Increasing `maintenance_work_mem` speeds up HNSW index creation when memory is available.",
            "Official reference: https://learn.microsoft.com/azure/postgresql/extensions/how-to-use-pgvector"
        ],
        realWorld: [
            "Large HNSW builds are often memory-bound; increasing `maintenance_work_mem` helps.",
            "Query `work_mem` does not affect index builds."
        ]
    },
    {
        id: 21,
        title: "KQL join failed requests to dependencies by OperationId",
        domain: "D3.2 | Monitor and troubleshoot Azure solutions",
        prompt: "You need to investigate outbound dependency calls that belong to failed inbound requests. `AppRequests` and `AppDependencies` share `OperationId` for correlated telemetry.\n\nWhich TWO KQL steps are required?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Discard `OperationId` and correlate by timestamp rounded to one hour.", correct: false },
            { letter: "B", text: "Join the filtered requests to `AppDependencies` on `OperationId`.", correct: true },
            { letter: "C", text: "Join on `DurationMs` because equal durations indicate the same trace.", correct: false },
            { letter: "D", text: "Join on `ResultCode` only because failed requests and dependencies share the same code.", correct: false },
            { letter: "E", text: "Filter `AppRequests` to failed requests and project the relevant `OperationId` values.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Time proximity is not a reliable parent/trace correlation mechanism." },
            { correct: true, text: "Correct. Joining on the correlation ID brings the outbound dependency rows from the same distributed operation into the result." },
            { correct: false, text: "Incorrect. Latency values are not unique correlation keys and can match unrelated operations." },
            { correct: false, text: "Incorrect. Request and dependency result codes can differ, and result code is not a trace identifier." },
            { correct: true, text: "Correct. This identifies the trace operations whose inbound request failed." }
        ],
        glossary: [
            "OperationId: distributed-trace correlation identifier.",
            "AppRequests: table with inbound request telemetry.",
            "AppDependencies: table with outbound dependency telemetry.",
            "join: KQL operator correlating rows from two tables.",
            "ResultCode: outcome code of a request or dependency."
        ],
        generalExplanation: [
            "Use the distributed operation identifier to correlate tables. Filter the failed requests first, then join their OperationId values to dependency telemetry.",
            "`OperationId` links requests and dependencies in the same trace.",
            "Official reference: https://learn.microsoft.com/azure/azure-monitor/logs/log-query-overview"
        ],
        realWorld: [
            "Correlating failed requests to their dependencies pinpoints failing external calls.",
            "Joining on durations is unreliable."
        ]
    },
    {
        id: 22,
        title: "Parameterized pgvector query with psycopg",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A Python RAG API uses psycopg with the pgvector adapter registered. The current code builds SQL with an f-string:\n\n`sql = f\"SELECT id, content FROM chunks WHERE tenant_id = '{tenant}' ORDER BY embedding <=> '{query_vector}' LIMIT {k}\"`\n`cur.execute(sql)`\n\nThe query must remain a tenant-filtered cosine-distance search, but user-controlled values must not be concatenated into SQL. Which rewrite is best?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`cur.execute(\"SELECT id, content FROM chunks WHERE tenant_id = %s ORDER BY embedding <=> %s LIMIT %s\", (tenant, query_vector, k))`", correct: true },
            { letter: "B", text: "`cur.execute((\"SELECT id, content FROM chunks WHERE tenant_id = '%s' ORDER BY embedding <=> '%s' LIMIT %s\") % (tenant, query_vector, k))`", correct: false },
            { letter: "C", text: "Escape single quotes in `tenant` manually and keep interpolating `query_vector` and `k` into the f-string.", correct: false },
            { letter: "D", text: "`cur.execute(\"SELECT id, content FROM chunks WHERE tenant_id = %s ORDER BY embedding <=> \" + str(query_vector) + \" LIMIT \" + str(k), (tenant,))`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Psycopg parameter binding keeps runtime values separate from SQL text while preserving the tenant predicate, pgvector distance order, and limit." },
            { correct: false, text: "Incorrect. Python string formatting runs before database execution, so this is still string-built SQL rather than driver parameter binding." },
            { correct: false, text: "Incorrect. Manual escaping is incomplete and still leaves other runtime values concatenated into SQL." },
            { correct: false, text: "Incorrect. Only the tenant is parameterized; the vector and limit are still assembled into the SQL text." }
        ],
        glossary: [
            "%s: psycopg parameter placeholder.",
            "parameter binding: passing runtime values separately from SQL text.",
            "psycopg: PostgreSQL driver for Python.",
            "pgvector adapter: psycopg extension for vector types.",
            "SQL injection: risk of user input altering query semantics."
        ],
        generalExplanation: [
            "Use the database driver's parameter binding for runtime values. This preserves the pgvector query while avoiding SQL construction from user-controlled strings.",
            "All runtime values — tenant, vector, and limit — must be bound as parameters.",
            "Official reference: https://learn.microsoft.com/azure/postgresql/extensions/how-to-use-pgvector"
        ],
        realWorld: [
            "Parameterized queries prevent SQL injection in RAG APIs.",
            "f-string SQL construction is a security anti-pattern."
        ]
    },
    {
        id: 23,
        title: "AKS cross-namespace service DNS",
        domain: "D1.4 | Troubleshoot containerized solutions on Azure",
        prompt: "An AKS namespace `rag` contains a Service named `vector-api`. A Pod in namespace `frontend` must call the service without exposing it outside the cluster.\n\nWhich DNS name is the most explicit cross-namespace target?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`rag.vector-api.cluster.local`", correct: false },
            { letter: "B", text: "`vector-api.frontend.svc.cluster.local`", correct: false },
            { letter: "C", text: "`vector-api.azurewebsites.net`", correct: false },
            { letter: "D", text: "`vector-api.rag.svc.cluster.local`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. The service and namespace components are reversed and the `svc` component is missing." },
            { correct: false, text: "Incorrect. That name looks for the service in the frontend namespace, where it does not exist." },
            { correct: false, text: "Incorrect. AKS cluster DNS does not publish an App Service hostname for an internal Kubernetes Service." },
            { correct: true, text: "Correct. The Kubernetes service FQDN includes the service name, namespace, `svc`, and cluster domain." }
        ],
        glossary: [
            "FQDN: fully qualified domain name.",
            "svc: DNS component denoting a Kubernetes Service.",
            "cluster.local: default Kubernetes cluster DNS domain.",
            "namespace: Kubernetes logical partition for resources.",
            "Service: Kubernetes object exposing Pods as a network endpoint."
        ],
        generalExplanation: [
            "Cross-namespace Kubernetes service discovery can use the full service DNS name `service.namespace.svc.cluster.local`.",
            "The service name comes first, then the namespace.",
            "Official reference: https://learn.microsoft.com/azure/aks/concepts-network"
        ],
        realWorld: [
            "Pods in one namespace call services in another using the full DNS name.",
            "Reversing service and namespace is a common DNS mistake."
        ]
    },
    {
        id: 24,
        title: "KQL sampling-aware failure percentage",
        domain: "D3.2 | Monitor and troubleshoot Azure solutions",
        prompt: "Application Insights dependency telemetry may be sampled. You need a sampling-aware failure percentage for each outbound dependency `Target` during the last 30 minutes. `Success` is Boolean and `ItemCount` is the sampling weight.\n\nWhich KQL query is most appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`AppDependencies | where TimeGenerated > ago(30m) | summarize FailurePct=avg(DurationMs) by Target`", correct: false },
            { letter: "B", text: "`AppDependencies | where TimeGenerated > ago(30m) and Success == false | summarize FailurePct=sum(ItemCount) by Target`", correct: false },
            { letter: "C", text: "`AppDependencies | where TimeGenerated > ago(30m) | summarize Failed=countif(Success == false), Total=count() by Target | extend FailurePct=100.0 * Failed / Total`", correct: false },
            { letter: "D", text: "`AppDependencies | where TimeGenerated > ago(30m) | summarize Failed=sumif(ItemCount, Success == false), Total=sum(ItemCount) by Target | extend FailurePct=100.0 * Failed / Total`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Average dependency duration is a latency metric, not a failure percentage." },
            { correct: false, text: "Incorrect. This gives a weighted failed-call count but has no total-call denominator, so it is not a percentage." },
            { correct: false, text: "Incorrect. Raw row counts ignore `ItemCount`, so they are not the sampling-aware aggregation requested." },
            { correct: true, text: "Correct. This uses sampling weights for both failed and total dependency calls and derives the requested percentage per target." }
        ],
        glossary: [
            "ItemCount: sampling weight representing original telemetry items.",
            "sumif: KQL function summing values matching a condition.",
            "FailurePct: failure percentage metric.",
            "AppDependencies: table with outbound dependency telemetry.",
            "sampling-aware: aggregation using sampling weights."
        ],
        generalExplanation: [
            "Use `ItemCount` as the sampling weight: sum failed weights and total weights per dependency target, then divide to obtain the sampling-aware failure percentage.",
            "Raw `count()` ignores sampling and under-reports volume.",
            "Official reference: https://learn.microsoft.com/azure/azure-monitor/logs/log-query-overview"
        ],
        realWorld: [
            "Sampled telemetry requires `ItemCount`-weighted aggregations for accurate failure percentages.",
            "Raw counts under-report when sampling is active."
        ]
    },
    {
        id: 25,
        title: "KQL sum ItemCount for sampled request volume",
        domain: "D3.2 | Monitor and troubleshoot Azure solutions",
        prompt: "An Application Insights environment uses fixed-percentage sampling. A KQL dashboard counts raw rows and appears to under-report the number of requests. The table includes an `ItemCount` field that represents sampling weight.\n\nWhich aggregation better estimates the original request volume?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`AppRequests | summarize EstimatedRequests=count()`", correct: false },
            { letter: "B", text: "`AppRequests | summarize EstimatedRequests=sum(ItemCount)`", correct: true },
            { letter: "C", text: "`AppRequests | summarize EstimatedRequests=dcount(OperationId)`", correct: false },
            { letter: "D", text: "`AppRequests | summarize EstimatedRequests=max(DurationMs)`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. `count()` returns the number of retained rows, which can be lower than the original event count when sampling is active." },
            { correct: true, text: "Correct. Sampling-aware telemetry rows can represent multiple original items; summing the sampling weight estimates original volume better than counting stored rows." },
            { correct: false, text: "Incorrect. Distinct traces are also affected by sampling and are not a direct reconstruction of request volume." },
            { correct: false, text: "Incorrect. Maximum duration measures latency, not event volume." }
        ],
        glossary: [
            "ItemCount: sampling weight representing original telemetry items.",
            "fixed-percentage sampling: sampling by a fixed percentage.",
            "AppRequests: table with inbound request telemetry.",
            "count(): KQL function counting rows.",
            "sampling-aware: aggregation using sampling weights."
        ],
        generalExplanation: [
            "When sampled Application Insights telemetry carries sampling weights, use `ItemCount` in count-style aggregations rather than treating every retained row as exactly one original event.",
            "`sum(ItemCount)` estimates original volume.",
            "Official reference: https://learn.microsoft.com/azure/azure-monitor/logs/log-query-overview"
        ],
        realWorld: [
            "Dashboards on sampled telemetry must use `ItemCount` to avoid under-reporting.",
            "Raw `count()` is misleading with sampling."
        ]
    },
    {
        id: 26,
        title: "Service Bus dead-letter with reason for poison message",
        domain: "D2.2 | Implement reliable messaging with Service Bus",
        prompt: "A validation worker receives a Service Bus message whose schema is permanently invalid. Operations wants the DLQ to show why the message was rejected.\n\nWhich action is best?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Defer the message forever without storing the sequence number.", correct: false },
            { letter: "B", text: "Complete the message and log the validation error only in process memory.", correct: false },
            { letter: "C", text: "Dead-letter the message and provide a descriptive dead-letter reason and error description.", correct: true },
            { letter: "D", text: "Abandon the message without metadata until MaxDeliveryCount is exceeded.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. The message becomes difficult to retrieve and does not clearly communicate a permanent validation failure." },
            { correct: false, text: "Incorrect. Completing removes the message from the broker and makes broker-side inspection impossible." },
            { correct: true, text: "Correct. Dead-lettering explicitly removes the poison message from normal delivery and can record diagnostic metadata for operations." },
            { correct: false, text: "Incorrect. This eventually dead-letters the message but causes needless retries and loses the opportunity to record the application-specific rejection reason directly." }
        ],
        glossary: [
            "dead-letter: settlement moving a message to the DLQ.",
            "dead-letter reason: metadata describing why a message was dead-lettered.",
            "poison message: message that repeatedly fails processing.",
            "MaxDeliveryCount: maximum delivery attempts before dead-lettering.",
            "DLQ: dead-letter queue."
        ],
        generalExplanation: [
            "For a known permanent poison message, explicitly dead-letter it with useful reason/description information rather than wasting retries.",
            "Dead-letter metadata helps operations diagnose rejections.",
            "Official reference: https://learn.microsoft.com/azure/service-bus-messaging/service-bus-dead-letter-queues"
        ],
        realWorld: [
            "Validation workers dead-letter invalid messages with descriptive reasons for operations.",
            "Abandoning until MaxDeliveryCount wastes retries."
        ]
    },
    {
        id: 27,
        title: "Container Apps env var change creates new revision",
        domain: "D1.1 | Deploy containerized solutions on Azure",
        prompt: "A Container App is running revision `api--a1`. You change the environment variable `MODEL_NAME` in the container template from `v1` to `v2`.\n\nWhat is the expected deployment behavior?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "The change is ignored until the Container Apps environment is recreated.", correct: false },
            { letter: "B", text: "The change updates only the KEDA scaler and not the application replicas.", correct: false },
            { letter: "C", text: "The template change creates a new revision.", correct: true },
            { letter: "D", text: "The platform edits `api--a1` in place because environment variables are application-level settings.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A new app revision is sufficient; the environment does not need to be recreated." },
            { correct: false, text: "Incorrect. The environment variable belongs to the container template, not only to scale-rule metadata." },
            { correct: true, text: "Correct. Container template changes such as environment variables are revision-scoped and result in a new immutable revision." },
            { correct: false, text: "Incorrect. Existing revisions are immutable; template changes are not applied in place." }
        ],
        glossary: [
            "revision: immutable snapshot of a Container App configuration.",
            "container template: definition of the container image and settings.",
            "environment variable: runtime configuration injected into the container.",
            "KEDA: event-driven autoscaler used by Container Apps.",
            "immutable revision: revision that cannot be modified after creation."
        ],
        generalExplanation: [
            "Container Apps revisions are immutable snapshots of the template. Changing a container environment variable produces a new revision.",
            "Template changes are revision-scoped.",
            "Official reference: https://learn.microsoft.com/azure/container-apps/revisions"
        ],
        realWorld: [
            "Changing env vars in Container Apps creates a new revision for rollout.",
            "Existing revisions are never modified in place."
        ]
    },
    {
        id: 28,
        title: "Cosmos DB vector indexing vs scalar indexing",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A Cosmos DB container stores a 1,536-dimensional vector at `/embedding`. Vector search is configured for this path. The application never filters or sorts on the raw embedding values outside vector similarity queries.\n\nWhich TWO indexing choices are appropriate?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Create a composite scalar index over every vector dimension.", correct: false },
            { letter: "B", text: "Configure a vector index for `/embedding` that matches the vector embedding policy.", correct: true },
            { letter: "C", text: "Exclude `/embedding/*` from the regular scalar indexing policy when it is not used for scalar filters or sorts.", correct: true },
            { letter: "D", text: "Disable all indexing for the container, including the vector index.", correct: false },
            { letter: "E", text: "Store the vector as a comma-separated string so the normal range index can rank it.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Cosmos DB vector search does not require a composite scalar index over the vector elements." },
            { correct: true, text: "Correct. Vector similarity search requires a compatible vector index/policy configuration on the embedding path." },
            { correct: true, text: "Correct. Avoiding unnecessary regular indexing of a large vector payload can reduce indexing overhead while vector indexing handles similarity search." },
            { correct: false, text: "Incorrect. Disabling the vector index prevents the intended vector-search acceleration and capability." },
            { correct: false, text: "Incorrect. Vector similarity requires a vector representation and vector search configuration, not lexical string ordering." }
        ],
        glossary: [
            "vector index: Cosmos DB index configuration for vector similarity search.",
            "vector embedding policy: container policy defining vector paths and distance functions.",
            "scalar indexing policy: regular index policy for scalar properties.",
            "excluded path: path removed from the indexing policy.",
            "composite index: index over multiple scalar properties."
        ],
        generalExplanation: [
            "Cosmos DB treats vector indexing separately from ordinary scalar indexing. Configure the vector path correctly and avoid regular indexing work that the application does not need.",
            "Excluding the vector path from scalar indexing reduces write RU cost.",
            "Official reference: https://learn.microsoft.com/azure/cosmos-db/nosql/vector-search"
        ],
        realWorld: [
            "Large vector payloads inflate write RU cost if indexed as scalars.",
            "Vector indexing handles similarity search separately."
        ]
    },
    {
        id: 29,
        title: "ACR Task base-image trigger for public MCR image",
        domain: "D1.2 | Build and push container images to Azure Container Registry",
        prompt: "An ACR Task has base-image triggering enabled and has already completed an initial build. Its Dockerfile starts with:\n\n`FROM mcr.microsoft.com/dotnet/aspnet:8.0`\n\nMicrosoft publishes a patched image under the same `8.0` tag. The base image is in MCR, not in your ACR. What should you expect?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "The task can be triggered after ACR detects the public base-image update during its periodic check.", correct: true },
            { letter: "B", text: "The task cannot react because base-image triggers work only for images stored in the same ACR.", correct: false },
            { letter: "C", text: "The task runs immediately at the exact moment MCR publishes the patched image.", correct: false },
            { letter: "D", text: "The task runs only after a source-code commit because a tag update is ignored.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. For public registries such as MCR, ACR Tasks checks for base-image updates periodically rather than receiving an immediate same-registry notification." },
            { correct: false, text: "Incorrect. Base-image triggers can track public base images as well as ACR-hosted images." },
            { correct: false, text: "Incorrect. Immediate triggering applies when ACR can receive the relevant registry update directly; public images are checked on an interval." },
            { correct: false, text: "Incorrect. A stable base-image tag can trigger a dependent task when the image behind that tag changes." }
        ],
        glossary: [
            "base-image trigger: ACR Task trigger when a base image changes.",
            "MCR: Microsoft Container Registry.",
            "stable tag: tag that can point to updated image content.",
            "ACR Task: automated build task in Azure Container Registry.",
            "periodic check: interval-based detection of base-image updates."
        ],
        generalExplanation: [
            "A stable base-image tag can trigger rebuilds. For public repositories, detection is periodic; ACR-hosted base images can trigger much more directly.",
            "MCR updates are detected during periodic checks.",
            "Official reference: https://learn.microsoft.com/azure/container-registry/container-registry-tutorial-base-image-update"
        ],
        realWorld: [
            "Teams relying on base-image triggers for MCR images should expect periodic detection.",
            "ACR-hosted base images trigger more immediately."
        ]
    },
    {
        id: 30,
        title: "Event Grid CloudEvents schema for portability",
        domain: "D2.3 | Implement event-driven messaging with Event Grid",
        prompt: "A custom Event Grid publisher integrates systems from multiple vendors. The consumers already understand the CNCF CloudEvents specification, and the team wants the event envelope to remain portable across eventing platforms.\n\nWhich publishing schema best satisfies the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Custom vendor JSON schema.", correct: false },
            { letter: "B", text: "AMQP message-body schema.", correct: false },
            { letter: "C", text: "Event Grid event schema.", correct: false },
            { letter: "D", text: "CloudEvents v1.0 schema.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A custom vendor schema increases coupling and requires consumers to understand a nonstandard envelope." },
            { correct: false, text: "Incorrect. An AMQP message body is not an Event Grid publishing schema and does not provide CloudEvents interoperability." },
            { correct: false, text: "Incorrect. The native Event Grid schema is supported but Azure-specific, so it does not meet the portability requirement as directly." },
            { correct: true, text: "Correct. CloudEvents is the vendor-neutral standard requested and is designed for portable event metadata." }
        ],
        glossary: [
            "CloudEvents: CNCF specification for portable event envelopes.",
            "Event Grid event schema: Azure-specific event envelope.",
            "event envelope: metadata structure wrapping event data.",
            "portability: ability to use events across platforms.",
            "CNCF: Cloud Native Computing Foundation."
        ],
        generalExplanation: [
            "When consumers already support CloudEvents and portability is a requirement, use the CloudEvents schema rather than an Azure-specific or custom envelope.",
            "CloudEvents provides vendor-neutral event metadata.",
            "Official reference: https://learn.microsoft.com/azure/event-grid/cloudevents-schema"
        ],
        realWorld: [
            "Multi-vendor event integrations favor CloudEvents for portability.",
            "The native Event Grid schema is Azure-specific."
        ]
    },
    {
        id: 31,
        title: "Python v2 timer trigger decorator",
        domain: "D2.1 | Connect to and consume Azure services",
        prompt: "A new Python v2 Azure Functions app must run every 10 minutes. Which decorator is a valid timer-trigger definition in `function_app.py`?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`@app.queue_trigger(arg_name=\"timer\", queue_name=\"0 */10 * * * *\", connection=\"AzureWebJobsStorage\")`", correct: false },
            { letter: "B", text: "`@app.timer_trigger(schedule=\"0 */10 * * * *\", arg_name=\"timer\")`", correct: true },
            { letter: "C", text: "`@app.schedule(cron=\"0 */10 * * * *\", output_name=\"timer\")`", correct: false },
            { letter: "D", text: "`@app.route(route=\"0 */10 * * * *\", methods=[\"TIMER\"])`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A queue trigger listens to Azure Queue Storage and does not interpret a queue name as a timer schedule." },
            { correct: true, text: "Correct. The Python v2 programming model supports a timer-trigger decorator with an NCRONTAB schedule and trigger argument name." },
            { correct: false, text: "Incorrect. This argument shape is not the supported timer-trigger declaration; use the documented timer trigger schedule and argument parameters." },
            { correct: false, text: "Incorrect. The route decorator defines an HTTP trigger; an NCRONTAB expression is not an HTTP route." }
        ],
        glossary: [
            "timer_trigger: Python v2 decorator for scheduled functions.",
            "NCRONTAB: six-field cron expression used by Functions timers.",
            "arg_name: function parameter receiving trigger data.",
            "queue_trigger: decorator for Azure Queue Storage triggers.",
            "route: HTTP route declared by `@app.route`."
        ],
        generalExplanation: [
            "Python v2 Functions defines triggers with decorators in `function_app.py`. A timer can be declared with `@app.timer_trigger` and an NCRONTAB schedule.",
            "The `schedule` uses the NCRONTAB six-field format.",
            "Official reference: https://learn.microsoft.com/azure/azure-functions/functions-bindings-timer"
        ],
        realWorld: [
            "Scheduled Functions use `@app.timer_trigger` with an NCRONTAB schedule.",
            "Timer triggers are not HTTP routes or queue triggers."
        ]
    },
    {
        id: 32,
        title: "ACR Task source trigger without base-image trigger",
        domain: "D1.2 | Build and push container images to Azure Container Registry",
        prompt: "A team wants an ACR Task to build from the main branch whenever code is committed. They explicitly do not want rebuilds caused only by a base-image update.\n\nWhich task configuration best matches the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Disable the source trigger and keep only the base-image trigger enabled.", correct: false },
            { letter: "B", text: "Enable a source-code commit trigger for main and disable the base-image trigger.", correct: true },
            { letter: "C", text: "Enable both source and base-image triggers and rely on image tags to suppress unwanted runs.", correct: false },
            { letter: "D", text: "Use only manual `az acr run` executions and enable no automated triggers.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. This does the opposite of the requirement." },
            { correct: true, text: "Correct. This directly implements the required trigger and prevents base-image-only rebuilds." },
            { correct: false, text: "Incorrect. Both triggers would remain active, so base-image updates could still cause runs." },
            { correct: false, text: "Incorrect. Manual runs do not satisfy automatic builds on main-branch commits." }
        ],
        glossary: [
            "source-code commit trigger: ACR Task trigger on git commit.",
            "base-image trigger: ACR Task trigger when a base image changes.",
            "ACR Task: automated build task in Azure Container Registry.",
            "az acr run: command for manual ACR task runs.",
            "trigger: automated condition that starts a task."
        ],
        generalExplanation: [
            "ACR Tasks supports independent source and base-image triggers. Enable only the trigger behavior that matches the deployment policy.",
            "Disabling the base-image trigger prevents base-image-only rebuilds.",
            "Official reference: https://learn.microsoft.com/azure/container-registry/container-registry-tasks-overview"
        ],
        realWorld: [
            "Teams that want source-only builds disable the base-image trigger.",
            "Enabling both triggers causes unexpected rebuilds."
        ]
    },
    {
        id: 33,
        title: "Event Grid advanced filters for confidence and stage",
        domain: "D2.3 | Implement event-driven messaging with Event Grid",
        prompt: "A custom Event Grid topic publishes model-evaluation events whose data contains `confidence` as a number and `stage` as a string. A subscription should deliver only events where `confidence >= 0.8` AND `stage` is exactly `production` or `canary`.\n\nWhich TWO advanced filters implement the requirement?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "`NumberGreaterThanOrEquals` on `data.confidence` with value `0.8`.", correct: true },
            { letter: "B", text: "`StringIn` on `data.stage` with values `production` and `canary`.", correct: true },
            { letter: "C", text: "A subject-ends-with filter with value `production`.", correct: false },
            { letter: "D", text: "`StringContains` on `data.stage` with value `prod`.", correct: false },
            { letter: "E", text: "`NumberLessThanOrEquals` on `data.confidence` with value `0.8`.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. This numeric advanced filter accepts confidence values at or above the required threshold." },
            { correct: true, text: "Correct. `StringIn` performs exact matching against the allowed stage values." },
            { correct: false, text: "Incorrect. The requirement applies to a field in event data, not to the event subject." },
            { correct: false, text: "Incorrect. `StringContains` is broader than exact stage matching and could accept unintended values containing the substring." },
            { correct: false, text: "Incorrect. This reverses the threshold and would accept low-confidence events instead of the required set." }
        ],
        glossary: [
            "advanced filter: Event Grid filter evaluating event data properties.",
            "NumberGreaterThanOrEquals: numeric advanced filter operator.",
            "StringIn: advanced filter operator matching one of several string values.",
            "StringContains: advanced filter operator matching a substring.",
            "subject-ends-with: subject filter matching a suffix."
        ],
        generalExplanation: [
            "Event Grid advanced filters can combine numeric and string conditions. Different advanced filters are ANDed, so use a numeric threshold on `data.confidence` and exact `StringIn` matching on `data.stage`.",
            "Different advanced filters are ANDed.",
            "Official reference: https://learn.microsoft.com/azure/event-grid/event-filtering"
        ],
        realWorld: [
            "Advanced filters route only high-confidence production/canary events to a subscription.",
            "`StringContains` is too broad for exact stage matching."
        ]
    },
    {
        id: 34,
        title: "Cosmos DB change feed pull-model continuation token",
        domain: "D2.4 | Process Cosmos DB changes with the Change Feed",
        prompt: "A Python worker consumes Cosmos DB change feed by using the pull model. It processes all currently available changes and then shuts down. On restart, it must continue from the last processed position rather than reread from the beginning.\n\nWhat should the application persist?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Persist the change-feed continuation token and resume with that token.", correct: true },
            { letter: "B", text: "Persist the last changed item ID and rebuild the iterator from that ID.", correct: false },
            { letter: "C", text: "Persist the account throughput setting together with the last timestamp.", correct: false },
            { letter: "D", text: "Persist the container ETag and use it as the change-feed cursor.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. The continuation token represents the feed position and allows the next iterator to resume from that point." },
            { correct: false, text: "Incorrect. An item ID does not represent the feed position across all changes and partitions." },
            { correct: false, text: "Incorrect. Provisioned throughput and a timestamp do not replace the SDK continuation state." },
            { correct: false, text: "Incorrect. The container resource ETag is not the continuation state for a pull-model change-feed iterator." }
        ],
        glossary: [
            "change feed: Cosmos DB stream of document changes.",
            "pull model: Python-supported approach where the app reads changes directly.",
            "continuation token: SDK token representing the feed position.",
            "checkpoint: persisted position for resuming processing.",
            "ETag: resource version identifier."
        ],
        generalExplanation: [
            "For the pull model, persist the continuation token as the checkpoint and reuse it on the next change-feed read.",
            "The continuation token represents the feed position.",
            "Official reference: https://learn.microsoft.com/azure/cosmos-db/nosql/change-feed-pull-model"
        ],
        realWorld: [
            "Python change feed workers persist continuation tokens to resume after restart.",
            "Item IDs are not feed positions."
        ]
    },
    {
        id: 35,
        title: "Service Bus DLQ subqueue receiver",
        domain: "D2.2 | Implement reliable messaging with Service Bus",
        prompt: "Operations wants to inspect messages that have already been moved to a Service Bus queue dead-letter subqueue. The normal queue receiver returns no such messages.\n\nWhat should the diagnostic tool do?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Increase MaxDeliveryCount until the dead-letter messages return to the active queue.", correct: false },
            { letter: "B", text: "Create a receiver targeting the queue dead-letter subqueue.", correct: true },
            { letter: "C", text: "Change the sender to RECEIVE_AND_DELETE mode.", correct: false },
            { letter: "D", text: "Use `peek_messages` on the active queue and expect it to merge active and dead-lettered messages.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Changing MaxDeliveryCount does not automatically move existing DLQ messages back to the active queue." },
            { correct: true, text: "Correct. The DLQ is a subqueue and must be addressed explicitly by a receiver configured for the dead-letter subqueue." },
            { correct: false, text: "Incorrect. Receive mode is a receiver setting and does not expose the DLQ." },
            { correct: false, text: "Incorrect. The active entity and dead-letter subqueue are separate receive paths." }
        ],
        glossary: [
            "dead-letter subqueue: subqueue storing unprocessable messages.",
            "receiver: Service Bus client that reads messages.",
            "MaxDeliveryCount: maximum delivery attempts before dead-lettering.",
            "peek_messages: non-destructive read of messages.",
            "RECEIVE_AND_DELETE: receive mode that removes messages immediately."
        ],
        generalExplanation: [
            "Dead-letter messages remain in a dedicated subqueue. Tools must explicitly receive from that subqueue to inspect or replay them.",
            "The DLQ requires a receiver configured for the dead-letter subqueue.",
            "Official reference: https://learn.microsoft.com/azure/service-bus-messaging/service-bus-dead-letter-queues"
        ],
        realWorld: [
            "DLQ inspection tools create receivers targeting the dead-letter subqueue.",
            "MaxDeliveryCount changes do not move existing DLQ messages."
        ]
    },
    {
        id: 36,
        title: "ACR Task parallel builds with scanner and push dependencies",
        domain: "D1.2 | Build and push container images to Azure Container Registry",
        prompt: "An ACR Task builds two images. A security scanner container must run only after both images are built, and the final push step must wait for the scanner.\n\nWhich dependency graph is correct?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Run both build steps in parallel with `when: [\"-\"]`; set the scanner `when` to both build IDs; set push `when` to the scanner ID.", correct: true },
            { letter: "B", text: "Remove all `when` properties and place the scanner first in the YAML file.", correct: false },
            { letter: "C", text: "Run the scanner with `when: [\"-\"]` and make both builds depend on the scanner.", correct: false },
            { letter: "D", text: "Make the push depend on only the first build and run the scanner after push.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. This lets independent builds run concurrently, waits for both before scanning, and gates the push on successful scanning." },
            { correct: false, text: "Incorrect. Default sequential execution follows file order; placing the scanner first would still execute it before the images are built." },
            { correct: false, text: "Incorrect. The scanner would start before the images exist and the dependency direction is reversed." },
            { correct: false, text: "Incorrect. That can publish images before the security scan finishes." }
        ],
        glossary: [
            "when: ACR Task step dependency property.",
            "step ID: identifier for an ACR Task step.",
            "parallel step: step running independently of others.",
            "ACR Task: automated multi-step build task.",
            "dependency graph: directed graph of step dependencies."
        ],
        generalExplanation: [
            "ACR Tasks can combine parallel independent steps with explicit dependencies. The scanner should wait for both builds and the push should wait for the scanner.",
            "`when` lists dependency step IDs.",
            "Official reference: https://learn.microsoft.com/azure/container-registry/container-registry-tasks-multi-step"
        ],
        realWorld: [
            "Multi-step ACR Tasks gate pushes on security scans.",
            "Parallel builds with explicit dependencies speed up pipelines."
        ]
    },
    {
        id: 37,
        title: "Python v2 Blueprint registration",
        domain: "D2.1 | Connect to and consume Azure services",
        prompt: "A large Python v2 Function App is split into modules. A developer defines functions on a `Blueprint` in `orders.py`, but none of those functions appear after deployment. The root `function_app.py` creates `FunctionApp()` but never references the blueprint.\n\nWhat is missing?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Add a Service Bus trigger to the blueprint even if the functions are HTTP functions.", correct: false },
            { letter: "B", text: "Import and register the blueprint with the root `FunctionApp`.", correct: true },
            { letter: "C", text: "Add the blueprint module name to `requirements.txt`.", correct: false },
            { letter: "D", text: "Move all functions back to `__init__.py` and create one `function.json` per function.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. The trigger type is unrelated to whether the blueprint is registered and discovered." },
            { correct: true, text: "Correct. Blueprint functions are discovered through registration with the application object." },
            { correct: false, text: "Incorrect. `requirements.txt` declares packages, not application module registration." },
            { correct: false, text: "Incorrect. That reverts to the older v1 structure and is not required for modular v2 apps." }
        ],
        glossary: [
            "Blueprint: Python v2 object for grouping functions in modules.",
            "FunctionApp: root object hosting functions and decorators.",
            "register_blueprint: method that registers a blueprint with the app.",
            "function.json: v1 binding configuration file.",
            "modular Functions: v2 app split across modules."
        ],
        generalExplanation: [
            "Blueprints support modular Python v2 Function Apps, but the root `FunctionApp` must register them so the runtime can discover the functions.",
            "`app.register_blueprint(bp)` registers the blueprint.",
            "Official reference: https://learn.microsoft.com/azure/azure-functions/functions-reference-python"
        ],
        realWorld: [
            "Large Python v2 apps split functions into blueprints and register them in `function_app.py`.",
            "Unregistered blueprints are silently ignored."
        ]
    },
    {
        id: 38,
        title: "OpenTelemetry metrics vs sampled trace rows",
        domain: "D3.2 | Monitor and troubleshoot Azure solutions",
        prompt: "A team added fixed-percentage OpenTelemetry sampling and now a troubleshooting dashboard built from raw trace rows shows fewer operations. They still need an alert that is not distorted by trace sampling.\n\nWhich telemetry source is the better basis when an equivalent OpenTelemetry metric is available?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use the equivalent OpenTelemetry metric for the alert.", correct: true },
            { letter: "B", text: "Use container restart count as a proxy for operation volume.", correct: false },
            { letter: "C", text: "Disable all monitoring whenever trace sampling is enabled.", correct: false },
            { letter: "D", text: "Use raw retained trace-row count as total operation count.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Metrics are not reduced by trace sampling in the same way as sampled span rows, so an equivalent metric avoids the trace-row distortion." },
            { correct: false, text: "Incorrect. Container restarts do not measure request or operation volume." },
            { correct: false, text: "Incorrect. Sampling does not make monitoring unusable; choose telemetry that matches the measurement requirement." },
            { correct: false, text: "Incorrect. Sampling intentionally reduces retained trace rows, so their raw count can understate total operations." }
        ],
        glossary: [
            "OpenTelemetry metric: aggregated numeric measurement.",
            "trace sampling: retaining a subset of spans.",
            "span row: individual trace telemetry record.",
            "fixed-percentage sampling: sampling by a fixed percentage.",
            "telemetry source: table or metric used for measurement."
        ],
        generalExplanation: [
            "When an alert can be expressed as a metric, prefer the metric rather than a raw count of sampled trace rows.",
            "Metrics are not distorted by trace sampling the same way as span rows.",
            "Official reference: https://learn.microsoft.com/azure/azure-monitor/app/opentelemetry-enable?tabs=python"
        ],
        realWorld: [
            "Alerts on operation volume use metrics rather than sampled trace counts.",
            "Sampled trace row counts under-report volume."
        ]
    },
    {
        id: 39,
        title: "ACR Task tests and push dependencies",
        domain: "D1.2 | Build and push container images to Azure Container Registry",
        prompt: "An ACR multi-step task builds an image, runs integration tests in a container, and pushes the image only if the tests succeed. The relevant YAML uses step IDs `build` and `tests`.\n\nWhich TWO dependency settings satisfy the requirement?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Set `when: [\"build\"]` on the tests step.", correct: true },
            { letter: "B", text: "Set `when: [\"tests\"]` on the push step.", correct: true },
            { letter: "C", text: "Set `when: [\"build\"]` on the push step.", correct: false },
            { letter: "D", text: "Set `repeat: 1` on the push step.", correct: false },
            { letter: "E", text: "Set `when: [\"-\"]` on the tests step.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. This makes the tests wait for the build step to finish successfully." },
            { correct: true, text: "Correct. This makes the push wait for the tests step to complete successfully." },
            { correct: false, text: "Incorrect. This would allow the push after the build even if the tests have not completed." },
            { correct: false, text: "Incorrect. `repeat` controls retries of a step; it does not create a dependency on test success." },
            { correct: false, text: "Incorrect. A dash removes dependencies, so tests could start before the image build is ready." }
        ],
        glossary: [
            "when: ACR Task step dependency property.",
            "step ID: identifier for an ACR Task step.",
            "repeat: ACR Task step retry property.",
            "ACR Task: automated multi-step build task.",
            "dependency: ordering constraint between steps."
        ],
        generalExplanation: [
            "ACR Tasks uses step IDs and the `when` property to express dependencies. The test step should depend on build, and push should depend on tests.",
            "`when: [\"build\"]` and `when: [\"tests\"]` express the required order.",
            "Official reference: https://learn.microsoft.com/azure/container-registry/container-registry-tasks-multi-step"
        ],
        realWorld: [
            "Multi-step ACR Tasks gate push on integration test success.",
            "A dash removes dependencies, allowing premature execution."
        ]
    },
    {
        id: 40,
        title: "Service Bus correlation filter for exact property matching",
        domain: "D2.2 | Implement reliable messaging with Service Bus",
        prompt: "A Service Bus topic subscription should accept messages where the application properties are `tenant = \"contoso\"` and `type = \"invoice\"`. Only exact property equality is required.\n\nWhich filter style is the best fit?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use message deferral as the subscription filter.", correct: false },
            { letter: "B", text: "Use a FalseFilter and rely on retry to make matching messages appear.", correct: false },
            { letter: "C", text: "Use a TrueFilter and discard nonmatching messages in the consumer.", correct: false },
            { letter: "D", text: "Use a correlation filter configured with the required application-property values.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Deferral is a receiver settlement action, not a topic subscription filtering mechanism." },
            { correct: false, text: "Incorrect. FalseFilter matches nothing, regardless of retry behavior." },
            { correct: false, text: "Incorrect. That delivers every message to the subscription and shifts avoidable filtering work to the application." },
            { correct: true, text: "Correct. Correlation filters are designed for efficient exact matching on system and application properties." }
        ],
        glossary: [
            "correlation filter: Service Bus filter for exact property matching.",
            "application property: custom property attached to a message.",
            "FalseFilter: filter that matches no messages.",
            "TrueFilter: filter that matches all messages.",
            "deferral: settlement that sets a message aside for later retrieval."
        ],
        generalExplanation: [
            "When the requirement is exact equality on known message properties, a correlation filter is a natural Service Bus subscription filter choice.",
            "Correlation filters support exact matching on application and system properties.",
            "Official reference: https://learn.microsoft.com/azure/service-bus-messaging/topic-filters"
        ],
        realWorld: [
            "Subscriptions that route messages by exact tenant/type use correlation filters.",
            "TrueFilter plus consumer filtering wastes broker work."
        ]
    },
    {
        id: 41,
        title: "App Configuration feature flag loading and refresh",
        domain: "D3.2 | Monitor and troubleshoot Azure solutions",
        prompt: "A Python application uses both Azure App Configuration settings and feature flags. The team wants feature flags to update during runtime when `config.refresh()` is called, without restarting the process.\n\nWhich TWO configuration elements are required for the feature-flag portion?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Enable loading of feature flags in the provider.", correct: true },
            { letter: "B", text: "Create a new Container Apps revision for every feature-flag evaluation.", correct: false },
            { letter: "C", text: "Store feature flags as Key Vault secret versions instead of App Configuration feature flags.", correct: false },
            { letter: "D", text: "Enable feature-flag refresh, then invoke the provider refresh path during application activity.", correct: true },
            { letter: "E", text: "Disable configuration refresh because feature flags can refresh only when normal settings are static.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Feature flags must be included in provider loading before the application can evaluate them." },
            { correct: false, text: "Incorrect. Runtime feature flags are intended to change application behavior without redeploying a container revision." },
            { correct: false, text: "Incorrect. Key Vault secret versioning is not required for App Configuration feature management." },
            { correct: true, text: "Correct. Feature-flag refresh must be enabled so refresh calls can update loaded flag definitions." },
            { correct: false, text: "Incorrect. Feature flags and configuration refresh are independent; disabling one is not a requirement for the other." }
        ],
        glossary: [
            "feature flag: toggle controlling application behavior at runtime.",
            "feature-flag refresh: provider setting enabling flag updates on refresh.",
            "config.refresh(): provider method that rechecks watched keys and flags.",
            "provider: App Configuration client library.",
            "App Configuration: Azure service for centralized configuration."
        ],
        generalExplanation: [
            "The provider must load feature flags and enable their refresh. The application must still execute the activity-driven refresh path for updates to be observed.",
            "Feature flag refresh is independent of configuration refresh.",
            "Official reference: https://learn.microsoft.com/azure/azure-app-configuration/feature-management-python"
        ],
        realWorld: [
            "Runtime feature flags let teams toggle behavior without redeploying containers.",
            "Feature flags must be loaded and refreshed by the provider."
        ]
    },
    {
        id: 42,
        title: "Cosmos DB point read for lowest RU",
        domain: "D2.4 | Process Cosmos DB changes with the Change Feed",
        prompt: "A Cosmos DB for NoSQL container uses `/tenantId` as the partition key. You know both `id` and `tenantId` for a document and need the lowest-RU way to retrieve that single item in Python.\n\nWhich operation should you prefer?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Run `SELECT * FROM c WHERE c.id = @id` without a partition key.", correct: false },
            { letter: "B", text: "Use a point read such as `read_item(item=id, partition_key=tenant_id)`.", correct: true },
            { letter: "C", text: "Run `SELECT TOP 1 * FROM c ORDER BY c._ts DESC`.", correct: false },
            { letter: "D", text: "Read the full change feed and stop when the ID appears.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. This can require query processing and may fan out across partitions depending on the SDK call." },
            { correct: true, text: "Correct. A point read with the item ID and partition-key value avoids query processing and is typically the most RU-efficient way to retrieve one known item." },
            { correct: false, text: "Incorrect. This does not target the known item and does unnecessary query work." },
            { correct: false, text: "Incorrect. The change feed is not a point-read mechanism and would consume unnecessary work." }
        ],
        glossary: [
            "point read: Cosmos DB operation reading one item by ID and partition key.",
            "read_item: SDK method for point reads.",
            "partition_key: partition key value for single-partition routing.",
            "RU: Cosmos DB Request Unit measure of operation cost.",
            "change feed: stream of document changes."
        ],
        generalExplanation: [
            "When both the logical partition key and item ID are known, use a Cosmos DB point read instead of a SQL query.",
            "Point reads are typically the lowest-RU way to retrieve one item.",
            "Official reference: https://learn.microsoft.com/azure/cosmos-db/nosql/how-to-dotnet-read-item"
        ],
        realWorld: [
            "APIs retrieving a known item use `read_item` with ID and partition key.",
            "Queries without partition keys can fan out and cost more RU."
        ]
    },
    {
        id: 43,
        title: "Cosmos DB change feed start from beginning",
        domain: "D2.4 | Process Cosmos DB changes with the Change Feed",
        prompt: "A new analytics worker should process every change recorded in a Cosmos DB container since the container was created. It has no previous continuation token.\n\nWhich starting position matches the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Start from now.", correct: false },
            { letter: "B", text: "Use the newest item timestamp as the partition key.", correct: false },
            { letter: "C", text: "Use a random continuation token from another container.", correct: false },
            { letter: "D", text: "Start the change feed from the beginning.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Starting from now skips changes that happened before the worker began." },
            { correct: false, text: "Incorrect. A timestamp is not the change-feed start configuration and does not replace the iterator start position." },
            { correct: false, text: "Incorrect. Continuation tokens are tied to the feed position and source; an unrelated token is invalid for this requirement." },
            { correct: true, text: "Correct. Starting from the beginning requests historical changes retained by the supported change-feed mode rather than only future changes." }
        ],
        glossary: [
            "change feed: Cosmos DB stream of document changes.",
            "start from beginning: change-feed start position including historical changes.",
            "continuation token: SDK token representing feed position.",
            "pull model: Python-supported change feed approach.",
            "checkpoint: persisted position for resuming processing."
        ],
        generalExplanation: [
            "When there is no checkpoint and historical changes are required, initialize the change-feed pull operation from the beginning rather than from the current time.",
            "Starting from the beginning requests retained historical changes.",
            "Official reference: https://learn.microsoft.com/azure/cosmos-db/nosql/change-feed-pull-model"
        ],
        realWorld: [
            "New analytics workers process historical changes by starting from the beginning.",
            "Starting from now would miss earlier changes."
        ]
    },
    {
        id: 44,
        title: "Container Apps secret update requires restart",
        domain: "D1.1 | Deploy containerized solutions on Azure",
        prompt: "A Container App has an active revision that references the application-level secret `api-token`. You update only the value of `api-token`. No template settings change.\n\nWhat must you do for the running revision to start using the updated value?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Nothing; every running replica automatically receives the new secret value immediately.", correct: false },
            { letter: "B", text: "Restart the existing revision or deploy a new revision that references the secret.", correct: true },
            { letter: "C", text: "Change the Container Apps environment name so the secret is reloaded.", correct: false },
            { letter: "D", text: "Delete the old revision before updating the secret.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Existing replicas are not automatically updated when the application-level secret value changes." },
            { correct: true, text: "Correct. Changing an application-level secret does not create a new revision and does not automatically refresh the value inside existing running replicas." },
            { correct: false, text: "Incorrect. The environment name is unrelated to refreshing an application secret in a running revision." },
            { correct: false, text: "Incorrect. Deleting the revision is unnecessary and can create avoidable downtime." }
        ],
        glossary: [
            "application-level secret: Container Apps secret scoped to the app.",
            "revision: immutable snapshot of a Container App configuration.",
            "restart: operation that recreates replicas with current secret values.",
            "replica: individual instance of a revision.",
            "template: container and app configuration for a revision."
        ],
        generalExplanation: [
            "Container Apps secrets are scoped outside revisions. Updating a secret does not itself create or refresh a revision, so restart or redeployment is needed for running replicas.",
            "Existing replicas keep the old secret value until restarted.",
            "Official reference: https://learn.microsoft.com/azure/container-apps/manage-secrets"
        ],
        realWorld: [
            "Rotating a Container Apps secret requires restarting or redeploying the revision.",
            "Secret updates do not auto-refresh running replicas."
        ]
    },
    {
        id: 45,
        title: "psycopg connection pool for connection overhead",
        domain: "D2.6 | Optimize Azure Database for PostgreSQL for AI workloads",
        prompt: "A long-lived Python RAG API uses psycopg and currently calls `psycopg.connect(...)` for every HTTP request. Profiling shows that TLS, authentication, and connection establishment account for much more latency than the SQL itself. PgBouncer is not being used.\n\nWhich code-level change most directly reduces this connection overhead while keeping a bounded number of reusable database connections?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Increase `connect_timeout` and continue opening a fresh connection for every request.", correct: false },
            { letter: "B", text: "Create one global cursor and share that cursor concurrently across all requests.", correct: false },
            { letter: "C", text: "Create a bounded application connection pool, such as `psycopg_pool.ConnectionPool`, and borrow a connection for each request.", correct: true },
            { letter: "D", text: "Open two independent database connections per request so one can be kept warm while the other executes SQL.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A longer timeout changes how long connection establishment may wait; it does not remove repeated TLS, authentication, and setup work." },
            { correct: false, text: "Incorrect. A single shared cursor is not a safe substitute for a bounded connection pool and creates concurrency and transaction-state problems." },
            { correct: true, text: "Correct. A process-level connection pool reuses established connections and bounds concurrent database connections, directly reducing repeated setup cost." },
            { correct: false, text: "Incorrect. Opening more connections per request increases connection churn and backend pressure rather than reducing it." }
        ],
        glossary: [
            "connection pool: reusable set of established database connections.",
            "psycopg_pool.ConnectionPool: psycopg connection pool class.",
            "connection churn: rapid creation and teardown of connections.",
            "cursor: database object used to execute queries.",
            "TLS: transport encryption protocol."
        ],
        generalExplanation: [
            "When connection setup dominates latency in a long-lived process, reuse a bounded set of established database connections through an application connection pool instead of reconnecting for every request.",
            "`psycopg_pool.ConnectionPool` bounds and reuses connections.",
            "Official reference: https://learn.microsoft.com/azure/postgresql/flexible-server/concepts-pgbouncer"
        ],
        realWorld: [
            "Long-lived APIs use connection pools to avoid per-request connection setup cost.",
            "Opening a new connection per request wastes TLS and authentication work."
        ]
    },
    {
        id: 46,
        title: "Missing Application Insights connection string",
        domain: "D3.2 | Monitor and troubleshoot Azure solutions",
        prompt: "A Python API exports telemetry to Application Insights through Azure Monitor OpenTelemetry. After a configuration change, no telemetry arrives from one deployment, while another deployment of the same code still works. The failing deployment has no `APPLICATIONINSIGHTS_CONNECTION_STRING` and no connection string passed to `configure_azure_monitor()`.\n\nWhat should you correct first?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Disable sampling because sampling prevents all telemetry when no connection string is configured.", correct: false },
            { letter: "B", text: "Provide the Application Insights connection string through supported configuration, preferably environment configuration for production.", correct: true },
            { letter: "C", text: "Set `service.name` to an empty string.", correct: false },
            { letter: "D", text: "Increase the Kubernetes readiness timeout because telemetry export uses the readiness probe.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Sampling controls retained telemetry volume; it cannot fix a missing telemetry destination." },
            { correct: true, text: "Correct. The Azure Monitor distro needs the Application Insights connection string to know where to send telemetry unless it is otherwise configured." },
            { correct: false, text: "Incorrect. Service naming affects telemetry identity, not the exporter destination." },
            { correct: false, text: "Incorrect. Probe timing does not supply the exporter destination." }
        ],
        glossary: [
            "connection string: Application Insights resource identifier and key.",
            "configure_azure_monitor: entry point for Azure Monitor OpenTelemetry export.",
            "APPLICATIONINSIGHTS_CONNECTION_STRING: environment variable holding the connection string.",
            "exporter: component that sends telemetry to a backend.",
            "service.name: resource attribute for service identity."
        ],
        generalExplanation: [
            "First verify exporter configuration. Without an Application Insights connection string (or equivalent supported configuration), the distro cannot export to the intended resource.",
            "The connection string tells the exporter where to send telemetry.",
            "Official reference: https://learn.microsoft.com/azure/azure-monitor/app/opentelemetry-enable?tabs=python"
        ],
        realWorld: [
            "Missing connection strings are a common cause of silent telemetry loss.",
            "Production deployments should provide the connection string via environment configuration."
        ]
    },
    {
        id: 47,
        title: "Redis SET with EX for atomic TTL",
        domain: "D2.3 | Implement event-driven messaging with Event Grid",
        prompt: "A Python RAG API stores expensive generated summaries in Azure Managed Redis. Each cache entry must expire automatically after 15 minutes, and the write plus TTL should be established as one Redis operation to avoid leaving a permanent key if the process crashes between commands.\n\nWhich pattern is best?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use `SET key value EX 900` so the value and 15-minute TTL are set together.", correct: true },
            { letter: "B", text: "Use `SET key value`, then issue `EXPIRE key 900` as a second command.", correct: false },
            { letter: "C", text: "Use `SET key value PX 900` to set an expiration of 900 milliseconds.", correct: false },
            { letter: "D", text: "Use `SET key value` followed by `PERSIST key`.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. The `EX` option applies a TTL in seconds as part of the same `SET` operation, avoiding a gap between write and expiration." },
            { correct: false, text: "Incorrect. A crash between `SET` and `EXPIRE` can leave the cache entry without the intended expiration." },
            { correct: false, text: "Incorrect. `PX` uses milliseconds, so 900 would expire the key after 0.9 seconds rather than 15 minutes." },
            { correct: false, text: "Incorrect. `PERSIST` removes an expiration rather than creating the required TTL." }
        ],
        glossary: [
            "SET EX: Redis command setting a key with a TTL in seconds.",
            "TTL: key expiration time.",
            "EXPIRE: Redis command setting a key TTL.",
            "PX: Redis option for millisecond TTL.",
            "PERSIST: Redis command removing a key expiration."
        ],
        generalExplanation: [
            "Use a single Redis write that includes the expiration to avoid a gap between storing the value and setting its TTL.",
            "`SET key value EX 900` sets value and 15-minute TTL atomically.",
            "Official reference: https://learn.microsoft.com/azure/redis/overview"
        ],
        realWorld: [
            "Cache entries should set value and TTL in one command to avoid orphaned keys.",
            "`EX 900` is the 15-minute TTL in seconds."
        ]
    },
    {
        id: 48,
        title: "Key Vault explicit version pinning for canary",
        domain: "D3.1 | Secure Azure solutions with managed identity and Key Vault",
        prompt: "A Key Vault secret `ModelApiKey` has versions V1 and V2. During a canary rollout, one service must continue using V1 while another service tests V2.\n\nHow should the V1 service retrieve the secret?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Call `get_secret(\"ModelApiKey\")` and rely on process startup order to return V1.", correct: false },
            { letter: "B", text: "Call `get_secret(\"ModelApiKey\", version=\"V1\")` using the explicit V1 version identifier.", correct: true },
            { letter: "C", text: "Rename V1 to `latest` because Key Vault version names can be reassigned.", correct: false },
            { letter: "D", text: "Disable V2 and keep calling `get_secret(\"ModelApiKey\")` in all services.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Omitting the version retrieves the latest version, so it does not intentionally pin the canary baseline." },
            { correct: true, text: "Correct. Specifying the secret version pins retrieval to that exact version instead of following the latest version." },
            { correct: false, text: "Incorrect. Key Vault secret versions are distinct immutable version identifiers; they are not mutable aliases like container tags." },
            { correct: false, text: "Incorrect. Disabling the new version defeats the requirement that another service test V2." }
        ],
        glossary: [
            "secret version: immutable snapshot of a secret value in Key Vault.",
            "version pinning: retrieving a specific secret version.",
            "versionless retrieval: retrieving the latest enabled version.",
            "canary rollout: gradual deployment to a subset of traffic.",
            "SecretClient: Key Vault SDK client for secrets."
        ],
        generalExplanation: [
            "When a rollout must pin a known secret version, pass that version explicitly. Omitting the version follows the latest secret version.",
            "`get_secret(\"ModelApiKey\", version=\"V1\")` pins to V1.",
            "Official reference: https://learn.microsoft.com/azure/key-vault/secrets/about-secrets"
        ],
        realWorld: [
            "Canary rollouts pin secret versions to keep baseline and candidate services isolated.",
            "Omitting version always follows the latest version."
        ]
    },
    {
        id: 49,
        title: "Service Bus scheduled enqueue with cancellation",
        domain: "D2.2 | Implement reliable messaging with Service Bus",
        prompt: "A Service Bus sender must publish a reminder now but make it available to receivers at 09:00 UTC tomorrow. The reminder may be canceled before then if the user changes the appointment.\n\nWhich pattern best supports both requirements?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Send immediately and put the intended 09:00 time only in an application property.", correct: false },
            { letter: "B", text: "Defer the message after a receiver first obtains it and retain the lock token.", correct: false },
            { letter: "C", text: "Schedule enqueue for 09:00 and retain the scheduled message sequence number for cancellation.", correct: true },
            { letter: "D", text: "Set the message TTL to the delay until 09:00 and send it immediately.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. An application property does not prevent the broker from making the message available immediately." },
            { correct: false, text: "Incorrect. Deferral is receiver-side workflow handling after delivery, not publisher-side future scheduling." },
            { correct: true, text: "Correct. Scheduled enqueue delays availability until the target time, and the returned sequence number supports cancellation before enqueue." },
            { correct: false, text: "Incorrect. TTL controls when a message expires, not when it first becomes available for delivery." }
        ],
        glossary: [
            "scheduled enqueue: Service Bus feature delaying message availability.",
            "sequence number: message identifier returned for scheduled messages.",
            "cancellation: removing a scheduled message before it becomes available.",
            "deferral: receiver-side setting aside of a message.",
            "TTL: message expiry duration."
        ],
        generalExplanation: [
            "Use Service Bus scheduled messages for future availability. Preserve the scheduled message sequence number if cancellation is part of the workflow.",
            "Scheduled enqueue delays availability until the target time.",
            "Official reference: https://learn.microsoft.com/azure/service-bus-messaging/message-sequencing"
        ],
        realWorld: [
            "Reminder systems schedule messages for future delivery and cancel them by sequence number.",
            "TTL is not a scheduling mechanism."
        ]
    },
    {
        id: 50,
        title: "Python v2 HTTP with queue output binding",
        domain: "D2.1 | Connect to and consume Azure services",
        prompt: "A Python v2 Function receives an HTTP request and must also write a status message to an Azure Storage queue in the same invocation. The HTTP response and queue output are both required.\n\nWhich implementation pattern fits the Functions binding model?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Write the queue name into `host.json` and omit all output binding information from code.", correct: false },
            { letter: "B", text: "Declare the queue output binding with a decorator, accept an `Out` binding parameter, call `.set(...)` for the queue message, and return the HTTP response.", correct: true },
            { letter: "C", text: "Return a Python tuple and expect Functions to infer every external destination without bindings.", correct: false },
            { letter: "D", text: "Create a second HTTP Function and call it synchronously only to write the queue message.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. `host.json` controls host-wide behavior; it does not by itself declare this function-specific queue output." },
            { correct: true, text: "Correct. Multiple outputs can be handled by combining the normal return value with an `Out` binding that is assigned during the invocation." },
            { correct: false, text: "Incorrect. Azure Functions needs declared bindings to know where external output should be written." },
            { correct: false, text: "Incorrect. A second function is unnecessary when an output binding can publish the message directly in the same invocation." }
        ],
        glossary: [
            "output binding: Functions binding that writes data to an external service.",
            "Out: Python v2 binding parameter for multiple outputs.",
            "queue output: binding writing to Azure Storage Queue.",
            "host.json: host-wide Functions configuration file.",
            "decorator: Python v2 syntax declaring bindings."
        ],
        generalExplanation: [
            "Python v2 bindings are decorator-based. For multiple outputs, use the return value plus one or more declared `Out` binding parameters.",
            "The `Out` parameter writes the queue message; the return value is the HTTP response.",
            "Official reference: https://learn.microsoft.com/azure/azure-functions/functions-reference-python"
        ],
        realWorld: [
            "HTTP Functions can also publish to queues using output bindings.",
            "Multiple outputs combine return value and `Out` parameters."
        ]
    },
    {
        id: 51,
        title: "KQL sampling-aware exception frequency by ProblemId",
        domain: "D3.2 | Monitor and troubleshoot Azure solutions",
        prompt: "Application Insights telemetry may be sampled. Operations needs the most frequent exception problem types during the last hour, and `ItemCount` represents how many original telemetry items a retained row stands for.\n\nWhich KQL query best answers the question?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`AppExceptions | where TimeGenerated > ago(1h) | summarize Exceptions=sum(ItemCount) by ProblemId | top 10 by Exceptions desc`", correct: true },
            { letter: "B", text: "`AppExceptions | where TimeGenerated > ago(1h) | top 10 by TimeGenerated desc`", correct: false },
            { letter: "C", text: "`AppRequests | where TimeGenerated > ago(1h) | summarize Exceptions=sum(ItemCount) by OperationName`", correct: false },
            { letter: "D", text: "`AppExceptions | where TimeGenerated > ago(1h) | summarize Exceptions=count() by ProblemId | top 10 by Exceptions desc`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Grouping by `ProblemId` and summing `ItemCount` produces a sampling-aware frequency estimate for each exception problem group." },
            { correct: false, text: "Incorrect. This returns the most recent exception rows rather than the most frequent problem groups." },
            { correct: false, text: "Incorrect. `AppRequests` contains request telemetry rather than `AppExceptions` problem groups." },
            { correct: false, text: "Incorrect. `count()` counts retained rows rather than the original telemetry volume represented by `ItemCount` when sampling is present." }
        ],
        glossary: [
            "AppExceptions: table for exception telemetry.",
            "ProblemId: identifier grouping related exceptions.",
            "ItemCount: sampling weight representing original telemetry items.",
            "summarize: KQL aggregation operator.",
            "sampling-aware: aggregation using sampling weights."
        ],
        generalExplanation: [
            "For sampled Application Insights telemetry, aggregate `ItemCount` rather than raw row count when estimating exception frequency, then group by `ProblemId`.",
            "`sum(ItemCount)` estimates original exception volume.",
            "Official reference: https://learn.microsoft.com/azure/azure-monitor/logs/log-query-overview"
        ],
        realWorld: [
            "Exception dashboards use `sum(ItemCount)` by `ProblemId` to rank frequent problems accurately under sampling.",
            "Raw `count()` under-reports when sampling is active."
        ]
    },
    {
        id: 52,
        title: "Function App settings per environment",
        domain: "D2.1 | Connect to and consume Azure services",
        prompt: "A Function App package is promoted from staging to production. The code is identical, but `SERVICE_ENDPOINT` must differ by environment and must not be hardcoded in the deployment artifact.\n\nWhich configuration approach is appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Commit both production and staging endpoint values into `function_app.py` and select one by hostname.", correct: false },
            { letter: "B", text: "Define `SERVICE_ENDPOINT` as an Azure Function App setting in each environment and read it from the process environment.", correct: true },
            { letter: "C", text: "Set the endpoint as the Python package version in `requirements.txt`.", correct: false },
            { letter: "D", text: "Put the production endpoint only in `local.settings.json` and publish that file with the app.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Hardcoding environment-specific configuration in source makes promotion and secret/configuration management harder." },
            { correct: true, text: "Correct. Function App settings provide environment-specific runtime configuration without changing the deployed code package." },
            { correct: false, text: "Incorrect. Dependency versions are unrelated to application endpoint configuration." },
            { correct: false, text: "Incorrect. `local.settings.json` is for local development and should not be relied on as the Azure-hosted environment configuration source." }
        ],
        glossary: [
            "app setting: environment variable configured on the Function App.",
            "local.settings.json: local-only settings file.",
            "requirements.txt: Python dependency declaration file.",
            "process environment: runtime environment variables.",
            "promotion: moving a package between environments."
        ],
        generalExplanation: [
            "Promote the same code and externalize environment-specific settings into Azure Function App configuration.",
            "App settings provide environment-specific runtime configuration.",
            "Official reference: https://learn.microsoft.com/azure/azure-functions/functions-how-to-use-azure-function-app-settings"
        ],
        realWorld: [
            "Same code package is promoted with environment-specific app settings.",
            "Hardcoding endpoints in source complicates promotion."
        ]
    },
    {
        id: 53,
        title: "Azure Managed Redis Entra token refresh",
        domain: "D2.3 | Implement event-driven messaging with Event Grid",
        prompt: "A long-lived application authenticates to Azure Managed Redis with Microsoft Entra ID. Connections work for about an hour and then begin failing because the access token expires.\n\nWhich TWO client behaviors are required for a robust solution?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Disable TLS so the client can keep using the expired token.", correct: false },
            { letter: "B", text: "Rotate the Redis key only when the Entra token expires.", correct: false },
            { letter: "C", text: "Cache one access token in the container image and reuse it for the lifetime of the app.", correct: false },
            { letter: "D", text: "Re-authenticate the Redis connection with the refreshed token, such as by issuing AUTH through a client that supports token renewal.", correct: true },
            { letter: "E", text: "Refresh the Microsoft Entra access token before it expires.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Entra authentication for Azure Managed Redis requires SSL/TLS and disabling it does not extend token validity." },
            { correct: false, text: "Incorrect. This scenario uses Entra authentication; access-key rotation is not the mechanism for refreshing an Entra token." },
            { correct: false, text: "Incorrect. Entra access tokens expire and should never be baked into an image." },
            { correct: true, text: "Correct. The Redis server must receive the new token for the established authentication context to remain valid." },
            { correct: true, text: "Correct. Long-lived clients must obtain a fresh token rather than continuing to use an expired credential." }
        ],
        glossary: [
            "Entra ID: Microsoft Entra identity platform.",
            "access token: time-limited credential issued by Entra.",
            "AUTH: Redis command sending credentials to the server.",
            "token refresh: obtaining a new access token before expiry.",
            "TLS: transport encryption protocol."
        ],
        generalExplanation: [
            "Entra-authenticated Redis clients must refresh expiring tokens and send the refreshed authentication to Redis before the previous token expires.",
            "Long-lived clients must refresh tokens and re-authenticate.",
            "Official reference: https://learn.microsoft.com/azure/redis/overview"
        ],
        realWorld: [
            "Long-lived Redis clients refresh Entra tokens before expiry and re-authenticate.",
            "Caching tokens in images is insecure and expires."
        ]
    },
    {
        id: 54,
        title: "Service Bus session state for workflow checkpoint",
        domain: "D2.2 | Implement reliable messaging with Service Bus",
        prompt: "A session-enabled Service Bus queue processes one long-running business workflow per `session_id`. The worker must persist a small workflow checkpoint with the session so a new worker can resume after failover.\n\nWhich feature should the worker use?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "The dead-letter reason field on every successful message.", correct: false },
            { letter: "B", text: "Service Bus session state via `receiver.session.set_state(...)`.", correct: true },
            { letter: "C", text: "The message lock token from the first message as permanent storage.", correct: false },
            { letter: "D", text: "The queue MaxDeliveryCount property.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Dead-letter metadata is for rejected messages, not normal session checkpointing." },
            { correct: true, text: "Correct. Session state is broker-associated state for a session and can be retrieved by a later receiver of that session." },
            { correct: false, text: "Incorrect. A lock token is temporary settlement state for a locked message and is not durable workflow state." },
            { correct: false, text: "Incorrect. `MaxDeliveryCount` is an entity setting and cannot hold per-session workflow state." }
        ],
        glossary: [
            "session state: broker-associated state for a Service Bus session.",
            "session_id: identifier grouping related messages.",
            "set_state: SDK method storing session state.",
            "lock token: token used to settle a locked message.",
            "MaxDeliveryCount: maximum delivery attempts before dead-lettering."
        ],
        generalExplanation: [
            "Service Bus sessions can carry broker-side session state, which is suitable for a small checkpoint associated with the ordered session workflow.",
            "`receiver.session.set_state(...)` persists session state.",
            "Official reference: https://learn.microsoft.com/azure/service-bus-messaging/message-sessions"
        ],
        realWorld: [
            "Long-running session workflows store checkpoints in session state for failover.",
            "Lock tokens are not durable workflow state."
        ]
    },
    {
        id: 55,
        title: "configure_azure_monitor sampling_ratio 0.1",
        domain: "D3.2 | Monitor and troubleshoot Azure solutions",
        prompt: "A high-throughput Python API uses Azure Monitor OpenTelemetry. The team wants to retain approximately 10% of traces to reduce ingestion while keeping trace-level sampling behavior.\n\nWhich configuration is appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Drop 90% of exported spans independently after trace completion.", correct: false },
            { letter: "B", text: "Call `configure_azure_monitor(..., sampling_ratio=0.1)`.", correct: true },
            { letter: "C", text: "Set `traces_per_second=0.1` and assume it always means exactly 10% of traffic.", correct: false },
            { letter: "D", text: "Set `sampling_ratio=10`.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Independent span dropping can break trace completeness; use the supported trace sampling configuration instead." },
            { correct: true, text: "Correct. A sampling ratio of 0.1 configures fixed-percentage sampling at about 10% of traces." },
            { correct: false, text: "Incorrect. Rate-limited sampling is based on traces per second, not a fixed percentage of varying traffic." },
            { correct: false, text: "Incorrect. The ratio is expressed between 0 and 1, so 10 is not a 10% ratio." }
        ],
        glossary: [
            "sampling_ratio: fixed-percentage sampling parameter between 0 and 1.",
            "configure_azure_monitor: entry point for Azure Monitor OpenTelemetry export.",
            "trace sampling: retaining a subset of traces.",
            "traces_per_second: rate-limited sampling parameter.",
            "span: unit of work in a trace."
        ],
        generalExplanation: [
            "Use fixed-percentage sampling when the requirement is expressed as a percentage of traces. In Python, 0.1 corresponds to approximately 10%.",
            "`sampling_ratio=0.1` retains about 10% of traces.",
            "Official reference: https://learn.microsoft.com/azure/azure-monitor/app/opentelemetry-enable?tabs=python"
        ],
        realWorld: [
            "High-throughput APIs use `sampling_ratio=0.1` to reduce ingestion while retaining representative traces.",
            "`sampling_ratio=10` is invalid because ratios are 0–1."
        ]
    },
    {
        id: 56,
        title: "App Configuration secret_refresh_interval for Key Vault references",
        domain: "D3.2 | Monitor and troubleshoot Azure solutions",
        prompt: "A Python application loads an Azure App Configuration key whose value is a Key Vault reference. The Key Vault secret rotates, but the reference URI stored in App Configuration does not change. The app calls the provider refresh method regularly.\n\nWhich provider option is specifically needed so the rotated Key Vault value is eventually re-resolved?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Configure only `refresh_on=[WatchKey(\"Sentinel\")]` and never set a secret refresh interval.", correct: false },
            { letter: "B", text: "Disable the Key Vault credential cache by recreating the credential on every dictionary lookup.", correct: false },
            { letter: "C", text: "Set `feature_flag_refresh_enabled=True`.", correct: false },
            { letter: "D", text: "Configure `secret_refresh_interval` for Key Vault references.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A sentinel detects App Configuration changes; the Key Vault reference URI can remain unchanged during a secret rotation." },
            { correct: false, text: "Incorrect. Credential object recreation is not the provider mechanism for refreshing rotated referenced secret values." },
            { correct: false, text: "Incorrect. Feature-flag refresh controls feature flags, not Key Vault secret reference re-resolution." },
            { correct: true, text: "Correct. The provider can refresh referenced Key Vault secret values on their own interval even when the App Configuration reference setting itself is unchanged." }
        ],
        glossary: [
            "secret_refresh_interval: provider setting for refreshing Key Vault reference values.",
            "Key Vault reference: App Configuration setting pointing to a Key Vault secret.",
            "secret rotation: periodic secret update.",
            "Sentinel key: watched key triggering refresh.",
            "provider: App Configuration client library."
        ],
        generalExplanation: [
            "Key Vault reference values can change while the App Configuration reference does not. Configure the provider secret refresh interval to re-resolve rotated secrets.",
            "`secret_refresh_interval` controls re-resolution of Key Vault references.",
            "Official reference: https://learn.microsoft.com/azure/azure-app-configuration/use-key-vault-references-dotnet-core"
        ],
        realWorld: [
            "Apps resolving Key Vault references set `secret_refresh_interval` to follow secret rotation.",
            "Sentinel alone does not re-resolve unchanged references."
        ]
    },
    {
        id: 57,
        title: "AKS Pod Pending due to memory request",
        domain: "D1.4 | Troubleshoot containerized solutions on Azure",
        prompt: "An AKS inference Pod remains Pending. Its manifest requests 12 GiB of memory, but every schedulable node has only 8 GiB allocatable memory available. The application actually needs about 6 GiB under load.\n\nWhat is the most direct manifest-level correction if the existing node pool should be retained?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Lower `resources.requests.memory` to a realistic value such as 6 GiB that fits the nodes, while keeping an appropriate memory limit.", correct: true },
            { letter: "B", text: "Add a toleration to the Pod while leaving its 12 GiB memory request unchanged.", correct: false },
            { letter: "C", text: "Lower only `resources.limits.memory` to 6 GiB while leaving `resources.requests.memory` at 12 GiB.", correct: false },
            { letter: "D", text: "Lower only the CPU request while leaving the 12 GiB memory request unchanged.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. The scheduler evaluates requested memory. A realistic request that fits node capacity can make the Pod schedulable while a limit can still bound runtime usage." },
            { correct: false, text: "Incorrect. Tolerations affect taints; they do not make insufficient allocatable memory available to satisfy the request." },
            { correct: false, text: "Incorrect. Scheduling is based on resource requests. A 12 GiB memory request still cannot fit on nodes with only 8 GiB allocatable memory." },
            { correct: false, text: "Incorrect. Changing CPU does not solve a scheduling failure caused by an unsatisfied memory request." }
        ],
        glossary: [
            "resources.requests.memory: memory request used by the scheduler.",
            "resources.limits.memory: memory limit enforced at runtime.",
            "Pending: Pod state when it cannot be scheduled.",
            "allocatable memory: node memory available for Pods.",
            "toleration: Pod setting matching taints."
        ],
        generalExplanation: [
            "The Pod is Pending because its memory request cannot be satisfied. Correct the memory request to reflect realistic demand and fit available node capacity; do not treat limits, CPU, or taints as substitutes for memory capacity.",
            "The scheduler evaluates `resources.requests.memory`.",
            "Official reference: https://learn.microsoft.com/azure/aks/concepts-clusters-workloads"
        ],
        realWorld: [
            "Overstated memory requests cause Pods to stay Pending even when nodes have capacity for realistic demand.",
            "Lowering requests to realistic values makes Pods schedulable."
        ]
    },
    {
        id: 58,
        title: "Container Apps revision label for stable candidate URL",
        domain: "D1.1 | Deploy containerized solutions on Azure",
        prompt: "A production Container App uses single revision mode. The team wants to expose a candidate revision at a stable test URL while production continues to use the current revision, then move that test URL to a newer candidate without changing the testers bookmark.\n\nWhich TWO changes are required?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Create a new Container Apps environment for every candidate revision.", correct: false },
            { letter: "B", text: "Keep single revision mode and assign 50% production traffic to each revision.", correct: false },
            { letter: "C", text: "Use a revision mode that allows more than one active revision.", correct: true },
            { letter: "D", text: "Assign a revision label to the candidate and give testers the label-specific URL.", correct: true },
            { letter: "E", text: "Change the application FQDN every time the candidate changes.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A separate environment is not required to test multiple revisions of one app." },
            { correct: false, text: "Incorrect. Single revision mode does not support multiple simultaneously active revisions for a traffic split." },
            { correct: true, text: "Correct. A candidate and production revision must be active at the same time for this workflow." },
            { correct: true, text: "Correct. A revision label provides a stable URL that can later be moved to another revision." },
            { correct: false, text: "Incorrect. Labels are specifically useful because the label URL can remain stable when moved between revisions." }
        ],
        glossary: [
            "revision label: label pointing to a specific revision.",
            "label URL: stable URL targeting a revision label.",
            "multiple revision mode: mode allowing several active revisions.",
            "single revision mode: mode allowing one active revision.",
            "FQDN: fully qualified domain name."
        ],
        generalExplanation: [
            "Multiple active revisions plus a revision label support a stable candidate URL without altering the main application URL or forcing production traffic to the candidate.",
            "Labels keep the tester URL stable across candidate revisions.",
            "Official reference: https://learn.microsoft.com/azure/container-apps/revisions"
        ],
        realWorld: [
            "QA teams use revision label URLs to test candidates without affecting production.",
            "Moving the label to a new revision preserves the bookmark."
        ]
    },
    {
        id: 59,
        title: "Redis vector index distance metric correction",
        domain: "D2.3 | Implement event-driven messaging with Event Grid",
        prompt: "A Redis vector index stores text embeddings that were designed to be compared using cosine similarity. A developer accidentally creates the vector field using L2 distance.\n\nWhat is the best correction?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Recreate or redefine the vector field/index with the COSINE distance metric expected by the embedding/search design.", correct: true },
            { letter: "B", text: "Keep the L2 index and request COSINE only in each KNN query without changing the indexed field metric.", correct: false },
            { letter: "C", text: "Switch the index metric to inner product solely because it is another similarity function, without validating it against the embedding design.", correct: false },
            { letter: "D", text: "Keep L2 but change the vector index algorithm from HNSW to FLAT; the algorithm change will make L2 equivalent to cosine.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. The vector index distance metric should match the similarity measure assumed by the embedding and retrieval design." },
            { correct: false, text: "Incorrect. The field/index metric is part of the vector index definition; a query cannot simply reinterpret an L2 index as COSINE." },
            { correct: false, text: "Incorrect. A different metric is not automatically interchangeable with the intended cosine semantics; choose the metric the embedding/search design requires." },
            { correct: false, text: "Incorrect. HNSW versus FLAT changes the search algorithm and recall/latency characteristics, not the mathematical distance metric." }
        ],
        glossary: [
            "L2 distance: Euclidean vector distance.",
            "COSINE: cosine similarity/distance metric.",
            "vector index: Redis vector index definition.",
            "KNN: k-nearest neighbors search.",
            "HNSW: graph-based approximate nearest-neighbor algorithm."
        ],
        generalExplanation: [
            "Vector-search correctness depends on the configured distance metric as well as the index algorithm. Use COSINE when cosine distance is the intended comparison for the embeddings.",
            "The index metric must match the embedding design.",
            "Official reference: https://learn.microsoft.com/azure/redis/overview"
        ],
        realWorld: [
            "Mismatched distance metrics silently degrade retrieval quality.",
            "Recreating the index with COSINE restores intended behavior."
        ]
    },
    {
        id: 60,
        title: "Event Grid dead-letter destination and authorization",
        domain: "D2.3 | Implement event-driven messaging with Event Grid",
        prompt: "An Event Grid subscription delivers critical events to a webhook. If all retries fail, the business requires the original event to be retained for later investigation rather than dropped.\n\nWhich TWO configuration elements are required?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Ensure Event Grid is authorized to write to the selected dead-letter storage destination.", correct: true },
            { letter: "B", text: "Set the retry attempt count to zero so the first delivery is always dead-lettered.", correct: false },
            { letter: "C", text: "Configure a dead-letter destination for the event subscription.", correct: true },
            { letter: "D", text: "Disable the event subscription after every HTTP 5xx response.", correct: false },
            { letter: "E", text: "Send a duplicate event to a second topic from every webhook call regardless of success.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. The service must have the necessary access to persist dead-lettered events." },
            { correct: false, text: "Incorrect. The requirement is to retry critical delivery, not skip normal delivery attempts." },
            { correct: true, text: "Correct. A dead-letter destination retains events that can no longer be delivered successfully." },
            { correct: false, text: "Incorrect. Disabling the subscription prevents normal retry and future delivery." },
            { correct: false, text: "Incorrect. Unconditional duplication is not a replacement for Event Grid dead-lettering and complicates idempotency." }
        ],
        glossary: [
            "dead-letter destination: storage for events that cannot be delivered.",
            "event subscription: Event Grid configuration for event delivery.",
            "retry: redelivery after failed attempts.",
            "authorization: permission for Event Grid to write to storage.",
            "5xx: HTTP server error status."
        ],
        generalExplanation: [
            "Dead-lettering requires both a configured destination and valid authorization for Event Grid to persist undeliverable events.",
            "A dead-letter destination retains events after retries fail.",
            "Official reference: https://learn.microsoft.com/azure/event-grid/manage-event-delivery"
        ],
        realWorld: [
            "Critical subscriptions configure dead-letter storage for events that exhaust retries.",
            "Event Grid must be authorized to write to the storage destination."
        ]
    }
];