const originalQuestions = [
    {
        id: 1,
        title: "Identity-based Event Grid output binding topicEndpointUri setting",
        domain: "D1.4 | Connect to and consume Azure services",
        prompt: "A Python Azure Function publishes events through an Event Grid output binding named `EventsConnection`. The team is replacing a topic key with managed identity authentication.\n\nWhich application setting is the defining endpoint value for this identity-based Event Grid output connection?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`EventsConnection__blobServiceUri=https://.blob.core.windows.net`", correct: false },
            { letter: "B", text: "`EventsConnection__topicEndpointUri=https://.-1.eventgrid.azure.net/api/events`", correct: true },
            { letter: "C", text: "`EventsConnection__fullyQualifiedNamespace=.servicebus.windows.net`", correct: false },
            { letter: "D", text: "`EventsConnection__secretVersion=latest`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Blob service URI configures Storage bindings, not Event Grid." },
            { correct: true, text: "Correct. Identity-based Event Grid output bindings use the connection prefix with topicEndpointUri to identify the target topic endpoint." },
            { correct: false, text: "Incorrect. fullyQualifiedNamespace is used by services such as Service Bus and Event Hubs, not Event Grid output topics." },
            { correct: false, text: "Incorrect. A secret-version setting is not how the Event Grid output binding identifies its target endpoint." }
        ],
        glossary: [
            "Identity-based connection: Functions binding configuration using managed identity instead of a connection string.",
            "`topicEndpointUri`: Setting suffix identifying the Event Grid topic endpoint for an output binding.",
            "Connection prefix: The `connection` property value used as the prefix for identity-based settings.",
            "`fullyQualifiedNamespace`: Setting suffix used by Service Bus and Event Hubs identity-based connections.",
            "Event Grid output binding: Functions binding that publishes events to an Event Grid topic."
        ],
        generalExplanation: [
            "For an identity-based Azure Functions Event Grid output binding, the connection prefix maps to a topicEndpointUri setting for the target topic.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-event-grid-output?tabs=python-v2"
        ],
        realWorld: [
            "Functions that publish to Event Grid use managed identity and a topicEndpointUri app setting to avoid storing topic keys in configuration.",
            "Identity-based connections simplify secret rotation and improve security posture."
        ]
    },
    {
        id: 2,
        title: "KQL dcount distinct authenticated users per operation",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "Application Insights logs contain one request row per API request. The `UserAuthenticatedId` column identifies the authenticated user and `Name` identifies the API operation. All requests in this scenario have a populated `UserAuthenticatedId`. You need the approximate number of distinct authenticated users who called each operation during the last 24 hours.\n\nWhich KQL query is most appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`AppRequests | where TimeGenerated > ago(24h) | summarize Users=count() by UserAuthenticatedId`", correct: false },
            { letter: "B", text: "`AppRequests | where TimeGenerated > ago(24h) | summarize Users=sum(DurationMs) by Name`", correct: false },
            { letter: "C", text: "`AppRequests | where TimeGenerated > ago(24h) | order by UserAuthenticatedId | take 1`", correct: false },
            { letter: "D", text: "`AppRequests | where TimeGenerated > ago(24h) | summarize Users=dcount(UserAuthenticatedId) by Name`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. This counts request rows per authenticated user rather than distinct authenticated users per API operation." },
            { correct: false, text: "Incorrect. Summing duration measures elapsed request time, not the number of distinct authenticated users." },
            { correct: false, text: "Incorrect. Taking one ordered row does not calculate distinct authenticated-user cardinality." },
            { correct: true, text: "Correct. dcount(UserAuthenticatedId) estimates the number of distinct authenticated users in each API-operation group." }
        ],
        glossary: [
            "`dcount`: KQL aggregation estimating distinct value cardinality.",
            "`summarize ... by`: KQL operator grouping and aggregating rows.",
            "`UserAuthenticatedId`: Application Insights column identifying authenticated users.",
            "`Name`: Application Insights request column identifying the operation.",
            "`AppRequests`: Application Insights table for incoming request telemetry."
        ],
        generalExplanation: [
            "Use dcount(UserAuthenticatedId) with summarize ... by Name to estimate the number of distinct authenticated users for each API operation.",
            "Reference: https://learn.microsoft.com/en-us/azure/data-explorer/kusto/query/dcount-aggfunction"
        ],
        realWorld: [
            "Product analytics dashboards use dcount on user identifiers to report unique active users per endpoint without exact cardinality overhead.",
            "dcount scales to large datasets and is the standard KQL pattern for distinct counts."
        ]
    },
    {
        id: 3,
        title: "Service Bus peek_messages non-destructive diagnostics",
        domain: "D1.3 | Connect to and consume Azure services",
        prompt: "An operations dashboard needs to inspect several currently available Service Bus queue messages for diagnostics without locking them and without removing them from the queue. The dashboard must not settle those inspected messages.\n\nWhich Python SDK operation best matches this requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use ReceiveAndDelete mode and stop before processing the returned messages.", correct: false },
            { letter: "B", text: "Use `receiver.receive_messages(...)` in Peek-Lock mode and immediately complete every message.", correct: false },
            { letter: "C", text: "Dead-letter each message after reading its body.", correct: false },
            { letter: "D", text: "Use `receiver.peek_messages(...)`.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. ReceiveAndDelete removes messages as they are received, which is destructive." },
            { correct: false, text: "Incorrect. Receiving in Peek-Lock acquires locks, and completing messages removes them, violating the non-destructive inspection requirement." },
            { correct: false, text: "Incorrect. Dead-lettering moves messages out of the active queue and is not a read-only diagnostic operation." },
            { correct: true, text: "Correct. Peeking browses available messages without taking a message lock or removing them, which is appropriate for diagnostic inspection." }
        ],
        glossary: [
            "`peek_messages`: Service Bus browse operation returning messages without locks.",
            "Peek-Lock: Receive mode locking messages until settlement.",
            "ReceiveAndDelete: Receive mode removing messages on receipt.",
            "Dead-letter queue: Subqueue for undeliverable messages.",
            "Settlement: Completing, abandoning, or dead-lettering a locked message."
        ],
        generalExplanation: [
            "peek_messages() is the Service Bus browse operation for inspecting messages without acquiring locks or removing them.",
            "Peeked messages are not settlement candidates.",
            "Reference: https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-python-how-to-use-queues"
        ],
        realWorld: [
            "Operations dashboards peek at queue messages to diagnose backlogs without affecting message delivery or lock state.",
            "Peeking is also used for monitoring and content inspection before deciding to process or dead-letter."
        ]
    },
    {
        id: 4,
        title: "KQL leftanti join for unmatched request operations",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "You need to find API request operations that have no matching dependency telemetry. `AppRequests.OperationId` and `AppDependencies.OperationId` contain the trace operation identifier.\n\nWhich KQL join flavor directly returns request rows whose `OperationId` has no match in `AppDependencies`?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`join kind=inner`", correct: false },
            { letter: "B", text: "`join kind=leftouter` without any additional null filtering", correct: false },
            { letter: "C", text: "`join kind=rightanti` with AppRequests on the left", correct: false },
            { letter: "D", text: "`join kind=leftanti`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. An inner join keeps only rows that do have a match, which is the opposite of the requirement." },
            { correct: false, text: "Incorrect. A leftouter join keeps all request rows and matching dependency data; by itself it does not return only the unmatched requests." },
            { correct: false, text: "Incorrect. A rightanti join would return unmatched dependency rows from the right side, not unmatched request rows from the left." },
            { correct: true, text: "Correct. A leftanti join returns rows from the left input that have no matching row on the right, which directly models the required NOT-IN relationship." }
        ],
        glossary: [
            "`leftanti`: KQL join flavor returning left rows with no right match.",
            "`inner`: KQL join flavor returning only matching rows.",
            "`leftouter`: KQL join flavor returning all left rows with optional right matches.",
            "`OperationId`: Correlation identifier shared by telemetry in one distributed operation.",
            "Join: KQL operator combining rows from two tables on a key."
        ],
        generalExplanation: [
            "Use leftanti when the left-side rows should be retained only if no matching row exists on the right side.",
            "Reference: https://learn.microsoft.com/en-us/azure/data-explorer/kusto/query/joinoperator"
        ],
        realWorld: [
            "Teams find requests missing dependency telemetry to detect uninstrumented outbound calls or broken instrumentation.",
            "leftanti joins are the KQL idiom for set difference and NOT-IN semantics."
        ]
    },
    {
        id: 5,
        title: "Key Vault soft delete and purge protection",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "A production Key Vault must protect secrets from both accidental deletion and an administrator who tries to permanently purge a deleted secret before the retention period ends.\n\nWhich TWO Key Vault protections address these requirements?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Secret content type.", correct: false },
            { letter: "B", text: "A Key Vault reference in App Configuration.", correct: false },
            { letter: "C", text: "Soft delete.", correct: true },
            { letter: "D", text: "A longer secret value.", correct: false },
            { letter: "E", text: "Purge protection.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Content type is metadata and does not provide deletion recovery or purge protection." },
            { correct: false, text: "Incorrect. A reference can centralize secret lookup but does not prevent deletion or purge of the underlying Key Vault object." },
            { correct: true, text: "Correct. Soft delete retains a deleted vault object for the configured recovery period so it can be recovered instead of being immediately destroyed." },
            { correct: false, text: "Incorrect. Secret length does not change deletion or recovery behavior." },
            { correct: true, text: "Correct. Purge protection prevents a soft-deleted vault or object from being permanently purged until the retention period has elapsed." }
        ],
        glossary: [
            "Soft delete: Key Vault feature retaining deleted objects for a recovery period.",
            "Purge protection: Key Vault feature blocking permanent purge until retention elapses.",
            "Retention period: Duration soft-deleted objects remain recoverable.",
            "Permanent purge: Irreversible deletion of a soft-deleted object.",
            "Key Vault reference: App Configuration reference resolving to a Key Vault secret."
        ],
        generalExplanation: [
            "Use soft delete for recoverability and purge protection to enforce the retention period against permanent purge.",
            "These are distinct protections and are recommended for production Key Vault deployments.",
            "Reference: https://learn.microsoft.com/en-us/azure/key-vault/general/soft-delete-overview"
        ],
        realWorld: [
            "Production Key Vaults enable both soft delete and purge protection to prevent accidental or malicious destruction of secrets and keys.",
            "Regulated environments require purge protection to satisfy retention and audit obligations."
        ]
    },
    {
        id: 6,
        title: "pg_stat_progress_create_index for HNSW build monitoring",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A long-running HNSW index build is taking much longer than expected. Operations wants to see whether the build is still progressing and which phase it is in without canceling it.\n\nWhich PostgreSQL view is designed to expose CREATE INDEX progress?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`pg_stat_progress_create_index`", correct: true },
            { letter: "B", text: "`pg_stat_activity` only", correct: false },
            { letter: "C", text: "`information_schema.columns`", correct: false },
            { letter: "D", text: "`pg_locks` only", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. PostgreSQL exposes index-build progress through pg_stat_progress_create_index, and pgvector documents the phases reported for HNSW and IVFFlat builds." },
            { correct: false, text: "Incorrect. pg_stat_activity can show that a CREATE INDEX command is running, but the progress view is the purpose-built source for phase and progress information." },
            { correct: false, text: "Incorrect. The information schema describes table columns and does not show index build progress." },
            { correct: false, text: "Incorrect. pg_locks shows locks but does not directly provide the progress counters and build phase for CREATE INDEX." }
        ],
        glossary: [
            "`pg_stat_progress_create_index`: PostgreSQL view reporting CREATE INDEX progress.",
            "`pg_stat_activity`: PostgreSQL view showing active sessions and queries.",
            "`pg_locks`: PostgreSQL view showing lock state.",
            "HNSW: Hierarchical Navigable Small World approximate nearest-neighbor index.",
            "Index build phase: Stage of index creation such as initializing or loading tuples."
        ],
        generalExplanation: [
            "Use pg_stat_progress_create_index to monitor an active pgvector index build and inspect its current phase and progress counters.",
            "Reference: https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-use-pgvector"
        ],
        realWorld: [
            "DBAs monitor long HNSW builds via pg_stat_progress_create_index to estimate completion time and detect stalled builds.",
            "Phase reporting helps distinguish initialization from actual index building when estimating duration."
        ]
    },
    {
        id: 7,
        title: "KQL count and countif for total and failed requests",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "Application Insights request telemetry is not sampled. Operations staff need a KQL result with one row per API operation containing the total request count and the number of failed requests where `Success == false`.\n\nWhich aggregation is most appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`summarize Total=dcount(Name), Failed=dcount(Success) by Name`", correct: false },
            { letter: "B", text: "`where Success == false | summarize Total=count() by Name`", correct: false },
            { letter: "C", text: "`summarize Total=count(), Failed=countif(Success == false) by Name`", correct: true },
            { letter: "D", text: "`summarize Total=sum(DurationMs), Failed=max(DurationMs) by Name`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Distinct counts of the grouping key and boolean values do not represent request totals and failure counts." },
            { correct: false, text: "Incorrect. Filtering failures first discards successful rows, so the query cannot return both total and failed request counts from the same grouped data." },
            { correct: true, text: "Correct. count() returns all rows in the group while countif() counts only rows that satisfy the failure predicate." },
            { correct: false, text: "Incorrect. Duration aggregates measure timing, not row counts or failure frequency." }
        ],
        glossary: [
            "`count()`: KQL aggregation counting all rows in a group.",
            "`countif()`: KQL aggregation counting rows satisfying a predicate.",
            "`summarize ... by`: KQL operator grouping and aggregating rows.",
            "`Success`: Boolean Application Insights column indicating request success.",
            "`Name`: Application Insights request column identifying the operation."
        ],
        generalExplanation: [
            "Use count() and countif() in the same summarize operation to return total and conditional failure counts per API operation.",
            "Reference: https://learn.microsoft.com/en-us/azure/data-explorer/kusto/query/countif-aggfunction"
        ],
        realWorld: [
            "Operations dashboards report total and failed request counts per endpoint in one query, enabling failure-rate calculations.",
            "countif avoids running separate queries for totals and failures."
        ]
    },
    {
        id: 8,
        title: "Transaction-local enable_indexscan off for exact recall baseline",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A team is measuring the recall of an HNSW nearest-neighbor query. They need a temporary exact-search baseline for the same SQL so they can compare the approximate result set with exact neighbors. The change must apply only inside the diagnostic transaction.\n\nWhich approach is appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Change the vector column to text for the duration of the query.", correct: false },
            { letter: "B", text: "Drop the HNSW index before every comparison and recreate it afterward.", correct: false },
            { letter: "C", text: "Inside a transaction, run `SET LOCAL enable_indexscan = off` before the comparison query.", correct: true },
            { letter: "D", text: "Set `hnsw.ef_search` to zero and treat the result as exact.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Changing the data type would alter the query semantics and is unrelated to measuring ANN recall against exact vector search." },
            { correct: false, text: "Incorrect. Dropping a production index is disruptive and unnecessary when a transaction-local planner setting can provide an exact baseline." },
            { correct: true, text: "Correct. pgvector documents disabling index scans locally as a way to force an exact-search baseline for recall comparison, with the setting restored at transaction end." },
            { correct: false, text: "Incorrect. ef_search is an approximate-search candidate parameter; zero is not the documented mechanism for forcing an exact baseline." }
        ],
        glossary: [
            "`enable_indexscan`: PostgreSQL planner setting controlling index scan usage.",
            "`SET LOCAL`: PostgreSQL command scoping a setting to the current transaction.",
            "Recall: Fraction of true nearest neighbors returned by a search.",
            "Exact-search baseline: Brute-force search returning true nearest neighbors.",
            "`hnsw.ef_search`: pgvector setting controlling HNSW candidate list size."
        ],
        generalExplanation: [
            "To monitor ANN recall, compare the indexed result against an exact search.",
            "A transaction-local enable_indexscan = off can be used to run the exact baseline without dropping the index.",
            "Reference: https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-use-pgvector"
        ],
        realWorld: [
            "Teams periodically compare HNSW results against exact search to verify recall under production query distributions.",
            "SET LOCAL ensures diagnostic settings do not leak to pooled connections."
        ]
    },
    {
        id: 9,
        title: "App Service continuous deployment webhook for ACR image updates",
        domain: "D2.4 | Develop containerized solutions on Azure",
        prompt: "An App Service custom container uses image `contoso.azurecr.io/api:prod`. The release pipeline pushes a new manifest to the same `prod` tag. Basic Auth Publishing Credentials are already enabled for the web app. The team wants App Service to react to each matching image push automatically rather than waiting for a manual restart.\n\nWhich configuration best meets the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Set `WEBSITES_PORT` to the ACR HTTPS port.", correct: false },
            { letter: "B", text: "Enable App Service continuous deployment for the custom container and configure the ACR webhook for the selected image/tag.", correct: true },
            { letter: "C", text: "Enable App Service storage under `/home`.", correct: false },
            { letter: "D", text: "Increase the App Service plan instance count after every push.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. WEBSITES_PORT configures the HTTP port exposed by the application container and has nothing to do with image-update notifications." },
            { correct: true, text: "Correct. Container CI/CD uses a registry webhook so an image push notifies App Service, which restarts and pulls the updated image." },
            { correct: false, text: "Incorrect. Persistent storage affects application files, not notification of new registry image manifests." },
            { correct: false, text: "Incorrect. Scaling does not tell existing or new instances to react to the intended registry update workflow." }
        ],
        glossary: [
            "Continuous deployment: App Service integration that reacts to registry webhooks.",
            "ACR webhook: Azure Container Registry notification pushed on image events.",
            "`WEBSITES_PORT`: App setting specifying the container's listening HTTP port.",
            "Custom container: App Service hosting mode using a user-provided image.",
            "Basic Auth Publishing Credentials: App Service credential option enabling deployment integrations."
        ],
        generalExplanation: [
            "For tag-based custom-container CI/CD, use the App Service continuous-deployment webhook integration so matching ACR pushes trigger an App Service restart and image pull.",
            "Reference: https://learn.microsoft.com/en-us/azure/app-service/deploy-container-github-action"
        ],
        realWorld: [
            "Pipelines push a new manifest to the prod tag and ACR webhooks notify App Service to pull and restart automatically.",
            "Webhook-driven continuous deployment reduces manual intervention and deployment latency."
        ]
    },
    {
        id: 10,
        title: "WEBSITES_PORT for Linux App Service custom container",
        domain: "D2.4 | Develop containerized solutions on Azure",
        prompt: "A Linux App Service uses the classic custom-container configuration (`LinuxFxVersion=DOCKER|...`), with sidecar support disabled. Its HTTP server listens on port 8080. The container starts successfully, but requests from App Service never reach the application. The image should not be rebuilt.\n\nWhich app setting should you configure?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`WEBSITES_ENABLE_APP_SERVICE_STORAGE=8080`", correct: false },
            { letter: "B", text: "`PORT=443`", correct: false },
            { letter: "C", text: "`WEBSITE_NODE_DEFAULT_VERSION=8080`", correct: false },
            { letter: "D", text: "`WEBSITES_PORT=8080`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. That setting controls persistent /home storage and expects a Boolean value, not an HTTP port." },
            { correct: false, text: "Incorrect. An arbitrary PORT value does not configure App Service custom-container routing to the application port." },
            { correct: false, text: "Incorrect. This setting relates to a runtime version and is unrelated to custom-container port routing." },
            { correct: true, text: "Correct. For a classic, non-sidecar-enabled Linux custom container, set WEBSITES_PORT=8080 so App Service routes incoming requests to the application's listening port." }
        ],
        glossary: [
            "`WEBSITES_PORT`: App setting telling App Service which container port receives HTTP traffic.",
            "`LinuxFxVersion`: App Service setting defining the Linux runtime or container image.",
            "Sidecar support: App Service feature running additional containers alongside the main one.",
            "`WEBSITES_ENABLE_APP_SERVICE_STORAGE`: Setting controlling persistent /home storage.",
            "Custom container: App Service hosting mode using a user-provided image."
        ],
        generalExplanation: [
            "For a classic, non-sidecar-enabled Linux custom container, configure WEBSITES_PORT to match the port on which the application process listens.",
            "Reference: https://learn.microsoft.com/en-us/azure/app-service/configure-custom-container"
        ],
        realWorld: [
            "Containers listening on non-default ports require WEBSITES_PORT so App Service's front end routes traffic correctly.",
            "Misconfigured WEBSITES_PORT is a common cause of healthy containers receiving no traffic."
        ]
    },
    {
        id: 11,
        title: "Redis SCAN instead of KEYS for tenant key cleanup",
        domain: "D3.1 | Develop AI solutions by using Azure data management services",
        prompt: "A shared Azure Managed Redis instance stores keys with prefixes such as `tenant:contoso:*`. When a tenant is offboarded, the application must discover and delete that tenant's keys without blocking the server by enumerating the entire keyspace in one expensive command.\n\nWhich approach is preferred?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Increase the TTL of every key before deleting the tenant.", correct: false },
            { letter: "B", text: "Flush the entire Redis instance.", correct: false },
            { letter: "C", text: "Run `KEYS tenant:contoso:*` repeatedly until it returns no keys.", correct: false },
            { letter: "D", text: "Iterate with `SCAN` using a tenant-specific match pattern and delete the discovered keys in controlled batches.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Extending expiration delays cleanup and does not solve safe key discovery." },
            { correct: false, text: "Incorrect. Flushing the cache would remove other tenants' data and violates the requirement to target one tenant." },
            { correct: false, text: "Incorrect. KEYS performs an O(n) scan that can block Redis processing and is discouraged for production use on large keyspaces." },
            { correct: true, text: "Correct. SCAN supports incremental key discovery and is preferred over the blocking KEYS command for production keyspace enumeration." }
        ],
        glossary: [
            "`SCAN`: Redis command incrementally iterating the keyspace.",
            "`KEYS`: Redis command returning all matching keys in one blocking call.",
            "TTL: Time-to-live expiration for cache entries.",
            "Keyspace: Set of all keys stored in a Redis instance.",
            "Batch deletion: Deleting keys in controlled groups to limit server load."
        ],
        generalExplanation: [
            "Use incremental SCAN rather than KEYS to locate a tenant-specific set of cache keys without blocking the Redis server for a full keyspace enumeration.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-cache-for-redis/cache-best-practices"
        ],
        realWorld: [
            "Tenant offboarding jobs use SCAN with a match pattern and batched DEL/UNLINK to clean up tenant data without impacting other tenants.",
            "KEYS in production can cause latency spikes and is generally prohibited by best practices."
        ]
    },
    {
        id: 12,
        title: "Key Vault near-expiry Event Grid event for secret rotation",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "A database password stored as an Azure Key Vault secret must be rotated shortly before expiration. The rotation workflow should run automatically when Key Vault reports that the secret is nearing expiry, and the workflow must create a new secret version after updating the database credential.\n\nWhich design best matches the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Subscribe to the relevant Key Vault Event Grid near-expiry event and invoke a rotation Function that updates the target credential and creates a new secret version.", correct: true },
            { letter: "B", text: "Set the secret content type to `rotation-enabled` and rely on Key Vault to change the external database password automatically.", correct: false },
            { letter: "C", text: "Delete the secret when it is near expiry and rely on soft delete to generate a replacement value.", correct: false },
            { letter: "D", text: "Poll the secret value on every API request and create a new version whenever the value is read.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Key Vault can emit lifecycle events through Event Grid, allowing an automated function to rotate the external credential and then store a new secret version." },
            { correct: false, text: "Incorrect. Secret metadata does not automatically rotate an arbitrary external credential; a rotation workflow is still required." },
            { correct: false, text: "Incorrect. Soft delete provides recovery, not credential generation or rotation." },
            { correct: false, text: "Incorrect. Reading a secret should not itself trigger credential rotation and would couple rotation frequency to application traffic." }
        ],
        glossary: [
            "Near-expiry event: Key Vault Event Grid event emitted when a secret is close to expiration.",
            "Secret rotation: Replacing a credential with a new value and storing it as a new secret version.",
            "Event Grid: Azure event routing service used by Key Vault lifecycle events.",
            "Secret version: Immutable value identified by a version GUID.",
            "Soft delete: Key Vault feature retaining deleted objects for a recovery period."
        ],
        generalExplanation: [
            "For secrets backed by external credentials, use a lifecycle event to trigger code that changes the external credential and stores the replacement as a new Key Vault secret version.",
            "Reference: https://learn.microsoft.com/en-us/azure/key-vault/general/event-grid-overview"
        ],
        realWorld: [
            "Automated rotation Functions subscribe to Key Vault near-expiry events, update the external database password, and store the new value as a secret version.",
            "Event-driven rotation reduces the risk of expired credentials and manual intervention."
        ]
    },
    {
        id: 13,
        title: "Container Apps multiple scale rules via declarative configuration",
        domain: "D2.2 | Develop containerized solutions on Azure",
        prompt: "A Container App already has an HTTP scale rule. An operator runs `az containerapp update` with `--scale-rule-name cpu-rule --scale-rule-type cpu ...` expecting the CPU rule to be added alongside the existing HTTP rule. Afterward, only the new rule remains.\n\nHow should the team manage both rules together?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Run the same `az containerapp update` command twice because the second invocation automatically merges rules.", correct: false },
            { letter: "B", text: "Create a second revision with no scale rules and rely on traffic weights to combine the scalers.", correct: false },
            { letter: "C", text: "Add a Kubernetes Service object to the Container App environment.", correct: false },
            { letter: "D", text: "Define both scale rules together in the Container App YAML/ARM/Bicep configuration and apply the full configuration.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. The documented single-rule CLI update replaces the existing scale rule rather than merging an additional one." },
            { correct: false, text: "Incorrect. Scale rules apply to revisions; traffic routing does not merge scaling rules from separate revisions." },
            { correct: false, text: "Incorrect. Container Apps scaling is configured through Container Apps/KEDA settings, not by attaching a Kubernetes Service manifest." },
            { correct: true, text: "Correct. When multiple rules are required, managing the complete scale configuration declaratively avoids replacing the existing rule with a single-rule CLI update." }
        ],
        glossary: [
            "Scale rule: Container Apps autoscaling rule based on a trigger such as HTTP or CPU.",
            "KEDA: Kubernetes Event-driven Autoscaling used by Container Apps.",
            "Declarative configuration: YAML/ARM/Bicep definition of the desired resource state.",
            "`az containerapp update`: Azure CLI command updating Container App properties.",
            "Revision: Immutable snapshot of a Container App configuration and image."
        ],
        generalExplanation: [
            "For multiple Container Apps scale rules, manage the complete set declaratively instead of assuming repeated single-rule CLI updates will merge them.",
            "Reference: https://learn.microsoft.com/en-us/azure/container-apps/scale-app"
        ],
        realWorld: [
            "Teams define all scale rules in Bicep or YAML and apply the full configuration to avoid accidentally replacing existing rules.",
            "Declarative infrastructure also supports version control and review of scaling policies."
        ]
    },
    {
        id: 14,
        title: "Kubernetes Secret volume mount for credential rotation",
        domain: "D2.3 | Develop containerized solutions on Azure",
        prompt: "An AKS Pod consumes an API credential from a Kubernetes Secret. The application can reload the credential from a mounted file without restarting. Security wants Kubernetes to deliver updated Secret content to the running Pod rather than freezing the value at process startup.\n\nWhich approach best fits?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Put the credential in the container image and repush the same tag after each rotation.", correct: false },
            { letter: "B", text: "Store the credential in the Pod label so the kubelet can refresh it.", correct: false },
            { letter: "C", text: "Expose the Secret only through an environment variable and expect the process environment to change automatically.", correct: false },
            { letter: "D", text: "Mount the Secret as a volume and have the application reread the file when it changes.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Embedding credentials in the image is insecure and requires image redeployment rather than Secret rotation." },
            { correct: false, text: "Incorrect. Labels are metadata and are not a secure credential delivery mechanism." },
            { correct: false, text: "Incorrect. Secret-backed environment variables are fixed for the process lifetime and do not update in place when the Secret changes." },
            { correct: true, text: "Correct. Secret volumes are designed to expose Secret data as files that Kubernetes can update for running Pods; the application must reread the file to use the new value." }
        ],
        glossary: [
            "Secret volume: Kubernetes volume exposing Secret data as files.",
            "`emptyDir` vs Secret volume: Ephemeral scratch storage versus credential file delivery.",
            "Kubelet: Node agent that projects Secret volumes and refreshes them.",
            "Environment variable injection: Populating container environment variables at start from Secret keys.",
            "Credential rotation: Replacing a credential with a new value."
        ],
        generalExplanation: [
            "For an application that can reload file-based credentials, a Secret volume supports rotation better than an environment variable, which is fixed at process start.",
            "Reference: https://learn.microsoft.com/en-us/azure/aks/concepts-clusters-workloads"
        ],
        realWorld: [
            "Applications that reload credentials from mounted Secret files pick up rotated values without Pod restarts.",
            "Environment-variable-based Secret consumption requires Pod restarts for rotation."
        ]
    },
    {
        id: 15,
        title: "az acr import by digest for registry-to-registry copy",
        domain: "D2.1 | Develop containerized solutions on Azure",
        prompt: "A release team must copy the exact image manifest `api@sha256:abc...` from a development Azure Container Registry into a production registry. The build agent must not pull the image to local Docker and push it again.\n\nWhich approach best meets the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Create a new empty repository in the production registry with the same digest.", correct: false },
            { letter: "B", text: "Use `az acr import` on the production registry and identify the source image by digest.", correct: true },
            { letter: "C", text: "Run `az acr build` in the production registry using only the source image digest as the build context.", correct: false },
            { letter: "D", text: "Run `docker pull`, retag the image locally, and use `docker push` to the production registry.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A repository entry cannot be created by declaring a digest; the actual manifest and layers must be imported or pushed." },
            { correct: true, text: "Correct. ACR import copies registry content directly and a digest pins the exact source manifest without a local Docker pull/push cycle." },
            { correct: false, text: "Incorrect. ACR build creates an image from a build context; it is not the direct registry-to-registry copy mechanism for an existing manifest." },
            { correct: false, text: "Incorrect. This works operationally but violates the requirement to avoid transferring the image through the build agent Docker daemon." }
        ],
        glossary: [
            "`az acr import`: Azure CLI command copying images between registries.",
            "Image digest: Content-addressed SHA256 identifier for an image manifest.",
            "`az acr build`: Azure CLI command building an image from a build context in ACR.",
            "Manifest: JSON document describing image layers and configuration.",
            "Registry-to-registry copy: Transferring image content without a local Docker daemon."
        ],
        generalExplanation: [
            "Use ACR import for registry-side copying.",
            "Referencing the source by digest preserves the exact approved manifest and avoids a local Docker pull/push workflow.",
            "Reference: https://learn.microsoft.com/en-us/azure/container-registry/container-registry-import-images"
        ],
        realWorld: [
            "Release pipelines import approved images by digest from dev to prod registries, preserving exact artifact identity without local Docker.",
            "Digest-based imports support reproducibility and reduce build agent storage requirements."
        ]
    },
    {
        id: 16,
        title: "Service Bus SQL rule filter and action for subscription",
        domain: "D1.3 | Connect to and consume Azure services",
        prompt: "A Service Bus topic subscription must accept only messages whose application property `color` equals `red`. For every accepted copy, the broker should also set application property `priority` to `expedite` before the subscriber receives it.\n\nThe default rule has been removed, and no other subscription rules are configured.\n\nWhich TWO rule components are required?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "A queue lock-duration rule set to `red`.", correct: false },
            { letter: "B", text: "A duplicate-detection window equal to the number of priority values.", correct: false },
            { letter: "C", text: "A dead-letter reason named `priority`.", correct: false },
            { letter: "D", text: "A SQL rule filter such as `color = 'red'`.", correct: true },
            { letter: "E", text: "A SQL rule action such as `SET priority = 'expedite'`.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Lock duration controls message locks and cannot filter or rewrite application properties." },
            { correct: false, text: "Incorrect. Duplicate detection operates on MessageId history and is unrelated to subscription filtering or SQL actions." },
            { correct: false, text: "Incorrect. Dead-letter metadata is for failed/dead-lettered messages and does not transform normal subscription copies." },
            { correct: true, text: "Correct. The SQL rule filter selects only messages whose application property meets the required predicate." },
            { correct: true, text: "Correct. A Service Bus SQL rule action can modify message metadata after the filter selects the message for the subscription." }
        ],
        glossary: [
            "SQL rule filter: Service Bus subscription rule expression selecting messages.",
            "SQL rule action: Service Bus subscription rule expression modifying selected messages.",
            "Application property: Custom message metadata used in filtering and actions.",
            "CorrelationFilter: Service Bus filter for equality matching.",
            "Topic subscription: Service Bus entity receiving copies of topic messages."
        ],
        generalExplanation: [
            "With no other rules accepting messages, a SQL filter restricts delivery to messages whose color property equals red, and a SQL action sets priority='expedite' on each accepted subscription copy.",
            "Reference: https://learn.microsoft.com/en-us/azure/service-bus-messaging/topic-filters"
        ],
        realWorld: [
            "Subscriptions use SQL filters to route only relevant messages and SQL actions to enrich accepted messages with routing metadata.",
            "Combining filter and action in one rule avoids extra processing in receivers."
        ]
    },
    {
        id: 17,
        title: "OpenTelemetry span record_exception and ERROR status",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "A Python service uses manual OpenTelemetry spans. When a model invocation raises an exception, the team wants the span to contain exception details and to be marked as unsuccessful for trace analysis.\n\nWhich TWO actions should the exception handler perform before re-raising the exception?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Set the span status to `StatusCode.ERROR`.", correct: true },
            { letter: "B", text: "Set the span status to `OK` because the exception was captured.", correct: false },
            { letter: "C", text: "Call `span.record_exception(ex)`.", correct: true },
            { letter: "D", text: "Create a new root span containing only the exception text.", correct: false },
            { letter: "E", text: "Change the trace ID to the exception type.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. OpenTelemetry recommends marking the span status as Error when the operation fails." },
            { correct: false, text: "Incorrect. Capturing an exception does not make the failed operation successful." },
            { correct: true, text: "Correct. Recording the exception adds exception information to the span as telemetry." },
            { correct: false, text: "Incorrect. Starting an unrelated root span breaks the operation context and is unnecessary for recording the failure." },
            { correct: false, text: "Incorrect. Trace identifiers are tracing identifiers and should not be replaced with application error classifications." }
        ],
        glossary: [
            "`record_exception`: OpenTelemetry method adding exception details to a span.",
            "`StatusCode.ERROR`: OpenTelemetry span status marking a failed operation.",
            "Span status: OpenTelemetry field describing operation outcome.",
            "Root span: First span in a trace without a parent.",
            "Trace ID: Identifier shared by all spans in a distributed trace."
        ],
        generalExplanation: [
            "For a failed manually instrumented operation, record the exception on the existing span and mark its status as Error.",
            "This preserves both failure detail and correct trace semantics.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-overview"
        ],
        realWorld: [
            "Exception handlers in instrumented services record exceptions and set span status to Error so Application Insights failure dashboards and alerts work correctly.",
            "Missing record_exception or ERROR status hides failures from trace analysis."
        ]
    },
    {
        id: 18,
        title: "kubectl logs for a specific container with tail and follow",
        domain: "D2.3 | Develop containerized solutions on Azure",
        prompt: "An AKS Pod contains two running containers named `api` and `metrics`. You need to stream the current logs from `api` only, including the most recent 100 lines.\n\nWhich command should you use?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`kubectl logs pod/api-123 -c metrics --tail=100 -f`", correct: false },
            { letter: "B", text: "`kubectl logs pod/api-123 -c api --previous --tail=100`", correct: false },
            { letter: "C", text: "`kubectl logs pod/api-123 -c api --tail=100 -f`", correct: true },
            { letter: "D", text: "`kubectl logs pod/api-123 --all-containers=true --tail=100 -f`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. -c metrics explicitly selects the wrong container." },
            { correct: false, text: "Incorrect. --previous requests logs from the previous container instance and does not stream the current one." },
            { correct: true, text: "Correct. -c api selects the required container, --tail=100 includes its latest 100 log lines, and -f continues streaming new output." },
            { correct: false, text: "Incorrect. --all-containers=true streams logs from both containers, not only the required api container." }
        ],
        glossary: [
            "`kubectl logs`: Kubernetes command retrieving container logs.",
            "`-c`: kubectl flag selecting a specific container.",
            "`--tail`: kubectl flag limiting the number of recent log lines.",
            "`-f`: kubectl flag following log output.",
            "`--previous`: kubectl flag retrieving logs from the previous container instance."
        ],
        generalExplanation: [
            "Use -c api to select the api container, --tail=100 to include its latest 100 lines, and -f to stream subsequent log output.",
            "Reference: https://learn.microsoft.com/en-us/azure/aks/kubectl-log"
        ],
        realWorld: [
            "Operators debugging multi-container Pods select the specific container with -c and tail recent lines with --tail to avoid noise from sidecars.",
            "Following logs with -f supports live troubleshooting."
        ]
    },
    {
        id: 19,
        title: "OpenTelemetry span events for retry attempts",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "An OpenTelemetry span represents one model-inference operation. The client library retries the remote call twice before it succeeds. The team wants the trace to show the retry attempts as timestamped occurrences within the same operation, without creating separate child operations for each simple retry notification.\n\nWhich OpenTelemetry mechanism is the best fit?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Add span events such as `retry` with attributes for the attempt number.", correct: true },
            { letter: "B", text: "Replace the current span resource every time a retry occurs.", correct: false },
            { letter: "C", text: "Store each retry only in baggage and do not add anything to the span.", correct: false },
            { letter: "D", text: "Create a new trace ID for each retry.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Span events represent timestamped occurrences during the lifetime of a span and are appropriate for noteworthy events such as retry attempts." },
            { correct: false, text: "Incorrect. Resource attributes describe the entity producing telemetry and are not per-attempt event records." },
            { correct: false, text: "Incorrect. Baggage propagates context and is not a substitute for timestamped events recorded on the operation span." },
            { correct: false, text: "Incorrect. New trace IDs would fragment a single operation across unrelated traces." }
        ],
        glossary: [
            "Span event: Timestamped occurrence recorded during a span's lifetime.",
            "Span: Unit of work in a distributed trace.",
            "Baggage: OpenTelemetry key-value context propagated across services.",
            "Resource attributes: Metadata describing the telemetry-producing entity.",
            "Trace ID: Identifier shared by all spans in a distributed trace."
        ],
        generalExplanation: [
            "Use span events for timestamped occurrences that happen during an operation, such as retries, cache misses, or significant state transitions.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-overview"
        ],
        realWorld: [
            "Instrumented clients record retry attempts as span events so traces show retry counts and timing without exploding span cardinality.",
            "Span events are also used for cache hits/misses and significant state changes."
        ]
    },
    {
        id: 20,
        title: "ACR Task Key Vault credentials with managed identity",
        domain: "D2.1 | Develop containerized solutions on Azure",
        prompt: "An ACR Task must pull a base image from a private external registry. The registry username and password are already stored as secrets in Azure Key Vault. The task has a managed identity, but the identity has not yet been granted access to the Key Vault secrets.\n\nWhich TWO actions best avoid placing the registry credentials directly in the task YAML or command history?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Commit the username and password into the Dockerfile as `ARG` defaults.", correct: false },
            { letter: "B", text: "Put the external registry password in a normal ACR Task value passed with `--set`.", correct: false },
            { letter: "C", text: "Add registry credentials to the ACR Task by using Key Vault secret URIs and configure the task to use its managed identity to resolve them.", correct: true },
            { letter: "D", text: "Grant the task identity permission to read the required Key Vault secrets.", correct: true },
            { letter: "E", text: "Enable anonymous pull on the external private registry.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Embedding credentials in source-controlled Dockerfiles risks disclosure and may persist them in image build metadata or layers." },
            { correct: false, text: "Incorrect. A normal task value is not a secret-management mechanism and can expose the credential in configuration or logs." },
            { correct: true, text: "Correct. ACR Task credentials can reference Key Vault secrets so the secret values do not have to be embedded in the task definition." },
            { correct: true, text: "Correct. The task identity must be authorized to retrieve the referenced secret values at runtime." },
            { correct: false, text: "Incorrect. Changing the registry to anonymous access would weaken security rather than securely supplying the credentials." }
        ],
        glossary: [
            "ACR Task: Azure Container Registry task for building and running containerized steps.",
            "Key Vault secret URI: Reference to a Key Vault secret usable by ACR Task credentials.",
            "Managed identity: Azure identity used by workloads without credentials in code.",
            "Registry credentials: Username and password for a private container registry.",
            "Anonymous pull: Registry setting allowing unauthenticated image pulls."
        ],
        generalExplanation: [
            "Use the ACR Task identity with Key Vault-backed registry credentials and grant that identity permission to read the required secrets.",
            "This keeps long-lived registry credentials outside the task YAML and source code.",
            "Reference: https://learn.microsoft.com/en-us/azure/container-registry/container-registry-tasks-authentication-managed-identity"
        ],
        realWorld: [
            "ACR Tasks pulling base images from private external registries use Key Vault-backed credentials and managed identity to avoid hardcoded secrets.",
            "Key Vault references enable credential rotation without editing task definitions."
        ]
    },
    {
        id: 21,
        title: "EventGridPublisherClient send list of events",
        domain: "D1.2 | Connect to and consume Azure services",
        prompt: "A Python publisher prepares 50 `EventGridEvent` objects for the same Event Grid basic topic. They can be sent together and no per-event response body is needed.\n\nWhich SDK call pattern is appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Pass the list of `EventGridEvent` objects to `EventGridPublisherClient.send(...)`.", correct: true },
            { letter: "B", text: "Serialize the list into one Service Bus message and call `complete_message()`.", correct: false },
            { letter: "C", text: "Call `receive_messages()` on the publisher client with the event list.", correct: false },
            { letter: "D", text: "Create 50 Event Grid topics because one topic accepts only one event per client.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. The publisher client accepts a single event or a list of events of the same supported schema type." },
            { correct: false, text: "Incorrect. Service Bus settlement APIs are unrelated to publishing Event Grid events." },
            { correct: false, text: "Incorrect. The publisher client sends events; it does not expose a message receiver API." },
            { correct: false, text: "Incorrect. A publisher client can send lists of events to the configured topic; a separate topic per event is unnecessary." }
        ],
        glossary: [
            "`EventGridPublisherClient`: Python SDK client publishing Event Grid events.",
            "`send`: Publisher client method accepting one event or a list of events.",
            "`EventGridEvent`: Event Grid schema event object.",
            "Event Grid topic: Endpoint that receives published events.",
            "Batch publishing: Sending multiple events in one client call."
        ],
        generalExplanation: [
            "The Event Grid Python publisher client can send one event or a list of events, which is appropriate for publishing a batch of same-schema events to a topic.",
            "Reference: https://learn.microsoft.com/en-us/python/api/azure-eventgrid/azure.eventgrid.eventgridpublisherclient"
        ],
        realWorld: [
            "Producers batch multiple events into one publish call to reduce network round trips and improve throughput.",
            "Batch publishing also reduces per-event overhead when emitting many telemetry or status events."
        ]
    },
    {
        id: 22,
        title: "Cosmos DB transactional batch for same partition key",
        domain: "D3.1 | Develop AI solutions by using Azure data management services",
        prompt: "A Cosmos DB for NoSQL container is partitioned by `/tenantId`. A request must create an order item and update a tenant summary item atomically. Both items have `tenantId = \"contoso\"`.\n\nWhich approach best satisfies the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Run two independent `upsert_item` calls and retry only the second if it fails.", correct: false },
            { letter: "B", text: "Use a transactional batch with partition key `contoso` containing both operations.", correct: true },
            { letter: "C", text: "Use a cross-partition query followed by two replace operations.", correct: false },
            { letter: "D", text: "Create the order in Cosmos DB and update the summary in Redis in the same Python `try` block.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Independent writes do not form one atomic transaction, so the first write can commit while the second fails." },
            { correct: true, text: "Correct. Cosmos DB transactional batches provide ACID all-or-nothing semantics for operations scoped to the same logical partition key." },
            { correct: false, text: "Incorrect. A query does not make subsequent writes atomic, and cross-partition scope is unnecessary because both items share one partition key." },
            { correct: false, text: "Incorrect. A Python try block cannot create a distributed transaction across separate data services." }
        ],
        glossary: [
            "Transactional batch: Cosmos DB operation grouping multiple writes atomically within one logical partition.",
            "Logical partition: Set of items sharing a partition-key value.",
            "ACID: Atomicity, consistency, isolation, durability transaction properties.",
            "`upsert_item`: Cosmos DB SDK operation creating or replacing an item.",
            "Partition key: Identifier determining data distribution in Cosmos DB."
        ],
        generalExplanation: [
            "Use a Cosmos DB transactional batch when multiple item operations with the same partition key must succeed or fail together.",
            "Reference: https://learn.microsoft.com/en-us/azure/cosmos-db/nosql/transactional-batch"
        ],
        realWorld: [
            "Order creation and tenant summary updates run in one transactional batch so partial failures do not leave inconsistent state.",
            "Transactional batches are the standard mechanism for atomic multi-item writes within a logical partition."
        ]
    },
    {
        id: 23,
        title: "Redis hash tags for same-slot multi-key operations",
        domain: "D3.1 | Develop AI solutions by using Azure data management services",
        prompt: "Azure Managed Redis uses the OSS clustering policy. A transaction-like operation needs to issue a multi-key command against `cart` and `profile` keys for the same tenant, but the client receives `CROSSSLOT` errors.\n\nWhich key design can place the related keys in the same Redis hash slot?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use identical TTL values on both keys.", correct: false },
            { letter: "B", text: "Prefix each key with a different random GUID.", correct: false },
            { letter: "C", text: "Use a common Redis hash tag, for example `{tenant42}:cart` and `{tenant42}:profile`.", correct: true },
            { letter: "D", text: "Store the two keys in different Azure regions.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Expiration time does not influence Redis cluster hash slot selection." },
            { correct: false, text: "Incorrect. Different random prefixes make it more likely the keys hash to different slots." },
            { correct: true, text: "Correct. Only the value inside braces is hashed for slot selection, so matching hash tags place related keys in the same slot." },
            { correct: false, text: "Incorrect. Region placement does not make a cross-slot multi-key command valid within one clustered Redis instance." }
        ],
        glossary: [
            "Hash tag: Redis key syntax `{...}` whose content determines the cluster hash slot.",
            "CROSSSLOT: Redis cluster error when a multi-key command spans different slots.",
            "Hash slot: Redis cluster partition identified by hashing the key.",
            "OSS clustering policy: Redis Enterprise clustering mode compatible with OSS Redis.",
            "Multi-key command: Redis command operating on more than one key."
        ],
        generalExplanation: [
            "For Redis cluster operations that require keys in one slot, use a shared hash tag such as {tenantId} in the related key names.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-cache-for-redis/cache-how-to-premium-clustering"
        ],
        realWorld: [
            "Multi-tenant Redis designs use hash tags like {tenantId} so a tenant's related keys co-locate in one slot for transactions and Lua scripts.",
            "Hash tags are essential for MGET, MSET, and transaction operations in clustered Redis."
        ]
    },
    {
        id: 24,
        title: "Container Apps CPU scale rule cannot scale to zero",
        domain: "D2.2 | Develop containerized solutions on Azure",
        prompt: "An Azure Container App uses only a CPU utilization scale rule. The business wants the app to reach zero replicas when completely idle.\n\nWhich statement is accurate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Increase `maxReplicas` because scale-to-zero requires a maximum greater than 100.", correct: false },
            { letter: "B", text: "Disable ingress because all Container Apps without ingress automatically use CPU-based scale-to-zero.", correct: false },
            { letter: "C", text: "Set the CPU utilization threshold to 0 and the platform will always scale to zero.", correct: false },
            { letter: "D", text: "A CPU scale rule alone does not support scale-to-zero; use a scale trigger that can activate the app from zero, such as HTTP or a suitable event-driven custom scaler.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. The maximum replica limit does not determine whether the scaler can activate from zero." },
            { correct: false, text: "Incorrect. Ingress state does not turn a CPU utilization scaler into a scale-to-zero event source." },
            { correct: false, text: "Incorrect. A zero threshold does not create an external activation signal and does not make CPU scaling support scale-to-zero." },
            { correct: true, text: "Correct. CPU and memory utilization require running replicas to measure usage, so they do not provide scale-to-zero activation by themselves." }
        ],
        glossary: [
            "Scale-to-zero: Reducing replicas to zero when the app is idle.",
            "CPU scale rule: Container Apps autoscaling rule based on CPU utilization.",
            "KEDA scaler: Event-driven autoscaler used by Container Apps.",
            "HTTP scale rule: Container Apps scale rule based on incoming HTTP requests.",
            "`maxReplicas`: Maximum replica count for a Container App."
        ],
        generalExplanation: [
            "CPU and memory scaling require running replicas.",
            "To scale to zero and later reactivate, use a trigger that can observe work externally, such as HTTP or an event-driven KEDA scaler.",
            "Reference: https://learn.microsoft.com/en-us/azure/container-apps/scale-app"
        ],
        realWorld: [
            "Idle serverless-style Container Apps use HTTP or queue-based scalers to scale to zero and reactivate on demand.",
            "CPU-based scaling keeps at least one replica running because it needs a running replica to measure CPU."
        ]
    },
    {
        id: 25,
        title: "App Configuration on_refresh_error callback during outages",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "A Python service enables activity-driven Azure App Configuration refresh. During a temporary App Configuration outage, `config.refresh()` fails while the service is handling a request. The application must continue using the previously loaded values and record the refresh failure for operations staff.\n\nWhich approach best fits the provider behavior?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Restart the process whenever `refresh()` is a no-op before the refresh interval elapses.", correct: false },
            { letter: "B", text: "Register `on_refresh_error` and continue serving from the provider cache when refresh fails.", correct: true },
            { letter: "C", text: "Clear the provider dictionary before every call to `refresh()` so stale settings cannot be used.", correct: false },
            { letter: "D", text: "Disable local caching because the provider requires successful network access on every configuration read.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A refresh call before the interval expires can legitimately be a no-op and does not require a restart." },
            { correct: true, text: "Correct. The provider supports a refresh-error callback, and a failed refresh does not discard the previously cached configuration values." },
            { correct: false, text: "Incorrect. Clearing cached values would unnecessarily make the application unavailable during a transient configuration-store failure." },
            { correct: false, text: "Incorrect. The provider is dictionary-like and keeps loaded configuration locally; refresh is used to update that cached state." }
        ],
        glossary: [
            "`on_refresh_error`: Provider callback invoked when a refresh attempt fails.",
            "Activity-driven refresh: Refresh triggered by application activity.",
            "Provider cache: Locally stored configuration values loaded by the provider.",
            "Refresh interval: Minimum time between refresh attempts.",
            "App Configuration provider: Client library loading settings from App Configuration."
        ],
        generalExplanation: [
            "A refresh failure leaves the current configuration available.",
            "Use on_refresh_error for observability while preserving the last successfully loaded values.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-app-configuration/howto-best-practices"
        ],
        realWorld: [
            "Services register on_refresh_error to log refresh failures and alert operations while continuing to serve cached configuration during outages.",
            "Refresh failures should not cause application downtime."
        ]
    },
    {
        id: 26,
        title: "PodDisruptionBudget minAvailable during node upgrades",
        domain: "D2.3 | Develop containerized solutions on Azure",
        prompt: "An AKS Deployment has six replicas. During a planned node-pool upgrade, the application must keep at least four replicas available while Kubernetes performs voluntary Pod evictions.\n\nWhich Kubernetes resource directly expresses this availability requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "A HorizontalPodAutoscaler with `minReplicas: 4`.", correct: false },
            { letter: "B", text: "A ResourceQuota with `pods: 4`.", correct: false },
            { letter: "C", text: "A PodDisruptionBudget with `minAvailable: 4`.", correct: true },
            { letter: "D", text: "A NetworkPolicy that allows traffic from four Pods.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. An HPA controls desired replica counts from metrics but does not itself constrain voluntary evictions during node maintenance." },
            { correct: false, text: "Incorrect. A ResourceQuota limits resource consumption in a namespace; it does not preserve availability during voluntary eviction." },
            { correct: true, text: "Correct. A PodDisruptionBudget limits voluntary disruptions so the specified number of Pods remains available during operations such as upgrades." },
            { correct: false, text: "Incorrect. NetworkPolicy controls network communication, not disruption availability." }
        ],
        glossary: [
            "PodDisruptionBudget: Kubernetes resource limiting voluntary disruptions.",
            "`minAvailable`: PDB field specifying the minimum number of available Pods.",
            "Voluntary eviction: Pod termination initiated by operations such as node drains.",
            "HorizontalPodAutoscaler: Kubernetes resource adjusting replica counts.",
            "ResourceQuota: Kubernetes namespace resource limit."
        ],
        generalExplanation: [
            "Use a PodDisruptionBudget to protect a minimum level of availability during voluntary disruptions such as AKS upgrades and drains.",
            "Reference: https://learn.microsoft.com/en-us/azure/aks/operator-best-practices-scheduler"
        ],
        realWorld: [
            "Production deployments define PodDisruptionBudgets so node drains and upgrades do not take the entire service offline.",
            "PDBs are essential for availability-sensitive services in shared AKS clusters."
        ]
    },
    {
        id: 27,
        title: "Cosmos DB patch_item for partial document update",
        domain: "D3.1 | Develop AI solutions by using Azure data management services",
        prompt: "A 200-KB Cosmos DB item contains a large immutable `content` field and a small Boolean field `reviewed`. A worker only needs to change `reviewed` from false to true. It should minimize payload transfer and avoid replacing the entire document.\n\nWhich Python SDK operation is the best fit?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Call `patch_item` with a `set` or `replace` patch operation for `/reviewed`.", correct: true },
            { letter: "B", text: "Read the item, change the field in memory, and call `replace_item` with the complete document.", correct: false },
            { letter: "C", text: "Delete the item and recreate it with the new Boolean value.", correct: false },
            { letter: "D", text: "Run a vector similarity query and update the first returned item.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. The Patch API updates only the specified path and avoids sending the whole large document back to the service." },
            { correct: false, text: "Incorrect. A full replace works but sends the entire large document and requires a read-modify-write cycle." },
            { correct: false, text: "Incorrect. Delete-and-recreate is disruptive, changes item metadata, and is unnecessary for a small field update." },
            { correct: false, text: "Incorrect. Vector search is unrelated to changing a known field on a known item." }
        ],
        glossary: [
            "`patch_item`: Cosmos DB SDK operation applying partial updates to an item.",
            "Patch operation: JSON Patch-style operation such as set or replace.",
            "`replace_item`: Cosmos DB SDK operation replacing an entire item.",
            "Payload transfer: Amount of data sent between client and service.",
            "Document: Cosmos DB JSON item."
        ],
        generalExplanation: [
            "Cosmos DB Patch API is designed for partial document updates and reduces network payload and client-side work when only a few fields change.",
            "Reference: https://learn.microsoft.com/en-us/azure/cosmos-db/nosql/partial-document-update"
        ],
        realWorld: [
            "Workers updating flags or counters on large documents use patch_item to avoid transferring hundreds of kilobytes per update.",
            "Patch operations also reduce RU consumption compared to full replaces."
        ]
    },
    {
        id: 28,
        title: "Identity-based Service Bus trigger configuration in Functions",
        domain: "D1.4 | Connect to and consume Azure services",
        prompt: "A Python v2 Azure Function has a Service Bus queue trigger with `connection=\"OrdersBus\"`. The Function App should use its system-assigned managed identity instead of a connection string.\n\nWhich TWO configuration steps are required?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Grant the Function App identity an Azure Service Bus data-plane role that permits receiving from the queue.", correct: true },
            { letter: "B", text: "Grant the identity Key Vault Administrator because every Service Bus trigger requires Key Vault.", correct: false },
            { letter: "C", text: "Put the managed identity object ID in the queue message body.", correct: false },
            { letter: "D", text: "Set `OrdersBus` to the literal namespace access key.", correct: false },
            { letter: "E", text: "Set `OrdersBus__fullyQualifiedNamespace` to `.servicebus.windows.net` in the Function App settings.", correct: true }
        ],
        explanations: [
            { correct: true, text: "Correct. The managed identity still needs RBAC permission such as Azure Service Bus Data Receiver for the trigger operation." },
            { correct: false, text: "Incorrect. Key Vault permissions are unrelated unless Key Vault is separately used to provide configuration." },
            { correct: false, text: "Incorrect. Identity selection and authorization are configuration concerns and are not carried in each message payload." },
            { correct: false, text: "Incorrect. That would switch back to secret-based connection-string authentication instead of managed identity." },
            { correct: true, text: "Correct. For an identity-based Service Bus binding, the connection name prefix maps to a fullyQualifiedNamespace setting." }
        ],
        glossary: [
            "Identity-based connection: Functions binding using managed identity instead of connection strings.",
            "`fullyQualifiedNamespace`: Setting suffix identifying the Service Bus namespace for identity-based connections.",
            "Azure Service Bus Data Receiver: RBAC role granting receive permission on Service Bus entities.",
            "System-assigned managed identity: Azure identity tied to a resource's lifecycle.",
            "Connection prefix: The `connection` property value used as the prefix for identity-based settings."
        ],
        generalExplanation: [
            "Identity-based Functions bindings require the namespace setting under the connection prefix and suitable Service Bus data-plane RBAC for the Function App identity.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-service-bus?tabs=python-v2"
        ],
        realWorld: [
            "Function Apps authenticate to Service Bus with managed identity and OrdersBus__fullyQualifiedNamespace settings, eliminating connection strings from configuration.",
            "RBAC roles such as Azure Service Bus Data Receiver grant only the required data-plane permissions."
        ]
    },
    {
        id: 29,
        title: "pgvector hnsw.iterative_scan strict_order for post-filter recall",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A pgvector HNSW query includes `WHERE category_id = 42` and `LIMIT 20`. The category filter is applied after the approximate index scan, so the query sometimes returns only six matching rows even though many more qualifying rows exist. The installed pgvector version supports iterative index scans.\n\nWhich setting is designed to make HNSW continue scanning when filtering leaves too few results while preserving strict distance ordering?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`SET LOCAL hnsw.iterative_scan = strict_order;`", correct: true },
            { letter: "B", text: "`SET LOCAL ivfflat.probes = 1;`", correct: false },
            { letter: "C", text: "`SET LOCAL hnsw.ef_search = 1;`", correct: false },
            { letter: "D", text: "`SET LOCAL enable_seqscan = off;`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Strict-order iterative scanning lets pgvector automatically scan more of the HNSW index when post-filtering leaves too few matches while keeping strict distance order." },
            { correct: false, text: "Incorrect. IVFFlat probe settings do not control an HNSW index." },
            { correct: false, text: "Incorrect. Reducing ef_search shrinks the initial candidate search and is more likely to reduce recall rather than compensate for filtered-out candidates." },
            { correct: false, text: "Incorrect. Disabling sequential scans does not instruct HNSW to continue scanning after post-filtering removes candidates." }
        ],
        glossary: [
            "`hnsw.iterative_scan`: pgvector setting enabling iterative HNSW scanning.",
            "strict_order: Iterative scan mode preserving strict distance ordering.",
            "Post-filtering: Applying a WHERE predicate after the ANN index scan.",
            "`hnsw.ef_search`: pgvector setting controlling HNSW candidate list size.",
            "Iterative index scan: ANN scan that continues until enough matching rows are found."
        ],
        generalExplanation: [
            "With pgvector versions that support iterative scans, hnsw.iterative_scan = strict_order automatically expands the ANN scan as needed when filters remove candidates, while preserving strict distance ordering.",
            "Reference: https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-use-pgvector"
        ],
        realWorld: [
            "Metadata-filtered RAG queries use iterative scans to avoid returning too few results when filters remove many ANN candidates.",
            "strict_order preserves distance ordering for top-K correctness in filtered searches."
        ]
    },
    {
        id: 30,
        title: "Service Bus filters cannot inspect message body",
        domain: "D1.3 | Connect to and consume Azure services",
        prompt: "A Service Bus topic receives JSON bodies such as `{ \"risk\": 91 }`, but the publisher does not set any corresponding application property. A subscription rule attempts to filter on the JSON body so only `risk > 80` is delivered.\n\nWhy will this design not work as intended?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Correlation filters automatically deserialize JSON bodies before matching.", correct: false },
            { letter: "B", text: "The body must first be compressed because Service Bus filters only inspect compressed payloads.", correct: false },
            { letter: "C", text: "Service Bus subscription filters evaluate system and application properties, not arbitrary fields inside the message body; publish `risk` as an application property if broker-side filtering is required.", correct: true },
            { letter: "D", text: "SQL filters can read the body only when the body is JSON and the subscription is Premium tier.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Correlation filters match defined system/application properties and do not deserialize the body." },
            { correct: false, text: "Incorrect. Compression does not make body fields available to subscription rules." },
            { correct: true, text: "Correct. Topic filters operate on message properties. Promoting the routing field to an application property makes it available to the broker filter." },
            { correct: false, text: "Incorrect. Service Bus filters do not gain body inspection based on JSON format or Premium tier." }
        ],
        glossary: [
            "Application property: Custom message metadata available to Service Bus filters.",
            "SQL filter: Service Bus subscription rule using SQL-like expressions on properties.",
            "CorrelationFilter: Service Bus filter matching defined system/application properties.",
            "Message body: Serialized payload not directly evaluated by subscription rules.",
            "Broker-side filtering: Filtering performed by Service Bus before delivering messages."
        ],
        generalExplanation: [
            "If routing must happen in the Service Bus broker, put the routing attributes into message application properties because filters cannot inspect the message body.",
            "Reference: https://learn.microsoft.com/en-us/azure/service-bus-messaging/topic-filters"
        ],
        realWorld: [
            "Publishers promote routing fields like risk, region, or priority into application properties so subscriptions can filter without receiver-side logic.",
            "Body-based filtering requires a receiver to deserialize and evaluate messages, adding cost and latency."
        ]
    },
    {
        id: 31,
        title: "ACR geo-replication for multi-region pull latency",
        domain: "D2.1 | Develop containerized solutions on Azure",
        prompt: "A company serves container images to production workloads in West Europe and East US. It wants the workloads in both regions to pull the same repository and tag names from one logical Azure Container Registry while reducing cross-region image pull latency.\n\nWhich ACR capability is designed for this?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Using an App Service deployment slot in each region.", correct: false },
            { letter: "B", text: "Geo-replication of a Premium Azure Container Registry.", correct: true },
            { letter: "C", text: "Increasing the ACR Tasks agent pool size.", correct: false },
            { letter: "D", text: "Creating two unrelated registries and relying on identical repository names.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Deployment slots belong to App Service and do not replicate container registry data across Azure regions." },
            { correct: true, text: "Correct. Geo-replication provides regional replicas of one logical Premium registry so the same image and tag names can be served close to workloads." },
            { correct: false, text: "Incorrect. Task compute affects builds, not regional distribution of stored image content." },
            { correct: false, text: "Incorrect. Separate registries require separate synchronization and do not form one logical registry endpoint with replicated content." }
        ],
        glossary: [
            "Geo-replication: ACR Premium feature replicating registry content to multiple regions.",
            "Logical registry: Single registry endpoint fronting regional replicas.",
            "Pull latency: Delay when retrieving container images.",
            "ACR Tasks agent pool: Compute used to run ACR Tasks.",
            "Regional replica: Copy of registry content in another Azure region."
        ],
        generalExplanation: [
            "Use ACR geo-replication when one logical registry must serve identical content from multiple regions with lower pull latency.",
            "Reference: https://learn.microsoft.com/en-us/azure/container-registry/container-registry-geo-replication"
        ],
        realWorld: [
            "Global deployments geo-replicate the production registry so each region pulls images from a nearby replica with lower latency and higher availability.",
            "Geo-replication also provides regional redundancy if one region is unavailable."
        ]
    },
    {
        id: 32,
        title: "App Configuration tag filters are conjunctive",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "An Azure App Configuration store contains settings tagged as follows:\n\n- Setting A: `env=prod`, `region=eu`\n- Setting B: `env=prod`, `region=us`\n- Setting C: `env=dev`, `region=eu`\n\nThe Python provider uses a selector with `tag_filters=[{\"env\":\"prod\"}, {\"region\":\"eu\"}]`.\n\nWhich settings match this selector?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Settings A and B because both have `env=prod`.", correct: false },
            { letter: "B", text: "Only Setting A.", correct: true },
            { letter: "C", text: "All three settings because tag filters are combined with OR.", correct: false },
            { letter: "D", text: "Settings A and C because both have `region=eu`.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Matching only one of the requested tag filters is insufficient because all specified tags must match." },
            { correct: true, text: "Correct. A setting must contain all tag/value pairs specified by the selector, so only the prod-and-eu setting matches both filters." },
            { correct: false, text: "Incorrect. The provider requires all specified tag/value filters to match; they are not treated as an OR list." },
            { correct: false, text: "Incorrect. The env filter must also match, so the dev setting is excluded." }
        ],
        glossary: [
            "`tag_filters`: Provider selector property listing tag/value pairs to match.",
            "Tag: App Configuration attribute used to categorize settings.",
            "Conjunctive matching: Requiring all specified conditions to hold.",
            "Selector: Provider configuration selecting which settings to load.",
            "App Configuration store: Azure resource holding key-value settings."
        ],
        generalExplanation: [
            "Azure App Configuration tag filters are conjunctive: a setting is loaded only when it has every tag/value pair specified in the selector.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-app-configuration/concept-key-value"
        ],
        realWorld: [
            "Services select settings by environment and region tags; only settings with all requested tags load, preventing misconfiguration.",
            "Misunderstanding conjunctive matching can lead to missing configuration at runtime."
        ]
    },
    {
        id: 33,
        title: "EventGridPublisherClient with DefaultAzureCredential",
        domain: "D1.2 | Connect to and consume Azure services",
        prompt: "A Python service running with a managed identity publishes custom events to an Event Grid basic topic. The team wants Microsoft Entra authentication and no topic access key in configuration.\n\nWhich client construction is appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Create `EventGridPublisherClient(topic_endpoint, None)` because the endpoint authenticates the managed identity automatically.", correct: false },
            { letter: "B", text: "Store the topic key inside every `EventGridEvent` data payload.", correct: false },
            { letter: "C", text: "Use `SecretClient` from Key Vault as the Event Grid network client.", correct: false },
            { letter: "D", text: "Create `EventGridPublisherClient(topic_endpoint, DefaultAzureCredential())` and grant the identity permission to publish to the topic.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. The SDK still needs a credential object; managed identity is accessed through a TokenCredential such as DefaultAzureCredential." },
            { correct: false, text: "Incorrect. Credentials belong in client authentication, not inside event data." },
            { correct: false, text: "Incorrect. SecretClient accesses Key Vault secrets and does not publish Event Grid events." },
            { correct: true, text: "Correct. The Event Grid publisher client accepts a TokenCredential such as DefaultAzureCredential, enabling managed-identity authentication when RBAC is configured." }
        ],
        glossary: [
            "`DefaultAzureCredential`: Azure Identity credential chaining multiple auth sources including managed identity.",
            "`EventGridPublisherClient`: Python SDK client publishing Event Grid events.",
            "TokenCredential: Azure Identity abstraction for acquiring tokens.",
            "Microsoft Entra authentication: Authentication using Entra ID tokens.",
            "Topic access key: Shared key authenticating Event Grid publishing."
        ],
        generalExplanation: [
            "Event Grid publishing supports Microsoft Entra authentication through TokenCredential implementations such as DefaultAzureCredential.",
            "Reference: https://learn.microsoft.com/en-us/azure/event-grid/authentication-overview"
        ],
        realWorld: [
            "Services running in Azure use DefaultAzureCredential with managed identity to publish events without storing topic keys.",
            "Entra-based authentication simplifies key rotation and improves security posture."
        ]
    },
    {
        id: 34,
        title: "Bulk load then create pgvector indexes",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A team is loading 50 million embeddings into a new PostgreSQL table before the system goes live. The initial load should complete as efficiently as possible, and ANN indexes are not needed until all source data is present.\n\nWhich sequence is generally preferable?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Create multiple HNSW indexes first and insert every row one at a time through the application API.", correct: false },
            { letter: "B", text: "Disable the vector extension until after the rows have been inserted into a vector column.", correct: false },
            { letter: "C", text: "Bulk load the data, for example with `COPY`, and create the pgvector indexes after the initial load.", correct: true },
            { letter: "D", text: "Run `VACUUM FULL` after every 1,000 inserted embeddings.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Maintaining large ANN indexes during millions of individual inserts adds avoidable load and network overhead." },
            { correct: false, text: "Incorrect. The vector type and extension must be available to store vector values in the target schema." },
            { correct: true, text: "Correct. Bulk loading first avoids maintaining the ANN index for every inserted row and pgvector recommends adding indexes after the initial data load for better performance." },
            { correct: false, text: "Incorrect. Repeated full vacuum operations would severely slow the load and are not the recommended ingestion strategy." }
        ],
        glossary: [
            "`COPY`: PostgreSQL bulk data loading command.",
            "Bulk load: Loading large data volumes efficiently.",
            "HNSW: Approximate nearest-neighbor index maintained during inserts.",
            "`VACUUM FULL`: PostgreSQL command rewriting a table to reclaim space.",
            "Initial data load: First population of a new table."
        ],
        generalExplanation: [
            "For a large initial dataset, load efficiently first and build HNSW/IVFFlat indexes afterward rather than paying index-maintenance cost for every inserted row.",
            "Reference: https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-use-pgvector"
        ],
        realWorld: [
            "Migration pipelines COPY millions of embeddings into a table, then create HNSW indexes, reducing load time significantly.",
            "Index-after-load is the standard pattern for large vector dataset onboarding."
        ]
    },
    {
        id: 35,
        title: "Partial HNSW index for frequently queried category subset",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A PostgreSQL RAG table contains many categories, but one high-traffic query always filters `category_id = 42` before HNSW similarity search. Category 42 represents a small, stable subset of the table, and the team wants a smaller ANN index dedicated to this workload.\n\nWhich indexing strategy best fits?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Create a unique B-tree index on the vector column.", correct: false },
            { letter: "B", text: "Remove the category predicate so the global vector index can scan more rows.", correct: false },
            { letter: "C", text: "Create a BRIN index on the embedding column only.", correct: false },
            { letter: "D", text: "Create a partial HNSW index with `WHERE category_id = 42`.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A B-tree does not provide pgvector nearest-neighbor ordering for vector distance operators." },
            { correct: false, text: "Incorrect. Removing the required filter changes query semantics and increases the candidate population." },
            { correct: false, text: "Incorrect. BRIN is not the pgvector ANN mechanism for cosine or L2 nearest-neighbor search." },
            { correct: true, text: "Correct. A partial vector index can contain only the rows for the filtered subset, which is useful when a small stable category is queried repeatedly." }
        ],
        glossary: [
            "Partial index: PostgreSQL index covering only rows satisfying a predicate.",
            "HNSW: Approximate nearest-neighbor index.",
            "B-tree: PostgreSQL standard index type.",
            "BRIN: PostgreSQL block range index for large sequential data.",
            "ANN index: Approximate nearest-neighbor index trading recall for speed."
        ],
        generalExplanation: [
            "For a frequently queried small fixed subset, a partial HNSW index can reduce index size and focus ANN search on only the relevant rows.",
            "Reference: https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-use-pgvector"
        ],
        realWorld: [
            "High-traffic category-scoped RAG workloads use partial HNSW indexes to keep index working sets small and search latency low.",
            "Partial indexes are also useful for hot partitions or filtered tenant workloads."
        ]
    },
    {
        id: 36,
        title: "ACR image lock for deployed tag protection",
        domain: "D2.1 | Develop containerized solutions on Azure",
        prompt: "A production deployment references the unique tag `api:build-8421`. The release team wants to prevent that deployed tag from being overwritten or deleted accidentally while still allowing other undeployed tags to be cleaned up.\n\nWhich ACR image-management action is most appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Delete the tag and deploy only by repository name.", correct: false },
            { letter: "B", text: "Move the image to a different subscription after every deployment.", correct: false },
            { letter: "C", text: "Enable anonymous pull on the repository.", correct: false },
            { letter: "D", text: "Lock the deployed image/tag by setting its write-enabled attribute to false.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Deleting the tag removes the human-readable deployment reference and does not provide protection against artifact changes." },
            { correct: false, text: "Incorrect. Subscription movement is not the mechanism for protecting an individual deployed tag from modification." },
            { correct: false, text: "Incorrect. Anonymous pull changes authentication behavior and does not prevent tag overwrite or deletion." },
            { correct: true, text: "Correct. ACR supports locking deployed image metadata so an approved tag cannot be overwritten or removed accidentally while other artifacts remain manageable." }
        ],
        glossary: [
            "Image lock: ACR feature preventing modification or deletion of an image or tag.",
            "Write-enabled attribute: ACR metadata flag controlling whether a tag can be modified.",
            "Immutable tag: Tag whose referenced content cannot change.",
            "ACR: Azure Container Registry.",
            "Tag cleanup: Deleting unused tags to reduce registry clutter."
        ],
        generalExplanation: [
            "Lock deployed ACR image tags when you need to prevent accidental modification or deletion of approved artifacts without freezing the whole registry.",
            "Reference: https://learn.microsoft.com/en-us/azure/container-registry/container-registry-image-lock"
        ],
        realWorld: [
            "Release teams lock production-deployed tags so automated cleanup jobs cannot accidentally delete or overwrite approved artifacts.",
            "Image locks provide an audit-friendly safeguard for deployed artifacts."
        ]
    },
    {
        id: 37,
        title: "Cosmos DB VectorDistance ascending ORDER BY for nearest neighbors",
        domain: "D3.1 | Develop AI solutions by using Azure data management services",
        prompt: "A Cosmos DB vector query returns the nearest neighbors by cosine distance. The vector policy and index are already configured correctly. A developer writes:\n\n`SELECT TOP 5 c.id, VectorDistance(c.embedding, @q) AS score FROM c ORDER BY VectorDistance(c.embedding, @q) DESC`\n\nThe results look like the least similar items rather than the most similar.\n\nWhat should be changed?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Remove `VectorDistance` from the ORDER BY and sort by `c.id`.", correct: false },
            { letter: "B", text: "Keep descending order and change `TOP 5` to `TOP 50`.", correct: false },
            { letter: "C", text: "Replace the query with a point read using the query vector as the item ID.", correct: false },
            { letter: "D", text: "Order the distance ascending instead of descending.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Sorting by item ID no longer performs nearest-neighbor ranking." },
            { correct: false, text: "Incorrect. Increasing the result count does not reverse the distance ranking." },
            { correct: false, text: "Incorrect. A point read retrieves a known item and cannot perform vector similarity search." },
            { correct: true, text: "Correct. VectorDistance returns a distance value, so smaller values represent nearer vectors; ascending order returns the closest matches first." }
        ],
        glossary: [
            "`VectorDistance`: Cosmos DB function computing vector distance between two vectors.",
            "ORDER BY: SQL clause specifying result sort order.",
            "Cosine distance: Distance metric based on the angle between vectors.",
            "Nearest neighbor: Vector with the smallest distance to the query vector.",
            "TOP: SQL clause limiting returned rows."
        ],
        generalExplanation: [
            "Nearest-neighbor queries using a distance function should rank smaller distances first, so the vector distance ordering should be ascending.",
            "Reference: https://learn.microsoft.com/en-us/azure/cosmos-db/nosql/vector-search"
        ],
        realWorld: [
            "RAG retrieval queries sort VectorDistance ascending to return the most similar documents first.",
            "Using DESC accidentally retrieves the least similar items, a common vector search bug."
        ]
    },
    {
        id: 38,
        title: "Service Bus forward_dead_lettered_messages_to",
        domain: "D1.3 | Connect to and consume Azure services",
        prompt: "Several Service Bus subscriptions dead-letter invalid messages. Operations wants one subscription's dead-lettered messages to be transferred automatically to a central queue for unified processing, without running a custom DLQ pump application.\n\nWhich subscription property is designed for this?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Enable duplicate detection on the central queue.", correct: false },
            { letter: "B", text: "Set the subscription lock duration to the central queue name.", correct: false },
            { letter: "C", text: "Configure `forward_dead_lettered_messages_to` with the central queue as the destination.", correct: true },
            { letter: "D", text: "Set `forward_to` and expect it to forward only dead-lettered messages.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Duplicate detection can suppress repeated MessageIds but does not move dead-lettered messages from another entity." },
            { correct: false, text: "Incorrect. Lock duration controls Peek-Lock timing and is not a forwarding destination." },
            { correct: true, text: "Correct. The subscription property forwards messages from that entity's dead-letter subqueue to another Service Bus entity automatically." },
            { correct: false, text: "Incorrect. forward_to forwards the normal active message stream, not specifically the dead-letter subqueue." }
        ],
        glossary: [
            "`forward_dead_lettered_messages_to`: Service Bus property forwarding DLQ messages to another entity.",
            "`forward_to`: Service Bus property forwarding active messages to another entity.",
            "Dead-letter subqueue: Subqueue storing messages that cannot be processed.",
            "DLQ pump: Custom application moving dead-lettered messages.",
            "Autoforwarding: Broker-side forwarding of messages between entities."
        ],
        generalExplanation: [
            "Use the subscription's dead-letter forwarding property when DLQ messages should be automatically transferred to another Service Bus queue or topic without a custom receiver/resender.",
            "Reference: https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-dead-letter-queues"
        ],
        realWorld: [
            "Operations centralizes dead-lettered messages from multiple subscriptions into one queue using forward_dead_lettered_messages_to for unified processing and alerting.",
            "Broker-side forwarding eliminates the need for custom DLQ pump applications."
        ]
    },
    {
        id: 39,
        title: "Identity-based Blob trigger blobServiceUri and queueServiceUri",
        domain: "D1.4 | Connect to and consume Azure services",
        prompt: "A Python Azure Function uses a Blob Storage trigger with an identity-based connection named `StorageConn`. The extension needs both Blob Storage access and the queue service used to track blob-trigger processing. No connection string should be stored.\n\nWhich TWO endpoint settings are required under the connection prefix?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "`StorageConn__databaseEndpoint=https://.documents.azure.com`", correct: false },
            { letter: "B", text: "`StorageConn__queueServiceUri=https://.queue.core.windows.net`", correct: true },
            { letter: "C", text: "`StorageConn__blobServiceUri=https://.blob.core.windows.net`", correct: true },
            { letter: "D", text: "`StorageConn__fullyQualifiedNamespace=.servicebus.windows.net`", correct: false },
            { letter: "E", text: "`StorageConn__topicEndpointUri=https://.eventgrid.azure.net/api/events`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A Cosmos DB endpoint does not configure a Blob Storage trigger." },
            { correct: true, text: "Correct. Blob triggers also require the queue service URI because the runtime uses Queue Storage to track poison blobs and trigger processing." },
            { correct: true, text: "Correct. The Blob binding needs the blob service URI for the identity-based connection." },
            { correct: false, text: "Incorrect. fullyQualifiedNamespace is used for services such as Service Bus or Event Hubs, not the Storage blob endpoint." },
            { correct: false, text: "Incorrect. topicEndpointUri is an Event Grid output binding setting, not Blob Storage trigger configuration." }
        ],
        glossary: [
            "Identity-based Blob trigger: Blob trigger using managed identity instead of connection string.",
            "`blobServiceUri`: Setting suffix identifying the Blob Storage endpoint.",
            "`queueServiceUri`: Setting suffix identifying the Queue Storage endpoint used by the trigger.",
            "Poison blob: Blob that repeatedly fails processing.",
            "Connection prefix: The `connection` property value used as the prefix for identity-based settings."
        ],
        generalExplanation: [
            "Identity-based Blob triggers use the blob service URI and also the queue service URI needed by the trigger infrastructure.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-storage-blob-trigger?tabs=python-v2"
        ],
        realWorld: [
            "Function Apps using identity-based Blob triggers configure both blobServiceUri and queueServiceUri app settings so the runtime tracks blob processing without connection strings.",
            "Missing queueServiceUri is a common cause of Blob trigger failures after migrating to identity-based connections."
        ]
    },
    {
        id: 40,
        title: "Cosmos DB parameterized SQL queries",
        domain: "D3.1 | Develop AI solutions by using Azure data management services",
        prompt: "A Python API receives an arbitrary customer-supplied category string and queries Cosmos DB for matching products. The developer must avoid concatenating the input directly into the SQL text.\n\nWhich pattern is appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Convert the category to Base64 and concatenate the encoded value into SQL.", correct: false },
            { letter: "B", text: "Build the query with `f\"SELECT * FROM c WHERE c.category = '{category}'\"` after removing spaces.", correct: false },
            { letter: "C", text: "Store the user input in the partition key and omit the WHERE clause.", correct: false },
            { letter: "D", text: "Use a parameterized query such as `SELECT * FROM c WHERE c.category = @category` and pass `@category` through the SDK parameters collection.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Encoding does not make string concatenation a proper parameterized query." },
            { correct: false, text: "Incorrect. String interpolation still mixes untrusted input with query syntax and is not the parameterized approach." },
            { correct: false, text: "Incorrect. Changing where input is stored does not implement the required category filter safely." },
            { correct: true, text: "Correct. Cosmos DB SQL queries support parameters, which keep user values separate from the query text and avoid ad hoc string construction." }
        ],
        glossary: [
            "Parameterized query: SQL query with placeholders populated separately from query text.",
            "SQL injection: Attack exploiting unsafely concatenated user input.",
            "`@category`: Named parameter placeholder in Cosmos DB SQL.",
            "Parameters collection: SDK option supplying values for query parameters.",
            "Cosmos DB SQL: Query language for Cosmos DB for NoSQL."
        ],
        generalExplanation: [
            "Use SDK query parameters for dynamic values instead of constructing Cosmos DB SQL by concatenating user input.",
            "Reference: https://learn.microsoft.com/en-us/azure/cosmos-db/nosql/query/parameterized-queries"
        ],
        realWorld: [
            "APIs filter products by user-supplied category using parameterized queries, preventing SQL injection and query parsing errors.",
            "Parameterization also enables query plan reuse."
        ]
    },
    {
        id: 41,
        title: "Event Grid managed identity delivery to Service Bus Data Sender",
        domain: "D1.2 | Connect to and consume Azure services",
        prompt: "An Event Grid custom topic uses a managed identity to deliver events directly to a Service Bus queue. The event subscription is configured for managed-identity delivery, but delivery receives authorization failures from Service Bus.\n\nWhich permission should be granted to the Event Grid topic identity on the destination?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Azure Service Bus Data Sender.", correct: true },
            { letter: "B", text: "App Configuration Data Reader.", correct: false },
            { letter: "C", text: "Azure Service Bus Data Receiver.", correct: false },
            { letter: "D", text: "Key Vault Secrets User.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Managed-identity delivery to a Service Bus queue requires the Event Grid topic identity to have data-plane permission to send to the destination." },
            { correct: false, text: "Incorrect. App Configuration RBAC does not authorize Event Grid delivery to a Service Bus destination." },
            { correct: false, text: "Incorrect. The receiver role permits consuming messages and does not grant the Event Grid identity permission to send events into the queue." },
            { correct: false, text: "Incorrect. Key Vault secret access is unrelated when Event Grid authenticates to Service Bus with managed identity." }
        ],
        glossary: [
            "Azure Service Bus Data Sender: RBAC role granting send permission on Service Bus entities.",
            "Azure Service Bus Data Receiver: RBAC role granting receive permission on Service Bus entities.",
            "Managed identity delivery: Event Grid delivering events using a managed identity.",
            "Data-plane role: RBAC role authorizing operations on a service's data.",
            "Event subscription: Configuration routing events to an endpoint."
        ],
        generalExplanation: [
            "For managed-identity Event Grid delivery to Service Bus, grant the topic identity Azure Service Bus Data Sender on the appropriate destination scope.",
            "Reference: https://learn.microsoft.com/en-us/azure/event-grid/managed-service-identity"
        ],
        realWorld: [
            "Event Grid topics delivering to Service Bus queues use Azure Service Bus Data Sender on the topic identity to avoid connection strings.",
            "Missing or insufficient RBAC roles are a common cause of managed-identity delivery failures."
        ]
    },
    {
        id: 42,
        title: "Sampling-aware average duration with ItemCount weighting",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "A service sends Application Insights dependency telemetry with adaptive sampling. `ItemCount` indicates how many original dependency calls each retained telemetry row represents. You need an estimate of the average dependency duration that accounts for this sampling.\n\nWhich calculation is appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`avg(DurationMs)`", correct: false },
            { letter: "B", text: "`sum(DurationMs * ItemCount) / sum(ItemCount)`", correct: true },
            { letter: "C", text: "`max(DurationMs * ItemCount)`", correct: false },
            { letter: "D", text: "`sum(DurationMs) / count()` after setting `ItemCount=1`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A simple average gives every retained row equal weight and can be biased when sampled rows represent different numbers of original items." },
            { correct: true, text: "Correct. Weighting each retained duration by ItemCount and dividing by the represented call count reconstructs the sampling-aware average." },
            { correct: false, text: "Incorrect. The maximum weighted value is not an average and has no appropriate interpretation for this requirement." },
            { correct: false, text: "Incorrect. Overwriting the sampling weight discards the information needed to account for represented telemetry items." }
        ],
        glossary: [
            "`ItemCount`: Sampling weight representing original items per retained row.",
            "Adaptive sampling: Application Insights sampling adjusted to meet volume targets.",
            "Sampling-aware average: Weighted average accounting for sampling weights.",
            "`DurationMs`: Telemetry column storing duration in milliseconds.",
            "Weighted average: Average weighting each value by its represented count."
        ],
        generalExplanation: [
            "For a sampling-aware average, weight each retained telemetry row by ItemCount: sum of DurationMs times ItemCount divided by the sum of ItemCount.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-monitor/app/sampling-classic-api"
        ],
        realWorld: [
            "Performance dashboards compute sampling-aware averages so sampled telemetry does not skew latency metrics.",
            "Weighting by ItemCount is essential whenever sampling is enabled on high-volume telemetry."
        ]
    },
    {
        id: 43,
        title: "OpenTelemetry span links for causal but non-parent relationships",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "A batch-processing span is causally related to an earlier request span, but the batch operation is not a child operation and may start after the original request span has ended.\n\nWhich OpenTelemetry relationship should the batch span use to represent this causal association without creating a parent-child relationship?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Create the batch span with a link to the earlier span context.", correct: true },
            { letter: "B", text: "Reuse the earlier span ID as the new span ID.", correct: false },
            { letter: "C", text: "Copy the earlier trace ID into a custom string attribute only.", correct: false },
            { letter: "D", text: "Set the batch span parent to itself.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Span links model causal relationships to other spans without making the linked span the parent." },
            { correct: false, text: "Incorrect. Span IDs identify distinct spans and must not be reused to represent a relationship." },
            { correct: false, text: "Incorrect. A custom attribute may be useful metadata but does not create an OpenTelemetry span link relationship." },
            { correct: false, text: "Incorrect. A span cannot model a valid causal relationship by making itself its own parent." }
        ],
        glossary: [
            "Span link: OpenTelemetry reference to another span context without parent-child semantics.",
            "Parent-child relationship: Standard span hierarchy in a trace.",
            "Span context: Trace ID, span ID, and flags identifying a span.",
            "Span ID: Identifier for a span within a trace.",
            "Causal relationship: Association where one operation influences another without direct hierarchy."
        ],
        generalExplanation: [
            "Use a span link when an operation is causally associated with another span but should not be modeled as its child.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-overview"
        ],
        realWorld: [
            "Batch jobs triggered by earlier user requests use span links to show causality without misrepresenting parentage across long-running asynchronous operations.",
            "Span links are also used for fan-in operations consuming messages from multiple producers."
        ]
    },
    {
        id: 44,
        title: "Service Bus autoforwarding subscription to queue",
        domain: "D1.3 | Connect to and consume Azure services",
        prompt: "A Service Bus subscription named `raw-orders` must automatically move every accepted message to queue `orders-work` without requiring a receiver application to read and resend it. Both entities are in the same namespace.\n\nWhich Service Bus feature is designed for this topology?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Duplicate detection on the destination queue.", correct: false },
            { letter: "B", text: "Deferring every message in the source subscription.", correct: false },
            { letter: "C", text: "Autoforwarding from the subscription to the queue.", correct: true },
            { letter: "D", text: "Session state on the subscription.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Duplicate detection suppresses repeated MessageIds but does not move messages between entities." },
            { correct: false, text: "Incorrect. Deferral keeps messages in the same entity for later retrieval and does not forward them to another queue." },
            { correct: true, text: "Correct. Autoforwarding chains a queue or subscription to another queue or topic in the same namespace and moves messages broker-side." },
            { correct: false, text: "Incorrect. Session state persists workflow data for session-aware receivers and is unrelated to broker-side forwarding." }
        ],
        glossary: [
            "Autoforwarding: Service Bus broker-side forwarding of messages to another entity.",
            "Subscription: Service Bus entity receiving copies of topic messages.",
            "Broker-side forwarding: Message movement performed by Service Bus without a receiver.",
            "Deferral: Keeping a message in the same entity for later retrieval.",
            "Duplicate detection: Queue/topic option suppressing repeated MessageIds."
        ],
        generalExplanation: [
            "Use Service Bus autoforwarding when the broker should move messages from a source queue/subscription to another queue or topic in the same namespace.",
            "Reference: https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-auto-forwarding"
        ],
        realWorld: [
            "Subscriptions autoforward accepted messages to downstream processing queues, creating broker-side pipelines without custom forwarder applications.",
            "Autoforwarding also enables chaining entities for filtered message routing."
        ]
    },
    {
        id: 45,
        title: "Functions remote build for native Linux dependencies",
        domain: "D1.1 | Connect to and consume Azure services",
        prompt: "A Python Function App depends on packages with native Linux components. The team wants Azure to build dependencies in the appropriate Linux environment during deployment rather than uploading locally built macOS wheels.\n\nWhich deployment approach best fits?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Place the wheel files in App Configuration and let the provider install them.", correct: false },
            { letter: "B", text: "Use remote build so Azure installs dependencies from `requirements.txt` for the target Functions environment.", correct: true },
            { letter: "C", text: "Delete `requirements.txt` so the runtime discovers dependencies from imports.", correct: false },
            { letter: "D", text: "Set `WEBSITE_RUN_FROM_PACKAGE=1` and upload macOS `site-packages` unchanged.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. App Configuration stores configuration values and is not a Python package deployment mechanism." },
            { correct: true, text: "Correct. Remote build installs Python dependencies in the Azure Linux build environment, avoiding incompatibilities from locally built native packages." },
            { correct: false, text: "Incorrect. The deployment environment needs an explicit dependency definition; imports alone do not install packages." },
            { correct: false, text: "Incorrect. Locally compiled macOS dependencies can be incompatible with the Linux Functions runtime." }
        ],
        glossary: [
            "Remote build: Functions deployment mode building dependencies in Azure.",
            "`requirements.txt`: Python dependency definition file.",
            "Native Linux components: Packages containing OS-specific compiled binaries.",
            "`WEBSITE_RUN_FROM_PACKAGE`: App setting deploying a ZIP package directly.",
            "Wheel: Python binary package distribution format."
        ],
        generalExplanation: [
            "For Python dependencies that must match the Azure Linux runtime, remote build is the safer deployment path than packaging native dependencies built on another operating system.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-functions/functions-deployment-technologies"
        ],
        realWorld: [
            "Teams deploying Python Functions with native dependencies use remote build so wheels are compiled for the target Linux environment.",
            "Uploading macOS-built wheels causes import errors and runtime failures in Azure."
        ]
    },
    {
        id: 46,
        title: "KQL percentiles for median and p95 dependency duration",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "Application Insights dependency telemetry is not sampled for this workload. You need both the median and p95 dependency duration for each dependency target during the last hour.\n\nWhich KQL query best meets the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`AppDependencies | where TimeGenerated > ago(1h) | summarize avg(DurationMs) by Target`", correct: false },
            { letter: "B", text: "`AppDependencies | where TimeGenerated > ago(1h) | summarize percentiles(DurationMs, 50, 95) by Target`", correct: true },
            { letter: "C", text: "`AppDependencies | where TimeGenerated > ago(1h) | summarize percentile(Target, 95) by DurationMs`", correct: false },
            { letter: "D", text: "`AppDependencies | where TimeGenerated > ago(1h) | summarize min(DurationMs), max(DurationMs) by Target`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. An average does not provide either the median or the p95 requested by the scenario." },
            { correct: true, text: "Correct. percentiles() efficiently calculates multiple requested percentiles of the numeric duration field for each target." },
            { correct: false, text: "Incorrect. Percentiles require the numeric measurement expression; Target is a string dimension and the grouping is reversed." },
            { correct: false, text: "Incorrect. Minimum and maximum are different statistics from median and p95." }
        ],
        glossary: [
            "`percentiles`: KQL aggregation computing multiple percentiles.",
            "Median: 50th percentile of a distribution.",
            "p95: 95th percentile of a distribution.",
            "`AppDependencies`: Application Insights table for dependency telemetry.",
            "`Target`: Application Insights dependency column identifying the dependency endpoint."
        ],
        generalExplanation: [
            "Use percentiles(DurationMs, 50, 95) to calculate multiple duration percentiles in one aggregation for each dependency target.",
            "Reference: https://learn.microsoft.com/en-us/azure/data-explorer/kusto/query/percentiles-aggfunction"
        ],
        realWorld: [
            "Latency dashboards compute median and p95 dependency durations per target to spot tail latency regressions.",
            "percentiles() avoids running separate queries for each requested percentile."
        ]
    },
    {
        id: 47,
        title: "App Configuration configuration_mapper for value decryption",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "A Python service loads encrypted application values from Azure App Configuration. The team wants to decrypt selected values in memory before they are added to the provider dictionary. The keys in the store must remain unchanged.\n\nWhich provider feature is designed for this task?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Pass a `configuration_mapper` function to `load()` and transform the matching `ConfigurationSetting.value` values.", correct: true },
            { letter: "B", text: "Use `trim_prefixes` to decrypt the value text.", correct: false },
            { letter: "C", text: "Set `refresh_interval=0` so encrypted values are decoded continuously.", correct: false },
            { letter: "D", text: "Use a tag filter with a tag named `decrypt` and expect the provider to decrypt matching values automatically.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. The configuration mapper is invoked for each loaded setting before it is added to the provider, and it can transform or decrypt values in memory." },
            { correct: false, text: "Incorrect. Prefix trimming changes key names, not configuration values." },
            { correct: false, text: "Incorrect. Refresh timing does not define value transformation or decryption logic." },
            { correct: false, text: "Incorrect. Tag filters select settings; they do not perform custom decryption." }
        ],
        glossary: [
            "`configuration_mapper`: Provider callback transforming each loaded setting before exposure.",
            "`ConfigurationSetting`: App Configuration SDK object representing a setting.",
            "`trim_prefixes`: Provider option removing key prefixes from loaded keys.",
            "App Configuration provider: Client library loading settings from App Configuration.",
            "In-memory decryption: Decrypting values at load time without changing stored keys."
        ],
        generalExplanation: [
            "Use configuration_mapper for custom transformation or decryption of settings before they are exposed through the provider.",
            "The mapper receives the original setting before key-prefix trimming is applied.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-app-configuration/howto-best-practices"
        ],
        realWorld: [
            "Services decrypt sensitive configuration values in memory using configuration_mapper so stored values remain encrypted at rest.",
            "The mapper also supports custom value parsing and normalization."
        ]
    },
    {
        id: 48,
        title: "CREATE INDEX CONCURRENTLY for pgvector HNSW on busy table",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A production PostgreSQL table receives continuous writes. The team needs to add a new pgvector HNSW index while minimizing blocking of normal writes during index creation.\n\nWhich index-creation approach is most appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use `CREATE INDEX CONCURRENTLY ... USING hnsw (...)` when supported by the deployment.", correct: true },
            { letter: "B", text: "Stop all application writes and use a normal `CREATE INDEX` even though availability must be maintained.", correct: false },
            { letter: "C", text: "Create the HNSW index inside every application transaction.", correct: false },
            { letter: "D", text: "Use `DROP TABLE` followed by table recreation with the index.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Concurrent index creation is the PostgreSQL mechanism for building an index with reduced write blocking in production workloads." },
            { correct: false, text: "Incorrect. A normal blocking maintenance window conflicts with the stated requirement to minimize disruption to writes." },
            { correct: false, text: "Incorrect. Index definition is a database schema operation and should not be repeatedly attempted by request transactions." },
            { correct: false, text: "Incorrect. Dropping the table destroys data and is not a valid online indexing strategy." }
        ],
        glossary: [
            "`CREATE INDEX CONCURRENTLY`: PostgreSQL command building an index with reduced locking.",
            "HNSW: Approximate nearest-neighbor index.",
            "Write blocking: Preventing concurrent writes during schema operations.",
            "Online indexing: Building indexes while the table remains available for writes.",
            "Maintenance window: Planned downtime for operations."
        ],
        generalExplanation: [
            "For a busy production table, PostgreSQL concurrent index creation is the appropriate pattern when you need to reduce blocking while adding a pgvector index.",
            "Reference: https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-use-pgvector"
        ],
        realWorld: [
            "Production teams add HNSW indexes with CREATE INDEX CONCURRENTLY to avoid blocking writes during index build.",
            "Concurrent builds take longer but preserve availability."
        ]
    },
    {
        id: 49,
        title: "Binary quantization HNSW plus full-precision reranking",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A very large pgvector dataset uses full-precision embeddings. The HNSW index working set is too large to remain memory-efficient. The team can tolerate an approximate first stage but wants to recover recall by reranking a small candidate set with the original full-precision vectors. The installed pgvector version supports binary quantization.\n\nWhich TWO steps implement this pattern?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Create an HNSW expression index over `binary_quantize(embedding)::bit(...)` using the appropriate Hamming-distance operator class.", correct: true },
            { letter: "B", text: "Use only a B-tree index on the raw vector column for Hamming-distance nearest-neighbor search.", correct: false },
            { letter: "C", text: "Retrieve a larger candidate set from the quantized index and rerank those candidates with the original vector distance before taking the final top results.", correct: true },
            { letter: "D", text: "Delete the original full-precision embedding column after building the bit index.", correct: false },
            { letter: "E", text: "Increase every embedding dimension so the binary index has more bits.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Binary quantization can produce a much smaller bit-based ANN index that is searched with Hamming distance." },
            { correct: false, text: "Incorrect. B-tree does not provide the documented pgvector binary ANN search mechanism." },
            { correct: true, text: "Correct. Reranking quantized candidates by the original full-precision vectors improves final recall while keeping the first-stage index compact." },
            { correct: false, text: "Incorrect. Reranking requires the original vectors, so removing them prevents the second-stage full-precision distance calculation." },
            { correct: false, text: "Incorrect. Arbitrarily increasing embedding dimensions is not the binary-quantization strategy and would increase storage rather than solve the stated problem." }
        ],
        glossary: [
            "Binary quantization: Reducing vectors to bit representations for compact indexes.",
            "Hamming distance: Distance metric for bit vectors.",
            "Reranking: Reordering candidate results using a more precise score.",
            "Expression index: PostgreSQL index over an expression.",
            "`binary_quantize`: pgvector function producing a bit representation of a vector."
        ],
        generalExplanation: [
            "A documented scale pattern is a compact binary-quantized HNSW candidate search followed by reranking those candidates with the original vectors for better recall.",
            "Reference: https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-use-pgvector"
        ],
        realWorld: [
            "Large RAG corpora use binary-quantized HNSW indexes to keep memory usage low, then rerank candidates with full-precision vectors to preserve retrieval quality.",
            "Two-stage retrieval balances memory efficiency and recall."
        ]
    },
    {
        id: 50,
        title: "KQL percentilew weighted p95 by Target",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "A sampled Application Insights dependency table contains `DurationMs` and `ItemCount`. You need the sampling-aware p95 duration by dependency target, treating each retained row as if its duration occurred `ItemCount` times.\n\nWhich TWO query elements are required?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Use `percentilew(DurationMs, ItemCount, 95)` in the aggregation.", correct: true },
            { letter: "B", text: "Group by `ItemCount` instead of `Target`.", correct: false },
            { letter: "C", text: "Use `percentile(DurationMs, 95)` and ignore `ItemCount`.", correct: false },
            { letter: "D", text: "Group the aggregation by `Target`.", correct: true },
            { letter: "E", text: "Replace every `ItemCount` greater than 1 with 1 before aggregation.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. percentilew() calculates a weighted percentile and can use ItemCount as the multiplicity/weight for sampled telemetry." },
            { correct: false, text: "Incorrect. Grouping by the sampling weight would answer a different question and would not return one result per dependency target." },
            { correct: false, text: "Incorrect. The ordinary percentile gives each retained row equal weight and does not reconstruct the represented sample distribution." },
            { correct: true, text: "Correct. Grouping by Target produces a separate p95 result for each dependency target as required." },
            { correct: false, text: "Incorrect. Removing the sampling weight defeats the requirement to account for represented telemetry items." }
        ],
        glossary: [
            "`percentilew`: KQL aggregation computing weighted percentiles.",
            "`ItemCount`: Sampling weight representing original items per retained row.",
            "p95: 95th percentile of a distribution.",
            "`Target`: Application Insights dependency column identifying the dependency endpoint.",
            "Weighted percentile: Percentile accounting for per-row multiplicity."
        ],
        generalExplanation: [
            "Use a weighted percentile with ItemCount as the weight and group by Target.",
            "This treats a sampled row as representing the number of original telemetry items recorded in ItemCount.",
            "Reference: https://learn.microsoft.com/en-us/azure/data-explorer/kusto/query/percentilew-aggfunction"
        ],
        realWorld: [
            "Teams computing latency percentiles from sampled telemetry use percentilew so tail latency estimates reflect the original call distribution.",
            "Ignoring ItemCount understates or skews percentiles when sampling is enabled."
        ]
    },
    {
        id: 51,
        title: "Functions ZIP deployment host.json at package root",
        domain: "D1.1 | Connect to and consume Azure services",
        prompt: "A Python Azure Functions project is deployed as a ZIP package. Deployment succeeds, but the Functions host reports that it cannot find the app metadata. Inspection shows this archive structure:\n\n`myproject/host.json`\n`myproject/function_app.py`\n`myproject/requirements.txt`\n\nWhat should be corrected?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Rename `host.json` to `azure.json` and leave the folder structure unchanged.", correct: false },
            { letter: "B", text: "Move only `requirements.txt` to the ZIP root and leave `host.json` nested.", correct: false },
            { letter: "C", text: "Convert the ZIP archive to `.tar.gz` because Functions does not support ZIP packages.", correct: false },
            { letter: "D", text: "ZIP the contents of `myproject` so `host.json` is at the root of the deployed package.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. The Functions host specifically expects host.json, not an arbitrary renamed file." },
            { correct: false, text: "Incorrect. The critical host metadata file still would not be at the required package root." },
            { correct: false, text: "Incorrect. ZIP deployment is supported; the issue is the package layout, not the archive format." },
            { correct: true, text: "Correct. Azure Functions expects host.json at the root of the deployment package; nesting the whole project directory adds an incorrect path level." }
        ],
        glossary: [
            "`host.json`: Functions host configuration file expected at package root.",
            "ZIP deployment: Functions deployment mode using a ZIP archive.",
            "Package root: Top level of the deployment archive.",
            "`function_app.py`: Python v2 Functions entry point file.",
            "`requirements.txt`: Python dependency definition file."
        ],
        generalExplanation: [
            "For Python Functions ZIP deployment, package the project contents so host.json is at the archive root rather than inside an extra top-level directory.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-functions/functions-deployment-technologies"
        ],
        realWorld: [
            "CI pipelines zip the project contents directly, not the containing folder, so host.json is at the archive root.",
            "Nested host.json causes the Functions host to fail to locate app metadata after deployment."
        ]
    },
    {
        id: 52,
        title: "Cosmos DB optimistic concurrency with ETag If-Match",
        domain: "D3.1 | Develop AI solutions by using Azure data management services",
        prompt: "A web API reads a Cosmos DB item, lets a user edit it, and later writes the update. Another user might have changed the item in the meantime. The API must reject the stale update instead of silently overwriting the newer version.\n\nWhich mechanism should the write use?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Set the item TTL to zero before updating it.", correct: false },
            { letter: "B", text: "Add a random property to the item before every replace.", correct: false },
            { letter: "C", text: "Use Eventual consistency for the write operation.", correct: false },
            { letter: "D", text: "Send the previously read `_etag` as an If-Match condition on the update.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. TTL controls automatic expiration and does not detect concurrent modifications." },
            { correct: false, text: "Incorrect. A random property does not prove that the version being updated is still current." },
            { correct: false, text: "Incorrect. Consistency level controls read visibility, not optimistic concurrency protection against stale writes." },
            { correct: true, text: "Correct. Optimistic concurrency control with the item ETag makes Cosmos DB reject the write with a precondition failure if the item changed after it was read." }
        ],
        glossary: [
            "`_etag`: Cosmos DB system property identifying the item's current version.",
            "If-Match: HTTP precondition header used for optimistic concurrency.",
            "Optimistic concurrency: Concurrency control detecting conflicting updates at write time.",
            "Precondition failure: Error returned when an If-Match ETag does not match.",
            "Lost update: Silent overwrite of a concurrent change."
        ],
        generalExplanation: [
            "Use Cosmos DB optimistic concurrency control with the item ETag and an If-Match condition to detect and reject lost-update scenarios.",
            "Reference: https://learn.microsoft.com/en-us/azure/cosmos-db/nosql/optimistic-concurrency-control"
        ],
        realWorld: [
            "Editing UIs send the read ETag with the update so concurrent edits fail with a clear conflict instead of silently overwriting.",
            "Optimistic concurrency prevents lost updates without pessimistic locking."
        ]
    },
    {
        id: 53,
        title: "App Configuration trim_prefixes for key namespace removal",
        domain: "D3.2 | Secure, monitor, troubleshoot Azure solutions",
        prompt: "Azure App Configuration stores keys such as:\n\n`Payments/TimeoutSeconds`\n`Payments/MaxRetries`\n\nThe Python application should access them as `config[\"TimeoutSeconds\"]` and `config[\"MaxRetries\"]` without renaming the keys in the store.\n\nWhich provider configuration should be used?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Set `label_filter=\"Payments/\"`.", correct: false },
            { letter: "B", text: "Use `refresh_on=[WatchKey(\"Payments/\")]`.", correct: false },
            { letter: "C", text: "Load the provider with `trim_prefixes=[\"Payments/\"]`.", correct: true },
            { letter: "D", text: "Set `feature_flag_enabled=True`.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Labels and key prefixes are different dimensions; a label filter does not remove a prefix from the key name." },
            { correct: false, text: "Incorrect. Watch keys control refresh detection and do not rename loaded configuration keys." },
            { correct: true, text: "Correct. The Python provider can trim configured key prefixes as settings are loaded, exposing the remaining key name to application code." },
            { correct: false, text: "Incorrect. Feature flag loading does not transform ordinary configuration key names." }
        ],
        glossary: [
            "`trim_prefixes`: Provider option removing key prefixes from loaded keys.",
            "`label_filter`: Selector property restricting which labels are loaded.",
            "`WatchKey`: Provider object marking a key prefix for refresh detection.",
            "Key prefix: Namespace segment preceding a key's logical name.",
            "App Configuration provider: Client library loading settings from App Configuration."
        ],
        generalExplanation: [
            "Use trim_prefixes when a namespace prefix should remain in App Configuration but be removed from the dictionary keys exposed to the Python application.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-app-configuration/howto-best-practices"
        ],
        realWorld: [
            "Applications with namespaced keys like Payments/TimeoutSeconds use trim_prefixes to expose short key names while keeping the store organized.",
            "Prefix trimming avoids changing application code when configuration keys are namespaced."
        ]
    },
    {
        id: 54,
        title: "Functions host.json routePrefix empty to remove /api",
        domain: "D1.1 | Connect to and consume Azure services",
        prompt: "A Python Azure Function defines route `health`. The team wants the public URL to be `/health` instead of the default `/api/health` for all HTTP-triggered functions in the app.\n\nWhich Functions configuration should be changed?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Set `WEBSITES_PORT=80`.", correct: false },
            { letter: "B", text: "Set the HTTP extension `routePrefix` in `host.json` to an empty string.", correct: true },
            { letter: "C", text: "Set the function authorization level to `anonymous`.", correct: false },
            { letter: "D", text: "Rename the function to `api`.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. That App Service container setting is unrelated to Azure Functions HTTP route prefixes." },
            { correct: true, text: "Correct. The Functions host routePrefix controls the common HTTP route prefix; clearing it removes the default /api prefix." },
            { correct: false, text: "Incorrect. Authorization level controls access keys and does not remove the /api route prefix." },
            { correct: false, text: "Incorrect. Function naming does not change the host-wide route prefix behavior." }
        ],
        glossary: [
            "`routePrefix`: host.json HTTP extension setting controlling the common route prefix.",
            "`host.json`: Functions host configuration file.",
            "HTTP trigger: Function trigger invoked by HTTP requests.",
            "Authorization level: Functions setting controlling required access keys.",
            "Route: URL path segment identifying a function."
        ],
        generalExplanation: [
            "Use the HTTP routePrefix setting in host.json to customize or remove the default /api prefix for HTTP-triggered Functions.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-http-webhook-trigger?tabs=python-v2"
        ],
        realWorld: [
            "Teams exposing APIs at clean URLs set routePrefix to an empty string in host.json so functions respond at /health instead of /api/health.",
            "routePrefix customization is also used to add an API version segment."
        ]
    },
    {
        id: 55,
        title: "Cosmos DB item-level TTL with container DefaultTimeToLive -1",
        domain: "D3.1 | Develop AI solutions by using Azure data management services",
        prompt: "A Cosmos DB container has `DefaultTimeToLive = -1`. Most items should never expire, but temporary conversation items must expire 30 minutes after their last modification.\n\nHow should a temporary item be stored?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Set the container `DefaultTimeToLive` to `1800` for every request.", correct: false },
            { letter: "B", text: "Set the item's `ttl` property to `-1`.", correct: false },
            { letter: "C", text: "Remove the `id` property after 30 minutes.", correct: false },
            { letter: "D", text: "Set the item's `ttl` property to `1800`.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Changing the container default would affect all items that do not override TTL, contrary to the requirement that most items never expire." },
            { correct: false, text: "Incorrect. An item TTL of -1 means the item does not expire." },
            { correct: false, text: "Incorrect. The id property is required and removing it is not an expiration mechanism." },
            { correct: true, text: "Correct. With TTL enabled at the container level using -1, an item-level positive TTL overrides the default and expires that item after the specified seconds." }
        ],
        glossary: [
            "`DefaultTimeToLive`: Container-level TTL setting; -1 enables TTL without default expiration.",
            "Item TTL: Per-item `ttl` property overriding the container default.",
            "TTL: Time-to-live expiration in seconds.",
            "Expiration: Automatic deletion of an item after its TTL elapses.",
            "Cosmos DB item: JSON document stored in a container."
        ],
        generalExplanation: [
            "A container TTL of -1 enables TTL without a default expiration.",
            "Individual temporary items can then specify a positive ttl such as 1800 seconds.",
            "Reference: https://learn.microsoft.com/en-us/azure/cosmos-db/nosql/time-to-live"
        ],
        realWorld: [
            "Chat applications store conversation messages with item-level TTL while keeping permanent records in the same container without expiration.",
            "Item-level TTL enables mixed retention policies within one container."
        ]
    },
    {
        id: 56,
        title: "Event Grid retry policy and dead-letter destination",
        domain: "D1.2 | Connect to and consume Azure services",
        prompt: "An Event Grid subscription routes storage events to an HTTPS webhook. The endpoint can be unavailable temporarily, and the team wants undelivered events preserved after retry exhaustion for later investigation.\n\nWhich TWO subscription settings directly support that requirement?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Set the webhook to return HTTP 200 before processing every event, even if persistence fails.", correct: false },
            { letter: "B", text: "Configure an appropriate retry policy / delivery attempts and event TTL.", correct: true },
            { letter: "C", text: "Disable all event filters.", correct: false },
            { letter: "D", text: "Use a Service Bus session ID as the Event Grid subscription name.", correct: false },
            { letter: "E", text: "Configure a dead-letter destination.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Acknowledging before durable processing can lose events from the subscriber perspective and does not configure Event Grid retention after failures." },
            { correct: true, text: "Correct. The retry policy controls how long and how many times Event Grid attempts delivery before the event is no longer active." },
            { correct: false, text: "Incorrect. Filter configuration determines which events are selected, not whether failed deliveries are retained." },
            { correct: false, text: "Incorrect. Service Bus sessions are unrelated to Event Grid retry and dead-letter behavior." },
            { correct: true, text: "Correct. A dead-letter destination preserves events that cannot be delivered after the retry policy is exhausted or they expire." }
        ],
        glossary: [
            "Retry policy: Event Grid setting controlling delivery retry schedule.",
            "Dead-letter destination: Storage location preserving undeliverable events.",
            "Event TTL: Maximum time an event remains active for delivery.",
            "Webhook: HTTPS endpoint receiving Event Grid deliveries.",
            "Delivery attempts: Number of times Event Grid tries to deliver an event."
        ],
        generalExplanation: [
            "Pair Event Grid retry/TTL configuration with a dead-letter destination when undelivered events must remain available for investigation after retries are exhausted.",
            "Reference: https://learn.microsoft.com/en-us/azure/event-grid/manage-event-delivery"
        ],
        realWorld: [
            "Subscriptions configure retry policies and dead-letter storage so events failing due to temporary webhook outages are preserved for later inspection and replay.",
            "Dead-letter storage is essential for auditability and recovery of undelivered events."
        ]
    },
    {
        id: 57,
        title: "Redis pipelining for independent GET commands",
        domain: "D3.1 | Develop AI solutions by using Azure data management services",
        prompt: "A Python service reads 200 independent Redis keys on every request. Network round-trip latency dominates, and the keys do not require conditional logic between commands.\n\nWhich client-side technique is most likely to improve throughput while preserving the same GET semantics?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Run the `KEYS *` command before each GET.", correct: false },
            { letter: "B", text: "Use Redis pipelining so multiple commands are sent without waiting for each individual response.", correct: true },
            { letter: "C", text: "Disable TLS so every Redis command becomes atomic.", correct: false },
            { letter: "D", text: "Open a new TLS connection for every GET operation.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. KEYS is an expensive O(n) operation and does not make independent reads faster." },
            { correct: true, text: "Correct. Pipelining reduces network round trips and is a documented Redis client best practice for improving throughput." },
            { correct: false, text: "Incorrect. TLS affects transport security and overhead; it does not determine command atomicity and disabling it is not the recommended fix." },
            { correct: false, text: "Incorrect. Repeated connection setup increases latency and connection pressure rather than reducing round trips." }
        ],
        glossary: [
            "Pipelining: Sending multiple Redis commands without waiting for each response.",
            "Round-trip latency: Network delay for a request-response cycle.",
            "`KEYS`: Redis command returning all matching keys in a blocking call.",
            "Throughput: Number of operations processed per unit time.",
            "Atomicity: Property of commands executing as a single indivisible operation."
        ],
        generalExplanation: [
            "When many independent Redis commands are issued together, pipelining can substantially reduce network round-trip overhead and improve throughput.",
            "Reference: https://learn.microsoft.com/en-us/azure/azure-cache-for-redis/cache-best-practices"
        ],
        realWorld: [
            "Services reading many cache keys per request use pipelining to reduce latency from dozens of round trips to one.",
            "Pipelining is also used for bulk writes and batch deletions."
        ]
    },
    {
        id: 58,
        title: "emptyDir shared volume between sidecar and main container",
        domain: "D2.3 | Develop containerized solutions on Azure",
        prompt: "An AKS Pod contains a preprocessing sidecar and a main inference container. The sidecar writes temporary transformed files that the main container must read. The files only need to exist for the lifetime of that Pod and must not survive Pod replacement.\n\nWhich TWO manifest choices directly implement this design?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Create a PersistentVolumeClaim backed by managed disks for each Pod.", correct: false },
            { letter: "B", text: "Mount the same `emptyDir` volume into both containers at the required paths.", correct: true },
            { letter: "C", text: "Use two unrelated container-local filesystems and rely on matching path names.", correct: false },
            { letter: "D", text: "Define an `emptyDir` volume in the Pod.", correct: true },
            { letter: "E", text: "Store the transformed binary files in a ConfigMap.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A PVC is intended for persistent storage and adds lifecycle semantics that the scenario explicitly does not require." },
            { correct: true, text: "Correct. Both containers must mount the shared Pod volume to exchange the temporary files." },
            { correct: false, text: "Incorrect. Containers do not share their root filesystems merely because the mount paths use the same text." },
            { correct: true, text: "Correct. emptyDir provides ephemeral storage whose lifetime is tied to the Pod, which matches the scratch-data requirement." },
            { correct: false, text: "Incorrect. ConfigMaps are for configuration data, not large or frequently rewritten scratch files." }
        ],
        glossary: [
            "`emptyDir`: Kubernetes volume with lifetime tied to the Pod.",
            "Sidecar container: Container running alongside the main app container.",
            "PersistentVolumeClaim: Kubernetes request for persistent storage.",
            "ConfigMap: Kubernetes object storing non-confidential configuration.",
            "Pod: Smallest deployable Kubernetes unit."
        ],
        generalExplanation: [
            "Use an emptyDir mounted into both containers when data must be shared inside one Pod but can disappear when that Pod is removed.",
            "Reference: https://learn.microsoft.com/en-us/azure/aks/concepts-storage"
        ],
        realWorld: [
            "Sidecar preprocessing containers write transformed data to an emptyDir shared with the main inference container, keeping scratch data Pod-scoped.",
            "emptyDir avoids the cost and lifecycle of persistent volumes for ephemeral data."
        ]
    },
    {
        id: 59,
        title: "AKS Pending Pod insufficient CPU request",
        domain: "D2.3 | Develop containerized solutions on Azure",
        prompt: "A newly deployed AKS Pod remains Pending. `kubectl describe pod` reports `0/5 nodes are available: insufficient cpu`. The container has a CPU request of 8 cores, while no node has that much unallocated schedulable CPU.\n\nWhat is the most direct explanation and correction?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "The liveness probe failed before the Pod started.", correct: false },
            { letter: "B", text: "The Service selector does not match the Pod label.", correct: false },
            { letter: "C", text: "The CPU limit is too low, so Kubernetes refuses to schedule the Pod until the limit is increased.", correct: false },
            { letter: "D", text: "The scheduler cannot place the Pod because of its CPU request; reduce the request if valid or add/scale node capacity that can satisfy it.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A Pending Pod has not been scheduled and started, so a liveness probe is not the cause of the scheduler CPU error." },
            { correct: false, text: "Incorrect. Service endpoint selection has no effect on whether the scheduler can place a Pod on a node." },
            { correct: false, text: "Incorrect. A low CPU limit can throttle a running container, but this specific FailedScheduling message is about unavailable CPU for the request." },
            { correct: true, text: "Correct. Scheduling is based on resource requests. A request larger than available node capacity leaves the Pod Pending until capacity or the request changes." }
        ],
        glossary: [
            "`insufficient cpu`: Scheduler message indicating no node has enough allocatable CPU.",
            "CPU request: Amount of CPU reserved for scheduling a container.",
            "CPU limit: Maximum CPU a container may use.",
            "Pending Pod: Pod not yet scheduled to a node.",
            "Allocatable CPU: Node CPU available for Pods after system reservations."
        ],
        generalExplanation: [
            "AKS scheduling uses resource requests.",
            "insufficient cpu means no eligible node currently has enough allocatable CPU for the Pod request.",
            "Reference: https://learn.microsoft.com/en-us/azure/aks/developer-best-practices-resource-management"
        ],
        realWorld: [
            "Pods requesting more CPU than any node can allocate stay Pending until the request is reduced or node capacity is added.",
            "Right-sizing requests is essential for scheduling efficiency in shared AKS clusters."
        ]
    },
    {
        id: 60,
        title: "topologySpreadConstraints for zone-balanced replicas",
        domain: "D2.3 | Develop containerized solutions on Azure",
        prompt: "An AKS cluster spans three availability zones. A stateless inference Deployment has six replicas. The team wants the scheduler to keep replicas evenly distributed across zones so a single-zone outage affects as few replicas as possible.\n\nWhich manifest feature best addresses this requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "A Service with `sessionAffinity: ClientIP`.", correct: false },
            { letter: "B", text: "A ConfigMap containing the list of availability zones.", correct: false },
            { letter: "C", text: "A liveness probe with a 30-second period.", correct: false },
            { letter: "D", text: "`topologySpreadConstraints` using the zone topology key.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Service session affinity affects request routing, not how Pods are placed across zones." },
            { correct: false, text: "Incorrect. A ConfigMap stores data; it does not impose scheduler placement constraints." },
            { correct: false, text: "Incorrect. A liveness probe detects unhealthy containers but does not influence zone placement." },
            { correct: true, text: "Correct. Topology spread constraints tell the scheduler to distribute matching Pods across topology domains such as availability zones." }
        ],
        glossary: [
            "`topologySpreadConstraints`: Kubernetes Pod scheduling constraint spreading Pods across topology domains.",
            "Topology key: Label key defining a topology domain such as topology.kubernetes.io/zone.",
            "Availability zone: Isolated datacenter region within an Azure region.",
            "`sessionAffinity`: Service setting controlling client request stickiness.",
            "Liveness probe: Health check that restarts unhealthy containers."
        ],
        generalExplanation: [
            "Use topology spread constraints when replica placement must be balanced across zones or other topology domains.",
            "Reference: https://learn.microsoft.com/en-us/azure/aks/operator-best-practices-scheduler"
        ],
        realWorld: [
            "Stateless services in multi-zone AKS clusters use topologySpreadConstraints to keep replicas balanced across zones for high availability.",
            "Zone-balanced placement limits the blast radius of a single-zone outage."
        ]
    }
];
