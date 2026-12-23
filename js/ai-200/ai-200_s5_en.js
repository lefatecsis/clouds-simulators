const originalQuestions = [
    {
        id: 1,
        title: "Azure Functions Python ZIP deployment remote build",
        domain: "D1.1 | Configure HTTP and Functions triggers",
        prompt: "A Python Azure Functions app runs on Linux Elastic Premium. Your CI pipeline creates a ZIP that contains the application source and `requirements.txt`, but it does not include the installed third-party packages. You want Azure to install the Python dependencies in the platform's Linux build environment during ZIP deployment. The app does not use `WEBSITE_RUN_FROM_PACKAGE`.\n\nWhich configuration should you use?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Set only `PYTHON_ISOLATE_WORKER_DEPENDENCIES=1` before ZIP deployment.", correct: false },
            { letter: "B", text: "Set `SCM_DO_BUILD_DURING_DEPLOYMENT=true` and `ENABLE_ORYX_BUILD=true` before ZIP deployment.", correct: true },
            { letter: "C", text: "Add the Python package names to the `extensionBundle` section of `host.json`.", correct: false },
            { letter: "D", text: "Set `WEBSITE_RUN_FROM_PACKAGE=1` and leave the remote-build settings disabled.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. `PYTHON_ISOLATE_WORKER_DEPENDENCIES` affects Python worker dependency resolution; it does not request an Oryx remote build that installs packages from `requirements.txt`." },
            { correct: true, text: "Correct. These settings request a Linux remote build so Oryx can install the dependencies declared in `requirements.txt` in an environment compatible with the Functions runtime." },
            { correct: false, text: "Incorrect. The extension bundle supplies Functions binding extensions; it is not a replacement for installing Python packages from `requirements.txt`." },
            { correct: false, text: "Incorrect. Running directly from the uploaded package does not by itself install dependencies that are missing from the package." }
        ],
        glossary: [
            "Oryx: The Azure build system that performs remote builds and installs dependencies during deployment.",
            "SCM_DO_BUILD_DURING_DEPLOYMENT: App setting that triggers a remote build on the SCM/Kudu site during deployment.",
            "ENABLE_ORYX_BUILD: App setting that enables the Oryx build system for Linux deployments.",
            "requirements.txt: Standard Python dependency file consumed by pip during the remote build.",
            "WEBSITE_RUN_FROM_PACKAGE: App setting that mounts a package directly rather than extracting it to the app directory."
        ],
        generalExplanation: [
            "For a Python Function App on Linux Elastic Premium that needs Azure to install dependencies during deployment, enable remote build with `SCM_DO_BUILD_DURING_DEPLOYMENT=true` and `ENABLE_ORYX_BUILD=true`.",
            "Do not combine this scenario with `WEBSITE_RUN_FROM_PACKAGE`, because running directly from the uploaded package does not install missing dependencies.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-functions/deployment-zip-push"
        ],
        realWorld: [
            "CI pipelines that publish source-only ZIP artifacts and rely on Azure to resolve native Python wheels on the Linux build image.",
            "Teams migrating from local `pip install` workflows to server-side Oryx builds for reproducible Linux deployments."
        ]
    },
    {
        id: 2,
        title: "Container Apps Azure Files volume mount at container level",
        domain: "D2.2 | Configure Azure Container Apps storage and volumes",
        prompt: "A Container App uses an Azure Files volume named `models-volume`. The volume is declared correctly at the app template level, but the application still writes to its local filesystem.\n\nWhich container-level configuration is required to expose that volume at `/models`?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Set the container image tag to `models-volume`.", correct: false },
            { letter: "B", text: "Add `models-volume` as a KEDA scale rule name.", correct: false },
            { letter: "C", text: "Add a `volumeMounts` entry with `volumeName: models-volume` and `mountPath: /models` to the application container.", correct: true },
            { letter: "D", text: "Set the Container Apps ingress target port to `/models`.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Image naming is unrelated to mounting a declared volume." },
            { correct: false, text: "Incorrect. Scale-rule names configure autoscaling triggers, not filesystem mounts." },
            { correct: true, text: "Correct. The app-level volume declaration makes the storage available to the template, while the container `volumeMounts` maps it to a filesystem path." },
            { correct: false, text: "Incorrect. Ingress target ports are numeric network ports, not volume mount paths." }
        ],
        glossary: [
            "volumeMounts: Container-level array that maps a declared volume into a container filesystem path.",
            "Azure Files: Managed SMB file share service used for persistent shared storage in Container Apps.",
            "Container Apps environment: The shared boundary where storage links and volumes are defined.",
            "KEDA scale rule: Autoscaling trigger definition, unrelated to filesystem mounts.",
            "Ingress target port: Numeric port the Container Apps ingress forwards traffic to."
        ],
        generalExplanation: [
            "A Container Apps volume must be referenced by the specific container through `volumeMounts` to make it accessible at the required mount path.",
            "Declaring the volume at the app template level alone does not expose it inside the container; the container must explicitly mount it.",
            "Reference: https://learn.microsoft.com/en-us/azure/container-apps/storage-mounts"
        ],
        realWorld: [
            "Mounting a shared Azure Files share so multiple replicas of an inference API read the same model artifacts.",
            "Separating persistent model storage from ephemeral container writable layers in production Container Apps."
        ]
    },
    {
        id: 3,
        title: "Enable pgvector extension in target PostgreSQL database",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A new Azure Database for PostgreSQL server has pgvector installed at the platform level, but a database returns `type \"vector\" does not exist` when a table is created with a vector column.\n\nWhich database-level action is required?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Create an HNSW index before creating the table.", correct: false },
            { letter: "B", text: "Run `CREATE TYPE vector AS TEXT;`.", correct: false },
            { letter: "C", text: "Run `CREATE EXTENSION vector;` in the target database, using an account with sufficient privileges.", correct: true },
            { letter: "D", text: "Set `shared_buffers` to 25% of RAM.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. An index cannot be created on a vector column until the pgvector type is available and the table exists." },
            { correct: false, text: "Incorrect. A user-defined text type would not provide pgvector distance operators or ANN index support." },
            { correct: true, text: "Correct. The pgvector extension must be enabled in the database before the vector data types and operators are available there." },
            { correct: false, text: "Incorrect. Memory tuning can affect performance but does not install or enable the vector extension in a database." }
        ],
        glossary: [
            "pgvector: PostgreSQL extension providing vector data types, distance operators, and ANN indexes.",
            "CREATE EXTENSION: SQL command that enables an extension in the current database.",
            "HNSW: Hierarchical Navigable Small World graph index used for approximate nearest-neighbor search.",
            "shared_buffers: PostgreSQL memory parameter controlling the buffer cache size.",
            "vector type: pgvector data type used to store fixed-dimension embeddings."
        ],
        generalExplanation: [
            "Enable the pgvector extension in each database that needs the vector types and operators by using `CREATE EXTENSION vector;`.",
            "Platform-level installation is not sufficient; the extension must be created per database with sufficient privileges.",
            "Reference: https://learn.microsoft.com/en-us/azure/postgresql/flexible-server/how-to-use-pgvector"
        ],
        realWorld: [
            "Provisioning new databases for a RAG service where embeddings must be stored and indexed with pgvector.",
            "Automating `CREATE EXTENSION vector;` in database migration scripts for multi-tenant PostgreSQL deployments."
        ]
    },
    {
        id: 4,
        title: "Key Vault secret rotation creates new versions",
        domain: "D3.2 | Secure, monitor, and troubleshoot Azure solutions",
        prompt: "A service rotates secret `PartnerToken` by writing a new value under the same secret name. The team wants Key Vault to retain version history so an older version can still be referenced for rollback.\n\nWhich operation best matches this design?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Create a new Key Vault resource for every token value.", correct: false },
            { letter: "B", text: "Call `set_secret(\"PartnerToken\", new_value)` using the existing secret name, creating a new version.", correct: true },
            { letter: "C", text: "Overwrite the value in application memory without updating Key Vault.", correct: false },
            { letter: "D", text: "Store the new token as a Key Vault tag on the old secret.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A separate vault per rotation is unnecessary and defeats normal secret versioning." },
            { correct: true, text: "Correct. Setting a new value for an existing secret name creates a new secret version while preserving version history according to Key Vault behavior and retention controls." },
            { correct: false, text: "Incorrect. This does not rotate the centrally managed secret and provides no Key Vault version history." },
            { correct: false, text: "Incorrect. Tags are metadata and are not secret-value versions." }
        ],
        glossary: [
            "Secret version: Immutable snapshot of a secret value identified by a version GUID.",
            "set_secret: Key Vault SDK operation that writes a new value and creates a new version.",
            "Key Vault: Azure service for centralized secret, key, and certificate management.",
            "Rollback: Referencing a prior secret version when a rotation causes issues.",
            "Tag: Key Vault metadata pair not used for secret value versioning."
        ],
        generalExplanation: [
            "Rotate a secret value under the same Key Vault secret name to create a new version while preserving prior versions for controlled rollback.",
            "Each `set_secret` call on an existing name produces a new version rather than overwriting prior versions.",
            "Reference: https://learn.microsoft.com/en-us/azure/key-vault/secrets/about-secrets"
        ],
        realWorld: [
            "Rotating partner API tokens on a schedule while keeping prior versions available for rollback.",
            "Auditing secret rotation history in Key Vault to satisfy compliance requirements."
        ]
    },
    {
        id: 5,
        title: "Publish multi-architecture image under single tag",
        domain: "D2.1 | Manage Azure Container Registry images and tasks",
        prompt: "A registry must publish one tag, `inference:2026.09`, that clients can pull from either `linux/amd64` or `linux/arm64` machines. The build produces a separate image for each architecture.\n\nWhich TWO actions are required to publish a multi-architecture image under the single tag?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Push the architecture-specific image manifests to the registry.", correct: true },
            { letter: "B", text: "Merge the two Dockerfiles into one text file before pushing either image.", correct: false },
            { letter: "C", text: "Store both root filesystems in one container layer and select the architecture with an environment variable at runtime.", correct: false },
            { letter: "D", text: "Configure two DNS records for the ACR login server, one per CPU architecture.", correct: false },
            { letter: "E", text: "Create and push a manifest list or OCI image index that references the amd64 and arm64 manifests.", correct: true }
        ],
        explanations: [
            { correct: true, text: "Correct. The individual architecture images must exist in the registry so the multi-architecture index can reference their manifests." },
            { correct: false, text: "Incorrect. A single Dockerfile is not required; multi-architecture publication is represented by a manifest list/index, not by concatenating build files." },
            { correct: false, text: "Incorrect. A multi-architecture image uses separate platform manifests; it does not combine incompatible root filesystems into one layer." },
            { correct: false, text: "Incorrect. Architecture selection is performed from the image manifest list by the container client, not through DNS." },
            { correct: true, text: "Correct. The manifest list or image index maps the single tag to the appropriate platform-specific manifests." }
        ],
        glossary: [
            "Manifest list: Registry object that references multiple platform-specific image manifests under one tag.",
            "OCI image index: Open Container Initiative equivalent of a manifest list.",
            "linux/amd64: Platform identifier for x86-64 Linux containers.",
            "linux/arm64: Platform identifier for ARM64 Linux containers.",
            "docker buildx: Build tooling commonly used to produce multi-architecture images and manifest lists."
        ],
        generalExplanation: [
            "Publish the platform-specific manifests and then publish a manifest list or OCI image index that references them. The container client selects the matching platform automatically.",
            "Both architecture-specific images must exist in the registry before the index is created.",
            "Reference: https://learn.microsoft.com/en-us/azure/container-registry/container-registry-image-formats"
        ],
        realWorld: [
            "Publishing one inference tag that runs on both x86-64 servers and ARM64 edge devices.",
            "Using `docker buildx imagetools create` in CI to assemble a manifest list in ACR."
        ]
    },
    {
        id: 6,
        title: "App Service container startup time limit",
        domain: "D2.4 | Configure Azure App Service for containers",
        prompt: "A Linux App Service custom container needs about 7 minutes to load a large model before it can answer HTTP requests. The container is healthy after initialization, but App Service gives up during startup at the default timeout and repeatedly restarts it.\n\nWhich app setting directly addresses this startup-time requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Set `WEBSITES_PORT` to 420 seconds.", correct: false },
            { letter: "B", text: "Increase the HTTP request timeout in the client application only.", correct: false },
            { letter: "C", text: "Set `SCM_DO_BUILD_DURING_DEPLOYMENT` to `420`.", correct: false },
            { letter: "D", text: "Increase `WEBSITES_CONTAINER_START_TIME_LIMIT` to a value that covers the expected initialization period.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. WEBSITES_PORT specifies a listening port in classic custom-container scenarios, not a startup duration." },
            { correct: false, text: "Incorrect. The platform is terminating the startup attempt before user traffic is served; changing a client timeout does not change the App Service startup limit." },
            { correct: false, text: "Incorrect. This setting relates to deployment build behavior and is not the runtime container startup timeout." },
            { correct: true, text: "Correct. This setting controls how long App Service waits for the Linux container to become ready during startup." }
        ],
        glossary: [
            "WEBSITES_CONTAINER_START_TIME_LIMIT: App setting controlling the maximum startup wait for Linux custom containers.",
            "WEBSITES_PORT: App setting specifying the port the custom container listens on.",
            "App Service: Azure PaaS hosting for web apps and custom containers.",
            "Warm-up: Period during which the container initializes before serving traffic.",
            "Startup probe: Platform check that determines whether a container is ready."
        ],
        generalExplanation: [
            "Increase `WEBSITES_CONTAINER_START_TIME_LIMIT` when a Linux App Service container legitimately needs longer than the default startup window to become ready.",
            "Client timeouts and build settings do not change the platform's startup wait.",
            "Reference: https://learn.microsoft.com/en-us/azure/app-service/configure-custom-container"
        ],
        realWorld: [
            "Hosting large model inference containers that require several minutes to load weights before accepting traffic.",
            "Tuning startup limits for GPU-backed or memory-heavy containers on App Service."
        ]
    },
    {
        id: 7,
        title: "Redis HNSW index recall tuning with EF_CONSTRUCTION",
        domain: "D3.1 | Develop AI solutions using Azure data management services",
        prompt: "A team is creating a new Redis HNSW vector index. Benchmarking shows that the graph built with the current settings has lower recall than required. The team can accept a slower, more expensive index build and does not want to change the query-time `EF_RUNTIME` setting.\n\nWhich index-construction parameter should it increase?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Increase the key TTL used for indexed documents.", correct: false },
            { letter: "B", text: "Decrease the vector field `DIM` while continuing to store the same embeddings.", correct: false },
            { letter: "C", text: "Increase `EF_CONSTRUCTION`.", correct: true },
            { letter: "D", text: "Decrease `M` to zero so the graph stores no neighbor links.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Expiration controls data lifetime and does not improve HNSW graph construction quality." },
            { correct: false, text: "Incorrect. The configured dimensions must match the stored/query vectors; changing DIM is not a graph-quality tuning mechanism." },
            { correct: true, text: "Correct. A larger EF_CONSTRUCTION considers more candidate neighbors while building the HNSW graph, which can improve index quality/recall at the cost of more indexing work." },
            { correct: false, text: "Incorrect. HNSW depends on graph connections; removing them would not improve index quality." }
        ],
        glossary: [
            "EF_CONSTRUCTION: HNSW index-build parameter controlling candidate neighbor exploration during graph construction.",
            "EF_RUNTIME: HNSW query-time parameter controlling candidate exploration during search.",
            "M: HNSW parameter controlling the maximum number of neighbor links per node.",
            "Recall: Fraction of true nearest neighbors returned by an approximate search.",
            "RediSearch: Redis module providing vector search and secondary indexes."
        ],
        generalExplanation: [
            "`EF_CONSTRUCTION` is an HNSW index-build parameter. Increasing it can improve graph quality and recall, with higher build time and resource cost; `EF_RUNTIME` is the separate query-time trade-off.",
            "Changing query-time parameters affects latency per query, while EF_CONSTRUCTION affects how the graph itself is built.",
            "Reference: https://learn.microsoft.com/en-us/azure/redis/overview-vector-similarity"
        ],
        realWorld: [
            "Improving recall of a Redis vector index during an offline rebuild window without degrading query latency.",
            "Tuning EF_CONSTRUCTION for semantic search indexes where quality matters more than build time."
        ]
    },
    {
        id: 8,
        title: "Event Grid consumer idempotency and ordering",
        domain: "D1.2 | Consume and process Event Grid events",
        prompt: "An Event Grid consumer updates a projection in a database. During failover testing, events can arrive more than once and can arrive out of order. The business requires a correct final projection.\n\nWhich consumer design is most defensible?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use the event ID as a timestamp and sort lexicographically.", correct: false },
            { letter: "B", text: "Disable retries so duplicates cannot occur.", correct: false },
            { letter: "C", text: "Assume Event Grid preserves global event order and process every delivery exactly once.", correct: false },
            { letter: "D", text: "Make event handling idempotent and use application-level version/sequence information where ordering matters.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. An event identifier is not automatically a business ordering sequence." },
            { correct: false, text: "Incorrect. Disabling retries sacrifices reliability and still does not establish an ordering guarantee." },
            { correct: false, text: "Incorrect. Relying on global ordered exactly-once delivery creates correctness risk during retries and distributed delivery." },
            { correct: true, text: "Correct. Event Grid delivery should not be treated as an exactly-once ordered stream; the consumer should tolerate duplicates and explicitly handle ordering requirements." }
        ],
        glossary: [
            "Idempotency: Property where repeated processing of the same event yields the same final state.",
            "At-least-once delivery: Messaging guarantee where events may be delivered more than once.",
            "Event Grid: Azure event routing service supporting pub/sub delivery patterns.",
            "Sequence number: Application-level counter used to enforce ordering where needed.",
            "Projection: Read-model state updated from event streams."
        ],
        generalExplanation: [
            "Build Event Grid consumers to tolerate duplicate delivery, and include business sequence/version information when the final state depends on event order.",
            "Idempotency and explicit sequencing are the defensible patterns for at-least-once, potentially out-of-order delivery.",
            "Reference: https://learn.microsoft.com/en-us/azure/event-grid/delivery-and-retry"
        ],
        realWorld: [
            "Building idempotent event handlers that update database projections safely under retries.",
            "Using versioned events to reconcile out-of-order delivery during region failover tests."
        ]
    },
    {
        id: 9,
        title: "AKS GPU node pool scheduling with nodeSelector and toleration",
        domain: "D2.3 | Deploy and operate AKS workloads",
        prompt: "An AKS node pool is labeled `workload=gpu` and tainted `sku=gpu:NoSchedule`. Only the embedding Deployment should run on these nodes, and its Pods must be allowed to schedule despite the taint.\n\nWhich TWO Pod-spec configurations are needed?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Set `imagePullPolicy: Never`.", correct: false },
            { letter: "B", text: "Add a node selector or node affinity matching `workload=gpu`.", correct: true },
            { letter: "C", text: "Set `restartPolicy: Never` on the Deployment.", correct: false },
            { letter: "D", text: "Add a toleration matching the `sku=gpu:NoSchedule` taint.", correct: true },
            { letter: "E", text: "Add a Service selector matching `sku=gpu`.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Image pull policy does not affect Kubernetes taints, tolerations, or node placement." },
            { correct: true, text: "Correct. A selector or required node affinity constrains the Pods to the GPU-labeled nodes." },
            { correct: false, text: "Incorrect. Deployment Pods use the appropriate restart behavior for long-running workloads; restart policy does not solve node selection or taint admission." },
            { correct: true, text: "Correct. The toleration allows these Pods to be scheduled onto nodes carrying the NoSchedule taint." },
            { correct: false, text: "Incorrect. A Service selector controls which Pods receive Service traffic; it does not select nodes for scheduling." }
        ],
        glossary: [
            "Taint: Node property that repels Pods unless they tolerate it.",
            "Toleration: Pod property allowing scheduling onto a tainted node.",
            "nodeSelector: Pod spec field that constrains scheduling to nodes with matching labels.",
            "NoSchedule: Taint effect that prevents scheduling without a matching toleration.",
            "Node affinity: More expressive Pod scheduling constraint based on node labels."
        ],
        generalExplanation: [
            "Use node selection to target the intended pool and a matching toleration to permit scheduling onto the tainted nodes.",
            "Node affinity or nodeSelector handles placement; tolerations handle taint admission.",
            "Reference: https://learn.microsoft.com/en-us/azure/aks/node-pools"
        ],
        realWorld: [
            "Isolating GPU workloads on dedicated AKS node pools so only embedding Pods consume expensive GPU nodes.",
            "Applying taints and tolerations to prevent general workloads from scheduling on specialized hardware."
        ]
    },
    {
        id: 10,
        title: "pgvector halfvec for 3072-dimension HNSW index",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A PostgreSQL table must store 3,072-dimensional embeddings and support a direct HNSW index. The team can accept half-precision storage and a modest accuracy trade-off to reduce the working set. The installed pgvector version supports `halfvec`.\n\nWhich representation best fits the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Store the embeddings as `halfvec(3072)` and build the HNSW index with the matching halfvec operator class.", correct: true },
            { letter: "B", text: "Store the embeddings as `vector(3072)` and assume the direct HNSW vector dimension limit does not apply.", correct: false },
            { letter: "C", text: "Split every embedding into two unrelated rows and order by the first half only.", correct: false },
            { letter: "D", text: "Store the embeddings as `text` and use a B-tree index.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. halfvec supports higher indexed dimensions than the vector type and reduces the working set by using half precision." },
            { correct: false, text: "Incorrect. Direct HNSW indexing of the vector type has a lower dimension limit than 3,072." },
            { correct: false, text: "Incorrect. Ranking only part of the embedding changes the similarity problem and does not preserve the intended 3,072-dimensional search." },
            { correct: false, text: "Incorrect. Text storage and a B-tree do not provide pgvector nearest-neighbor search semantics." }
        ],
        glossary: [
            "halfvec: pgvector type storing embeddings in half precision (2 bytes per element).",
            "HNSW: Graph-based approximate nearest-neighbor index.",
            "Dimension limit: Maximum vector length supported by a given index type.",
            "Operator class: Index operator class matching the vector data type for search.",
            "Working set: Memory footprint of the index and vectors actively used."
        ],
        generalExplanation: [
            "Where the installed pgvector version supports it, `halfvec` can provide a smaller working set and support HNSW indexing for a 3,072-dimensional embedding with a precision trade-off.",
            "Direct HNSW indexing of the full-precision `vector` type is limited to a lower dimension than 3,072.",
            "Reference: https://learn.microsoft.com/en-us/azure/postgresql/flexible-server/how-to-use-pgvector"
        ],
        realWorld: [
            "Indexing 3,072-dimension embeddings from large models while fitting the index in available PostgreSQL memory.",
            "Trading float32 precision for half precision to reduce RAM usage in vector search."
        ]
    },
    {
        id: 11,
        title: "Redis UNLINK for asynchronous deletion of large values",
        domain: "D3.1 | Develop AI solutions using Azure data management services",
        prompt: "A Redis cache contains a 500-MB generated artifact value. When the artifact is invalidated, deleting it synchronously causes noticeable latency on the request that performs the deletion. The application does not need the memory to be reclaimed before the delete command returns.\n\nWhich Redis command is the better fit?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use `PERSIST` before deleting the key.", correct: false },
            { letter: "B", text: "Use `UNLINK` so key removal is detached and the memory can be reclaimed asynchronously.", correct: true },
            { letter: "C", text: "Use `SCAN` until the key expires naturally.", correct: false },
            { letter: "D", text: "Use `GETDEL` so the entire 500-MB value is returned to the application before deletion.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. PERSIST removes expiration and would keep the key indefinitely rather than reduce deletion latency." },
            { correct: true, text: "Correct. UNLINK removes the key from the keyspace and performs the potentially expensive memory reclamation asynchronously." },
            { correct: false, text: "Incorrect. SCAN discovers keys but does not invalidate this known key and waiting for expiry violates the explicit invalidation requirement." },
            { correct: false, text: "Incorrect. Returning a large value adds transfer and allocation work that is unnecessary for pure invalidation." }
        ],
        glossary: [
            "UNLINK: Redis command that removes a key and reclaims memory asynchronously.",
            "DEL: Redis command that removes a key and reclaims memory synchronously.",
            "PERSIST: Redis command that removes a key's expiration.",
            "GETDEL: Redis command that returns and deletes a key atomically.",
            "Keyspace: The set of keys currently stored in a Redis instance."
        ],
        generalExplanation: [
            "Use `UNLINK` for very large keys when deletion should return quickly and asynchronous memory reclamation is acceptable.",
            "Synchronous DEL can block the Redis server while freeing large allocations.",
            "Reference: https://learn.microsoft.com/en-us/azure/redis/overview"
        ],
        realWorld: [
            "Invalidating multi-hundred-megabyte cached model artifacts without introducing request latency spikes.",
            "Using UNLINK in a cache invalidation path where non-blocking deletion is acceptable."
        ]
    },
    {
        id: 12,
        title: "Async Python Functions for I/O-bound HTTP calls",
        domain: "D1.1 | Configure HTTP and Functions triggers",
        prompt: "An HTTP-triggered Python Function spends most of its time awaiting several independent HTTP calls. The code currently uses the synchronous `requests` library inside the function, limiting useful concurrency within the Python worker.\n\nWhich implementation change is most appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Increase HNSW `EF_RUNTIME`.", correct: false },
            { letter: "B", text: "Wrap synchronous `requests.get()` calls in an `async def` without changing the HTTP client.", correct: false },
            { letter: "C", text: "Set the Service Bus receive mode to ReceiveAndDelete.", correct: false },
            { letter: "D", text: "Implement the Function as `async def` and use a nonblocking async HTTP client for the awaited I/O.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Vector search tuning is unrelated to Python Functions I/O concurrency." },
            { correct: false, text: "Incorrect. Blocking calls still block the event loop even if the surrounding function is declared async." },
            { correct: false, text: "Incorrect. The function is HTTP-triggered, so Service Bus settlement mode does not address its HTTP-client bottleneck." },
            { correct: true, text: "Correct. For I/O-bound work, async code can let the Python worker make progress on other work while awaiting network operations, provided the libraries used are actually asynchronous." }
        ],
        glossary: [
            "async def: Python syntax for defining coroutine functions.",
            "Event loop: Single-threaded loop coordinating asynchronous tasks in asyncio.",
            "aiohttp: Common async HTTP client library for Python.",
            "I/O-bound: Workload dominated by waiting for external operations.",
            "Python worker: The language worker process executing Python Functions code."
        ],
        generalExplanation: [
            "Use true asynchronous I/O for an I/O-bound Python Function; declaring async alone is insufficient if the underlying client operations still block.",
            "Replacing `requests` with an async client allows the event loop to make progress during network waits.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-http-webhook-trigger"
        ],
        realWorld: [
            "Fan-out HTTP calls from a Python Function to multiple downstream APIs concurrently using an async client.",
            "Reducing HTTP-triggered Function latency by avoiding blocking synchronous I/O in the event loop."
        ]
    },
    {
        id: 13,
        title: "Python v2 Function route parameters via req.route_params",
        domain: "D1.1 | Configure HTTP and Functions triggers",
        prompt: "A Python v2 Azure Functions API exposes `GET /api/models/{model_id}` by using: `@app.route(route=\"models/{model_id}\", methods=[\"GET\"])` The function must read `model_id` from the URL path, not from the query string or request body.\n\nWhich implementation is correct?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Read `model_id = req.params.get(\"model_id\")`.", correct: false },
            { letter: "B", text: "Add `model_id` as a second required function argument next to `req` and let the runtime populate it automatically.", correct: false },
            { letter: "C", text: "Read `model_id = req.route_params.get(\"model_id\")` from the `HttpRequest` object.", correct: true },
            { letter: "D", text: "Read `model_id = req.get_json()[\"model_id\"]`.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. `req.params` contains query-string parameters, not values captured from the route path." },
            { correct: false, text: "Incorrect. In the Python v2 model, route parameters should be read from `req.route_params` rather than added as extra function arguments." },
            { correct: true, text: "Correct. In the Python v2 programming model, values captured by an HTTP route template are available through `HttpRequest.route_params`." },
            { correct: false, text: "Incorrect. The request body is independent of the `{model_id}` route segment and a GET request does not need to carry that value in JSON." }
        ],
        glossary: [
            "req.route_params: HttpRequest dictionary containing parameters captured from the route template.",
            "req.params: HttpRequest dictionary containing query-string parameters.",
            "Python v2 model: Azure Functions programming model using decorators on a FunctionApp instance.",
            "Route template: URL pattern with placeholders such as `{model_id}`.",
            "HttpRequest: Python Functions object representing an incoming HTTP request."
        ],
        generalExplanation: [
            "Define the route placeholder in the decorator and read its captured value from `req.route_params` in the Python v2 Function.",
            "Query parameters belong in `req.params`, while route parameters belong in `req.route_params`.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-http-webhook-trigger"
        ],
        realWorld: [
            "Implementing REST endpoints in Python v2 Functions that read path parameters like resource IDs.",
            "Avoiding bugs where route parameters are mistakenly read from query strings or JSON bodies."
        ]
    },
    {
        id: 14,
        title: "Nested OpenTelemetry spans with start_as_current_span",
        domain: "D3.2 | Secure, monitor, and troubleshoot Azure solutions",
        prompt: "A Python OpenTelemetry operation creates a parent span for one request and then performs a nested embedding call. The developer wants the embedding span to become a child of the request span automatically and wants both spans to end when their `with` blocks exit.\n\nWhich pattern is most appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use nested `with tracer.start_as_current_span(...)` blocks: `with tracer.start_as_current_span(\"request\"):` ` with tracer.start_as_current_span(\"embed\"):` ` ...`", correct: true },
            { letter: "B", text: "Create both spans with `tracer.start_span()` and never attach either span to the current context.", correct: false },
            { letter: "C", text: "Reuse the same span ID for the request and embedding operation.", correct: false },
            { letter: "D", text: "Create the embedding span in a second `TracerProvider` so it cannot see the request context.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. `start_as_current_span` makes the parent current inside its block; the nested span therefore uses it as parent, and the context managers end/restore spans automatically." },
            { correct: false, text: "Incorrect. `start_span()` can create spans without making them current, so automatic nesting through the current context is not established by this pattern." },
            { correct: false, text: "Incorrect. Parent and child spans require distinct span IDs; reusing an ID breaks trace semantics." },
            { correct: false, text: "Incorrect. An unrelated provider/context does not create the desired automatic parent-child relationship." }
        ],
        glossary: [
            "Span: OpenTelemetry unit of work with start/end time and attributes.",
            "start_as_current_span: Context manager that creates a span and sets it as current.",
            "TracerProvider: OpenTelemetry object that produces tracers and configures exporters.",
            "Span ID: Unique identifier for a span within a trace.",
            "Context: OpenTelemetry propagation state including the current span."
        ],
        generalExplanation: [
            "Use `start_as_current_span` when ordinary nested work should inherit the current span as its parent. Nested context-manager blocks establish the parent-child relationship and close spans as each block exits.",
            "Manually created spans with `start_span()` do not automatically become children unless attached to the current context.",
            "Reference: https://opentelemetry.io/docs/languages/python/instrumentation/"
        ],
        realWorld: [
            "Structuring request handlers so embedding calls appear as child spans in distributed traces.",
            "Using context managers to guarantee spans end even when exceptions occur."
        ]
    },
    {
        id: 15,
        title: "OpenTelemetry PRODUCER and CONSUMER span kinds for messaging",
        domain: "D3.2 | Secure, monitor, and troubleshoot Azure solutions",
        prompt: "A custom OpenTelemetry messaging wrapper creates one span when publishing a Service Bus message and another span when a worker consumes it. The team wants the span kinds to reflect messaging semantics rather than ordinary local work.\n\nWhich pairing is most appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use `SpanKind.PRODUCER` for the send operation and `SpanKind.CONSUMER` for the receive/process operation.", correct: true },
            { letter: "B", text: "Use `SpanKind.SERVER` for the send operation and `SpanKind.CLIENT` for the consumer.", correct: false },
            { letter: "C", text: "Use `SpanKind.INTERNAL` for both because messages cross a network.", correct: false },
            { letter: "D", text: "Use no span kind and encode `producer` in the trace ID.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Producer and Consumer are the OpenTelemetry span kinds intended to describe the two sides of messaging operations." },
            { correct: false, text: "Incorrect. Client/Server are primarily request/response RPC semantics and invert the intended messaging roles here." },
            { correct: false, text: "Incorrect. INTERNAL describes work inside a process; using messaging-specific kinds makes the operation semantics clearer." },
            { correct: false, text: "Incorrect. Trace IDs identify traces and should not encode operation roles." }
        ],
        glossary: [
            "SpanKind: OpenTelemetry attribute describing the role of a span in a trace.",
            "PRODUCER: Span kind for sending messages to a broker.",
            "CONSUMER: Span kind for receiving and processing messages from a broker.",
            "Service Bus: Azure messaging service for queues and topics.",
            "Trace ID: Identifier shared by all spans in a distributed trace."
        ],
        generalExplanation: [
            "Use messaging semantic span kinds: PRODUCER when publishing and CONSUMER when receiving/processing a message.",
            "These kinds reflect broker-based messaging semantics better than generic CLIENT/SERVER or INTERNAL kinds.",
            "Reference: https://opentelemetry.io/docs/specs/semconv/messaging/"
        ],
        realWorld: [
            "Instrumenting Service Bus publishers and consumers so traces clearly show messaging roles.",
            "Improving observability dashboards by classifying spans by semantic kind."
        ]
    },
    {
        id: 16,
        title: "Redis HASH vector field binary FLOAT32 encoding",
        domain: "D3.1 | Develop AI solutions using Azure data management services",
        prompt: "A Redis Search index is defined `ON HASH` with a vector field `embedding` of type `FLOAT32` and `DIM 384`. A Python application uses NumPy and redis-py.\n\nWhich TWO representations are appropriate when storing a vector in the hash and supplying a query vector parameter?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Base64-encode the FLOAT32 bytes and send the base64 text directly as the vector parameter without decoding it.", correct: false },
            { letter: "B", text: "Serialize the vector as a comma-separated UTF-8 string such as `\"0.1,0.2,...\"`.", correct: false },
            { letter: "C", text: "Store the vector as a Python list of 384 floats directly in the HASH field.", correct: false },
            { letter: "D", text: "Supply the query embedding as the same FLOAT32 byte representation in the `PARAMS` value used by the vector query.", correct: true },
            { letter: "E", text: "Convert the NumPy vector to `np.float32` and pass `vector.tobytes()` for the hash field.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Base64 text changes the byte representation and is not interpreted as the configured FLOAT32 vector unless the application decodes it first." },
            { correct: false, text: "Incorrect. A text representation does not match the binary FLOAT32 layout expected by the HASH vector field." },
            { correct: false, text: "Incorrect. List/array representations are appropriate for JSON vector storage, not a HASH vector field that expects the encoded binary vector." },
            { correct: true, text: "Correct. The query parameter for a HASH-based FLOAT32 vector search should use the matching binary representation and dimensionality." },
            { correct: true, text: "Correct. For HASH-based Redis vector fields, the vector is stored as its binary representation matching the configured element type." }
        ],
        glossary: [
            "FLOAT32: 32-bit floating point vector element type in RediSearch.",
            "tobytes(): NumPy method producing the raw binary representation of an array.",
            "ON HASH: Redis Search index definition storing fields in Redis hashes.",
            "PARAMS: Redis vector query argument carrying the query vector bytes.",
            "DIM: Vector dimensionality configured in the Redis vector field."
        ],
        generalExplanation: [
            "For Redis Search vector fields stored in HASHes, encode both stored and query vectors as binary data matching the declared vector type and dimensions, such as NumPy FLOAT32 `.tobytes()`.",
            "Textual or base64 representations are not interpreted as raw FLOAT32 bytes by the HASH vector field.",
            "Reference: https://learn.microsoft.com/en-us/azure/redis/how-to-vector-search"
        ],
        realWorld: [
            "Storing 384-dimension embeddings as binary FLOAT32 bytes in Redis hashes for fast similarity search.",
            "Passing query embeddings as FLOAT32 bytes in PARAMS to match the index field type."
        ]
    },
    {
        id: 17,
        title: "ACR repository attributes to prevent deletion while allowing updates",
        domain: "D2.1 | Manage Azure Container Registry images and tasks",
        prompt: "A production image `api:2026.09` in Azure Container Registry must remain pullable and its tag may be updated if an emergency rebuild is approved. However, operators must not be able to delete that image accidentally.\n\nWhich repository attribute configuration best matches the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Set `--read-enabled false --write-enabled true` for the image.", correct: false },
            { letter: "B", text: "Set `--list-enabled false --delete-enabled true` for the image.", correct: false },
            { letter: "C", text: "Set `--write-enabled false --delete-enabled true` for the image.", correct: false },
            { letter: "D", text: "Set `--delete-enabled false --write-enabled true` for the image.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Disabling reads would prevent clients from pulling the production image, which violates the requirement." },
            { correct: false, text: "Incorrect. Hiding the image from list operations does not protect it from deletion." },
            { correct: false, text: "Incorrect. Setting `writeEnabled=false` blocks image updates and also prevents deletion. It therefore fails the requirement to allow an approved emergency update." },
            { correct: true, text: "Correct. This keeps the image writable/updatable while preventing deletion through the ACR repository attributes." }
        ],
        glossary: [
            "ACR: Azure Container Registry, a managed OCI registry service.",
            "deleteEnabled: ACR attribute controlling whether an image can be deleted.",
            "writeEnabled: ACR attribute controlling whether an image tag can be updated.",
            "Repository attribute: Registry metadata applied to an image or repository.",
            "Image tag: Human-readable reference to a specific image manifest."
        ],
        generalExplanation: [
            "Use ACR repository/image attributes to separate deletion protection from update behavior. `deleteEnabled=false` prevents deletion while `writeEnabled=true` still permits approved updates.",
            "Disabling write also prevents deletion, so it does not meet the emergency-update requirement.",
            "Reference: https://learn.microsoft.com/en-us/azure/container-registry/container-registry-roles"
        ],
        realWorld: [
            "Protecting production image tags from accidental deletion while allowing approved emergency rebuilds.",
            "Applying ACR attributes to critical repositories as part of change management."
        ]
    },
    {
        id: 18,
        title: "Event Grid output batching for webhook destinations",
        domain: "D1.2 | Consume and process Event Grid events",
        prompt: "A high-throughput Event Grid subscription delivers to an HTTPS webhook. The endpoint is most efficient when it receives arrays of events rather than one HTTP request per event. The publisher behavior must not change.\n\nWhich Event Grid feature should be configured?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Enable output batching on the event subscription for the webhook destination.", correct: true },
            { letter: "B", text: "Replace the webhook with a DNS CNAME that contains `batch`.", correct: false },
            { letter: "C", text: "Increase the ACR Task batch size.", correct: false },
            { letter: "D", text: "Enable Service Bus sessions on the Event Grid topic.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Event Grid can batch events for webhook delivery at the subscription level, reducing HTTP request overhead without requiring the publisher to send differently." },
            { correct: false, text: "Incorrect. DNS naming does not alter Event Grid delivery batching behavior." },
            { correct: false, text: "Incorrect. Container build batching is unrelated to Event Grid delivery." },
            { correct: false, text: "Incorrect. Service Bus sessions are not an Event Grid webhook batching mechanism." }
        ],
        glossary: [
            "Output batching: Event Grid feature delivering multiple events per HTTP request to a webhook.",
            "Event subscription: Event Grid resource defining event filtering and delivery destination.",
            "Webhook: HTTPS endpoint receiving Event Grid deliveries.",
            "Event Grid: Azure event routing service for pub/sub delivery.",
            "Max events per batch: Subscription setting controlling batch size."
        ],
        generalExplanation: [
            "Configure Event Grid output batching on the webhook event subscription when subscriber HTTP efficiency benefits from receiving multiple events per delivery.",
            "Output batching reduces HTTP request overhead without changing publisher behavior.",
            "Reference: https://learn.microsoft.com/en-us/azure/event-grid/delivery-and-retry"
        ],
        realWorld: [
            "Reducing webhook HTTP request overhead for high-throughput Event Grid subscribers.",
            "Improving subscriber efficiency by enabling Event Grid output batching."
        ]
    },
    {
        id: 19,
        title: "Redis SET KEEPTTL to preserve expiration deadline",
        domain: "D3.1 | Develop AI solutions using Azure data management services",
        prompt: "A cached Redis value still has 12 minutes remaining on its TTL. The application has recomputed the payload and must replace the value while preserving the key's existing expiration deadline exactly; it must not remove or reset the TTL.\n\nWhich Redis command pattern best matches the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use `SET cache:item new_value KEEPTTL`.", correct: true },
            { letter: "B", text: "Use plain `SET cache:item new_value`.", correct: false },
            { letter: "C", text: "Run `PERSIST cache:item` and then `SET cache:item new_value`.", correct: false },
            { letter: "D", text: "Use `SET cache:item new_value EX 900`.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. The KEEPTTL option replaces the value while preserving the key's existing time to live." },
            { correct: false, text: "Incorrect. A normal SET replaces the value and discards the existing TTL unless an expiration-preserving option is used." },
            { correct: false, text: "Incorrect. PERSIST removes the expiration, which violates the requirement to retain the existing TTL." },
            { correct: false, text: "Incorrect. EX establishes a new 15-minute expiration and therefore resets the existing deadline instead of preserving it exactly." }
        ],
        glossary: [
            "KEEPTTL: Redis SET option that preserves the key's existing expiration.",
            "TTL: Time to live, the remaining lifetime of a Redis key.",
            "PERSIST: Redis command removing a key's expiration.",
            "EX: Redis SET option setting expiration in seconds.",
            "Cache invalidation: Process of removing or refreshing cached values."
        ],
        generalExplanation: [
            "Use SET with KEEPTTL when refreshing a cached value must not change the key's existing expiration deadline.",
            "Plain SET discards TTL, and EX resets it to a new value.",
            "Reference: https://learn.microsoft.com/en-us/azure/redis/overview"
        ],
        realWorld: [
            "Refreshing cached payloads while preserving the original expiration deadline.",
            "Preventing unintended cache retention changes during value refreshes."
        ]
    },
    {
        id: 20,
        title: "Cosmos DB indexed computed property for normalized queries",
        domain: "D3.1 | Develop AI solutions using Azure data management services",
        prompt: "A Cosmos DB query repeatedly filters with `UPPER(c.sku) = @sku`. Query metrics show a costly scan because the function result is not being served efficiently by the existing scalar index. The application can change the container schema and indexing configuration.\n\nWhich design best improves this access pattern without requiring callers to scan every item?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Increase the Session consistency token size.", correct: false },
            { letter: "B", text: "Enable all-versions-and-deletes change feed mode.", correct: false },
            { letter: "C", text: "Create an indexed computed property that stores the normalized expression and query that property.", correct: true },
            { letter: "D", text: "Move the embedding vector to a Redis cache.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Session tokens relate to consistency and do not optimize an expression-based predicate." },
            { correct: false, text: "Incorrect. Change feed captures mutations and does not make a scalar expression in a filter indexable." },
            { correct: true, text: "Correct. Computed properties can materialize an expression for indexing, allowing a query to target the normalized value rather than calculating it across all items at query time." },
            { correct: false, text: "Incorrect. A vector cache does not address the scalar Cosmos DB filter and would add another data-management concern." }
        ],
        glossary: [
            "Computed property: Cosmos DB property derived from an expression and indexable.",
            "Indexing policy: Cosmos DB configuration defining which paths are indexed.",
            "UPPER: SQL function converting text to uppercase.",
            "Scan: Query execution that inspects many items without efficient index use.",
            "RU: Request unit, Cosmos DB's measure of request cost."
        ],
        generalExplanation: [
            "When a repeated expression prevents efficient index use, an indexed computed property can persist the normalized expression and make the query index-friendly.",
            "Computed properties materialize the expression so the query can target an indexed scalar path.",
            "Reference: https://learn.microsoft.com/en-us/azure/cosmos-db/nosql/query/computed-properties"
        ],
        realWorld: [
            "Normalizing SKU values at write time so lookups by uppercase SKU are index-friendly.",
            "Reducing RU consumption for frequently executed filter queries in Cosmos DB."
        ]
    },
    {
        id: 21,
        title: "KQL make-series for evenly spaced time series",
        domain: "D3.2 | Secure, monitor, and troubleshoot Azure solutions",
        prompt: "Operations needs a regular 5-minute request-count time series for the last two hours, including bins with zero requests so downstream anomaly logic receives evenly spaced points.\n\nWhich KQL operator is designed to create that regular series directly?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use `distinct TimeGenerated`.", correct: false },
            { letter: "B", text: "Use `mv-expand TimeGenerated`.", correct: false },
            { letter: "C", text: "Use `top 5 by TimeGenerated`.", correct: false },
            { letter: "D", text: "Use `make-series` with a 5-minute step and a default value for empty bins.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. distinct keeps observed timestamps and does not generate missing intervals." },
            { correct: false, text: "Incorrect. mv-expand unnests dynamic arrays; it does not construct a time series from event rows." },
            { correct: false, text: "Incorrect. top selects rows by sort order and does not create regular time bins." },
            { correct: true, text: "Correct. make-series builds a regularly spaced dynamic time series and can represent empty intervals with a default value." }
        ],
        glossary: [
            "make-series: KQL operator creating regularly spaced time series arrays.",
            "KQL: Kusto Query Language used by Azure Monitor and Application Insights.",
            "Time bin: Fixed interval grouping of events by timestamp.",
            "Default value: Value assigned to empty bins in make-series.",
            "Anomaly detection: Analytical process identifying unusual deviations in series."
        ],
        generalExplanation: [
            "Use `make-series` when downstream analysis needs an evenly spaced time series including empty intervals, rather than only bins that have source rows.",
            "Setting a default value ensures empty bins are represented in the output series.",
            "Reference: https://learn.microsoft.com/en-us/azure/data-explorer/kusto/query/make-series-operator"
        ],
        realWorld: [
            "Preparing evenly spaced request-count series for anomaly detection dashboards.",
            "Filling empty 5-minute bins so anomaly models receive regular inputs."
        ]
    },
    {
        id: 22,
        title: "Container Apps persistent shared Azure Files storage",
        domain: "D2.2 | Configure Azure Container Apps storage and volumes",
        prompt: "An Azure Container App writes generated model artifacts to `/models`. The files must survive replica replacement and be visible to other replicas of the same app. Local ephemeral storage is not acceptable.\n\nWhich storage design best satisfies the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Write the files to the container writable layer and set `minReplicas` to 2.", correct: false },
            { letter: "B", text: "Store the files under `/tmp` and enable sticky sessions.", correct: false },
            { letter: "C", text: "Link an Azure Files share to the Container Apps environment and mount it into the app with a `volumes` entry and matching `volumeMounts` entry.", correct: true },
            { letter: "D", text: "Use an `emptyDir` volume with no size limit.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. The container writable layer is ephemeral and is not shared across replicas." },
            { correct: false, text: "Incorrect. Sticky sessions affect request routing and do not make local container storage durable or shared." },
            { correct: true, text: "Correct. Azure Files provides persistent shared storage; the environment storage link plus app volume and container mount expose it at the desired path." },
            { correct: false, text: "Incorrect. An emptyDir-style volume is tied to replica lifetime and does not provide durable shared storage across replacement replicas." }
        ],
        glossary: [
            "Azure Files: Managed SMB file share service for persistent shared storage.",
            "volumeMounts: Container-level configuration mapping a volume to a filesystem path.",
            "emptyDir: Kubernetes volume tied to Pod lifetime.",
            "Container Apps environment: Shared boundary where storage links are defined.",
            "Replica: Individual instance of a Container App revision."
        ],
        generalExplanation: [
            "For persistent shared files in Container Apps, configure an Azure Files storage link and mount the corresponding volume into the container.",
            "Local ephemeral storage does not survive replica replacement or share data across replicas.",
            "Reference: https://learn.microsoft.com/en-us/azure/container-apps/storage-mounts"
        ],
        realWorld: [
            "Sharing generated model artifacts across multiple inference replicas in Container Apps.",
            "Persisting generated files beyond replica lifetime using Azure Files."
        ]
    },
    {
        id: 23,
        title: "PostgreSQL max_parallel_maintenance_workers for HNSW index build",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "An offline maintenance window is used to build a large HNSW index. CPU capacity is available, and the team wants PostgreSQL to use more parallel workers for the index build rather than changing query-time parallelism.\n\nWhich server parameter is most directly relevant?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`max_parallel_maintenance_workers`", correct: true },
            { letter: "B", text: "`default_transaction_read_only`", correct: false },
            { letter: "C", text: "`max_parallel_workers_per_gather`", correct: false },
            { letter: "D", text: "`statement_timeout`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. This parameter limits parallel workers for maintenance operations such as eligible index builds." },
            { correct: false, text: "Incorrect. This controls whether transactions default to read-only and does not tune index-build parallelism." },
            { correct: false, text: "Incorrect. This parameter primarily limits parallel workers used by query plan Gather/Gather Merge nodes, not maintenance-operation workers." },
            { correct: false, text: "Incorrect. A statement timeout limits execution duration and does not increase parallelism." }
        ],
        glossary: [
            "max_parallel_maintenance_workers: PostgreSQL parameter limiting parallel workers for maintenance operations.",
            "HNSW: Graph-based approximate nearest-neighbor index.",
            "max_parallel_workers_per_gather: PostgreSQL parameter limiting parallel workers per query plan gather node.",
            "VACUUM: PostgreSQL maintenance operation reclaiming dead tuples.",
            "REINDEX: PostgreSQL command rebuilding an index."
        ],
        generalExplanation: [
            "Use `max_parallel_maintenance_workers` when tuning parallelism for maintenance operations such as an HNSW index build.",
            "Query-time parallelism is controlled separately by `max_parallel_workers_per_gather`.",
            "Reference: https://learn.microsoft.com/en-us/azure/postgresql/flexible-server/concepts-server-parameters"
        ],
        realWorld: [
            "Accelerating large HNSW index builds during offline maintenance windows using parallel workers.",
            "Separating maintenance parallelism from query parallelism in PostgreSQL tuning."
        ]
    },
    {
        id: 24,
        title: "AKS HPA scale-down stabilization window to reduce flapping",
        domain: "D2.3 | Deploy and operate AKS workloads",
        prompt: "An AKS HPA scales a stateless API down too aggressively after brief traffic dips, causing repeated scale-down and scale-up cycles. The metrics and resource requests are correct. The team wants to make scale-down less reactive without disabling autoscaling.\n\nWhich HPA setting is most directly relevant?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Set `maxReplicas` equal to `minReplicas`.", correct: false },
            { letter: "B", text: "Set the Service `sessionAffinity` to `ClientIP`.", correct: false },
            { letter: "C", text: "Increase `behavior.scaleDown.stabilizationWindowSeconds`.", correct: true },
            { letter: "D", text: "Reduce `terminationGracePeriodSeconds` to zero.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. This effectively prevents scaling rather than making scale-down behavior less reactive." },
            { correct: false, text: "Incorrect. Session affinity changes request routing and does not tune HPA scale-down decisions." },
            { correct: true, text: "Correct. The scale-down stabilization window smooths short-lived drops by considering prior recommendations before reducing replicas." },
            { correct: false, text: "Incorrect. Termination grace controls Pod shutdown and does not smooth the autoscaler recommendation history." }
        ],
        glossary: [
            "HPA: Horizontal Pod Autoscaler, Kubernetes controller scaling replicas based on metrics.",
            "stabilizationWindowSeconds: HPA behavior field smoothing scaling recommendations over time.",
            "scaleDown: HPA behavior section controlling scale-down decisions.",
            "Flapping: Repeated scale-up and scale-down cycles.",
            "terminationGracePeriodSeconds: Pod shutdown grace period."
        ],
        generalExplanation: [
            "Use HPA behavior settings such as the scale-down stabilization window to reduce flapping while retaining autoscaling.",
            "The stabilization window smooths brief dips before reducing replicas.",
            "Reference: https://learn.microsoft.com/en-us/azure/aks/horizontal-pod-autoscale"
        ],
        realWorld: [
            "Preventing repeated scale-down and scale-up of stateless APIs during brief traffic dips.",
            "Tuning HPA behavior to smooth autoscaling decisions in production clusters."
        ]
    },
    {
        id: 25,
        title: "Service Bus Python sender thread safety",
        domain: "D1.3 | Configure and use Service Bus messaging",
        prompt: "A synchronous Python process uses one `ServiceBusSender` instance. Five worker threads call `send_messages()` on that same sender concurrently, and intermittent transport errors occur. The application should retain concurrent work without relying on unsupported thread safety.\n\nWhich design is most appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Disable AMQP acknowledgements so simultaneous calls cannot conflict.", correct: false },
            { letter: "B", text: "Convert every message body to JSON before sending.", correct: false },
            { letter: "C", text: "Serialize access to the shared sender with a lock, or give each concurrent execution its own safely managed client/sender; prefer the async API for asyncio concurrency.", correct: true },
            { letter: "D", text: "Share one sender freely because SDK clients are documented as lock-free and thread-safe.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Acknowledgements are part of reliable send semantics and disabling them is not the documented solution for client object concurrency." },
            { correct: false, text: "Incorrect. Serialization format does not make a shared SDK sender safe for concurrent calls." },
            { correct: true, text: "Correct. The Azure Service Bus Python client, sender, and receiver are not guaranteed to be thread-safe or coroutine-safe, so concurrent access must be coordinated or separated." },
            { correct: false, text: "Incorrect. The Python Service Bus documentation explicitly does not guarantee thread/coroutine safety for these client objects." }
        ],
        glossary: [
            "ServiceBusSender: Python SDK object used to send messages to a queue or topic.",
            "Thread safety: Property where concurrent calls on an object behave correctly.",
            "AMQP: Advanced Message Queuing Protocol used by Service Bus.",
            "Async API: Service Bus Python SDK API designed for asyncio concurrency.",
            "Lock: Synchronization primitive serializing access to a shared object."
        ],
        generalExplanation: [
            "Do not assume Python Service Bus sender/client instances are thread-safe. Coordinate access, use separate safely managed instances, or use the native async API appropriately.",
            "Serializing access with a lock or isolating per-thread clients avoids intermittent transport errors from concurrent calls.",
            "Reference: https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-python-how-to-use-queues"
        ],
        realWorld: [
            "Coordinating access to a shared Service Bus sender in multi-threaded Python workers.",
            "Using the async Service Bus API for high-concurrency message publishing in asyncio applications."
        ]
    },
    {
        id: 26,
        title: "Python Function remote build dependency declaration in requirements.txt",
        domain: "D1.1 | Configure HTTP and Functions triggers",
        prompt: "A Service Bus-triggered Python Function needs a new message processing library that is pure Python. Deployment uses remote build. The code is published successfully but the import fails in Azure because the package was never installed during the build.\n\nWhere should the dependency be declared?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Add the package to the Service Bus queue user properties.", correct: false },
            { letter: "B", text: "Add the package and version requirement to the project `requirements.txt` used by remote build.", correct: true },
            { letter: "C", text: "Add the package name to `host.json` under `logging`.", correct: false },
            { letter: "D", text: "Add a Docker image pull secret to the Function trigger decorator.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Message metadata is unrelated to deployment dependencies." },
            { correct: true, text: "Correct. Remote build installs Python dependencies from the project dependency definition, conventionally requirements.txt." },
            { correct: false, text: "Incorrect. host.json configures the Functions host and does not declare Python pip packages." },
            { correct: false, text: "Incorrect. A normal remote-build Python Function dependency is installed as a Python package, not supplied through a registry pull secret." }
        ],
        glossary: [
            "requirements.txt: Python dependency file consumed by pip during remote build.",
            "Remote build: Azure build system installing dependencies during deployment.",
            "host.json: Functions host configuration file.",
            "Service Bus trigger: Functions trigger reacting to Service Bus messages.",
            "Import error: Runtime failure when a required module is missing."
        ],
        generalExplanation: [
            "For a remotely built Python Function App, declare required Python packages in the project dependency file so the Azure build installs them.",
            "If the package is not in `requirements.txt`, remote build will not install it and imports fail at runtime.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-functions/functions-reference-python"
        ],
        realWorld: [
            "Adding a new message processing library to `requirements.txt` so remote build installs it.",
            "Debugging import failures in Azure Functions caused by missing dependency declarations."
        ]
    },
    {
        id: 27,
        title: "Kubernetes ResourceQuota CPU request admission error",
        domain: "D2.3 | Deploy and operate AKS workloads",
        prompt: "A namespace has this ResourceQuota: `requests.cpu: \"4\"` Current workloads already consume `3800m` of CPU requests. A new Pod requests `500m`, and creation fails with an event containing: `exceeded quota: compute-resources, requested: requests.cpu=500m, used: requests.cpu=3800m, limited: requests.cpu=4`\n\nWhich Kubernetes object should the team adjust if the additional CPU request is approved?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "The HPA `scaleDown.stabilizationWindowSeconds` value.", correct: false },
            { letter: "B", text: "The Service's `sessionAffinity` setting.", correct: false },
            { letter: "C", text: "The namespace `ResourceQuota` that limits `requests.cpu`.", correct: true },
            { letter: "D", text: "The Deployment's `PodDisruptionBudget`.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. HPA stabilization influences autoscaling decisions but does not change the namespace ResourceQuota limit." },
            { correct: false, text: "Incorrect. Service affinity affects request routing and has no effect on CPU request quota enforcement." },
            { correct: true, text: "Correct. The event explicitly reports that the namespace CPU-request quota would be exceeded; raising the approved quota (or reducing legitimate requests) addresses that admission failure." },
            { correct: false, text: "Incorrect. A PodDisruptionBudget controls voluntary disruption availability and does not set namespace CPU admission quotas." }
        ],
        glossary: [
            "ResourceQuota: Kubernetes object limiting aggregate resource usage in a namespace.",
            "requests.cpu: Sum of container CPU requests within the namespace.",
            "Admission: Kubernetes API server phase validating requests against policies.",
            "PodDisruptionBudget: Policy limiting voluntary Pod disruptions.",
            "HPA: Horizontal Pod Autoscaler controller."
        ],
        generalExplanation: [
            "The API server is rejecting the Pod because its requested CPU would exceed the namespace ResourceQuota. If the request is approved, update the quota limit or otherwise free/request less quota; unrelated Service, PDB, or HPA settings do not resolve the admission error.",
            "ResourceQuota enforcement happens at admission time and compares aggregate namespace requests.",
            "Reference: https://learn.microsoft.com/en-us/azure/aks/operator-best-practices-scheduler"
        ],
        realWorld: [
            "Raising namespace CPU quota after approving additional workload capacity.",
            "Diagnosing Pod admission failures caused by ResourceQuota limits in AKS."
        ]
    },
    {
        id: 28,
        title: "Service Bus session lock renewal for long-running processing",
        domain: "D1.3 | Configure and use Service Bus messaging",
        prompt: "A session-enabled Service Bus receiver processes a group of related messages for several minutes. Individual message locks should not be renewed independently; the receiver needs to retain ownership of the session while work continues.\n\nWhich lock should the application renew?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Renew the subscription SQL filter.", correct: false },
            { letter: "B", text: "Renew the topic namespace SAS key every minute.", correct: false },
            { letter: "C", text: "Renew the Service Bus session lock, for example through the receiver session or an AutoLockRenewer registered for the session.", correct: true },
            { letter: "D", text: "Renew only the sequence number of each message.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Subscription rules determine routing and are not message/session locks." },
            { correct: false, text: "Incorrect. Authentication credentials are separate from the broker session lock." },
            { correct: true, text: "Correct. For session-enabled receiving, lock ownership is managed at the session level and the session lock must remain valid while the receiver owns that session." },
            { correct: false, text: "Incorrect. Sequence numbers identify messages; they are not renewable locks." }
        ],
        glossary: [
            "Session lock: Service Bus lock granting exclusive ownership of a session.",
            "AutoLockRenewer: SDK helper automatically renewing message or session locks.",
            "Session: Service Bus feature grouping related messages for ordered processing.",
            "SAS key: Shared access signature credential for Service Bus authentication.",
            "Sequence number: Monotonic identifier assigned to Service Bus messages."
        ],
        generalExplanation: [
            "Session-aware processing uses a session lock. Keep that session lock renewed for long-running work rather than treating each session message as an independent non-session lock.",
            "The session lock maintains ownership across the group of related messages.",
            "Reference: https://learn.microsoft.com/en-us/azure/service-bus-messaging/message-sessions"
        ],
        realWorld: [
            "Processing long-running workflows with Service Bus sessions while renewing the session lock.",
            "Avoiding session lock expiration during multi-minute message group processing."
        ]
    },
    {
        id: 29,
        title: "Cancel scheduled Service Bus message by sequence number",
        domain: "D1.3 | Configure and use Service Bus messaging",
        prompt: "A Python service scheduled a Service Bus message by calling `schedule_messages()` and stored the returned sequence number. Before the scheduled enqueue time arrives, the business operation is canceled and the message must never become active.\n\nWhich sender operation should the service call?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Delete and recreate the queue.", correct: false },
            { letter: "B", text: "Peek the queue and abandon the message.", correct: false },
            { letter: "C", text: "Call `complete_message()` on the sequence number.", correct: false },
            { letter: "D", text: "Call `cancel_scheduled_messages()` with the stored sequence number.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Destroying the entity is unnecessary and would affect unrelated messages and configuration." },
            { correct: false, text: "Incorrect. A scheduled message that is still pending is not handled by peeking and abandoning an active received message." },
            { correct: false, text: "Incorrect. Completion applies to a locked received message, not to a pending scheduled message that has not been enqueued for receipt." },
            { correct: true, text: "Correct. Scheduled messages created through the scheduling API can be canceled while pending by supplying their sequence numbers." }
        ],
        glossary: [
            "schedule_messages(): Service Bus SDK method scheduling messages for future enqueue.",
            "cancel_scheduled_messages(): Service Bus SDK method canceling pending scheduled messages by sequence number.",
            "Sequence number: Identifier returned for scheduled messages.",
            "complete_message(): Operation completing a locked received message.",
            "Scheduled message: Service Bus message enqueued at a future time."
        ],
        generalExplanation: [
            "Store the sequence number returned by the scheduling API and use `cancel_scheduled_messages()` if the scheduled message must be canceled before enqueue time.",
            "Pending scheduled messages are canceled by sequence number, not by completing a received message.",
            "Reference: https://learn.microsoft.com/en-us/azure/service-bus-messaging/message-sequencing"
        ],
        realWorld: [
            "Canceling scheduled Service Bus reminders when a business operation is canceled.",
            "Storing scheduled message sequence numbers to support later cancellation."
        ]
    },
    {
        id: 30,
        title: "Tune FUNCTIONS_WORKER_PROCESS_COUNT empirically",
        domain: "D1.1 | Configure HTTP and Functions triggers",
        prompt: "A Function App handles many small independent HTTP requests. After increasing `FUNCTIONS_WORKER_PROCESS_COUNT`, throughput gets worse because the value was set far above the available CPU and context switching rises sharply.\n\nWhat is the best next step?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Set the worker-process count to the maximum supported value on every plan.", correct: false },
            { letter: "B", text: "Load-test a lower worker-process count appropriate to the available cores and workload characteristics.", correct: true },
            { letter: "C", text: "Enable Cosmos DB Strong consistency.", correct: false },
            { letter: "D", text: "Disable all HTTP triggers and convert the app to a timer trigger.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. The maximum can reduce performance when process overhead exceeds the useful concurrency for the available resources." },
            { correct: true, text: "Correct. More worker processes are not always better; excessive processes add scheduling and memory overhead, so the setting should be tuned empirically." },
            { correct: false, text: "Incorrect. Database consistency does not fix Python process scheduling overhead in the Function host." },
            { correct: false, text: "Incorrect. Changing trigger type avoids the workload rather than tuning the worker configuration." }
        ],
        glossary: [
            "FUNCTIONS_WORKER_PROCESS_COUNT: App setting controlling language worker process count per Functions host.",
            "Context switching: CPU overhead from switching between processes or threads.",
            "Throughput: Rate of successfully processed requests.",
            "Load testing: Empirical validation of performance under controlled load.",
            "Language worker: Process executing Functions language-specific code."
        ],
        generalExplanation: [
            "Treat worker-process count as a throughput tuning parameter. Validate a value appropriate to CPU, memory, and I/O behavior instead of assuming the maximum is optimal.",
            "Excessive worker processes can increase context switching and reduce throughput.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-functions/functions-app-settings"
        ],
        realWorld: [
            "Load-testing lower worker-process counts after an over-provisioned value degraded throughput.",
            "Tuning Python Functions concurrency based on available CPU cores and workload profile."
        ]
    },
    {
        id: 31,
        title: "Redis EXPIRE GT to extend TTL only when greater",
        domain: "D3.1 | Develop AI solutions using Azure data management services",
        prompt: "A Redis key currently has a 5-minute TTL. A refresh operation wants to extend the TTL to 15 minutes only if the new expiration is greater than the remaining TTL; it must never shorten an existing longer expiration.\n\nWhich command pattern best matches the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use `PERSIST key` followed by `EXPIRE key 900`.", correct: false },
            { letter: "B", text: "Use `EXPIRE key 900 GT`.", correct: true },
            { letter: "C", text: "Use `TTL key` only and assume Redis automatically extends the expiration.", correct: false },
            { letter: "D", text: "Use `EXPIRE key 900 LT`.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Removing the existing expiration and setting a new one would shorten a key that already had a TTL greater than 15 minutes." },
            { correct: true, text: "Correct. The GT option updates the expiration only when the new TTL is greater than the current TTL." },
            { correct: false, text: "Incorrect. TTL reads the remaining expiration; it does not modify it." },
            { correct: false, text: "Incorrect. LT does the opposite: it applies the new expiration only when it is less than the current TTL." }
        ],
        glossary: [
            "EXPIRE: Redis command setting a key's expiration in seconds.",
            "GT: EXPIRE option applying the new TTL only if greater than current.",
            "LT: EXPIRE option applying the new TTL only if less than current.",
            "TTL: Remaining time to live of a Redis key.",
            "PERSIST: Redis command removing a key's expiration."
        ],
        generalExplanation: [
            "`EXPIRE ... GT` expresses the conditional TTL update directly: apply the new expiration only if it is greater than the existing TTL.",
            "This avoids shortening keys with already-longer TTLs.",
            "Reference: https://learn.microsoft.com/en-us/azure/redis/overview"
        ],
        realWorld: [
            "Extending cache TTLs conditionally without accidentally shortening longer expirations.",
            "Implementing safe TTL refresh logic in Redis cache-aside patterns."
        ]
    },
    {
        id: 32,
        title: "KQL parse_json for JSON string in AppTraces Message column",
        domain: "D3.2 | Secure, monitor, and troubleshoot Azure solutions",
        prompt: "Application Insights traces store a JSON string in column `Message`, such as `{ \"model\":\"embed-v3\", \"tokens\":742 }`. You need to summarize token totals by model.\n\nWhich KQL pattern is most appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use `count()` by the raw Message string and assume the JSON fields become columns automatically.", correct: false },
            { letter: "B", text: "Use `bin(Message, 5m)`.", correct: false },
            { letter: "C", text: "Use `project-away Message` before parsing it.", correct: false },
            { letter: "D", text: "Use `extend d=parse_json(Message)` and then summarize `sum(toint(d.tokens))` by `tostring(d.model)`.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A JSON-formatted string is not automatically projected into typed KQL fields." },
            { correct: false, text: "Incorrect. bin is used for numeric or time bucketing and cannot parse JSON object fields from a string." },
            { correct: false, text: "Incorrect. Removing the source column would discard the data needed for extraction." },
            { correct: true, text: "Correct. parse_json converts the JSON string into a dynamic object whose properties can be typed and aggregated." }
        ],
        glossary: [
            "parse_json: KQL function converting a JSON string to a dynamic object.",
            "AppTraces: Application Insights table storing trace messages.",
            "dynamic: KQL type for structured values like JSON objects.",
            "summarize: KQL operator aggregating rows by group.",
            "toint: KQL function converting values to integers."
        ],
        generalExplanation: [
            "Parse the JSON string into a dynamic value, extract/convert the required fields, and then aggregate them by model.",
            "Typed extraction with `parse_json` enables accurate aggregation of nested JSON fields.",
            "Reference: https://learn.microsoft.com/en-us/azure/data-explorer/kusto/query/parsejson-function"
        ],
        realWorld: [
            "Summarizing token usage by model from JSON-formatted trace messages.",
            "Extracting structured fields from log messages stored as JSON strings in Application Insights."
        ]
    },
    {
        id: 33,
        title: "App Service warm-up path and statuses for readiness",
        domain: "D2.4 | Configure Azure App Service for containers",
        prompt: "A Linux App Service container returns `404` from the default warm-up path while its model is still loading, and returns `200` from `/ready` only after initialization succeeds. The platform must not route production traffic until `/ready` returns 200.\n\nWhich TWO settings should you configure?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Set `FUNCTIONS_WORKER_RUNTIME=ready`.", correct: false },
            { letter: "B", text: "Set `WEBSITE_WARMUP_PATH=/ready`.", correct: true },
            { letter: "C", text: "Set `WEBSITE_WARMUP_STATUSES=200`.", correct: true },
            { letter: "D", text: "Set `WEBSITE_RUN_FROM_PACKAGE=/ready`.", correct: false },
            { letter: "E", text: "Set `WEBSITES_PORT=/ready`.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. This is an Azure Functions language-worker setting and is unrelated to App Service container warm-up." },
            { correct: true, text: "Correct. This changes the endpoint that App Service pings to determine whether the restarted container is warmed up." },
            { correct: true, text: "Correct. Without this restriction App Service can treat any HTTP response as successful warm-up; limiting accepted status codes to 200 enforces the readiness requirement." },
            { correct: false, text: "Incorrect. Run-from-package controls application deployment packaging and does not configure warm-up behavior." },
            { correct: false, text: "Incorrect. WEBSITES_PORT is a port setting, not a path for readiness checks." }
        ],
        glossary: [
            "WEBSITE_WARMUP_PATH: App setting specifying the path App Service pings during container warm-up.",
            "WEBSITE_WARMUP_STATUSES: App setting restricting which HTTP status codes count as warm-up success.",
            "WEBSITES_PORT: App setting specifying the container listening port.",
            "Warm-up: Period during which App Service verifies container readiness.",
            "Readiness: State indicating the container can serve traffic."
        ],
        generalExplanation: [
            "Use `WEBSITE_WARMUP_PATH` to choose the readiness endpoint and `WEBSITE_WARMUP_STATUSES` to restrict which HTTP responses count as ready.",
            "Both settings together prevent traffic from being routed until the readiness endpoint returns 200.",
            "Reference: https://learn.microsoft.com/en-us/azure/app-service/configure-custom-container"
        ],
        realWorld: [
            "Ensuring App Service does not route traffic until a model container's `/ready` endpoint returns 200.",
            "Restricting warm-up success status codes to prevent premature traffic routing."
        ]
    },
    {
        id: 34,
        title: "OpenTelemetry BatchSpanProcessor for high-throughput services",
        domain: "D3.2 | Secure, monitor, and troubleshoot Azure solutions",
        prompt: "A long-running Python API exports thousands of OpenTelemetry spans per minute over the network. The team wants efficient buffered export rather than blocking application execution for each completed span.\n\nWhich span processor is generally the better production choice?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use `SimpleSpanProcessor` specifically so every span blocks on export before the next span can complete.", correct: false },
            { letter: "B", text: "Use `BatchSpanProcessor` with the exporter.", correct: true },
            { letter: "C", text: "Use a Kubernetes readiness probe as the span processor.", correct: false },
            { letter: "D", text: "Do not configure any span processor.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Simple processing can be useful for debugging but creates greater per-span export overhead for a high-throughput service." },
            { correct: true, text: "Correct. BatchSpanProcessor queues completed spans and exports them in batches, reducing per-span synchronous network overhead for typical production services." },
            { correct: false, text: "Incorrect. Readiness probes are workload health checks and are unrelated to OpenTelemetry span export." },
            { correct: false, text: "Incorrect. Without an appropriate processor/exporter path, generated spans will not be exported as required." }
        ],
        glossary: [
            "BatchSpanProcessor: OpenTelemetry processor batching spans before export.",
            "SimpleSpanProcessor: OpenTelemetry processor exporting each span immediately.",
            "Span: Unit of work in OpenTelemetry tracing.",
            "Exporter: Component sending telemetry to a backend.",
            "Buffered export: Sending telemetry in batches rather than per span."
        ],
        generalExplanation: [
            "For typical production services, BatchSpanProcessor reduces export overhead by batching spans instead of exporting synchronously for every completed span.",
            "SimpleSpanProcessor is primarily useful for debugging or low-volume scenarios.",
            "Reference: https://opentelemetry.io/docs/languages/python/exporters/"
        ],
        realWorld: [
            "Configuring BatchSpanProcessor in production Python APIs exporting thousands of spans per minute.",
            "Reducing per-request latency by avoiding synchronous per-span export."
        ]
    },
    {
        id: 35,
        title: "KQL top 5 failed AppRequests operations",
        domain: "D3.2 | Secure, monitor, and troubleshoot Azure solutions",
        prompt: "`AppRequests` contains one row per incoming request. Operations wants the five API operation names with the largest number of failed requests in the last 24 hours. `Success` is Boolean.\n\nWhich query shape best meets the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`AppRequests | where TimeGenerated > ago(24h) | where Success == false | summarize Failures=count() by Name | top 5 by Failures desc`", correct: true },
            { letter: "B", text: "Run `top 5 by DurationMs desc` before filtering failures.", correct: false },
            { letter: "C", text: "Sort `Name` alphabetically and use `take 5`.", correct: false },
            { letter: "D", text: "Run `summarize count() by Success` and take the first five rows.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Restrict the data to the last 24 hours and failed requests, count failures by operation name, and return the five operations with the highest failure counts." },
            { correct: false, text: "Incorrect. This returns the slowest rows rather than the operation names with the most failures." },
            { correct: false, text: "Incorrect. Alphabetic ordering is unrelated to failure frequency." },
            { correct: false, text: "Incorrect. This groups only by success state and loses operation-name breakdown." }
        ],
        glossary: [
            "AppRequests: Application Insights table storing request telemetry.",
            "summarize: KQL operator aggregating rows by group.",
            "top: KQL operator returning the highest-ranked rows by an expression.",
            "Success: Boolean request success flag in AppRequests.",
            "ago(): KQL function producing a time offset from now."
        ],
        generalExplanation: [
            "Filter `AppRequests` to the last 24 hours and unsuccessful requests, aggregate failures by operation name, then return the five operations with the largest counts.",
            "This query shape directly expresses the business requirement.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-monitor/logs/log-query-overview"
        ],
        realWorld: [
            "Building a dashboard of the five operations with the most failures in the last 24 hours.",
            "Triaging API reliability by focusing on operations with the highest failure counts."
        ]
    },
    {
        id: 36,
        title: "Cosmos DB Session consistency for monotonic reads",
        domain: "D3.1 | Develop AI solutions using Azure data management services",
        prompt: "A Cosmos DB application can tolerate stale reads. However, within one client session, after reading a newer version of an item, subsequent reads must never return an older version. The application preserves and supplies the appropriate session token for the logical partition.\n\nWhich is the weakest consistency level that provides this guarantee?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Eventual", correct: false },
            { letter: "B", text: "Strong", correct: false },
            { letter: "C", text: "Consistent Prefix", correct: false },
            { letter: "D", text: "Session", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Eventual consistency does not provide session-scoped monotonic-read guarantees, so a later read can observe an older replica state." },
            { correct: false, text: "Incorrect. Strong consistency also satisfies the requirement, but it provides stronger global guarantees than the scenario requires." },
            { correct: false, text: "Incorrect. Consistent Prefix preserves write ordering in the prefix a reader observes, but it does not provide the session-level monotonic-read guarantee required across successive reads." },
            { correct: true, text: "Correct. Session consistency provides monotonic reads within a client session when the appropriate session token is maintained for the logical partition." }
        ],
        glossary: [
            "Session consistency: Cosmos DB consistency level providing monotonic reads within a session.",
            "Monotonic reads: Guarantee that later reads never observe older versions.",
            "Session token: Cosmos DB token tracking session progress for consistency.",
            "Consistent Prefix: Consistency level preserving write ordering in observed prefixes.",
            "Logical partition: Group of items sharing a partition key value."
        ],
        generalExplanation: [
            "Session consistency is the weakest level that satisfies the requirement. With the appropriate session token, a client session does not move backward to an older version. Eventual and Consistent Prefix do not provide that session-level monotonic-read guarantee, while Strong is stronger than necessary.",
            "Session tokens must be preserved and supplied for the logical partition to maintain the guarantee.",
            "Reference: https://learn.microsoft.com/en-us/azure/cosmos-db/consistency-levels"
        ],
        realWorld: [
            "Ensuring read-your-writes consistency within a user session without paying for Strong consistency.",
            "Supplying session tokens in Cosmos DB SDK calls to maintain monotonic reads per logical partition."
        ]
    },
    {
        id: 37,
        title: "KQL series_decompose_anomalies for failure time series",
        domain: "D3.2 | Secure, monitor, and troubleshoot Azure solutions",
        prompt: "Operations already creates a five-minute time series named `Failures` from `AppRequests` by using `make-series`. The team now wants KQL to identify time buckets whose failure count deviates significantly from the expected seasonal/trend baseline and to return anomaly scores.\n\nWhich next step is most appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Apply `parse_json(Failures)` before each time bucket is evaluated.", correct: false },
            { letter: "B", text: "Apply `top 1 by Failures desc` and treat the largest bucket as the statistical baseline.", correct: false },
            { letter: "C", text: "Apply `series_decompose_anomalies(Failures)` and capture the anomaly, score, and baseline arrays.", correct: true },
            { letter: "D", text: "Apply `dcount(Failures)` to produce one anomaly score per time bucket.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Failures is already a numerical dynamic series from make-series, not a JSON string that needs parsing." },
            { correct: false, text: "Incorrect. Selecting the largest observed value does not model seasonality/trend or calculate anomaly scores." },
            { correct: true, text: "Correct. series_decompose_anomalies accepts a numerical series, models its expected behavior, and returns anomaly indicators, scores, and a baseline suitable for time-series anomaly analysis." },
            { correct: false, text: "Incorrect. dcount estimates distinct scalar values and does not perform time-series anomaly detection." }
        ],
        glossary: [
            "series_decompose_anomalies: KQL function detecting anomalies in a numerical series.",
            "make-series: KQL operator creating regular time series arrays.",
            "Baseline: Expected series value computed from trend and seasonality.",
            "Anomaly score: Numerical measure of deviation from the baseline.",
            "Seasonality: Repeating pattern in a time series."
        ],
        generalExplanation: [
            "Use `series_decompose_anomalies()` on the numerical series produced by `make-series` when the goal is to flag anomalous points relative to an expected baseline and obtain anomaly scores.",
            "The function returns anomaly indicators, scores, and baseline arrays for further analysis.",
            "Reference: https://learn.microsoft.com/en-us/azure/data-explorer/kusto/query/series-decompose-anomalies-function"
        ],
        realWorld: [
            "Detecting unusual failure spikes in a five-minute AppRequests series with seasonal baselines.",
            "Producing anomaly scores for alerting in Azure Monitor dashboards."
        ]
    },
    {
        id: 38,
        title: "Cosmos DB multiple vector policies for distinct paths",
        domain: "D3.1 | Develop AI solutions using Azure data management services",
        prompt: "A Cosmos DB container stores two independent embeddings per document: `/textEmbedding` contains 1,536 `float32` values compared with cosine distance, while `/imageEmbedding` contains 512 `int8` values compared with dot product.\n\nWhich TWO statements about the container vector policy are correct?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Define a separate vector policy entry for `/textEmbedding` with its own data type, dimensions, and distance function.", correct: true },
            { letter: "B", text: "Place both embeddings at the same JSON path and distinguish them only by item type.", correct: false },
            { letter: "C", text: "Both paths must use identical dimensions because a container can have only one vector policy.", correct: false },
            { letter: "D", text: "Change the partition key to `/distanceFunction` so each vector metric becomes a logical partition.", correct: false },
            { letter: "E", text: "Define a separate vector policy entry for `/imageEmbedding` with the `int8`, 512-dimension, dot-product configuration.", correct: true }
        ],
        explanations: [
            { correct: true, text: "Correct. Each vector path has its own policy entry describing how vectors on that path are interpreted." },
            { correct: false, text: "Incorrect. A unique vector path can have at most one vector policy, so incompatible vector definitions should use distinct paths." },
            { correct: false, text: "Incorrect. A container can define multiple vector policy entries for different paths, and those entries can use different dimensions and data types." },
            { correct: false, text: "Incorrect. Partitioning is separate from the vector embedding policy and is not how multiple distance functions are configured." },
            { correct: true, text: "Correct. Multiple policies are allowed as long as they target different vector paths." }
        ],
        glossary: [
            "Vector policy: Cosmos DB container configuration describing embedding paths and types.",
            "float32: 32-bit floating point vector element type.",
            "int8: 8-bit integer vector element type used for quantized embeddings.",
            "Cosine distance: Similarity metric based on vector angle.",
            "Dot product: Similarity metric based on vector dot product."
        ],
        generalExplanation: [
            "Cosmos DB can define multiple vector embeddings in one container when each configuration targets a different path; each path declares its own type, dimensions, and distance function.",
            "Vector policies are per-path; a single path cannot have incompatible vector definitions.",
            "Reference: https://learn.microsoft.com/en-us/azure/cosmos-db/nosql/vector-search"
        ],
        realWorld: [
            "Storing text and image embeddings in one Cosmos DB document with distinct vector policies.",
            "Supporting mixed-precision embeddings (float32 and int8) in a single container."
        ]
    },
    {
        id: 39,
        title: "Scheduled ACR Task running acr purge for cleanup",
        domain: "D2.1 | Manage Azure Container Registry images and tasks",
        prompt: "A development ACR repository `api` accumulates old tags and dangling manifests. The team wants an automated job that runs every night, removes `api` tags older than 30 days, and also removes untagged manifests that meet the same age threshold. No source repository is needed for this maintenance task.\n\nWhich approach best meets the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Create a scheduled ACR Task that runs `acr purge --filter 'api:.*' --ago 30d --untagged` with `/dev/null` as the task context.", correct: true },
            { letter: "B", text: "Enable ACR geo-replication and set retention to 30 days on each replica.", correct: false },
            { letter: "C", text: "Set every consuming deployment to `imagePullPolicy: Always`.", correct: false },
            { letter: "D", text: "Run `az acr import` nightly with `--force` so older manifests are replaced.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. A scheduled ACR Task can run acr purge without a source context; the filter, age threshold, and --untagged option target the requested cleanup." },
            { correct: false, text: "Incorrect. Geo-replication places registry content near consumers; it does not implement age-based repository cleanup." },
            { correct: false, text: "Incorrect. Image pull policy controls workload pulls and does not remove registry content." },
            { correct: false, text: "Incorrect. Import copies artifacts into a registry and does not purge old tags or dangling manifests based on age." }
        ],
        glossary: [
            "ACR Task: Registry task running container workflows on a schedule or trigger.",
            "acr purge: ACR command removing tags and manifests matching filters and age.",
            "--untagged: acr purge flag removing untagged manifests.",
            "Dangling manifest: Manifest no longer referenced by any tag.",
            "imagePullPolicy: Kubernetes setting controlling when images are pulled."
        ],
        generalExplanation: [
            "Use a scheduled ACR Task running `acr purge` when registry cleanup must occur automatically according to repository filters and age rules.",
            "Passing `/dev/null` as context allows running cleanup tasks without source repository access.",
            "Reference: https://learn.microsoft.com/en-us/azure/container-registry/container-registry-auto-purge"
        ],
        realWorld: [
            "Automatically purging old development tags and dangling manifests nightly from ACR.",
            "Running scheduled `acr purge` tasks to control registry storage costs."
        ]
    },
    {
        id: 40,
        title: "Event Grid retry policy TTL and max delivery attempts",
        domain: "D1.2 | Consume and process Event Grid events",
        prompt: "An Event Grid subscription sends events to a webhook. Undelivered events should be dead-lettered when either 20 minutes have elapsed since publication or five delivery attempts have been exhausted, whichever happens first. A storage dead-letter destination is configured.\n\nWhich TWO retry-policy settings implement the stopping conditions?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Set the maximum delivery attempts to 5.", correct: true },
            { letter: "B", text: "Set the event time-to-live to 20 minutes.", correct: true },
            { letter: "C", text: "Set the dead-letter storage account retention policy to five blobs.", correct: false },
            { letter: "D", text: "Set the webhook HTTP timeout to 20 minutes for each request.", correct: false },
            { letter: "E", text: "Set the event subject prefix to `5`.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. The maximum-attempt setting provides the independent attempt-count limit." },
            { correct: true, text: "Correct. Event TTL limits how long Event Grid continues attempting delivery from the time the event was published." },
            { correct: false, text: "Incorrect. Storage retention does not control Event Grid delivery attempt or TTL limits." },
            { correct: false, text: "Incorrect. A per-request timeout is not the Event Grid subscription retry TTL and would not implement the required overall delivery lifetime." },
            { correct: false, text: "Incorrect. Subject filtering selects events and is unrelated to retry attempts." }
        ],
        glossary: [
            "Event TTL: Maximum time Event Grid attempts delivery from event publication.",
            "Maximum delivery attempts: Retry policy field limiting delivery attempts.",
            "Dead-letter: Event Grid feature storing undelivered events in storage.",
            "Retry policy: Event Grid subscription settings controlling delivery retries.",
            "Subject prefix: Event Grid filter matching event subject prefixes."
        ],
        generalExplanation: [
            "Event Grid retry policy uses both maximum attempts and event TTL; whichever configured limit is reached first stops delivery and sends the event to the dead-letter destination when one is configured.",
            "Both settings operate independently and enforce different stopping conditions.",
            "Reference: https://learn.microsoft.com/en-us/azure/event-grid/delivery-and-retry"
        ],
        realWorld: [
            "Configuring Event Grid subscriptions to dead-letter events after 5 attempts or 20 minutes.",
            "Combining TTL and maximum delivery attempts to bound undelivered event handling."
        ]
    },
    {
        id: 41,
        title: "PostgreSQL max_parallel_workers_per_gather for exact vector search",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A reporting job intentionally runs exact pgvector nearest-neighbor search without an ANN index. The query is CPU-intensive and PostgreSQL currently uses little parallelism. The team wants to increase query-plan parallel workers for this exact search, not index-build workers.\n\nWhich setting is most directly relevant?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Reduce `effective_cache_size` to zero.", correct: false },
            { letter: "B", text: "Increase `max_parallel_maintenance_workers` only.", correct: false },
            { letter: "C", text: "Increase `max_parallel_workers_per_gather` for the session or workload.", correct: true },
            { letter: "D", text: "Increase `ivfflat.probes`.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. effective_cache_size is a planner estimate and reducing it does not directly request additional parallel query workers." },
            { correct: false, text: "Incorrect. Maintenance workers affect operations such as index creation rather than normal query execution." },
            { correct: true, text: "Correct. This setting controls the number of workers that a parallel query plan can use below a Gather or Gather Merge node and is relevant to exact-search parallelism." },
            { correct: false, text: "Incorrect. The workload intentionally uses exact search without an IVFFlat index, so IVFFlat probes are irrelevant." }
        ],
        glossary: [
            "max_parallel_workers_per_gather: PostgreSQL parameter limiting parallel workers per query plan gather node.",
            "Exact search: Brute-force nearest-neighbor search without an ANN index.",
            "IVFFlat: Inverted-file approximate nearest-neighbor index in pgvector.",
            "effective_cache_size: PostgreSQL planner estimate of available OS cache.",
            "Gather node: Query plan node merging results from parallel workers."
        ],
        generalExplanation: [
            "For CPU-bound exact vector queries, query-plan parallelism is controlled by settings such as `max_parallel_workers_per_gather`, distinct from maintenance-operation parallelism.",
            "Exact pgvector search without an ANN index benefits from parallel query plans under CPU-bound conditions.",
            "Reference: https://learn.microsoft.com/en-us/azure/postgresql/flexible-server/concepts-server-parameters"
        ],
        realWorld: [
            "Parallelizing exact pgvector nearest-neighbor queries for reporting workloads.",
            "Separating query-plan parallelism from maintenance parallelism in PostgreSQL tuning."
        ]
    },
    {
        id: 42,
        title: "Key Vault recover deleted secret with begin_recover_deleted_secret",
        domain: "D3.2 | Secure, monitor, and troubleshoot Azure solutions",
        prompt: "Azure Key Vault has soft delete enabled. Secret `ModelApiKey` was deleted accidentally and is still within the retention period. You need to recover the deleted secret instead of creating a replacement value. The application uses the synchronous Python `SecretClient` and has the required recover permission.\n\nWhich SDK operation should you use?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`client.begin_recover_deleted_secret(\"ModelApiKey\").result()`", correct: true },
            { letter: "B", text: "`client.set_secret(\"ModelApiKey\", recovered_value)`", correct: false },
            { letter: "C", text: "`client.get_deleted_secret(\"ModelApiKey\")`", correct: false },
            { letter: "D", text: "`client.purge_deleted_secret(\"ModelApiKey\")`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. `begin_recover_deleted_secret` starts recovery of the soft-deleted secret. Waiting on the poller completes the recovery before the application continues." },
            { correct: false, text: "Incorrect. `set_secret` creates a new secret value; it does not recover the soft-deleted secret object." },
            { correct: false, text: "Incorrect. `get_deleted_secret` retrieves metadata about the deleted secret but does not restore it." },
            { correct: false, text: "Incorrect. `purge_deleted_secret` permanently removes a soft-deleted secret and prevents recovery." }
        ],
        glossary: [
            "Soft delete: Key Vault feature retaining deleted objects for a retention period.",
            "begin_recover_deleted_secret: SecretClient operation recovering a soft-deleted secret.",
            "get_deleted_secret: Operation retrieving metadata of a deleted secret.",
            "purge_deleted_secret: Operation permanently deleting a soft-deleted secret.",
            "SecretClient: Key Vault Python SDK client for secret operations."
        ],
        generalExplanation: [
            "With soft delete enabled, use the synchronous `SecretClient.begin_recover_deleted_secret()` operation to recover the deleted secret. The returned poller can be awaited with `.result()` when the secret must be available before the next operation.",
            "Recovery restores the deleted secret object rather than creating a replacement value.",
            "Reference: https://learn.microsoft.com/en-us/azure/key-vault/secrets/soft-delete-overview"
        ],
        realWorld: [
            "Recovering an accidentally deleted API key secret from Key Vault soft delete within its retention period.",
            "Automating secret recovery in operational runbooks without creating replacement values."
        ]
    },
    {
        id: 43,
        title: "Cosmos DB max_item_count to reduce query page round trips",
        domain: "D3.1 | Develop AI solutions using Azure data management services",
        prompt: "A Python API queries Cosmos DB by a known tenant partition key and expects hundreds of results. Network round trips dominate latency. The query already specifies the correct `partition_key`, and memory is available in the API process.\n\nWhich SDK option most directly reduces the number of result-page round trips?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Change the container partition key after every page.", correct: false },
            { letter: "B", text: "Set `populate_index_metrics=True` on every production request.", correct: false },
            { letter: "C", text: "Remove the `partition_key` argument so the query fans out to every partition.", correct: false },
            { letter: "D", text: "Increase `max_item_count` to request more items per query page.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A query continuation remains tied to the query and partitioning context; changing the partition key is not a paging optimization." },
            { correct: false, text: "Incorrect. Index metrics add diagnostic overhead and do not primarily control result page size." },
            { correct: false, text: "Incorrect. Cross-partition fan-out would generally add work and latency for a query already scoped to one known partition." },
            { correct: true, text: "Correct. A larger page size can reduce the number of round trips needed to enumerate the same result set, subject to service response limits." }
        ],
        glossary: [
            "max_item_count: Cosmos DB SDK option limiting items returned per query page.",
            "Partition key: Cosmos DB property routing items to logical partitions.",
            "Query page: Batch of results returned per round trip.",
            "populate_index_metrics: Cosmos DB SDK option adding index diagnostics to query responses.",
            "Cross-partition query: Query fanning out to multiple logical partitions."
        ],
        generalExplanation: [
            "For a result set that requires multiple pages, increasing `max_item_count` can reduce client/server page exchanges when memory and payload sizes allow it.",
            "This is most impactful when network round trips dominate latency.",
            "Reference: https://learn.microsoft.com/en-us/azure/cosmos-db/nosql/performance-tips"
        ],
        realWorld: [
            "Reducing query latency for multi-page tenant queries by increasing `max_item_count`.",
            "Optimizing Cosmos DB SDK pagination for known partition keys."
        ]
    },
    {
        id: 44,
        title: "OpenTelemetry provider shutdown to flush spans in short-lived processes",
        domain: "D3.2 | Secure, monitor, and troubleshoot Azure solutions",
        prompt: "A short-lived batch process creates OpenTelemetry spans and exits immediately after the work completes. With `BatchSpanProcessor`, the last few spans are sometimes missing because the process terminates before the batch export interval.\n\nWhich shutdown behavior best addresses the problem?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Increase the Cosmos DB partition key length.", correct: false },
            { letter: "B", text: "Reuse the same span ID for all batch operations.", correct: false },
            { letter: "C", text: "Call the tracer provider shutdown/force-flush path before the process exits, allowing queued spans to be exported.", correct: true },
            { letter: "D", text: "Disable batching and delete the exporter.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Database partitioning is unrelated to OpenTelemetry exporter buffering." },
            { correct: false, text: "Incorrect. Span-ID reuse violates trace identity semantics and does not flush buffered telemetry." },
            { correct: true, text: "Correct. ForceFlush or orderly provider shutdown asks span processors/exporters to complete pending work before process termination." },
            { correct: false, text: "Incorrect. Removing the exporter prevents telemetry from being delivered and does not meet the observability requirement." }
        ],
        glossary: [
            "ForceFlush: OpenTelemetry operation flushing queued spans before shutdown.",
            "TracerProvider.shutdown: Provider method completing pending export work.",
            "BatchSpanProcessor: Processor batching spans before export.",
            "Short-lived process: Process exiting shortly after completing work.",
            "Span export: Sending completed spans to a backend."
        ],
        generalExplanation: [
            "Short-lived processes should explicitly flush or shut down the OpenTelemetry provider when necessary so queued spans are exported before termination.",
            "Without flushing, BatchSpanProcessor may lose the final spans when the process exits.",
            "Reference: https://opentelemetry.io/docs/languages/python/exporters/"
        ],
        realWorld: [
            "Flushing OpenTelemetry spans before a batch job exits to avoid missing telemetry.",
            "Calling provider shutdown in CLI tools that emit traces and terminate quickly."
        ]
    },
    {
        id: 45,
        title: "AKS imagePullSecrets for private third-party registry",
        domain: "D2.3 | Deploy and operate AKS workloads",
        prompt: "An AKS workload pulls from a private third-party OCI registry that does not support Microsoft Entra authentication. The registry requires a username and password.\n\nWhich TWO manifest-related steps are appropriate?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Reference the registry Secret from the Pod template by using `imagePullSecrets`.", correct: true },
            { letter: "B", text: "Store the password as a Pod label so the scheduler can read it.", correct: false },
            { letter: "C", text: "Put the registry password in the Service `clusterIP` field.", correct: false },
            { letter: "D", text: "Set `imagePullPolicy: Never` so authentication is bypassed.", correct: false },
            { letter: "E", text: "Create a Kubernetes registry credential Secret, such as a `kubernetes.io/dockerconfigjson` Secret, containing the registry credentials.", correct: true }
        ],
        explanations: [
            { correct: true, text: "Correct. imagePullSecrets tells the kubelet which registry credential Secret to use when pulling the private image." },
            { correct: false, text: "Incorrect. Labels are visible metadata and are not a secure registry credential mechanism." },
            { correct: false, text: "Incorrect. clusterIP is a networking address and is not a credential field." },
            { correct: false, text: "Incorrect. Never prevents pulls and depends on an already-present local image; it does not authenticate to the registry." },
            { correct: true, text: "Correct. A Docker config registry Secret is the standard Kubernetes object for storing credentials used to authenticate image pulls." }
        ],
        glossary: [
            "imagePullSecrets: Pod spec field referencing registry credential Secrets.",
            "kubernetes.io/dockerconfigjson: Secret type storing Docker config registry credentials.",
            "kubelet: Node agent that pulls and runs Pod containers.",
            "OCI registry: Container registry implementing the OCI distribution specification.",
            "clusterIP: Service field assigning the internal virtual IP."
        ],
        generalExplanation: [
            "For a private registry that uses username/password authentication, create a registry credential Secret and reference it with `imagePullSecrets` in the Pod template.",
            "Microsoft Entra authentication is not supported by the third-party registry, so a Docker config Secret is the appropriate mechanism.",
            "Reference: https://learn.microsoft.com/en-us/azure/aks/cluster-container-registry-integration"
        ],
        realWorld: [
            "Pulling images from a private third-party registry in AKS using imagePullSecrets.",
            "Managing registry credentials as Kubernetes Secrets for non-Entra registries."
        ]
    },
    {
        id: 46,
        title: "OpenTelemetry Baggage for propagated business context",
        domain: "D3.2 | Secure, monitor, and troubleshoot Azure solutions",
        prompt: "A request carries business context `tenant.id=contoso` that should propagate across service boundaries and be available to downstream instrumentation even when it is not a property of one particular span. The value is not a secret.\n\nWhich OpenTelemetry mechanism is designed for this propagated contextual data?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Reuse the tenant ID as the trace ID.", correct: false },
            { letter: "B", text: "Use OpenTelemetry Baggage and ensure the configured propagator injects/extracts it.", correct: true },
            { letter: "C", text: "Store the tenant only in a local variable inside the first service.", correct: false },
            { letter: "D", text: "Write the tenant into the container image tag.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Trace IDs have a required tracing format and should not be replaced by business identifiers." },
            { correct: true, text: "Correct. Baggage is intended for context values that propagate with distributed context across process boundaries." },
            { correct: false, text: "Incorrect. A local variable does not cross service/process boundaries." },
            { correct: false, text: "Incorrect. Deployment artifact metadata is unrelated to per-request distributed context propagation." }
        ],
        glossary: [
            "Baggage: OpenTelemetry mechanism for propagating key-value context across services.",
            "Propagator: OpenTelemetry component injecting and extracting context headers.",
            "Trace ID: Identifier shared by all spans in a distributed trace.",
            "Distributed context: Propagation state carried across process boundaries.",
            "Span attribute: Key-value data describing a specific span."
        ],
        generalExplanation: [
            "Use Baggage for non-secret business context that must propagate across distributed calls; span attributes remain appropriate for data describing a particular span.",
            "Baggage is propagated via configured propagators across service boundaries.",
            "Reference: https://opentelemetry.io/docs/concepts/signals/baggage/"
        ],
        realWorld: [
            "Propagating tenant identifiers across microservices for downstream instrumentation.",
            "Using Baggage to carry non-secret request context through distributed traces."
        ]
    },
    {
        id: 47,
        title: "Redis vector range query for distance threshold semantics",
        domain: "D3.1 | Develop AI solutions using Azure data management services",
        prompt: "A Redis vector search must return every document whose embedding lies within a specified distance threshold from the query vector. The number of matching documents is not known in advance, so a fixed top-K result is not the intended semantic.\n\nWhich vector-search pattern best fits the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Sort all cache keys alphabetically and take the first 100.", correct: false },
            { letter: "B", text: "Use only a Redis key prefix filter and no vector condition.", correct: false },
            { letter: "C", text: "Use KNN with `K=1` and repeat it until the same result appears.", correct: false },
            { letter: "D", text: "Use a vector range query with the required radius/threshold.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Lexicographic key order is unrelated to vector similarity." },
            { correct: false, text: "Incorrect. A prefix limits keys but does not evaluate embedding distance." },
            { correct: false, text: "Incorrect. Repeated top-1 nearest-neighbor queries do not define a distance threshold or enumerate every match within a radius." },
            { correct: true, text: "Correct. A vector range query selects all vectors within a distance boundary rather than choosing a fixed number of nearest neighbors." }
        ],
        glossary: [
            "Vector range query: Redis vector search returning all vectors within a distance threshold.",
            "KNN: K-nearest neighbors search returning a fixed number of nearest vectors.",
            "Distance threshold: Maximum acceptable distance for matching vectors.",
            "Radius: Alternative term for distance threshold in vector search.",
            "RediSearch: Redis module providing vector search capabilities."
        ],
        generalExplanation: [
            "Use a vector range query when the business rule is a distance threshold rather than a fixed number of nearest neighbors.",
            "Range queries return every vector within the radius, matching the intended semantic.",
            "Reference: https://learn.microsoft.com/en-us/azure/redis/how-to-vector-search"
        ],
        realWorld: [
            "Implementing semantic deduplication by returning all embeddings within a distance threshold.",
            "Using vector range queries for compliance-style similarity rules rather than top-K retrieval."
        ]
    },
    {
        id: 48,
        title: "kubectl rollout undo to restore previous Deployment revision",
        domain: "D2.3 | Deploy and operate AKS workloads",
        prompt: "A new AKS Deployment revision is unhealthy after a manifest update. The previous Deployment revision was healthy, and the team wants Kubernetes to restore that prior Deployment configuration immediately.\n\nWhich command is most appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Run `kubectl rollout undo deployment/embedding-api`.", correct: true },
            { letter: "B", text: "Run `kubectl logs deployment/embedding-api --previous`.", correct: false },
            { letter: "C", text: "Run `kubectl drain deployment/embedding-api`.", correct: false },
            { letter: "D", text: "Run `kubectl delete service embedding-api`.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Deployment rollout history can be used by rollout undo to restore a previous revision configuration." },
            { correct: false, text: "Incorrect. Logs can help diagnosis but do not roll the Deployment back to an earlier revision." },
            { correct: false, text: "Incorrect. Drain operates on nodes, not Deployment revision history." },
            { correct: false, text: "Incorrect. Deleting the Service does not revert the Deployment and would remove network access." }
        ],
        glossary: [
            "kubectl rollout undo: Command reverting a Deployment to a previous revision.",
            "Deployment revision: Versioned snapshot of a Deployment configuration.",
            "kubectl drain: Command evicting Pods from a node for maintenance.",
            "Rollout history: Recorded Deployment revisions available for rollback.",
            "Service: Kubernetes object exposing Pods via a stable endpoint."
        ],
        generalExplanation: [
            "Use `kubectl rollout undo` when a Deployment must be rolled back to a previously recorded revision.",
            "Deployment revision history enables quick restoration of a healthy configuration.",
            "Reference: https://learn.microsoft.com/en-us/azure/aks/kubernetes-walkthrough"
        ],
        realWorld: [
            "Rolling back an unhealthy AKS Deployment revision to the prior healthy configuration.",
            "Using rollout history during incident response to restore service quickly."
        ]
    },
    {
        id: 49,
        title: "pgvector HNSW VACUUM sequence: REINDEX then VACUUM",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A table with a large HNSW index has slow VACUUM maintenance. The team can perform online maintenance and wants the pgvector-recommended sequence that can make HNSW vacuuming faster.\n\nWhich TWO operations should be performed in that sequence?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Disable autovacuum permanently for the database.", correct: false },
            { letter: "B", text: "Run `VACUUM documents` after the reindex completes.", correct: true },
            { letter: "C", text: "Drop the vector column before VACUUM.", correct: false },
            { letter: "D", text: "Run `REINDEX INDEX CONCURRENTLY embedding_hnsw_idx` first.", correct: true },
            { letter: "E", text: "Set `ivfflat.probes` to the number of HNSW graph layers.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Permanently disabling autovacuum creates broader maintenance risks and is not the recommended HNSW sequence." },
            { correct: true, text: "Correct. After rebuilding the HNSW index, vacuum the table to complete the maintenance sequence." },
            { correct: false, text: "Incorrect. Dropping the data would destroy the embedding workload and is not a maintenance optimization." },
            { correct: true, text: "Correct. pgvector recommends reindexing the HNSW index first when VACUUM performance is poor; CONCURRENTLY reduces write blocking in production scenarios." },
            { correct: false, text: "Incorrect. IVFFlat probe settings do not tune HNSW VACUUM behavior." }
        ],
        glossary: [
            "VACUUM: PostgreSQL maintenance operation reclaiming dead tuples.",
            "REINDEX CONCURRENTLY: Rebuilds an index without blocking writes.",
            "HNSW: Graph-based approximate nearest-neighbor index.",
            "autovacuum: PostgreSQL background process reclaiming dead tuples automatically.",
            "ivfflat.probes: pgvector IVFFlat query-time parameter."
        ],
        generalExplanation: [
            "For slow HNSW VACUUM operations, pgvector recommends reindexing the HNSW index first and then vacuuming the table.",
            "Using `REINDEX INDEX CONCURRENTLY` keeps the operation online-friendly.",
            "Reference: https://learn.microsoft.com/en-us/azure/postgresql/flexible-server/how-to-use-pgvector"
        ],
        realWorld: [
            "Improving slow VACUUM maintenance on tables with large HNSW indexes.",
            "Running online REINDEX and VACUUM sequences during maintenance windows."
        ]
    },
    {
        id: 50,
        title: "AKS HPA CPU utilization requires container resource requests",
        domain: "D2.3 | Deploy and operate AKS workloads",
        prompt: "An AKS Deployment is scaled by an HPA with a target of 70% CPU utilization. CPU usage is visible in metrics, but the HPA reports that it cannot compute utilization for the Pods.\n\nWhich configuration should you verify first?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Change the Deployment strategy from RollingUpdate to Recreate.", correct: false },
            { letter: "B", text: "Increase the Service `targetPort` to 70.", correct: false },
            { letter: "C", text: "Verify that the containers define appropriate CPU `resources.requests` values.", correct: true },
            { letter: "D", text: "Add an image pull secret to the Deployment.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Deployment rollout strategy does not provide the HPA with per-Pod CPU request values." },
            { correct: false, text: "Incorrect. Service port routing does not define the CPU baseline used by HPA utilization calculations." },
            { correct: true, text: "Correct. CPU utilization targets are computed relative to requested CPU; missing requests can prevent the HPA from calculating the utilization metric." },
            { correct: false, text: "Incorrect. Registry authentication does not supply CPU resource requests for HPA calculations." }
        ],
        glossary: [
            "HPA: Horizontal Pod Autoscaler computing desired replicas from metrics.",
            "resources.requests: Container resource request values used as utilization baselines.",
            "CPU utilization: Ratio of CPU usage to CPU request.",
            "targetPort: Service field defining the container port receiving traffic.",
            "RollingUpdate: Deployment strategy replacing Pods gradually."
        ],
        generalExplanation: [
            "Resource-based HPA utilization depends on container resource requests. Verify CPU requests before tuning the target percentage.",
            "Missing CPU requests prevent the HPA from computing utilization.",
            "Reference: https://learn.microsoft.com/en-us/azure/aks/horizontal-pod-autoscale"
        ],
        realWorld: [
            "Fixing HPA utilization calculations by adding CPU requests to Deployment containers.",
            "Diagnosing HPA metrics errors in AKS caused by missing resource requests."
        ]
    },
    {
        id: 51,
        title: "Cosmos DB populate_index_metrics for query troubleshooting",
        domain: "D3.1 | Develop AI solutions using Azure data management services",
        prompt: "A Cosmos DB query is unexpectedly expensive. The team is unsure whether the current indexing policy supports the filter and sort paths efficiently. They want diagnostic information about indexes used and potential index recommendations for this query, without enabling the extra diagnostics permanently.\n\nWhat should the Python developer enable for this troubleshooting run?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Disable indexing on every property before rerunning the query.", correct: false },
            { letter: "B", text: "Set the account consistency level to Strong for one query.", correct: false },
            { letter: "C", text: "Run the query with `populate_index_metrics=True` and inspect the returned index-utilization metrics.", correct: true },
            { letter: "D", text: "Convert the query into a point read without knowing an item ID.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Removing indexes would usually increase scan cost and does not provide the requested diagnostics." },
            { correct: false, text: "Incorrect. Consistency controls read guarantees and does not report index utilization." },
            { correct: true, text: "Correct. Index metrics show how existing indexes were used and can identify potentially useful index paths; they are intended for targeted troubleshooting because they add overhead." },
            { correct: false, text: "Incorrect. Point reads require an item identifier and partition key and cannot replace an arbitrary query solely to obtain index diagnostics." }
        ],
        glossary: [
            "populate_index_metrics: Cosmos DB SDK option returning index utilization details.",
            "Indexing policy: Cosmos DB container configuration defining indexed paths.",
            "Point read: Direct read of a single item by ID and partition key.",
            "RU: Request unit, Cosmos DB's measure of request cost.",
            "Index recommendation: Diagnostic suggestion to improve query indexing."
        ],
        generalExplanation: [
            "Enable Cosmos DB index metrics only while diagnosing query performance, then inspect the index-utilization information to guide indexing changes.",
            "The diagnostics add overhead and should not be permanently enabled in production.",
            "Reference: https://learn.microsoft.com/en-us/azure/cosmos-db/nosql/index-metrics"
        ],
        realWorld: [
            "Troubleshooting expensive Cosmos DB queries by inspecting index utilization metrics.",
            "Temporarily enabling index metrics during performance investigations."
        ]
    },
    {
        id: 52,
        title: "KQL mv-expand for dynamic array properties",
        domain: "D3.2 | Secure, monitor, and troubleshoot Azure solutions",
        prompt: "`AppTraces.Properties` contains a dynamic array property named `models`, for example `models = [\"embed-v3\", \"reranker-v2\"]`. Operations wants one row per model value so it can count how often each model appears.\n\nWhich KQL operator should be used to expand the array into individual rows?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use `mv-expand` on the dynamic array value.", correct: true },
            { letter: "B", text: "Use `serialize` to convert the array into multiple telemetry tables.", correct: false },
            { letter: "C", text: "Use `distinct Properties` only.", correct: false },
            { letter: "D", text: "Use `take 1` before reading `Properties`.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. mv-expand expands elements of a dynamic array or property bag into separate records that can then be summarized." },
            { correct: false, text: "Incorrect. serialize marks row order and does not expand dynamic arrays." },
            { correct: false, text: "Incorrect. distinct deduplicates complete values but does not emit one row per array element." },
            { correct: false, text: "Incorrect. take limits rows and does not expand array elements." }
        ],
        glossary: [
            "mv-expand: KQL operator expanding dynamic arrays into multiple rows.",
            "dynamic: KQL type for structured values like arrays or JSON objects.",
            "AppTraces: Application Insights table storing trace telemetry.",
            "serialize: KQL operator marking row order for downstream operations.",
            "summarize: KQL operator aggregating rows by group."
        ],
        generalExplanation: [
            "Use `mv-expand` when a dynamic array must be unnested into one row per element before aggregation.",
            "After expansion, `summarize` can count occurrences of each model value.",
            "Reference: https://learn.microsoft.com/en-us/azure/data-explorer/kusto/query/mvexpandoperator"
        ],
        realWorld: [
            "Counting model usage from dynamic arrays stored in AppTraces properties.",
            "Unnesting dynamic array fields in KQL before aggregation."
        ]
    },
    {
        id: 53,
        title: "Python Functions shared-memory transfer settings",
        domain: "D1.1 | Configure HTTP and Functions triggers",
        prompt: "A Python Function frequently transfers large byte payloads between the Functions host and Python worker, and profiling shows serialization/copy overhead is a throughput bottleneck. The hosting environment supports Python shared-memory transfer.\n\nWhich TWO app settings are used together to enable and size that shared-memory path?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Set `FUNCTIONS_WORKER_RUNTIME=dotnet`.", correct: false },
            { letter: "B", text: "Set `FUNCTIONS_WORKER_SHARED_MEMORY_DATA_TRANSFER_ENABLED=1`.", correct: true },
            { letter: "C", text: "Set `DOCKER_SHM_SIZE` to an appropriate shared-memory size in bytes.", correct: true },
            { letter: "D", text: "Set `AzureWebJobsFeatureFlags=EnableWorkerIndexing` only.", correct: false },
            { letter: "E", text: "Set `WEBSITES_PORT` to the payload size.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Changing the language worker to .NET would not tune the Python worker and would conflict with the Python application." },
            { correct: true, text: "Correct. This enables shared-memory data transfer for the Python worker." },
            { correct: true, text: "Correct. When shared-memory transfer is enabled, DOCKER_SHM_SIZE controls the available shared-memory size." },
            { correct: false, text: "Incorrect. That feature flag is not the documented pair for enabling and sizing Python host-worker shared-memory transfer." },
            { correct: false, text: "Incorrect. WEBSITES_PORT configures networking for classic custom containers and is unrelated to Python worker shared memory." }
        ],
        glossary: [
            "FUNCTIONS_WORKER_SHARED_MEMORY_DATA_TRANSFER_ENABLED: App setting enabling Python shared-memory data transfer.",
            "DOCKER_SHM_SIZE: Environment setting sizing shared memory available to the container.",
            "Shared memory: IPC mechanism avoiding copies between host and worker.",
            "Python worker: Language worker process executing Python Functions code.",
            "Payload: Byte data transferred between host and worker."
        ],
        generalExplanation: [
            "Enable Python shared-memory transfer with `FUNCTIONS_WORKER_SHARED_MEMORY_DATA_TRANSFER_ENABLED=1` and size the shared memory with `DOCKER_SHM_SIZE`.",
            "Shared memory reduces serialization/copy overhead for large byte payloads.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-functions/functions-reference-python"
        ],
        realWorld: [
            "Improving Python Functions throughput for large byte payloads using shared memory.",
            "Sizing `DOCKER_SHM_SIZE` for workloads transferring big payloads between host and worker."
        ]
    },
    {
        id: 54,
        title: "Event Grid non-retryable HTTP 400 responses and dead-lettering",
        domain: "D1.2 | Consume and process Event Grid events",
        prompt: "An Event Grid webhook returns HTTP 400 for an event that violates the endpoint contract. Dead-lettering is enabled. The team observes that Event Grid does not perform the normal exponential retry sequence for that event.\n\nWhich behavior best explains this result?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Certain non-retryable client/configuration responses such as HTTP 400 are sent toward dead-letter handling instead of following the normal retry schedule.", correct: true },
            { letter: "B", text: "The event TTL is ignored whenever dead-lettering is configured.", correct: false },
            { letter: "C", text: "Event Grid always retries HTTP 400 exactly 30 times before dead-lettering.", correct: false },
            { letter: "D", text: "The event was automatically completed by a Service Bus receiver.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Event Grid treats some client/configuration errors as non-retryable because repeating the same request is unlikely to fix the problem." },
            { correct: false, text: "Incorrect. Dead-lettering does not eliminate TTL and retry-policy semantics for retryable failures." },
            { correct: false, text: "Incorrect. HTTP 400 is not handled like a transient retryable server error under the normal retry sequence." },
            { correct: false, text: "Incorrect. The destination is an Event Grid webhook, so Service Bus settlement is not involved." }
        ],
        glossary: [
            "Dead-lettering: Event Grid feature storing undelivered events in storage.",
            "Non-retryable: Error class not retried under normal retry policy.",
            "Exponential retry: Retry schedule increasing delay between attempts.",
            "Event TTL: Maximum time Event Grid attempts delivery.",
            "Webhook: HTTPS endpoint receiving Event Grid deliveries."
        ],
        generalExplanation: [
            "Event Grid does not retry every HTTP failure. Certain client/configuration errors are treated as non-retryable and are dead-lettered or dropped according to the subscription configuration.",
            "HTTP 400 responses often indicate contract violations that retries will not fix.",
            "Reference: https://learn.microsoft.com/en-us/azure/event-grid/delivery-and-retry"
        ],
        realWorld: [
            "Understanding why Event Grid dead-letters HTTP 400 responses without normal retries.",
            "Configuring dead-lettering for non-retryable client errors in Event Grid subscriptions."
        ]
    },
    {
        id: 55,
        title: "Deactivate unused Container Apps revision to stop replicas",
        domain: "D2.2 | Configure Azure Container Apps storage and volumes",
        prompt: "An Azure Container App runs in multiple-revision mode. Revision `api--old` receives 0% traffic, but it is still active and keeps replicas running. The team wants to stop those replicas without deleting the Container App or changing the active production revision.\n\nWhich action should the team take?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Switch the app to external ingress and leave the revision active.", correct: false },
            { letter: "B", text: "Set the production revision's traffic weight to 100% again.", correct: false },
            { letter: "C", text: "Run `az containerapp revision deactivate` for `api--old`.", correct: true },
            { letter: "D", text: "Delete the Container Apps environment.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Ingress exposure does not deactivate a revision or stop its replicas." },
            { correct: false, text: "Incorrect. The old revision already has 0% traffic; traffic weight alone does not deactivate an active revision." },
            { correct: true, text: "Correct. Deactivating the unused revision stops its running replicas while leaving the Container App and other revisions intact." },
            { correct: false, text: "Incorrect. Deleting the environment would remove far more resources than the unused revision and is not an appropriate revision-management action." }
        ],
        glossary: [
            "Revision: Immutable snapshot of a Container App configuration.",
            "Multiple-revision mode: Container Apps mode allowing multiple active revisions.",
            "Traffic weight: Percentage of traffic routed to a revision.",
            "az containerapp revision deactivate: CLI command deactivating a revision.",
            "Replica: Individual instance of a Container App revision."
        ],
        generalExplanation: [
            "In multiple-revision mode, an old revision can remain active even with no traffic. Deactivate that specific revision to stop its replicas while preserving the app and the production revision.",
            "Traffic weight changes alone do not stop active replicas.",
            "Reference: https://learn.microsoft.com/en-us/azure/container-apps/revisions"
        ],
        realWorld: [
            "Stopping replicas of an unused Container Apps revision to reduce cost.",
            "Managing multiple-revision Container Apps during blue/green deployments."
        ]
    },
    {
        id: 56,
        title: "AKS NetworkPolicy namespaceSelector and podSelector in same peer",
        domain: "D2.3 | Deploy and operate AKS workloads",
        prompt: "AKS NetworkPolicy enforcement is enabled. Pods for `vector-api` run in namespace `ai` and listen on TCP 8080. They must accept traffic only from Pods labeled `role=frontend` in namespaces labeled `access=vector`.\n\nWhich ingress `from` configuration enforces BOTH conditions for the same source?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use only `podSelector: {matchLabels: {role: frontend}}` and set `policyTypes: [Ingress, Egress]`.", correct: false },
            { letter: "B", text: "Use one `from` entry containing both selectors: `- from:` ` - namespaceSelector:` ` matchLabels: {access: vector}` ` podSelector:` ` matchLabels: {role: frontend}`", correct: true },
            { letter: "C", text: "Use only `namespaceSelector: {matchLabels: {access: vector}}` and rely on port 8080 to identify frontend Pods.", correct: false },
            { letter: "D", text: "Use two separate `from` entries, one with `namespaceSelector: {access: vector}` and one with `podSelector: {role: frontend}`.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A Pod selector alone does not enforce the required source-namespace label condition." },
            { correct: true, text: "Correct. When `namespaceSelector` and `podSelector` are in the same `from` item, both conditions apply to the source: the namespace must match and the Pod in that namespace must match." },
            { correct: false, text: "Incorrect. The port limits destination traffic but does not identify which source Pods have the required `role=frontend` label." },
            { correct: false, text: "Incorrect. Separate `from` list items are alternatives (OR). That would allow any Pod from the matching namespaces or matching Pods from other applicable namespaces, rather than requiring both conditions." }
        ],
        glossary: [
            "NetworkPolicy: Kubernetes object controlling Pod ingress and egress traffic.",
            "namespaceSelector: NetworkPolicy peer selector matching namespace labels.",
            "podSelector: NetworkPolicy peer selector matching Pod labels.",
            "Ingress: NetworkPolicy direction controlling incoming traffic.",
            "Peer entry: NetworkPolicy `from` item defining allowed source selectors."
        ],
        generalExplanation: [
            "To require both a source namespace label and a source Pod label, place `namespaceSelector` and `podSelector` in the same NetworkPolicy peer entry. Separate peer entries are ORed.",
            "Combining selectors in one peer entry ANDs the conditions.",
            "Reference: https://learn.microsoft.com/en-us/azure/aks/use-network-policies"
        ],
        realWorld: [
            "Restricting vector API ingress to frontend Pods in explicitly labeled namespaces.",
            "Using combined NetworkPolicy selectors to enforce least-privilege east-west traffic."
        ]
    },
    {
        id: 57,
        title: "Cosmos DB all-versions-and-deletes change feed mode",
        domain: "D3.1 | Develop AI solutions using Azure data management services",
        prompt: "An audit processor must see every create, intermediate update, and delete that occurred within the account's configured continuous-backup retention window. The account is Azure Cosmos DB for NoSQL.\n\nWhich change-feed capability is required?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use Session consistency and preserve the session token.", correct: false },
            { letter: "B", text: "Run a normal SQL query with `ORDER BY _ts` once per hour.", correct: false },
            { letter: "C", text: "Use latest-version mode starting from the beginning of the container.", correct: false },
            { letter: "D", text: "Use all-versions-and-deletes change feed mode with continuous backup configured.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Session consistency provides read-your-writes guarantees within a session; it is not an item-change history mechanism." },
            { correct: false, text: "Incorrect. A query over current items cannot reconstruct deleted items or all intermediate versions." },
            { correct: false, text: "Incorrect. Latest-version mode does not expose every intermediate version and does not capture deleted items." },
            { correct: true, text: "Correct. This mode records creates, intermediate updates, and deletes, and its history is bounded by the continuous-backup retention period." }
        ],
        glossary: [
            "Change feed: Cosmos DB feature streaming item changes.",
            "all-versions-and-deletes: Change feed mode capturing intermediate versions and deletes.",
            "Continuous backup: Cosmos DB backup mode enabling point-in-time restore.",
            "Latest-version mode: Change feed mode exposing only the latest version per item.",
            "Retention window: Time period backup or change history is retained."
        ],
        generalExplanation: [
            "Use the all-versions-and-deletes mode when the consumer needs intermediate versions and delete records; this mode requires continuous backup and is limited to that retention period.",
            "Latest-version mode does not capture deletes or all intermediate updates.",
            "Reference: https://learn.microsoft.com/en-us/azure/cosmos-db/nosql/change-feed-modes"
        ],
        realWorld: [
            "Building an audit log capturing every Cosmos DB item version and deletion within the backup retention window.",
            "Using all-versions-and-deletes change feed mode for compliance audit processors."
        ]
    },
    {
        id: 58,
        title: "FUNCTIONS_WORKER_PROCESS_COUNT for Python language workers",
        domain: "D1.1 | Configure HTTP and Functions triggers",
        prompt: "A Python Azure Functions app is CPU-bound and currently has one Python language worker process per host instance. The plan has multiple CPU cores available, and load testing shows one worker cannot use the available CPU effectively.\n\nWhich app setting directly controls the number of Python language worker processes per Functions host?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`FUNCTIONS_EXTENSION_VERSION`", correct: false },
            { letter: "B", text: "`AzureWebJobsStorage__queueServiceUri`", correct: false },
            { letter: "C", text: "`WEBSITE_WARMUP_PATH`", correct: false },
            { letter: "D", text: "`FUNCTIONS_WORKER_PROCESS_COUNT`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. This pins the Functions runtime major version and does not set Python worker process count." },
            { correct: false, text: "Incorrect. This configures an identity-based storage service endpoint and does not control language worker processes." },
            { correct: false, text: "Incorrect. This is an App Service warm-up path setting, not a Functions Python concurrency setting." },
            { correct: true, text: "Correct. This setting increases the number of language worker processes per host, up to the supported limit, allowing Functions to distribute concurrent invocations across workers." }
        ],
        glossary: [
            "FUNCTIONS_WORKER_PROCESS_COUNT: App setting controlling language worker process count per Functions host.",
            "Language worker: Process executing Functions language-specific code.",
            "Functions host: Runtime process hosting the Functions app.",
            "CPU-bound: Workload dominated by CPU computation.",
            "Concurrency: Simultaneous invocations handled by the app."
        ],
        generalExplanation: [
            "Use `FUNCTIONS_WORKER_PROCESS_COUNT` to tune the number of Python language workers on each Functions host instance, validating the result with load testing.",
            "More workers can improve CPU-bound throughput when multiple cores are available.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-functions/functions-app-settings"
        ],
        realWorld: [
            "Increasing Python Functions CPU-bound throughput by raising `FUNCTIONS_WORKER_PROCESS_COUNT`.",
            "Load-testing worker process counts for CPU-heavy Functions apps."
        ]
    },
    {
        id: 59,
        title: "App Configuration key filter and trim_prefixes",
        domain: "D3.2 | Secure, monitor, and troubleshoot Azure solutions",
        prompt: "Azure App Configuration contains keys: `Ranking/Model`, `Ranking/Timeout`, `Billing/Endpoint`. A Python service should load only the `Ranking/*` settings and expose them in the provider dictionary as `Model` and `Timeout` without the `Ranking/` prefix.\n\nWhich TWO provider configurations are required?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Use `SettingSelector(key_filter=\"Ranking/*\")` (or the equivalent supported prefix filter) to select the Ranking keys.", correct: true },
            { letter: "B", text: "Use a selector with `key_filter=\"Billing/*\"`.", correct: false },
            { letter: "C", text: "Set `feature_flag_enabled=True`.", correct: false },
            { letter: "D", text: "Pass `trim_prefixes=[\"Ranking/\"]` when loading the provider.", correct: true },
            { letter: "E", text: "Use a snapshot selector and omit all key filters.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. A key filter restricts the loaded settings to the required Ranking prefix." },
            { correct: false, text: "Incorrect. That selects the unrelated Billing settings rather than the required Ranking keys." },
            { correct: false, text: "Incorrect. Feature-flag loading does not filter or rename ordinary Ranking configuration keys." },
            { correct: true, text: "Correct. Prefix trimming removes `Ranking/` from the loaded dictionary keys, exposing `Model` and `Timeout`." },
            { correct: false, text: "Incorrect. A snapshot is not required for this key-prefix selection and would not by itself trim the prefix." }
        ],
        glossary: [
            "SettingSelector: App Configuration provider class selecting keys by filter.",
            "key_filter: Selector field restricting which keys are loaded.",
            "trim_prefixes: Provider option removing prefixes from loaded dictionary keys.",
            "App Configuration: Azure service for centralized configuration settings.",
            "feature_flag_enabled: Provider option loading feature flags separately."
        ],
        generalExplanation: [
            "Select the required key prefix and trim that same prefix during provider load. Filtering determines which settings are loaded; `trim_prefixes` changes how those keys appear in the resulting configuration dictionary.",
            "Both configurations are needed to load only Ranking settings and expose them without the prefix.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-app-configuration/howto-load-key-values-dotnet"
        ],
        realWorld: [
            "Loading only namespaced configuration keys in a Python service using App Configuration filters.",
            "Trimming key prefixes so application code sees simple setting names."
        ]
    },
    {
        id: 60,
        title: "App Configuration provider replica discovery for geo-replicas",
        domain: "D3.2 | Secure, monitor, and troubleshoot Azure solutions",
        prompt: "An Azure App Configuration store has geo-replicas. A Python service connects through the provider by using the store endpoint and `DefaultAzureCredential`. The team wants the provider to discover replicas and use them when the primary endpoint is unavailable, without maintaining a manual list of replica endpoints in application code.\n\nWhich provider behavior should remain enabled?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use a Key Vault secret version as the replica selector.", correct: false },
            { letter: "B", text: "Replica discovery in the Azure App Configuration Python provider.", correct: true },
            { letter: "C", text: "Set every configuration key to read-only.", correct: false },
            { letter: "D", text: "Disable replica discovery and hard-code only the primary endpoint.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Key Vault secret versioning is unrelated to App Configuration replica discovery." },
            { correct: true, text: "Correct. Replica discovery lets the provider discover configured replicas and use them for resilience/load-balancing behavior without a manually maintained endpoint list." },
            { correct: false, text: "Incorrect. Read-only key status controls modification of settings, not endpoint discovery or geo-replica failover." },
            { correct: false, text: "Incorrect. That removes the provider's ability to discover and use replicas when the primary endpoint has an issue." }
        ],
        glossary: [
            "Geo-replica: Read-only replica of an App Configuration store in another region.",
            "Replica discovery: Provider behavior discovering configured replicas automatically.",
            "DefaultAzureCredential: Azure Identity credential chain used for authentication.",
            "App Configuration provider: SDK component loading settings from App Configuration.",
            "Failover: Switching to a replica when the primary endpoint is unavailable."
        ],
        generalExplanation: [
            "The Python App Configuration provider supports geo-replication through replica discovery. Keeping replica discovery enabled allows the provider to discover and use store replicas rather than requiring endpoint lists in application logic.",
            "Replica discovery improves resilience when the primary endpoint is unavailable.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-app-configuration/concept-geo-replication"
        ],
        realWorld: [
            "Configuring a Python service to fail over to App Configuration geo-replicas automatically.",
            "Using replica discovery to avoid hard-coded endpoint lists in application code."
        ]
    }
];