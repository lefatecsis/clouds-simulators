const originalQuestions = [
    {
        id: 1,
        title: "Filtered vector query in Cosmos DB",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A Cosmos DB for NoSQL container stores customer-support chunks with `tenantId` and `contentVector`. The query must return the 10 most similar chunks for only the current tenant.\n\nWhich query shape is correct?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`SELECT TOP 10 c.id FROM c ORDER BY c.tenantId, VectorDistance(c.contentVector, @q) WHERE c.tenantId = @tenant`", correct: false },
            { letter: "B", text: "`SELECT TOP 10 c.id FROM c WHERE c.tenantId = @tenant ORDER BY c.contentVector`", correct: false },
            { letter: "C", text: "`SELECT TOP 10 c.id FROM c WHERE VectorDistance(c.contentVector, @q) = MIN(VectorDistance(c.contentVector, @q)) AND c.tenantId = @tenant`", correct: false },
            { letter: "D", text: "`SELECT TOP 10 c.id, VectorDistance(c.contentVector, @q) AS score FROM c WHERE c.tenantId = @tenant ORDER BY VectorDistance(c.contentVector, @q)`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. The `WHERE` clause cannot follow `ORDER BY` in this query form, and ordering first by `tenantId` doesn't express nearest-neighbor ranking for the selected tenant." },
            { correct: false, text: "Incorrect. Ordering by the raw vector property does not perform vector similarity search." },
            { correct: false, text: "Incorrect. This attempts an aggregate-style `MIN` comparison rather than ranking the candidate vectors and returning the nearest 10." },
            { correct: true, text: "Correct. The metadata filter constrains the tenant and `VectorDistance` supplies the vector ranking used in `ORDER BY`." }
        ],
        glossary: [
            "VectorDistance: Cosmos DB for NoSQL function that computes distance between two vectors for similarity ranking.",
            "TOP: operator that limits the number of documents returned by the query.",
            "metadata filter: predicate on scalar properties (e.g., `tenantId`) that restricts candidates before vector ranking.",
            "contentVector: document property that stores the chunk embedding.",
            "nearest-neighbor ranking: ordering of candidates by smallest vector distance to the query."
        ],
        generalExplanation: [
            "A filtered Cosmos vector query combines the metadata predicate with `VectorDistance` ordering and a `TOP` limit.",
            "`WHERE` must precede `ORDER BY`, and ordering must use the vector distance function — not the raw vector property.",
            "Official reference: https://learn.microsoft.com/azure/cosmos-db/nosql/vector-search"
        ],
        realWorld: [
            "In a multi-tenant support assistant, the `tenantId` filter enforces data isolation while `VectorDistance` retrieves the most relevant chunks for the user's question.",
            "This pattern underpins RAG pipelines on Cosmos DB where retrieval must respect tenant boundaries before similarity ranking."
        ]
    },
    {
        id: 2,
        title: "Container Apps HTTP scaling with scale-to-zero",
        domain: "D1.3 | Configure scaling for containerized solutions",
        prompt: "An Azure Container Apps API should scale to zero when idle and scale out when average concurrent HTTP requests per replica exceed 50. The team wants at most 30 replicas.\n\nWhich scale configuration matches the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`minReplicas: 1`; `maxReplicas: 30`; HTTP rule with `concurrentRequests: 50`", correct: false },
            { letter: "B", text: "`minReplicas: 0`; `maxReplicas: 30`; CPU rule with threshold 50", correct: false },
            { letter: "C", text: "`minReplicas: 0`; `maxReplicas: 1`; HTTP rule with `concurrentRequests: 50`", correct: false },
            { letter: "D", text: "`minReplicas: 0`; `maxReplicas: 30`; HTTP rule with `concurrentRequests: 50`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A minimum of one keeps one replica running and therefore does not satisfy scale-to-zero." },
            { correct: false, text: "Incorrect. A CPU rule uses a different scaling signal and does not implement the stated concurrent-request requirement." },
            { correct: false, text: "Incorrect. A maximum of one prevents horizontal scale-out during traffic spikes." },
            { correct: true, text: "Correct. A zero minimum permits scale-to-zero, the HTTP rule uses request concurrency as the signal, and `maxReplicas` caps scale-out at 30." }
        ],
        glossary: [
            "minReplicas: minimum number of replicas kept by Container Apps; zero enables scale-to-zero.",
            "maxReplicas: upper bound of replicas during scale-out.",
            "concurrentRequests: HTTP scaling signal based on average concurrent requests per replica.",
            "scale-to-zero: ability to reduce to zero replicas when there is no traffic.",
            "KEDA: event-driven autoscaling component used by Container Apps for scale rules."
        ],
        generalExplanation: [
            "Container Apps HTTP scaling should express the requested HTTP concurrency threshold and replica bounds directly.",
            "A zero minimum is what enables scale-to-zero; the maximum defines the scale-out ceiling.",
            "Official reference: https://learn.microsoft.com/azure/container-apps/scale-app"
        ],
        realWorld: [
            "APIs with intermittent traffic save cost by scaling to zero off-peak and scaling out when concurrency grows.",
            "Setting `maxReplicas` prevents runaway cost and protects downstream dependencies from overload."
        ]
    },
    {
        id: 3,
        title: "Read role for App Configuration",
        domain: "D3.1 | Secure Azure solutions with managed identity and Key Vault",
        prompt: "An App Configuration store uses Microsoft Entra authentication. A workload identity has `Reader` on the Azure resource but the Python SDK returns 403 when calling `get_configuration_setting`. Network access is valid.\n\nWhich role is the least-privilege correction for read-only application access?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`Owner`", correct: false },
            { letter: "B", text: "`Reader`", correct: false },
            { letter: "C", text: "`App Configuration Data Reader`", correct: true },
            { letter: "D", text: "`App Configuration Data Owner`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. `Owner` is a broad control-plane role and violates least privilege for simple configuration reads." },
            { correct: false, text: "Incorrect. `Reader` is a resource/control-plane role and does not grant the App Configuration key-value data access required by the SDK." },
            { correct: true, text: "Correct. `App Configuration Data Reader` grants read access to key-values through the data plane." },
            { correct: false, text: "Incorrect. `Data Owner` includes write/manage data permissions that exceed a read-only requirement." }
        ],
        glossary: [
            "control plane: Azure resource management layer (e.g., create, delete, assign roles).",
            "data plane: service data access layer (e.g., read App Configuration key-values).",
            "App Configuration Data Reader: RBAC role that allows reading key-values via the data plane.",
            "workload identity: managed identity used by a workload to authenticate to Azure resources.",
            "least privilege: principle of granting only the minimum permissions required."
        ],
        generalExplanation: [
            "Distinguish Azure resource/control-plane roles from the App Configuration data-plane role required by the SDK.",
            "A role like `Reader` lets you see the resource but not read key-values; the SDK calls the data plane and returns 403 without `App Configuration Data Reader`.",
            "Official reference: https://learn.microsoft.com/azure/azure-app-configuration/concept-enable-rbac"
        ],
        realWorld: [
            "Applications that read configuration at runtime need the data-plane role; assigning `Reader` is a common mistake that causes 403.",
            "Using `App Configuration Data Reader` instead of `Owner` reduces attack surface in production."
        ]
    },
    {
        id: 4,
        title: "Service Bus scaler authorization in Container Apps",
        domain: "D1.3 | Configure scaling for containerized solutions",
        prompt: "A Container App uses this custom Service Bus scale rule:\n\n```\ncustom:\n  type: azure-servicebus\n  metadata:\n    queueName: jobs\n    namespace: contoso-bus\n    messageCount: '10'\n  identity: system\n```\n\nThe app has a system-assigned identity. When replicas are manually set to 1, the application can process messages by using a separate connection string. When `minReplicas` is 0, the scaler logs an authorization failure and no replica starts.\n\nWhat should you change?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Change `messageCount` from 10 to 1 so the scaler no longer needs to authenticate.", correct: false },
            { letter: "B", text: "Grant `Azure Service Bus Data Receiver` to the Container App's system-assigned identity at the `jobs` queue or an appropriate parent scope.", correct: true },
            { letter: "C", text: "Grant `Azure Service Bus Data Sender` to the system-assigned identity.", correct: false },
            { letter: "D", text: "Set `minReplicas` to 1 permanently because managed identity cannot be used by Container Apps scale rules.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Changing the threshold affects when scaling occurs but does not remove the need for the scaler to authenticate to Service Bus." },
            { correct: true, text: "Correct. The scale rule is explicitly using the system identity, which must be authorized to inspect/receive from the Service Bus entity used by the scaler." },
            { correct: false, text: "Incorrect. `Sender` permits sending messages; the scaler needs read/receiver permissions for the queue state it monitors." },
            { correct: false, text: "Incorrect. Container Apps scale rules can use managed identities for Azure resources, so a permanent replica is not required to work around authentication." }
        ],
        glossary: [
            "KEDA: event-driven autoscaler that runs scalers like `azure-servicebus`.",
            "system-assigned identity: managed identity created and tied to the resource lifecycle.",
            "Azure Service Bus Data Receiver: RBAC role that allows receiving/reading messages from a queue or topic.",
            "scaler: component that queries external metrics and adjusts replica count.",
            "connection string: shared credential used by the application, separate from the scaler identity."
        ],
        generalExplanation: [
            "The identity used by the KEDA scale rule is an authentication boundary separate from a connection string used inside the application process.",
            "When `minReplicas` is 0, the scaler must authenticate to inspect the queue; without the proper data-plane role, no replica is created.",
            "Official reference: https://learn.microsoft.com/azure/container-apps/scale-app#service-bus"
        ],
        realWorld: [
            "In production, the scaler often fails with 401/403 when the managed identity lacks the correct data-plane role, even though the app works with a connection string.",
            "Granting `Data Receiver` at the queue scope follows least privilege and keeps scale-to-zero working."
        ]
    },
    {
        id: 5,
        title: "Versionless secret retrieval in Key Vault",
        domain: "D3.1 | Secure Azure solutions with managed identity and Key Vault",
        prompt: "An application calls `get_secret('DbPassword')` without specifying a version. Security rotates `DbPassword` by setting a new secret value, creating a new version. After the application's local cache expires, which behavior should you expect from a fresh `get_secret` call?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "It changes the secret value in place so Key Vault has no versions.", correct: false },
            { letter: "B", text: "It always retrieves the first version ever created for that secret name.", correct: false },
            { letter: "C", text: "It retrieves the latest enabled version because no explicit version was supplied.", correct: true },
            { letter: "D", text: "It fails until every previous version is deleted.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Setting a new secret value creates a new version rather than overwriting history in place." },
            { correct: false, text: "Incorrect. Versionless retrieval isn't pinned to the oldest version." },
            { correct: true, text: "Correct. When version is omitted, `SecretClient.get_secret` resolves the latest version available for the secret name." },
            { correct: false, text: "Incorrect. Older versions can remain in Key Vault; they don't have to be deleted for versionless retrieval to resolve the current version." }
        ],
        glossary: [
            "SecretClient: Key Vault SDK client for accessing secrets.",
            "versionless retrieval: `get_secret` call without a version that resolves the latest enabled version.",
            "secret version: each value update of a secret in Key Vault creates a new version.",
            "rotation: process of periodically updating credentials/secrets.",
            "enabled version: secret version marked as enabled for use."
        ],
        generalExplanation: [
            "Versionless secret retrieval supports rotation patterns because a subsequent fetch can resolve the latest secret version.",
            "This lets the application keep working after rotation without knowing the new version identifier.",
            "Official reference: https://learn.microsoft.com/azure/key-vault/secrets/about-secrets"
        ],
        realWorld: [
            "Applications that cache the secret and refresh periodically benefit from versionless retrieval to follow automatic rotations.",
            "Credential rotation pipelines rely on this behavior to avoid downtime."
        ]
    },
    {
        id: 6,
        title: "Fix Service Bus trigger connection reference",
        domain: "D2.1 | Connect to and consume Azure services",
        prompt: "A Function App's Service Bus trigger uses `connection='ServiceBusConnection'`. The team rotates the Service Bus credential and creates a new app setting named `NewServiceBusConnection`, but leaves the decorator unchanged. The old setting is removed.\n\nWhat is the minimal code/configuration fix?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Change `queue_name` to `NewServiceBusConnection` because `queue_name` identifies the credential setting.", correct: false },
            { letter: "B", text: "Change `arg_name` to `NewServiceBusConnection` because `arg_name` resolves the app setting.", correct: false },
            { letter: "C", text: "Add `NewServiceBusConnection` as a Python package dependency.", correct: false },
            { letter: "D", text: "Update the decorator's `connection` value to `NewServiceBusConnection`, or restore a valid setting under the original `ServiceBusConnection` name.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. `queue_name` identifies the Service Bus entity to monitor, not the credential setting." },
            { correct: false, text: "Incorrect. `arg_name` controls the Python parameter name that receives the trigger data; it doesn't locate credentials." },
            { correct: false, text: "Incorrect. A connection setting is runtime configuration, not an installable package." },
            { correct: true, text: "Correct. The binding's `connection` property resolves the named Function App setting/connection configuration." }
        ],
        glossary: [
            "connection: binding property that references the app setting name holding the credential.",
            "queue_name: name of the Service Bus queue monitored by the trigger.",
            "arg_name: name of the Python parameter that receives the message in the function body.",
            "app setting: environment variable configured on the Function App.",
            "binding: configuration that connects a trigger/input/output to an Azure service."
        ],
        generalExplanation: [
            "Keep the binding's connection reference synchronized with the app-setting name that contains the Service Bus connection configuration.",
            "If the old setting was removed, the decorator must point to the new name or the original setting must be restored.",
            "Official reference: https://learn.microsoft.com/azure/azure-functions/functions-bindings-service-bus"
        ],
        realWorld: [
            "After credential rotations, it is common to create a new app setting and forget to update the decorator, causing trigger failures.",
            "Keeping the app setting name stable or updating the binding alongside rotation avoids downtime."
        ]
    },
    {
        id: 7,
        title: "Settlement order after commit in Service Bus",
        domain: "D2.2 | Implement reliable messaging with Service Bus",
        prompt: "A Python receiver processes one Service Bus message, writes the result to PostgreSQL, and must remove the message only after the transaction commits.\n\nWhich code ordering is correct?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`receiver.complete_message(msg); process_and_commit(msg)`", correct: false },
            { letter: "B", text: "`process_and_commit(msg); receiver.complete_message(msg)`", correct: true },
            { letter: "C", text: "`receiver.abandon_message(msg); process_and_commit(msg); receiver.complete_message(msg)`", correct: false },
            { letter: "D", text: "`receiver.dead_letter_message(msg); process_and_commit(msg)`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. If the database operation fails after completion, the message is already removed and the work can be lost." },
            { correct: true, text: "Correct. Complete the message only after the durable business operation succeeds." },
            { correct: false, text: "Incorrect. Abandon releases the lock and makes the message eligible for another receiver before this handler finishes its work." },
            { correct: false, text: "Incorrect. Dead-lettering marks the message as unprocessable and moves it away from normal processing before the business operation runs." }
        ],
        glossary: [
            "Peek-Lock: receive mode where the message stays locked until settled.",
            "complete_message: settlement that removes the message from the queue after successful processing.",
            "abandon_message: settlement that releases the lock and returns the message for redelivery.",
            "dead_letter_message: settlement that moves the message to the dead-letter subqueue.",
            "idempotency: property of an operation that can be repeated without additional side effects."
        ],
        generalExplanation: [
            "Settle a Peek-Lock message after the external operation has committed; then make that external operation idempotent for redelivery safety.",
            "Completing before commit risks data loss; abandoning before processing causes premature redelivery.",
            "Official reference: https://learn.microsoft.com/azure/service-bus-messaging/message-transfers-locks-settlement"
        ],
        realWorld: [
            "In order pipelines, completing the message only after the DB commit prevents order loss on failure.",
            "Idempotent DB operations ensure redeliveries don't duplicate effects."
        ]
    },
    {
        id: 8,
        title: "App Configuration refresh with Sentinel",
        domain: "D3.2 | Monitor and troubleshoot Azure solutions",
        prompt: "A long-running Python service loads Azure App Configuration once at startup. The team wants configuration to refresh only after deployment automation updates a Sentinel key, instead of checking every individual setting for changes.\n\nWhich provider configuration matches the design?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Disable refresh and restart the App Configuration service whenever Sentinel changes.", correct: false },
            { letter: "B", text: "Configure `refresh_on=[WatchKey('Sentinel')]` and call the provider's refresh mechanism at appropriate request/worker boundaries.", correct: true },
            { letter: "C", text: "Put Sentinel in Key Vault and assume App Configuration reloads itself without any refresh call or provider refresh activity.", correct: false },
            { letter: "D", text: "Set `startup_timeout=0` because startup timeout controls runtime configuration refresh triggers.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Disabling refresh prevents the running process from observing configuration changes without a restart." },
            { correct: true, text: "Correct. A watched sentinel can act as the trigger that causes the provider to refresh the loaded configuration set." },
            { correct: false, text: "Incorrect. Moving the key doesn't create automatic App Configuration refresh behavior in the running process." },
            { correct: false, text: "Incorrect. `startup_timeout` controls how long initial loading can retry, not which runtime key triggers a refresh." }
        ],
        glossary: [
            "Sentinel key: watched key used as a signal to trigger configuration refresh.",
            "refresh_on: provider parameter that defines which watched keys trigger refresh.",
            "WatchKey: object representing a key watched by the provider.",
            "startup_timeout: maximum retry time during initial configuration load.",
            "provider: App Configuration client library that loads and refreshes settings."
        ],
        generalExplanation: [
            "A sentinel pattern lets deployment update multiple settings and then flip one watched key to signal a coherent refresh.",
            "Refresh is not automatic in the process; the application must call the provider's refresh mechanism at appropriate boundaries.",
            "Official reference: https://learn.microsoft.com/azure/azure-app-configuration/use-key-vault-references-dotnet-core"
        ],
        realWorld: [
            "In microservices, the sentinel pattern avoids checking dozens of keys and enables atomic configuration updates.",
            "Calling refresh at request/worker boundaries avoids inconsistencies during processing."
        ]
    },
    {
        id: 9,
        title: "Dead-letter after exceeding maxDeliveryCount",
        domain: "D2.2 | Implement reliable messaging with Service Bus",
        prompt: "A queue has `maxDeliveryCount` configured. A message repeatedly throws the same nontransient validation exception and is abandoned on every attempt. No custom dead-letter call is made.\n\nWhat should you expect after the delivery count exceeds the configured limit?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Service Bus automatically changes the message body to include the exception and retries forever.", correct: false },
            { letter: "B", text: "Service Bus moves the message to the queue's dead-letter subqueue.", correct: true },
            { letter: "C", text: "The message is moved to a different namespace chosen by Azure.", correct: false },
            { letter: "D", text: "Service Bus deletes the message permanently with no dead-letter record.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. The broker doesn't rewrite the application payload and retry indefinitely after the delivery-count policy is exceeded." },
            { correct: true, text: "Correct. Repeated unsuccessful deliveries beyond `maxDeliveryCount` cause the message to be dead-lettered for later inspection/handling." },
            { correct: false, text: "Incorrect. Dead-lettering uses the entity's dead-letter subqueue, not an automatically selected namespace." },
            { correct: false, text: "Incorrect. The dead-letter queue exists specifically to retain messages that cannot be delivered or processed normally under configured conditions." }
        ],
        glossary: [
            "maxDeliveryCount: maximum delivery attempts before a message is dead-lettered.",
            "dead-letter subqueue: subqueue that stores unprocessable messages for inspection.",
            "abandon: settlement that releases the lock and allows redelivery.",
            "poison message: message that repeatedly fails processing.",
            "broker: Service Bus component that manages queues and topics."
        ],
        generalExplanation: [
            "Use the dead-letter subqueue as the operational path for messages that exhaust normal delivery attempts.",
            "Nontransient exceptions abandoned repeatedly eventually exceed `maxDeliveryCount` and are moved to the DLQ.",
            "Official reference: https://learn.microsoft.com/azure/service-bus-messaging/service-bus-dead-letter-queues"
        ],
        realWorld: [
            "Poison messages in order queues go to the DLQ and can be reprocessed after a bug fix.",
            "Monitoring the DLQ is essential to detect validation problems in production."
        ]
    },
    {
        id: 10,
        title: "KQL for worst p95 dependency latency",
        domain: "D3.2 | Monitor and troubleshoot Azure solutions",
        prompt: "You need to identify which outbound dependency target has the worst p95 latency during the last 30 minutes.\n\nWhich KQL query best answers the question?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`AppDependencies | where TimeGenerated > ago(30m) | summarize p95=percentile(DurationMs,95) by Target | top 1 by p95 desc`", correct: true },
            { letter: "B", text: "`AppRequests | where TimeGenerated > ago(30m) | summarize p95=percentile(DurationMs,95) by Name | top 1 by p95 desc`", correct: false },
            { letter: "C", text: "`AppDependencies | where TimeGenerated > ago(30m) | summarize p95=min(DurationMs) by Target | top 1 by p95 desc`", correct: false },
            { letter: "D", text: "`AppDependencies | where TimeGenerated > ago(30m) | summarize p95=avg(DurationMs) by Success | top 1 by p95 asc`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. It calculates the 95th percentile dependency duration per `Target` and returns the target with the highest p95 value." },
            { correct: false, text: "Incorrect. `AppRequests` represents inbound requests, not outbound dependency targets." },
            { correct: false, text: "Incorrect. Minimum duration isn't p95 and would not identify the slow tail of each target." },
            { correct: false, text: "Incorrect. Average grouped by `Success` doesn't calculate p95 per dependency target and ascending order would prioritize lower values." }
        ],
        glossary: [
            "AppDependencies: Application Insights table with outbound dependency call telemetry.",
            "AppRequests: table with inbound request telemetry.",
            "percentile: KQL function that computes a percentile of a numeric column.",
            "DurationMs: operation duration in milliseconds.",
            "Target: field identifying the dependency destination (e.g., host or service)."
        ],
        generalExplanation: [
            "Use `percentile(DurationMs,95)` grouped by `Target` when the troubleshooting question is specifically about p95 outbound dependency latency.",
            "The correct table is `AppDependencies`; `AppRequests` covers inbound requests.",
            "Official reference: https://learn.microsoft.com/azure/azure-monitor/logs/log-query-overview"
        ],
        realWorld: [
            "SRE teams use p95 per target to identify the dependency that most contributes to tail latency.",
            "Queries like this feed dashboards and SLA alerts in production."
        ]
    },
    {
        id: 11,
        title: "SQL filter on Service Bus subscription",
        domain: "D2.2 | Implement reliable messaging with Service Bus",
        prompt: "A Service Bus topic subscription was created with its default rule and currently receives every message. It should receive only messages whose application property `priority` equals `high`.\n\nWhich change is correct?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Add a `FalseFilter` rule in addition to the existing `TrueFilter` and high-priority rule.", correct: false },
            { letter: "B", text: "Add a second SQL rule `priority = 'high'` and keep the default `TrueFilter` rule unchanged.", correct: false },
            { letter: "C", text: "Filter messages in the consumer but leave the subscription rules unchanged because Service Bus rules cannot inspect application properties.", correct: false },
            { letter: "D", text: "Replace the default `TrueFilter` rule with a SQL filter rule such as `priority = 'high'`.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A `FalseFilter` does not cancel a separate `TrueFilter`; the `TrueFilter` continues to match all messages." },
            { correct: false, text: "Incorrect. Rules without actions are effectively ORed; keeping a `TrueFilter` still allows every message into the subscription." },
            { correct: false, text: "Incorrect. Service Bus SQL filters can evaluate application properties, so broker-side filtering is supported." },
            { correct: true, text: "Correct. The default rule matches every message, so it must be removed/replaced if the subscription should contain only high-priority messages." }
        ],
        glossary: [
            "TrueFilter: default rule that matches all messages.",
            "SQL filter: rule that evaluates a SQL expression over message properties.",
            "subscription rule: rule that determines which topic messages reach the subscription.",
            "application property: custom property attached to the message by the sender.",
            "FalseFilter: rule that matches no messages."
        ],
        generalExplanation: [
            "A new subscription starts with a match-all rule; restrictive filtering requires replacing/removing that default rule, not merely adding another positive rule.",
            "Keeping a `TrueFilter` alongside a restrictive SQL rule still lets every message in because rules are ORed.",
            "Official reference: https://learn.microsoft.com/azure/service-bus-messaging/topic-filters"
        ],
        realWorld: [
            "Subscriptions with a leftover `TrueFilter` silently receive all messages, defeating cost and routing goals.",
            "Removing the default rule is a common fix when onboarding new filtered subscriptions."
        ]
    },
    {
        id: 12,
        title: "Cosmos DB Change Feed in Python",
        domain: "D2.4 | Process Cosmos DB changes with the Change Feed",
        prompt: "A team must process Cosmos DB changes in Python and checkpoint progress itself. The architect proposes using the Cosmos DB Change Feed Processor library exactly as in the .NET examples.\n\nWhich response is technically correct for the current Python SDK?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use `GetChangeFeedProcessorBuilder` from `azure.cosmos.Container` in Python and store leases in a lease container.", correct: false },
            { letter: "B", text: "Enable Strong consistency; Python then exposes the same Change Feed Processor builder as .NET.", correct: false },
            { letter: "C", text: "Use the change feed pull model in Python and manage continuation/checkpoint state in the application because the Change Feed Processor library isn't available for Python.", correct: true },
            { letter: "D", text: "Use Redis Streams as the required checkpoint store for the Python Change Feed Processor.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. `GetChangeFeedProcessorBuilder` is a .NET API pattern and isn't exposed by the Python Cosmos SDK." },
            { correct: false, text: "Incorrect. Consistency level does not add unsupported SDK APIs." },
            { correct: true, text: "Correct. Microsoft documents the Change Feed Processor library for .NET and Java, while Python uses the change feed pull model with application-managed progress." },
            { correct: false, text: "Incorrect. Redis Streams isn't a required component of the Cosmos DB Python change feed pull model." }
        ],
        glossary: [
            "Change Feed: Cosmos DB feature that streams changes to documents in a container.",
            "Change Feed Processor: library for .NET and Java that manages leases and checkpoints.",
            "pull model: Python-supported approach where the app reads changes and manages continuation.",
            "lease container: container storing lease state for the Change Feed Processor in .NET/Java.",
            "checkpoint: persisted position in the change feed for resuming processing."
        ],
        generalExplanation: [
            "Do not copy a .NET Change Feed Processor implementation into Python; choose the Python-supported pull model and checkpoint strategy.",
            "The Processor library is documented for .NET and Java; Python uses the pull model with application-managed progress.",
            "Official reference: https://learn.microsoft.com/azure/cosmos-db/nosql/change-feed-pull-model"
        ],
        realWorld: [
            "Python-based ETL jobs on Cosmos DB use the pull model and store continuation tokens in a durable store.",
            "Teams migrating from .NET to Python must redesign change processing rather than porting the Processor code."
        ]
    },
    {
        id: 13,
        title: "KQL for dependencies longer than two seconds",
        domain: "D3.2 | Monitor and troubleshoot Azure solutions",
        prompt: "You query Application Insights telemetry in a Log Analytics workspace. Which KQL query returns individual dependency calls that took longer than two seconds?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`AppDependencies | where DurationMs < 2000`", correct: false },
            { letter: "B", text: "`AppDependencies | where DurationMs > 2000`", correct: true },
            { letter: "C", text: "`AppDependencies | where DurationMs > 2`", correct: false },
            { letter: "D", text: "`AppRequests | where DurationMs > 2000`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. This selects dependency calls shorter than two seconds." },
            { correct: true, text: "Correct. `AppDependencies` contains dependency telemetry and `DurationMs` is numeric milliseconds, so two seconds is 2000 ms." },
            { correct: false, text: "Incorrect. `DurationMs` is measured in milliseconds, so `> 2` means longer than two milliseconds, not two seconds." },
            { correct: false, text: "Incorrect. The threshold is correct, but `AppRequests` contains inbound request telemetry rather than dependency calls." }
        ],
        glossary: [
            "AppDependencies: table containing outbound dependency call telemetry.",
            "AppRequests: table containing inbound request telemetry.",
            "DurationMs: duration field in milliseconds.",
            "KQL: Kusto Query Language used by Azure Monitor Log Analytics.",
            "Log Analytics workspace: Azure Monitor store for log queries."
        ],
        generalExplanation: [
            "Use the table that represents dependency calls and compare its millisecond duration field with the correctly converted threshold.",
            "Two seconds equals 2000 ms, and the correct table is `AppDependencies`.",
            "Official reference: https://learn.microsoft.com/azure/azure-monitor/logs/log-query-overview"
        ],
        realWorld: [
            "Slow dependency queries help pinpoint external services causing user-facing latency.",
            "Converting thresholds to milliseconds avoids common KQL mistakes."
        ]
    },
    {
        id: 14,
        title: "Key Vault reference authorization",
        domain: "D3.1 | Secure Azure solutions with managed identity and Key Vault",
        prompt: "A Python app loads an Azure App Configuration setting whose content is a Key Vault reference. The app's managed identity has App Configuration Data Reader but no Key Vault secret permission. The provider is configured to resolve Key Vault references.\n\nWhat additional authorization is required?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Grant `App Configuration Data Owner` only; App Configuration will read any Key Vault secret on behalf of the identity.", correct: false },
            { letter: "B", text: "Grant the identity permission to read the referenced secret in Key Vault, for example an appropriate Key Vault secret data-plane role under the vault's authorization model.", correct: true },
            { letter: "C", text: "No additional permission is needed because a Key Vault reference contains the secret value inside App Configuration.", correct: false },
            { letter: "D", text: "Grant the identity `Key Vault Reader`.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. App Configuration data permissions don't automatically confer Key Vault secret-read permissions across services." },
            { correct: true, text: "Correct. The reference stores a pointer, and the application/provider must be authorized to retrieve the actual secret from Key Vault." },
            { correct: false, text: "Incorrect. A Key Vault reference avoids storing the secret value in App Configuration; it doesn't embed the secret itself." },
            { correct: false, text: "Incorrect. `Key Vault Reader` can read metadata but not secret values; resolving the reference requires permission to get the secret value." }
        ],
        glossary: [
            "Key Vault reference: App Configuration setting that points to a secret in Key Vault.",
            "managed identity: Azure identity used by the app to authenticate to Key Vault.",
            "Key Vault Secrets User: RBAC role that allows reading secret values.",
            "data-plane role: RBAC role granting access to service data operations.",
            "provider: client library that loads App Configuration and resolves references."
        ],
        generalExplanation: [
            "Resolving a Key Vault reference crosses two authorization boundaries: App Configuration access and Key Vault secret access.",
            "`Key Vault Reader` grants metadata access only; reading secret values requires a secret data-plane role like `Key Vault Secrets User`.",
            "Official reference: https://learn.microsoft.com/azure/azure-app-configuration/use-key-vault-references-dotnet-core"
        ],
        realWorld: [
            "Apps resolving Key Vault references commonly fail with 403 when only App Configuration permissions are granted.",
            "Granting `Key Vault Secrets User` at the vault scope follows least privilege."
        ]
    },
    {
        id: 15,
        title: "Event Grid subscription filters for BlobCreated",
        domain: "D2.3 | Implement event-driven messaging with Event Grid",
        prompt: "An Event Grid subscription should accept only `BlobCreated` events whose subject begins with `/blobServices/default/containers/contracts/` and whose `data.contentLength` is greater than 1,000,000.\n\nWhich configuration is required?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use only `subjectBeginsWith` because subject filters also evaluate `data.contentLength`.", correct: false },
            { letter: "B", text: "Combine an event-type filter, `subjectBeginsWith`, and an advanced numeric filter on `data.contentLength`.", correct: true },
            { letter: "C", text: "Use a Service Bus SQL filter on the Event Grid subscription.", correct: false },
            { letter: "D", text: "Use only an advanced filter on `data.contentLength` because it automatically restricts the event type to `BlobCreated`.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Subject filtering only evaluates the subject string and doesn't apply a numeric predicate to event data." },
            { correct: true, text: "Correct. The three requirements concern three independent event attributes, so configure the corresponding Event Grid filter types together." },
            { correct: false, text: "Incorrect. Service Bus SQL rules are a Service Bus subscription feature, not the Event Grid subscription filtering mechanism." },
            { correct: false, text: "Incorrect. An advanced data filter alone doesn't imply a `BlobCreated` event-type restriction or the required subject prefix." }
        ],
        glossary: [
            "event-type filter: Event Grid filter that restricts events by event type.",
            "subjectBeginsWith: filter that matches events whose subject starts with a prefix.",
            "advanced filter: Event Grid filter that evaluates event data properties with operators.",
            "BlobCreated: Event Grid event type emitted when a blob is created.",
            "contentLength: event data property with the blob size in bytes."
        ],
        generalExplanation: [
            "Event Grid filters can be combined so type, subject, and data-property predicates all apply to the delivered event set.",
            "Each requirement maps to a distinct filter type: event type, subject prefix, and advanced data filter.",
            "Official reference: https://learn.microsoft.com/azure/event-grid/event-filtering"
        ],
        realWorld: [
            "Storage event subscriptions often combine subject prefix and size filters to trigger processing only for large contract blobs.",
            "Misconfiguring filters leads to excessive downstream invocations and cost."
        ]
    },
    {
        id: 16,
        title: "ACR quick build without local Docker",
        domain: "D1.2 | Build and push container images to Azure Container Registry",
        prompt: "A build agent has the application source and a Dockerfile but does not have Docker installed. The image must be built in Azure and pushed to the existing registry `contosoacr` as `api:v2`.\n\nWhich command should the agent run from the source directory?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`az acr task create --registry contosoacr --name build-api --image api:v2`", correct: false },
            { letter: "B", text: "`az acr import --name contosoacr --source . --image api:v2`", correct: false },
            { letter: "C", text: "`az acr build --registry contosoacr --image api:v2 .`", correct: true },
            { letter: "D", text: "`az acr run --registry contosoacr --cmd 'docker push contosoacr.azurecr.io/api:v2' /dev/null`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Creating an ACR Task defines a task but does not by itself execute the requested immediate build from the current source context." },
            { correct: false, text: "Incorrect. `az acr import` copies an existing image from another registry or source; it does not build a Dockerfile from a local source directory." },
            { correct: true, text: "Correct. `az acr build` performs an ACR quick build from the supplied source context and can push the tagged result to the registry without a local Docker daemon." },
            { correct: false, text: "Incorrect. A run command that only pushes an image assumes the image already exists in the task environment; it does not build the supplied source." }
        ],
        glossary: [
            "az acr build: ACR quick build command that builds from source in Azure.",
            "az acr task: ACR Tasks feature for scheduled or triggered builds.",
            "az acr import: command that copies an existing image into ACR.",
            "quick build: on-demand build executed by ACR without local Docker.",
            "source context: directory containing the Dockerfile and build inputs."
        ],
        generalExplanation: [
            "Use an ACR quick build when the requirement is to build from source in Azure and push directly to ACR without local Docker.",
            "`az acr build` uploads the source context, builds in Azure, and pushes the tagged image.",
            "Official reference: https://learn.microsoft.com/azure/container-registry/container-registry-quickstart-task-cli"
        ],
        realWorld: [
            "CI agents without Docker rely on `az acr build` to produce images inside Azure.",
            "Quick builds are common in lightweight pipelines and developer machines."
        ]
    },
    {
        id: 17,
        title: "Azure Monitor OpenTelemetry initialization",
        domain: "D3.2 | Monitor and troubleshoot Azure solutions",
        prompt: "A Python web API should export OpenTelemetry traces, metrics, and logs to Azure Monitor/Application Insights using the Azure Monitor OpenTelemetry distribution. The Application Insights connection string is provided through configuration.\n\nWhich initialization is appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`from azure.servicebus import ServiceBusClient`\n`ServiceBusClient(connection_string).enable_tracing()`", correct: false },
            { letter: "B", text: "`from azure.identity import DefaultAzureCredential`\n`DefaultAzureCredential().export_all_telemetry(connection_string)`", correct: false },
            { letter: "C", text: "`from azure.monitor.opentelemetry import configure_azure_monitor`\n`configure_azure_monitor(connection_string=connection_string)`", correct: true },
            { letter: "D", text: "`logging.basicConfig(application_insights_connection_string=connection_string)`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. `ServiceBusClient` is a messaging client and doesn't initialize application-wide OpenTelemetry export this way." },
            { correct: false, text: "Incorrect. `DefaultAzureCredential` obtains tokens; it isn't a telemetry exporter API." },
            { correct: true, text: "Correct. `configure_azure_monitor` is the configuration entry point for the Azure Monitor OpenTelemetry distribution." },
            { correct: false, text: "Incorrect. Python `logging.basicConfig` doesn't accept an Application Insights connection string as an OpenTelemetry exporter configuration." }
        ],
        glossary: [
            "configure_azure_monitor: entry point that configures Azure Monitor OpenTelemetry export.",
            "OpenTelemetry: observability framework for traces, metrics, and logs.",
            "connection string: Application Insights resource identifier and key.",
            "exporter: component that sends telemetry to a backend.",
            "distribution: packaged OpenTelemetry setup with vendor defaults."
        ],
        generalExplanation: [
            "Initialize the Azure Monitor OpenTelemetry distribution with `configure_azure_monitor` and the appropriate telemetry destination configuration.",
            "The connection string points the exporter to the target Application Insights resource.",
            "Official reference: https://learn.microsoft.com/azure/azure-monitor/app/opentelemetry-enable?tabs=python"
        ],
        realWorld: [
            "Web APIs use `configure_azure_monitor` at startup to emit traces, metrics, and logs to Application Insights.",
            "Passing the connection string via configuration avoids hardcoding telemetry endpoints."
        ]
    },
    {
        id: 18,
        title: "Trace context propagation across Service Bus",
        domain: "D3.2 | Monitor and troubleshoot Azure solutions",
        prompt: "Two services export OpenTelemetry spans to the same Application Insights resource. HTTP requests correlate correctly, but work sent through a custom Service Bus wrapper appears as a new trace in the consumer. Both services are otherwise instrumented.\n\nWhich cause should you investigate first?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "The consumer starts a new root span instead of using an extracted parent context.", correct: false },
            { letter: "B", text: "The consumer has too many replicas; OpenTelemetry requires one replica for trace correlation.", correct: false },
            { letter: "C", text: "The wrapper isn't propagating W3C trace context in the message carrier between producer and consumer.", correct: true },
            { letter: "D", text: "Both services use the same Application Insights resource, which forces traces to split.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Starting an explicit root span at the consumer has the same symptom: the consumer telemetry forms a separate trace instead of continuing the producer trace." },
            { correct: false, text: "Incorrect. Trace context is designed to flow across distributed, scaled-out services and doesn't require a single replica." },
            { correct: true, text: "Correct. A new trace at the asynchronous boundary strongly indicates that parent trace context was not injected/extracted across the message transport." },
            { correct: false, text: "Incorrect. Using the same telemetry destination helps query correlated data and doesn't itself break trace parentage." }
        ],
        glossary: [
            "W3C trace context: standard header format for propagating trace identifiers.",
            "span: unit of work in a distributed trace.",
            "parent context: trace context of the caller used to link spans.",
            "carrier: transport medium (e.g., message properties) used to propagate context.",
            "trace continuity: property of keeping one trace across service boundaries."
        ],
        generalExplanation: [
            "Broken trace continuity at one transport boundary usually points to missing context propagation at that boundary.",
            "Custom messaging wrappers must inject trace context on send and extract it on receive.",
            "Official reference: https://learn.microsoft.com/azure/azure-monitor/app/opentelemetry-enable?tabs=python"
        ],
        realWorld: [
            "Custom Service Bus wrappers often omit `traceparent` propagation, splitting traces.",
            "Fixing injection/extraction restores end-to-end correlation in dashboards."
        ]
    },
    {
        id: 19,
        title: "App Configuration selector override order",
        domain: "D3.2 | Monitor and troubleshoot Azure solutions",
        prompt: "Azure App Configuration contains these values:\n\n(No Label) `Model:Endpoint` = `https://prod.example`\nLabel `dev` `Model:Endpoint` = `https://dev.example`\n\nThe Python provider loads selectors in this order:\n1. no label\n2. `dev`\n\nBoth selectors match `Model:Endpoint`. What value is exposed by the resulting configuration?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`https://prod.example`", correct: false },
            { letter: "B", text: "Configuration load error", correct: false },
            { letter: "C", text: "Both label values", correct: false },
            { letter: "D", text: "`https://dev.example`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. The no-label value is loaded first and is then overridden by the later dev-labeled setting." },
            { correct: false, text: "Incorrect. Using labels to provide environment-specific overrides is supported and doesn't make the load invalid." },
            { correct: false, text: "Incorrect. The provider resolves the loaded key to one effective value rather than automatically returning all label variants as an array." },
            { correct: true, text: "Correct. When multiple selectors load the same key, the value from the later selector overrides the earlier one." }
        ],
        glossary: [
            "selector: query that specifies which labels/keys the provider loads.",
            "label: App Configuration field used to separate environment-specific values.",
            "override: later-loaded value replacing an earlier one for the same key.",
            "provider: client library that loads App Configuration settings.",
            "no-label: default selector that matches settings without a label."
        ],
        generalExplanation: [
            "Selector ordering is significant when labels intentionally override a base configuration value.",
            "The later selector's value wins for the same key.",
            "Official reference: https://learn.microsoft.com/azure/azure-app-configuration/concept-key-value"
        ],
        realWorld: [
            "Teams load a base no-label configuration and then a `dev` or `prod` label to override environment-specific values.",
            "Reversing selector order would silently change effective configuration."
        ]
    },
    {
        id: 20,
        title: "pgvector index choice for continuous inserts",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A PostgreSQL vector table receives continuous inserts. The team wants an approximate index that can be created before the table is populated and generally offers a better query speed/recall tradeoff than IVFFlat, accepting higher build time and memory use.\n\nWhich index should you choose?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "IVFFlat", correct: false },
            { letter: "B", text: "Hash", correct: false },
            { letter: "C", text: "HNSW", correct: true },
            { letter: "D", text: "B-tree", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. IVFFlat does require clustering/training behavior and is usually best built after representative data is loaded." },
            { correct: false, text: "Incorrect. A hash index is for equality-style access and doesn't implement nearest-neighbor vector search." },
            { correct: true, text: "Correct. HNSW doesn't require the IVFFlat training step and typically provides a better query speed/recall tradeoff at the cost of more build time and memory." },
            { correct: false, text: "Incorrect. A B-tree doesn't provide pgvector approximate nearest-neighbor semantics for the embedding distance operator." }
        ],
        glossary: [
            "HNSW: graph-based approximate nearest-neighbor index in pgvector.",
            "IVFFlat: inverted-file approximate index that requires training/clustering.",
            "recall: fraction of true nearest neighbors returned by an approximate index.",
            "distance operator: pgvector operator used in `ORDER BY` for similarity ranking.",
            "ANN: approximate nearest neighbor search."
        ],
        generalExplanation: [
            "HNSW is appropriate when query quality/performance is prioritized over index-build memory and time, especially when data isn't preloaded.",
            "IVFFlat requires representative data for training; HNSW can be built before the table is populated.",
            "Official reference: https://learn.microsoft.com/azure/postgresql/extensions/how-to-use-pgvector"
        ],
        realWorld: [
            "Continuous-insert RAG workloads often pick HNSW to avoid IVFFlat retraining.",
            "Teams trade higher memory/build time for better recall and latency."
        ]
    },
    {
        id: 21,
        title: "Key Vault RBAC secret read permission",
        domain: "D3.1 | Secure Azure solutions with managed identity and Key Vault",
        prompt: "A Key Vault uses the Azure RBAC permission model. A managed identity has `Reader` on the vault resource but `get_secret` calls return 403. Network access is already verified.\n\nWhich change is most appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Enable the Key Vault purge-protection setting because purge protection grants secret read permissions.", correct: false },
            { letter: "B", text: "Assign `Key Vault Reader` to the identity.", correct: false },
            { letter: "C", text: "Assign `Reader` again at the subscription scope because `Reader` includes secret values when inherited from a higher scope.", correct: false },
            { letter: "D", text: "Assign a Key Vault secret data-plane role that includes secret read access, such as `Key Vault Secrets User`, at the narrowest suitable scope.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Purge protection changes deletion/recovery behavior and doesn't grant an identity permission to read secrets." },
            { correct: false, text: "Incorrect. `Key Vault Reader` can inspect metadata but does not grant access to secret values under the Azure RBAC permission model." },
            { correct: false, text: "Incorrect. Moving the same control-plane `Reader` role to a broader scope doesn't add the missing secret data action." },
            { correct: true, text: "Correct. `Reader` is primarily a control-plane role; secret values require a Key Vault data-plane role under the RBAC model." }
        ],
        glossary: [
            "Key Vault Secrets User: RBAC role granting read access to secret values.",
            "control-plane role: role managing resource metadata and lifecycle.",
            "data-plane role: role granting access to service data operations.",
            "purge protection: Key Vault setting preventing permanent deletion during retention.",
            "RBAC permission model: Key Vault authorization mode using Azure roles."
        ],
        generalExplanation: [
            "When networking is valid but secret reads return 403, verify the identity's Key Vault data-plane authorization, not just resource visibility.",
            "`Reader` and `Key Vault Reader` don't grant secret value access; `Key Vault Secrets User` does.",
            "Official reference: https://learn.microsoft.com/azure/key-vault/general/rbac-guide"
        ],
        realWorld: [
            "403 errors on `get_secret` with `Reader` assigned are a common misconfiguration in RBAC-mode vaults.",
            "Assigning `Key Vault Secrets User` at the vault scope follows least privilege."
        ]
    },
    {
        id: 22,
        title: "Changing Cosmos DB vector distance policy",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A Cosmos DB container already has a vector embedding policy for `/contentVector` using cosine distance. The team now wants the same path configured with dot-product distance instead.\n\nWhat must the team account for?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Change the account consistency level to Strong and the vector distance function updates automatically.", correct: false },
            { letter: "B", text: "The existing vector policy cannot be edited in place; remove the relevant vector policy/index configuration and add it back with the new settings.", correct: true },
            { letter: "C", text: "Rename the partition key because vector-policy settings are derived from the partition key.", correct: false },
            { letter: "D", text: "Update only a query parameter; the vector embedding policy never constrains distance configuration.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Consistency level has no mechanism for changing vector embedding/index policy settings." },
            { correct: true, text: "Correct. Vector embedding and vector-index path settings aren't modified in place; changing them requires removing the existing configuration and recreating it." },
            { correct: false, text: "Incorrect. Partition-key naming is independent of the vector distance configuration." },
            { correct: false, text: "Incorrect. The container's vector configuration matters; query text alone doesn't rewrite the existing policy." }
        ],
        glossary: [
            "vector embedding policy: Cosmos DB container policy defining vector paths and distance functions.",
            "vector index: index configuration for vector similarity search in Cosmos DB.",
            "dot-product distance: distance function based on inner product.",
            "cosine distance: distance function based on cosine similarity.",
            "partition key: property used to distribute container data."
        ],
        generalExplanation: [
            "Treat Cosmos vector-policy settings as container indexing configuration that must be recreated when those settings change.",
            "In-place edits of vector policy aren't supported; remove and re-add the configuration.",
            "Official reference: https://learn.microsoft.com/azure/cosmos-db/nosql/vector-search"
        ],
        realWorld: [
            "Teams changing distance metrics must plan for container policy reconfiguration, often requiring data reload.",
            "Mistaking a query change for a policy change leads to unexpected errors."
        ]
    },
    {
        id: 23,
        title: "Cosmos DB session consistency across API instances",
        domain: "D2.4 | Process Cosmos DB changes with the Change Feed",
        prompt: "A user creates a document in Cosmos DB and is immediately redirected to another API instance that reads the same logical partition. The application should provide read-your-writes behavior for that user's session while avoiding the stronger cost/latency tradeoffs of Strong consistency.\n\nWhich consistency approach best fits?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use Eventual consistency and discard all session tokens.", correct: false },
            { letter: "B", text: "Use Session consistency and propagate the session token when requests move between API instances.", correct: true },
            { letter: "C", text: "Use Strong consistency for every request because session tokens are unrelated to read-your-writes.", correct: false },
            { letter: "D", text: "Use Consistent Prefix consistency because it guarantees the latest write is always visible to the same user.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Eventual consistency does not guarantee that an immediate subsequent read observes the user's write." },
            { correct: true, text: "Correct. Session consistency provides read-your-writes within a session; propagating the session token preserves that context across stateless API instances." },
            { correct: false, text: "Incorrect. Strong consistency can provide stronger semantics, but it is unnecessary for the stated session-scoped requirement and the claim about session tokens is incorrect." },
            { correct: false, text: "Incorrect. Consistent Prefix preserves ordering but does not provide the same session-scoped read-your-writes guarantee." }
        ],
        glossary: [
            "Session consistency: consistency level providing read-your-writes within a session.",
            "session token: token that tracks the session position in the Cosmos DB replication timeline.",
            "read-your-writes: guarantee that a client observes its own writes.",
            "logical partition: Cosmos DB partition defined by partition key value.",
            "Consistent Prefix: consistency level guaranteeing ordering without staleness bounds."
        ],
        generalExplanation: [
            "Session consistency is designed for client/session read-your-writes semantics without requiring globally strong reads.",
            "Propagating the session token across stateless instances preserves the session context.",
            "Official reference: https://learn.microsoft.com/azure/cosmos-db/consistency-levels"
        ],
        realWorld: [
            "Web apps with load-balanced API instances propagate session tokens to keep read-your-writes for users.",
            "Using Strong consistency globally would add latency and cost unnecessarily."
        ]
    },
    {
        id: 24,
        title: "Tenant-filtered cosine vector query in PostgreSQL",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A shared PostgreSQL table stores documents for many tenants. RAG retrieval must return the five nearest vectors for tenant 42 only.\n\nWhich SQL query correctly combines metadata filtering with cosine vector ranking?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`SELECT id, text FROM docs ORDER BY tenant_id = 42 DESC, embedding <=> $1 LIMIT 5;`", correct: false },
            { letter: "B", text: "`SELECT id, text FROM docs WHERE tenant_id = 42 AND embedding = $1 LIMIT 5;`", correct: false },
            { letter: "C", text: "`SELECT id, text FROM docs WHERE tenant_id = 42 ORDER BY embedding LIMIT 5;`", correct: false },
            { letter: "D", text: "`SELECT id, text FROM docs WHERE tenant_id = 42 ORDER BY embedding <=> $1 LIMIT 5;`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Sorting by the result of a boolean expression does not enforce tenant isolation; rows from other tenants can still be returned." },
            { correct: false, text: "Incorrect. Vector equality is not nearest-neighbor retrieval and is unlikely to match embedding vectors exactly." },
            { correct: false, text: "Incorrect. Ordering by the raw vector value is not cosine similarity ranking." },
            { correct: true, text: "Correct. The `WHERE` predicate constrains metadata and the vector operator ranks only the qualifying rows." }
        ],
        glossary: [
            "<=>: pgvector cosine distance operator.",
            "metadata filter: `WHERE` predicate restricting rows before vector ranking.",
            "LIMIT: clause that caps the number of returned rows.",
            "embedding: vector column storing document embeddings.",
            "tenant isolation: guaranteeing one tenant's query cannot see another tenant's rows."
        ],
        generalExplanation: [
            "Apply tenant or other metadata predicates as filters and use the vector distance operator for ranking.",
            "The `WHERE` clause must constrain `tenant_id` and `ORDER BY` must use `<=>` for cosine distance.",
            "Official reference: https://learn.microsoft.com/azure/postgresql/extensions/how-to-use-pgvector"
        ],
        realWorld: [
            "Multi-tenant RAG systems rely on `WHERE tenant_id = ?` to prevent cross-tenant data leakage.",
            "Using the correct distance operator ensures the ANN index is used."
        ]
    },
    {
        id: 25,
        title: "AKS CrashLoopBackOff previous container logs",
        domain: "D1.4 | Troubleshoot containerized solutions on Azure",
        prompt: "After an AKS rollout, a Pod repeatedly restarts with `CrashLoopBackOff`. The current container log contains only startup text because the process restarted seconds ago. You need the error output from the immediately preceding container instance.\n\nWhich command is most useful?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`kubectl get service -o yaml`", correct: false },
            { letter: "B", text: "`kubectl rollout status deployment/`", correct: false },
            { letter: "C", text: "`kubectl logs --previous`", correct: true },
            { letter: "D", text: "`kubectl top node`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A Service manifest can help with routing problems but doesn't retrieve the terminated container's error output." },
            { correct: false, text: "Incorrect. Rollout status reports deployment progress, not the previous container instance's stdout/stderr." },
            { correct: true, text: "Correct. `--previous` retrieves logs from the prior terminated container instance in the Pod, which is useful for `CrashLoopBackOff` diagnosis." },
            { correct: false, text: "Incorrect. Node resource metrics can identify pressure but do not show the previous application process logs requested here." }
        ],
        glossary: [
            "CrashLoopBackOff: Pod state where a container repeatedly crashes and restarts.",
            "kubectl logs --previous: command that shows logs from the prior container instance.",
            "AKS: Azure Kubernetes Service.",
            "Pod: smallest deployable unit in Kubernetes.",
            "rollout: deployment update process in Kubernetes."
        ],
        generalExplanation: [
            "For a restarting container, inspect the previous container log rather than only the newly started instance.",
            "`--previous` is the standard way to see the crash output from the terminated instance.",
            "Official reference: https://learn.microsoft.com/azure/aks/troubleshooting"
        ],
        realWorld: [
            "CrashLoopBackOff debugging almost always starts with `kubectl logs --previous`.",
            "Without `--previous`, only the fresh startup logs are visible."
        ]
    },
    {
        id: 26,
        title: "HNSW recall tuning with ef_search",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "An HNSW cosine query has acceptable latency but recall is lower than required. The index is already valid and the team can tolerate some additional query latency.\n\nWhich tuning change should you test first?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Increase `hnsw.ef_search`.", correct: true },
            { letter: "B", text: "Decrease `hnsw.ef_search` to 1.", correct: false },
            { letter: "C", text: "Set `max_connections` to 1.", correct: false },
            { letter: "D", text: "Change the query from `<=>` to `=` without rebuilding the index.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Increasing `ef_search` evaluates a larger candidate set, generally improving recall at the cost of additional query work and latency." },
            { correct: false, text: "Incorrect. Reducing `ef_search` narrows the candidate set and can further reduce recall." },
            { correct: false, text: "Incorrect. Connection concurrency doesn't directly tune HNSW search recall." },
            { correct: false, text: "Incorrect. Equality isn't a replacement for nearest-neighbor ranking and would not match the cosine index semantics." }
        ],
        glossary: [
            "hnsw.ef_search: HNSW search parameter controlling candidate breadth.",
            "recall: fraction of true nearest neighbors returned by the index.",
            "HNSW: graph-based approximate nearest-neighbor index.",
            "candidate set: neighbors evaluated during HNSW search.",
            "cosine distance: similarity metric using vector angle."
        ],
        generalExplanation: [
            "HNSW search-time candidate breadth is a direct recall/latency tuning control.",
            "Increasing `ef_search` improves recall at the cost of latency.",
            "Official reference: https://learn.microsoft.com/azure/postgresql/extensions/how-to-use-pgvector"
        ],
        realWorld: [
            "Teams tune `ef_search` when recall is too low but latency has headroom.",
            "Tuning `ef_search` avoids a full index rebuild."
        ]
    },
    {
        id: 27,
        title: "Diagnose unhealthy Container Apps revision",
        domain: "D1.4 | Troubleshoot containerized solutions on Azure",
        prompt: "A new Container Apps revision stays in an unhealthy state after deployment. You need to determine both whether the platform failed to start/schedule the revision and whether the application process emitted a startup exception.\n\nWhich TWO evidence sources should you inspect?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Container console logs for application stdout/stderr.", correct: true },
            { letter: "B", text: "Revision labels and label URLs only.", correct: false },
            { letter: "C", text: "Replica CPU and memory metrics only.", correct: false },
            { letter: "D", text: "Revision traffic-weight configuration only.", correct: false },
            { letter: "E", text: "Container Apps system logs for platform/revision events.", correct: true }
        ],
        explanations: [
            { correct: true, text: "Correct. Console logs expose the container application's own stdout/stderr, including startup exceptions." },
            { correct: false, text: "Incorrect. Labels identify routing targets; they do not provide platform event details or application stdout/stderr for the failed startup." },
            { correct: false, text: "Incorrect. Resource metrics can expose pressure after a replica runs but do not provide the startup/platform error details requested." },
            { correct: false, text: "Incorrect. Traffic weights show routing allocation but do not explain a platform provisioning failure or an application startup exception." },
            { correct: true, text: "Correct. System logs expose platform and revision-level events that can explain provisioning or startup state." }
        ],
        glossary: [
            "Container Apps revision: immutable snapshot of a container app configuration.",
            "console logs: stdout/stderr emitted by the container process.",
            "system logs: platform-level events for the Container Apps environment.",
            "replica: individual instance of a revision.",
            "health state: platform-reported status of a revision."
        ],
        generalExplanation: [
            "Diagnose an unhealthy revision with both platform-level state/events and application-level container logs rather than guessing from unrelated services.",
            "System logs show platform failures; console logs show application startup exceptions.",
            "Official reference: https://learn.microsoft.com/azure/container-apps/troubleshooting"
        ],
        realWorld: [
            "Unhealthy revisions often fail due to image pull or scheduling errors visible only in system logs.",
            "Application exceptions appear in console logs even when the platform reports the revision as running."
        ]
    },
    {
        id: 28,
        title: "Key Vault access with DefaultAzureCredential",
        domain: "D3.1 | Secure Azure solutions with managed identity and Key Vault",
        prompt: "A Python workload runs with a managed identity that has permission to read secrets from Key Vault. The vault URL is in `KEY_VAULT_URL`. Which code uses Microsoft Entra authentication without embedding a client secret?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`credential = DefaultAzureCredential()`\n`client = AzureAppConfigurationClient(base_url=os.environ['KEY_VAULT_URL'], credential=credential)`\n`value = client.get_configuration_setting(key='ModelApiKey').value`", correct: false },
            { letter: "B", text: "`client = SecretClient(vault_url=os.environ['KEY_VAULT_URL'], credential=os.environ['CLIENT_SECRET'])`\n`value = client.get_secret('ModelApiKey').value`", correct: false },
            { letter: "C", text: "`value = requests.get(os.environ['KEY_VAULT_URL'] + '/secrets/ModelApiKey').text`", correct: false },
            { letter: "D", text: "`credential = DefaultAzureCredential()`\n`client = SecretClient(vault_url=os.environ['KEY_VAULT_URL'], credential=credential)`\n`value = client.get_secret('ModelApiKey').value`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. `AzureAppConfigurationClient` is for App Configuration, not Key Vault secret retrieval." },
            { correct: false, text: "Incorrect. `SecretClient` expects a `TokenCredential` object, and embedding/reading a raw client secret this way doesn't implement the managed-identity requirement." },
            { correct: false, text: "Incorrect. A raw unauthenticated HTTP GET doesn't provide the required Key Vault authentication and API handling." },
            { correct: true, text: "Correct. `DefaultAzureCredential` can use managed identity in Azure, and `SecretClient` is the Key Vault secrets SDK client." }
        ],
        glossary: [
            "DefaultAzureCredential: credential chain that uses managed identity in Azure.",
            "SecretClient: Key Vault SDK client for secrets.",
            "TokenCredential: Azure Identity interface for obtaining access tokens.",
            "managed identity: Azure identity for workloads without stored secrets.",
            "vault_url: Key Vault endpoint URL."
        ],
        generalExplanation: [
            "Use Azure Identity with Key Vault's `SecretClient` so credential acquisition can come from managed identity rather than stored secrets.",
            "`DefaultAzureCredential` resolves to managed identity in Azure-hosted workloads.",
            "Official reference: https://learn.microsoft.com/azure/key-vault/secrets/quick-create-python"
        ],
        realWorld: [
            "Apps running in AKS or App Service use `DefaultAzureCredential` to read Key Vault secrets without client secrets.",
            "Embedding client secrets in configuration is a security anti-pattern."
        ]
    },
    {
        id: 29,
        title: "ConfigMap and Secret environment sources in AKS",
        domain: "D1.1 | Deploy containerized solutions on Azure",
        prompt: "An AKS Deployment needs a nonsecret setting `MODEL_NAME` from ConfigMap `ai-config` and a secret `API_KEY` from Secret `ai-secrets`. Neither value should be embedded directly in the manifest.\n\nWhich TWO environment variable sources should the container use?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "`resourceFieldRef` for `MODEL_NAME`.", correct: false },
            { letter: "B", text: "`configMapKeyRef` for `MODEL_NAME`.", correct: true },
            { letter: "C", text: "`secretKeyRef` for `API_KEY`.", correct: true },
            { letter: "D", text: "A literal value entry for both variables, with the manifest stored in a private repository.", correct: false },
            { letter: "E", text: "`fieldRef` for `API_KEY`.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. `resourceFieldRef` exposes container resource values such as CPU or memory requests/limits, not ConfigMap data." },
            { correct: true, text: "Correct. `configMapKeyRef` reads a key from a ConfigMap into an environment variable." },
            { correct: true, text: "Correct. `secretKeyRef` reads a key from a Kubernetes Secret without placing the value directly in the Pod specification." },
            { correct: false, text: "Incorrect. Literal values still embed the data in the manifest; repository privacy does not change the Kubernetes configuration mechanism." },
            { correct: false, text: "Incorrect. `fieldRef` exposes Pod fields such as metadata or status, not arbitrary Secret values." }
        ],
        glossary: [
            "configMapKeyRef: env source that reads a key from a ConfigMap.",
            "secretKeyRef: env source that reads a key from a Secret.",
            "resourceFieldRef: env source exposing container resource fields.",
            "fieldRef: env source exposing Pod metadata fields.",
            "ConfigMap: Kubernetes object for nonsecret configuration."
        ],
        generalExplanation: [
            "Use ConfigMap-backed environment variables for nonsecret configuration and Secret-backed references for sensitive values.",
            "`configMapKeyRef` and `secretKeyRef` avoid embedding values in the manifest.",
            "Official reference: https://learn.microsoft.com/azure/aks/concepts-clusters-workloads"
        ],
        realWorld: [
            "AKS deployments separate nonsecret config from secrets using ConfigMaps and Secrets.",
            "Referencing keys avoids committing sensitive values to Git."
        ]
    },
    {
        id: 30,
        title: "AKS probe design for slow startup",
        domain: "D1.4 | Troubleshoot containerized solutions on Azure",
        prompt: "An AKS API takes up to four minutes to initialize. During startup, `/healthz` returns 503. After initialization, `/healthz` indicates process health and `/ready` indicates whether the Pod can receive traffic. The current liveness probe starts after 10 seconds and repeatedly restarts the container before startup completes.\n\nWhich TWO changes best fix the probe design?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Use `/ready` as the `readinessProbe` so the Pod stays out of Service endpoints until it can serve traffic.", correct: true },
            { letter: "B", text: "Add a `startupProbe` that allows enough failures for the four-minute initialization period.", correct: true },
            { letter: "C", text: "Set the `livenessProbe` `failureThreshold` to 1 and `periodSeconds` to 1 during startup.", correct: false },
            { letter: "D", text: "Make the `readinessProbe` restart the container when `/ready` fails.", correct: false },
            { letter: "E", text: "Remove all probes and rely on the Deployment replica count.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Readiness controls traffic eligibility and should reflect whether the Pod can currently serve requests." },
            { correct: true, text: "Correct. A startup probe prevents liveness and readiness probes from interfering until startup succeeds." },
            { correct: false, text: "Incorrect. This makes premature liveness restarts even more aggressive and worsens the startup loop." },
            { correct: false, text: "Incorrect. Readiness failures remove a Pod from endpoints; readiness does not restart the container." },
            { correct: false, text: "Incorrect. Removing probes eliminates useful health and routing signals rather than solving the slow-start behavior." }
        ],
        glossary: [
            "startupProbe: probe that gates liveness/readiness until startup completes.",
            "readinessProbe: probe controlling whether a Pod receives traffic.",
            "livenessProbe: probe controlling container restarts.",
            "failureThreshold: number of failures before the probe acts.",
            "periodSeconds: probe interval in seconds."
        ],
        generalExplanation: [
            "Use a startup probe for slow initialization and a readiness probe for traffic gating; reserve liveness for detecting a process that should be restarted.",
            "A long startup requires a startup probe instead of an aggressive liveness probe.",
            "Official reference: https://learn.microsoft.com/azure/aks/developer-best-practices-pod-security"
        ],
        realWorld: [
            "Slow-starting ML inference services commonly need startup probes to avoid restart loops.",
            "Readiness gating prevents traffic from reaching uninitialized Pods."
        ]
    },
    {
        id: 31,
        title: "Python v2 HTTP trigger function shape",
        domain: "D2.1 | Connect to and consume Azure services",
        prompt: "You are creating a new Python Azure Functions app using the recommended v2 programming model. The endpoint must respond to `GET /api/status`.\n\nWhich code shape is correct?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`app = func.FunctionApp()`\n`@app.route(route='status', methods=['GET'])`\n`def status(req: func.HttpRequest) -> func.HttpResponse:`\n`    return func.HttpResponse('ok')`", correct: true },
            { letter: "B", text: "`@app.timer_trigger(schedule='status')`\n`def status(req):`\n`    return 'ok'`", correct: false },
            { letter: "C", text: "`def main(req):`\n`    return 'ok'`\n`# No decorator and no function.json`", correct: false },
            { letter: "D", text: "`@app.service_bus_queue_trigger(arg_name='req', queue_name='status', connection='GET')`\n`def status(req):`\n`    return 'ok'`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Python v2 uses a `FunctionApp` and decorators such as `@app.route` to declare an HTTP trigger in code." },
            { correct: false, text: "Incorrect. `timer_trigger` schedules execution and does not expose an HTTP route." },
            { correct: false, text: "Incorrect. That resembles the v1 function method but omits the required `function.json` binding configuration; it isn't a complete v2 declaration." },
            { correct: false, text: "Incorrect. A Service Bus queue trigger listens for queue messages and doesn't define an HTTP GET endpoint." }
        ],
        glossary: [
            "FunctionApp: Python v2 object that hosts functions and decorators.",
            "@app.route: decorator declaring an HTTP trigger and route.",
            "HttpRequest: object representing the incoming HTTP request.",
            "HttpResponse: object representing the HTTP response.",
            "v2 programming model: decorator-based Python Functions model."
        ],
        generalExplanation: [
            "For Python v2 Azure Functions, declare HTTP triggers and routes with decorators in `function_app.py`.",
            "The `@app.route` decorator defines the route and HTTP methods.",
            "Official reference: https://learn.microsoft.com/azure/azure-functions/functions-reference-python"
        ],
        realWorld: [
            "New Python Functions projects use the v2 model with decorators in a single `function_app.py`.",
            "The v1 model with `function.json` is legacy."
        ]
    },
    {
        id: 32,
        title: "OpenTelemetry context propagation across custom transport",
        domain: "D3.2 | Monitor and troubleshoot Azure solutions",
        prompt: "A producer creates an OpenTelemetry span and sends a message through a custom messaging library that does not automatically propagate trace context. The consumer must continue the same distributed trace when it processes the message.\n\nWhich TWO actions are required?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Generate an unrelated trace ID in the consumer to avoid coupling services.", correct: false },
            { letter: "B", text: "Serialize the full in-memory `Span` object into the message body.", correct: false },
            { letter: "C", text: "Extract the propagated context on the consumer and use it as the parent context when starting the consumer span.", correct: true },
            { letter: "D", text: "Write the Application Insights connection string into every message so the consumer can discover the parent span.", correct: false },
            { letter: "E", text: "Inject the current OpenTelemetry trace context into message metadata/application properties before sending.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A new unrelated trace ID deliberately breaks end-to-end trace correlation." },
            { correct: false, text: "Incorrect. OpenTelemetry propagates standardized context, not the runtime `Span` object itself." },
            { correct: true, text: "Correct. The consumer must extract that carrier context and start processing with it as the parent to preserve one trace." },
            { correct: false, text: "Incorrect. Exporter destination configuration doesn't identify the parent span and should not be placed in messages." },
            { correct: true, text: "Correct. Propagation serializes the context fields into a transport carrier so downstream code can discover the parent trace context." }
        ],
        glossary: [
            "context injection: serializing trace context into a transport carrier on send.",
            "context extraction: reading trace context from a carrier on receive.",
            "carrier: transport medium (e.g., message properties) for trace context.",
            "span: unit of work in a distributed trace.",
            "W3C trace context: standard propagation format."
        ],
        generalExplanation: [
            "Distributed tracing across a transport without automatic instrumentation requires explicit context injection at send and extraction at receive.",
            "The consumer uses the extracted context as parent to continue the same trace.",
            "Official reference: https://learn.microsoft.com/azure/azure-monitor/app/opentelemetry-enable?tabs=python"
        ],
        realWorld: [
            "Custom messaging wrappers must explicitly inject and extract trace context to preserve correlation.",
            "Without propagation, each hop appears as a separate trace in Application Insights."
        ]
    },
    {
        id: 33,
        title: "Function App setting missing after deployment",
        domain: "D2.1 | Connect to and consume Azure services",
        prompt: "A Python Function works locally because `local.settings.json` contains `SERVICE_ENDPOINT`, but after deployment `os.environ['SERVICE_ENDPOINT']` raises `KeyError`. The file was intentionally excluded from deployment.\n\nWhat should you do?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Rename the setting to `host.json` because all runtime configuration must be stored there.", correct: false },
            { letter: "B", text: "Commit `local.settings.json` to source control and rely on Azure Functions to publish it automatically.", correct: false },
            { letter: "C", text: "Add `SERVICE_ENDPOINT` to `requirements.txt`.", correct: false },
            { letter: "D", text: "Create `SERVICE_ENDPOINT` as an application setting on the deployed Function App.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. `host.json` configures host/runtime behavior and isn't the store for arbitrary application environment variables." },
            { correct: false, text: "Incorrect. `local.settings.json` commonly contains local secrets/settings and isn't intended to be the production deployment source." },
            { correct: false, text: "Incorrect. `requirements.txt` declares Python packages, not environment configuration." },
            { correct: true, text: "Correct. Local settings are for local development; production configuration must be configured in the Function App's application settings/environment." }
        ],
        glossary: [
            "local.settings.json: local-only Function App settings file.",
            "application setting: environment variable configured on the Function App.",
            "host.json: runtime/host configuration file for Functions.",
            "requirements.txt: Python dependency declaration file.",
            "KeyError: Python exception raised when a dictionary key is missing."
        ],
        generalExplanation: [
            "Treat `local.settings.json` as local-only and configure equivalent app settings in the deployed Function App.",
            "Production environment variables must be set as application settings.",
            "Official reference: https://learn.microsoft.com/azure/azure-functions/functions-how-to-use-azure-function-app-settings"
        ],
        realWorld: [
            "Deploying without copying local settings to app settings is a common cause of KeyError in production.",
            "CI/CD pipelines should configure app settings explicitly."
        ]
    },
    {
        id: 34,
        title: "EXPLAIN ANALYZE for slow pgvector query",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A pgvector query has become slow after the table grew from 50,000 to 20 million rows. Before changing index parameters, you want evidence showing whether the ANN index is used, whether a sequential scan occurs, and where time and buffer reads are spent.\n\nWhich command is most useful?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`EXPLAIN (ANALYZE, VERBOSE, BUFFERS) SELECT ...`", correct: true },
            { letter: "B", text: "`SHOW vector.index_usage FOR SELECT ...`", correct: false },
            { letter: "C", text: "`VACUUM FULL SELECT ...`", correct: false },
            { letter: "D", text: "`SET hnsw.ef_search = 1; SELECT ...`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. `EXPLAIN` with `ANALYZE`/`VERBOSE`/`BUFFERS` exposes the actual plan, timing, and buffer information needed to diagnose the query path." },
            { correct: false, text: "Incorrect. PostgreSQL doesn't provide a `SHOW` command with this syntax to report per-query vector index usage." },
            { correct: false, text: "Incorrect. `VACUUM FULL` is a maintenance operation, not a way to inspect an individual query execution plan." },
            { correct: false, text: "Incorrect. Changing `ef_search` before establishing the current plan changes behavior without first diagnosing whether the intended index is used." }
        ],
        glossary: [
            "EXPLAIN: PostgreSQL command that shows the query execution plan.",
            "ANALYZE: EXPLAIN option that executes the query and reports actual timings.",
            "BUFFERS: EXPLAIN option that reports buffer reads.",
            "sequential scan: full table scan used when no index is applied.",
            "ANN index: approximate nearest-neighbor index such as HNSW or IVFFlat."
        ],
        generalExplanation: [
            "Investigate the execution plan first; tune vector index/search parameters after confirming the actual access path and bottleneck.",
            "`EXPLAIN (ANALYZE, VERBOSE, BUFFERS)` shows whether the ANN index is used and where time is spent.",
            "Official reference: https://learn.microsoft.com/azure/postgresql/extensions/how-to-use-pgvector"
        ],
        realWorld: [
            "Slow pgvector queries are often caused by sequential scans after data growth.",
            "EXPLAIN output guides whether to rebuild the index or tune parameters."
        ]
    },
    {
        id: 35,
        title: "Parameterized Cosmos DB query with partition key",
        domain: "D2.4 | Process Cosmos DB changes with the Change Feed",
        prompt: "A Cosmos DB for NoSQL container is partitioned by `/tenantId`. A Python API must return active documents for one tenant. The tenant ID comes from the request and must not be concatenated into the query text.\n\nWhich code is best?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`container.query_items(query='SELECT * FROM c WHERE c.tenantId = @tenant AND c.active = true', parameters=[{'name':'@tenant','value':tenant_id}], partition_key=tenant_id)`", correct: true },
            { letter: "B", text: "`container.query_items(query=f\"SELECT * FROM c WHERE c.tenantId = '{tenant_id}' AND c.active = true\", enable_cross_partition_query=True)`", correct: false },
            { letter: "C", text: "`container.read_all_items(partition_key=tenant_id, filter='active=true')`", correct: false },
            { letter: "D", text: "`container.query_items(query='SELECT * FROM c WHERE c.active = true', partition_key='@tenant')`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. It parameterizes user input and supplies the logical partition key so the query is routed to the relevant partition." },
            { correct: false, text: "Incorrect. String interpolation creates avoidable query-injection risk and enabling cross-partition querying is unnecessary when the tenant partition key is known." },
            { correct: false, text: "Incorrect. `read_all_items` doesn't accept a SQL-style filter that turns it into this query; the code does not implement the required predicate." },
            { correct: false, text: "Incorrect. `partition_key` expects the actual partition key value, not the SQL parameter name, and the query itself does not filter `tenantId`." }
        ],
        glossary: [
            "query_items: Cosmos DB SDK method that executes a SQL query.",
            "parameters: named values bound to `@` placeholders in the query.",
            "partition_key: actual partition key value used for single-partition routing.",
            "cross-partition query: query that fans out across partitions.",
            "query injection: risk of user input altering query semantics."
        ],
        generalExplanation: [
            "For a known partition, combine a parameterized SQL query with the actual partition-key value to avoid injection and unnecessary cross-partition work.",
            "Parameterization and `partition_key` routing are both required for secure, efficient queries.",
            "Official reference: https://learn.microsoft.com/azure/cosmos-db/nosql/query/parameterize-query"
        ],
        realWorld: [
            "Multi-tenant APIs must parameterize tenant IDs to prevent query injection.",
            "Supplying `partition_key` avoids expensive cross-partition queries."
        ]
    },
    {
        id: 36,
        title: "KQL time series of exceptions in five-minute buckets",
        domain: "D3.2 | Monitor and troubleshoot Azure solutions",
        prompt: "Application exceptions are stored in `AppExceptions`. You need a time series showing the number of exceptions in five-minute buckets during the last hour.\n\nWhich KQL query is correct?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`AppExceptions | where TimeGenerated > ago(1h) | summarize ExceptionCount=count() by bin(TimeGenerated, 5m)`", correct: true },
            { letter: "B", text: "`AppExceptions | where TimeGenerated > ago(5m) | summarize ExceptionCount=avg(DurationMs) by bin(TimeGenerated, 1h)`", correct: false },
            { letter: "C", text: "`AppExceptions | project bin(TimeGenerated, 5m), count()`", correct: false },
            { letter: "D", text: "`AppDependencies | where TimeGenerated > ago(1h) | summarize ExceptionCount=count() by Target`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. It restricts the one-hour window and aggregates exception rows into five-minute time bins." },
            { correct: false, text: "Incorrect. It uses a five-minute source window, a one-hour bin, and a duration field that isn't the requested exception-count measure." },
            { correct: false, text: "Incorrect. `project` doesn't aggregate rows with `count()` in this way; `summarize` is required for the bucketed count." },
            { correct: false, text: "Incorrect. This queries dependency telemetry and groups by `Target` rather than exception events over time." }
        ],
        glossary: [
            "AppExceptions: Application Insights table for exception telemetry.",
            "summarize: KQL operator that aggregates rows.",
            "bin: KQL function that groups timestamps into fixed buckets.",
            "TimeGenerated: timestamp field in Azure Monitor tables.",
            "ago: KQL function returning a time offset from now."
        ],
        generalExplanation: [
            "For alerting or trend analysis, filter the time window and use `summarize` with `bin()` to create fixed-duration buckets.",
            "The correct table is `AppExceptions` and the bucket size is `5m` over a `1h` window.",
            "Official reference: https://learn.microsoft.com/azure/azure-monitor/logs/log-query-overview"
        ],
        realWorld: [
            "Exception trend dashboards use `summarize ... by bin(TimeGenerated, 5m)`.",
            "Bucketed counts feed alerts on exception spikes."
        ]
    },
    {
        id: 37,
        title: "pgvector cosine distance operator",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A PostgreSQL table stores normalized embeddings in column `embedding vector(1536)`. Queries rank rows by cosine distance.\n\nWhich pgvector operator should appear in `ORDER BY`?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`<=>`", correct: true },
            { letter: "B", text: "`<->`", correct: false },
            { letter: "C", text: "`<+>`", correct: false },
            { letter: "D", text: "`<#>`", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. `<=>` is the cosine-distance operator." },
            { correct: false, text: "Incorrect. `<->` is Euclidean (L2) distance, not cosine distance." },
            { correct: false, text: "Incorrect. `<+>` represents L1/Manhattan distance in current pgvector versions, not cosine distance." },
            { correct: false, text: "Incorrect. `<#>` is negative inner product, not cosine distance." }
        ],
        glossary: [
            "<=>: pgvector cosine distance operator.",
            "<->: pgvector Euclidean (L2) distance operator.",
            "<#>: pgvector negative inner product operator.",
            "<+>: pgvector L1/Manhattan distance operator.",
            "ORDER BY: SQL clause that ranks rows by the operator result."
        ],
        generalExplanation: [
            "Choose the pgvector operator that matches the distance metric used by the index and retrieval design; `<=>` is cosine distance.",
            "The index operator class must match the query operator for the ANN index to be used.",
            "Official reference: https://learn.microsoft.com/azure/postgresql/extensions/how-to-use-pgvector"
        ],
        realWorld: [
            "RAG systems using cosine similarity must use `<=>` in `ORDER BY` and `vector_cosine_ops` in the index.",
            "Mismatched operators silently disable the ANN index."
        ]
    },
    {
        id: 38,
        title: "Container Apps canary traffic split",
        domain: "D1.1 | Deploy containerized solutions on Azure",
        prompt: "A Container App currently has revision `api--v1` serving 100% of production traffic. Revision `api--v2` has passed health checks. You must send 10% of normal application traffic to v2 while keeping 90% on v1.\n\nWhich configuration should you use?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Deactivate `api--v1` and assign 10% traffic to `api--v2`.", correct: false },
            { letter: "B", text: "Use multiple revision mode and set traffic weights `api--v1=90` and `api--v2=10`.", correct: true },
            { letter: "C", text: "Use single revision mode and set `api--v2` to 10 replicas while keeping `api--v1` at 90 replicas.", correct: false },
            { letter: "D", text: "Use a label URL for `api--v2` and expect 10% of the main application URL traffic to be routed to that label automatically.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Deactivating v1 removes the revision that must continue serving 90% of traffic." },
            { correct: true, text: "Correct. Multiple revision mode supports simultaneous active revisions and percentage-based traffic splitting on the main application URL." },
            { correct: false, text: "Incorrect. Replica counts do not define ingress traffic percentages, and single revision mode does not keep both revisions active for weighted routing." },
            { correct: false, text: "Incorrect. A label URL targets one specific revision; labels don't automatically allocate a percentage of traffic arriving at the main app URL." }
        ],
        glossary: [
            "revision: immutable snapshot of a Container App configuration.",
            "multiple revision mode: mode allowing several active revisions simultaneously.",
            "traffic weight: percentage of traffic routed to a revision.",
            "canary deployment: gradual rollout of a new revision to a subset of traffic.",
            "label URL: URL that targets a specific revision by label."
        ],
        generalExplanation: [
            "Canary traffic splitting in Container Apps requires multiple active revisions with weights that total 100%.",
            "Weights define the percentage of the main application URL traffic sent to each revision.",
            "Official reference: https://learn.microsoft.com/azure/container-apps/revisions"
        ],
        realWorld: [
            "Canary releases use traffic weights to validate a new revision with a small slice of production traffic.",
            "Label URLs are for targeted testing, not percentage-based rollout."
        ]
    },
    {
        id: 39,
        title: "pgvector index operator class matching cosine",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "The application runs this query:\n\n`SELECT id FROM docs ORDER BY embedding <=> $1 LIMIT 20;`\n\nWhich index definition is aligned with that query's distance operator?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`CREATE INDEX ON docs USING hnsw (embedding vector_ip_ops);`", correct: false },
            { letter: "B", text: "`CREATE INDEX ON docs USING hnsw (embedding vector_cosine_ops);`", correct: true },
            { letter: "C", text: "`CREATE INDEX ON docs USING btree (embedding);`", correct: false },
            { letter: "D", text: "`CREATE INDEX ON docs USING hnsw (embedding vector_l2_ops);`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. `vector_ip_ops` is for inner-product search and doesn't match `<=>`." },
            { correct: true, text: "Correct. `<=>` is cosine distance, so the ANN index must use the cosine operator class." },
            { correct: false, text: "Incorrect. A B-tree doesn't provide the ANN access path used by pgvector for cosine nearest-neighbor ordering." },
            { correct: false, text: "Incorrect. `vector_l2_ops` is for L2 distance and doesn't match the cosine operator in the query." }
        ],
        glossary: [
            "vector_cosine_ops: pgvector operator class for cosine distance indexes.",
            "vector_l2_ops: pgvector operator class for L2 distance indexes.",
            "vector_ip_ops: pgvector operator class for inner-product indexes.",
            "operator class: index configuration matching the query operator.",
            "HNSW: graph-based approximate nearest-neighbor index."
        ],
        generalExplanation: [
            "The query operator and pgvector index operator class must describe the same distance metric for the index to be applicable.",
            "`<=>` matches `vector_cosine_ops`.",
            "Official reference: https://learn.microsoft.com/azure/postgresql/extensions/how-to-use-pgvector"
        ],
        realWorld: [
            "A mismatched operator class causes the planner to ignore the ANN index.",
            "Aligning operator and index class restores index usage."
        ]
    },
    {
        id: 40,
        title: "Service Bus Standard message size and claim-check",
        domain: "D2.2 | Implement reliable messaging with Service Bus",
        prompt: "A Standard-tier Service Bus queue receives AI documents whose serialized payload can reach 5 MB. The current client sends each document as the message body and receives size errors. The application must remain on Standard tier.\n\nWhich design is appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Split the byte stream into arbitrary 256-KB messages with no sequence or correlation information and let any consumer process them independently.", correct: false },
            { letter: "B", text: "Switch the sender from AMQP to HTTP because Standard allows 100-MB HTTP messages.", correct: false },
            { letter: "C", text: "Store the document in Blob Storage and send a small Service Bus message containing a secure reference and metadata.", correct: true },
            { letter: "D", text: "Increase the Standard queue's `maximumMessageSize` to 100 MB.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Chunking can be designed deliberately, but independent uncorrelated fragments do not reconstruct one logical document reliably and add avoidable complexity here." },
            { correct: false, text: "Incorrect. Changing protocol does not raise Standard to 100 MB; Standard remains limited to 256 KB." },
            { correct: true, text: "Correct. The claim-check pattern keeps the broker message small while the large payload lives in external storage." },
            { correct: false, text: "Incorrect. Standard entities are limited to 256 KB; the large-message setting up to 100 MB applies to Premium with AMQP, not Standard." }
        ],
        glossary: [
            "claim-check pattern: store large payload externally and send a small reference message.",
            "maximumMessageSize: Service Bus setting for the max message body size.",
            "Standard tier: Service Bus tier with 256 KB message limit.",
            "Premium tier: Service Bus tier supporting larger messages over AMQP.",
            "Blob Storage: Azure object storage for large payloads."
        ],
        generalExplanation: [
            "When payloads exceed the Standard-tier limit, send a reference to durable external storage rather than attempting to enlarge the Standard entity quota.",
            "The claim-check pattern decouples broker message size from payload size.",
            "Official reference: https://learn.microsoft.com/azure/service-bus-messaging/service-bus-quotas"
        ],
        realWorld: [
            "AI document pipelines store large payloads in Blob Storage and send references via Service Bus.",
            "Chunking without correlation adds complexity and reliability issues."
        ]
    },
    {
        id: 41,
        title: "AKS rollingUpdate maxUnavailable and maxSurge",
        domain: "D1.1 | Deploy containerized solutions on Azure",
        prompt: "An AKS Deployment has 10 replicas. During an update, the service must keep at least 9 old-or-new Pods available, but the cluster can temporarily run up to 12 Pods.\n\nWhich `rollingUpdate` settings satisfy the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`maxUnavailable: 2` and `maxSurge: 1`", correct: false },
            { letter: "B", text: "`maxUnavailable: 0` and `maxSurge: 0`", correct: false },
            { letter: "C", text: "`maxUnavailable: 3` and `maxSurge: 3`", correct: false },
            { letter: "D", text: "`maxUnavailable: 1` and `maxSurge: 2`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Allowing two unavailable replicas can reduce availability to eight, violating the requirement." },
            { correct: false, text: "Incorrect. A rolling update cannot progress if it is allowed neither to make a Pod unavailable nor to create a surge Pod." },
            { correct: false, text: "Incorrect. Three unavailable replicas can reduce availability to seven even though the surge limit is larger." },
            { correct: true, text: "Correct. At most one of 10 desired replicas may be unavailable, preserving at least nine; a surge of two allows up to 12 Pods during rollout." }
        ],
        glossary: [
            "maxUnavailable: maximum number of Pods that can be unavailable during a rolling update.",
            "maxSurge: maximum number of extra Pods allowed above the desired count.",
            "rollingUpdate: Deployment strategy that updates Pods incrementally.",
            "replica: individual Pod instance.",
            "availability: number of Pods serving traffic during update."
        ],
        generalExplanation: [
            "Translate the availability and temporary-capacity constraints directly into `maxUnavailable` and `maxSurge`.",
            "`maxUnavailable: 1` keeps at least 9 available; `maxSurge: 2` allows up to 12 Pods.",
            "Official reference: https://learn.microsoft.com/azure/aks/deployment-safety"
        ],
        realWorld: [
            "Zero-downtime rollouts require tuning `maxUnavailable` and `maxSurge` to match capacity constraints.",
            "Misconfigured values can reduce availability below SLA."
        ]
    },
    {
        id: 42,
        title: "Python v2 Service Bus queue trigger decorator",
        domain: "D2.1 | Connect to and consume Azure services",
        prompt: "A Python v2 Azure Function must run whenever a message arrives on queue `jobs`. The Service Bus connection information is stored in a Function App setting named `ServiceBusConnection`.\n\nWhich decorator is appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`@app.route(route='jobs', connection='ServiceBusConnection')`", correct: false },
            { letter: "B", text: "`@app.service_bus_queue_trigger(arg_name='msg', queue_name='jobs', connection='ServiceBusConnection')`", correct: true },
            { letter: "C", text: "`@app.event_grid_trigger(arg_name='msg', queue_name='jobs')`", correct: false },
            { letter: "D", text: "`@app.timer_trigger(arg_name='msg', schedule='ServiceBusConnection')`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. `route` declares an HTTP trigger and doesn't listen to a Service Bus queue." },
            { correct: true, text: "Correct. The queue-trigger decorator names the queue and references the Function App connection setting used by the binding." },
            { correct: false, text: "Incorrect. An Event Grid trigger consumes Event Grid events and doesn't take a Service Bus `queue_name` in this form." },
            { correct: false, text: "Incorrect. A timer trigger uses a schedule expression and isn't connected to Service Bus." }
        ],
        glossary: [
            "service_bus_queue_trigger: Python v2 decorator for Service Bus queue triggers.",
            "arg_name: name of the function parameter receiving the message.",
            "queue_name: name of the Service Bus queue.",
            "connection: app setting name holding the Service Bus credential.",
            "Event Grid trigger: decorator for Event Grid events."
        ],
        generalExplanation: [
            "Use the Service Bus queue trigger decorator for message-driven Functions in the Python v2 model.",
            "The `connection` parameter references the app setting name.",
            "Official reference: https://learn.microsoft.com/azure/azure-functions/functions-bindings-service-bus"
        ],
        realWorld: [
            "Message-driven Functions use `@app.service_bus_queue_trigger` with `queue_name` and `connection`.",
            "Confusing `route` with a queue trigger is a common mistake."
        ]
    },
    {
        id: 43,
        title: "Azure Managed Redis with RediSearch provisioning",
        domain: "D2.3 | Implement event-driven messaging with Event Grid",
        prompt: "An existing Azure Managed Redis instance was created without RediSearch. The team now needs vector KNN queries over embeddings and metadata and must stay on Azure Managed Redis.\n\nWhich THREE statements describe the required provisioning path?\n\nSelect THREE.",
        options: [
            { letter: "A", text: "Use the `NoEviction` eviction policy required with RediSearch on Azure Managed Redis.", correct: true },
            { letter: "B", text: "Use the Enterprise clustering policy for the instance that uses RediSearch.", correct: true },
            { letter: "C", text: "Use Flash Optimized because it is the only tier that supports RediSearch.", correct: false },
            { letter: "D", text: "Enable RediSearch on the existing instance at runtime with `MODULE LOAD`.", correct: false },
            { letter: "E", text: "Create a new Azure Managed Redis instance with the RediSearch module enabled during provisioning.", correct: true }
        ],
        explanations: [
            { correct: true, text: "Correct. RediSearch requires the `NoEviction` policy in Azure Managed Redis." },
            { correct: true, text: "Correct. Microsoft documents Enterprise clustering as required when using RediSearch modules on Azure Managed Redis." },
            { correct: false, text: "Incorrect. Flash Optimized does not support RediSearch; supported in-memory tiers do." },
            { correct: false, text: "Incorrect. Azure Managed Redis doesn't allow manually loading modules into an already provisioned cache." },
            { correct: true, text: "Correct. Managed Redis modules must be selected when the cache is created; they can't be added later to an existing instance." }
        ],
        glossary: [
            "RediSearch: Redis module providing vector search and secondary indexing.",
            "NoEviction: eviction policy required when using RediSearch on Managed Redis.",
            "Enterprise clustering: clustering policy required for RediSearch modules.",
            "Flash Optimized: Managed Redis tier that does not support RediSearch.",
            "MODULE LOAD: Redis command to load modules, disallowed on Managed Redis provisioning."
        ],
        generalExplanation: [
            "Vector search in Azure Managed Redis depends on RediSearch, which has provisioning-time module, clustering, and eviction-policy requirements.",
            "Modules must be selected at provisioning time; they cannot be added later.",
            "Official reference: https://learn.microsoft.com/azure/redis/overview"
        ],
        realWorld: [
            "Teams adding vector search to Managed Redis must reprovision with RediSearch enabled.",
            "Using the wrong clustering policy or tier prevents vector queries."
        ]
    },
    {
        id: 44,
        title: "pgvector vector column dimensions before HNSW",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A developer created the PostgreSQL column as `embedding vector` without declaring dimensions and now receives an error when creating an HNSW index. Every embedding produced by the model has exactly 1536 dimensions.\n\nWhat is the appropriate schema change?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Convert each embedding to text so HNSW can infer dimensions at query time.", correct: false },
            { letter: "B", text: "Add a `CHECK` constraint only; an ANN index never requires dimensions on the vector column.", correct: false },
            { letter: "C", text: "Keep `vector` with unspecified dimensions and add a B-tree expression index on `vector_dims(embedding)`.", correct: false },
            { letter: "D", text: "Change the column type to `vector(1536)` before creating the vector index.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Text removes the vector type required by pgvector nearest-neighbor operators and indexes." },
            { correct: false, text: "Incorrect. A `CHECK` can validate values but doesn't replace the typed dimension required by the vector index." },
            { correct: false, text: "Incorrect. A B-tree on the dimension count doesn't turn the underlying unspecified vector column into an ANN-indexable vector type." },
            { correct: true, text: "Correct. The indexed vector column needs defined dimensions; `vector(1536)` matches the model output." }
        ],
        glossary: [
            "vector(n): pgvector type with fixed dimension n.",
            "ANN index: approximate nearest-neighbor index such as HNSW.",
            "CHECK constraint: SQL constraint validating column values.",
            "B-tree: default PostgreSQL index type, unsuitable for vector similarity.",
            "vector_dims: pgvector function returning the dimension count of a vector."
        ],
        generalExplanation: [
            "Define a fixed vector dimension that matches the embedding model before creating pgvector ANN indexes.",
            "HNSW and IVFFlat require a typed dimension on the column.",
            "Official reference: https://learn.microsoft.com/azure/postgresql/extensions/how-to-use-pgvector"
        ],
        realWorld: [
            "Creating `vector` without dimensions blocks HNSW index creation.",
            "Schema must declare `vector(1536)` to match the embedding model."
        ]
    },
    {
        id: 45,
        title: "Event Grid retry and dead-letter on 503 vs 400",
        domain: "D2.3 | Implement event-driven messaging with Event Grid",
        prompt: "An Event Grid webhook returns HTTP 503 for a transient outage. The event subscription has retry enabled and a dead-letter destination configured. A different malformed event causes the endpoint to return HTTP 400.\n\nWhich TWO statements are correct?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Event Grid guarantees that retried events arrive in their original publication order.", correct: false },
            { letter: "B", text: "The 503 response is eligible for Event Grid retry according to the retry schedule/policy.", correct: true },
            { letter: "C", text: "A 503 response permanently deletes the event on the first attempt even when retry is enabled.", correct: false },
            { letter: "D", text: "The 400 response is treated as nonretryable and can be dead-lettered when dead lettering is configured.", correct: true },
            { letter: "E", text: "Both 503 and 400 are immediately treated as successful deliveries.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Event Grid doesn't guarantee delivery order, including across retries." },
            { correct: true, text: "Correct. Service unavailable is a transient delivery failure for which Event Grid retries." },
            { correct: false, text: "Incorrect. 503 is specifically a retryable transient response rather than an immediate permanent drop." },
            { correct: true, text: "Correct. Bad Request indicates retrying the same delivery won't fix the request; configured dead-lettering preserves the event for investigation." },
            { correct: false, text: "Incorrect. Only documented success responses are considered successful delivery; these failure codes are not success acknowledgements." }
        ],
        glossary: [
            "retry policy: Event Grid policy controlling redelivery after failures.",
            "dead-letter destination: storage destination for events that cannot be delivered.",
            "transient failure: failure that may succeed on retry (e.g., 503).",
            "nonretryable failure: failure where retrying won't help (e.g., 400).",
            "delivery order: guarantee of event ordering, not provided by Event Grid."
        ],
        generalExplanation: [
            "Retry policy and dead lettering should reflect whether the subscriber failure is transient or nonretryable; ordering isn't guaranteed.",
            "503 triggers retries; 400 is nonretryable and can be dead-lettered.",
            "Official reference: https://learn.microsoft.com/azure/event-grid/delivery-and-retry"
        ],
        realWorld: [
            "Webhook endpoints should return 503 for transient issues and 400 for malformed events.",
            "Dead-lettering preserves malformed events for later investigation."
        ]
    },
    {
        id: 46,
        title: "Service Bus Peek-Lock settlement by outcome",
        domain: "D2.2 | Implement reliable messaging with Service Bus",
        prompt: "A Service Bus receiver uses Peek-Lock mode. For three processing outcomes, choose the settlements that preserve the intended behavior.\n\nWhich THREE statements are correct?\n\nSelect THREE.",
        options: [
            { letter: "A", text: "For a permanently invalid schema that should be inspected later, call `dead_letter_message(message, reason=...)`.", correct: true },
            { letter: "B", text: "After a successful commit, call `abandon_message(message)` to prevent duplicate delivery.", correct: false },
            { letter: "C", text: "After a transient timeout, call `complete_message(message)` so another receiver can retry it.", correct: false },
            { letter: "D", text: "For a transient downstream timeout that should be retried, call `abandon_message(message)`.", correct: true },
            { letter: "E", text: "After the database transaction commits successfully, call `complete_message(message)`.", correct: true }
        ],
        explanations: [
            { correct: true, text: "Correct. Dead-lettering moves a poison/permanently unprocessable message to the dead-letter subqueue for later inspection." },
            { correct: false, text: "Incorrect. Abandon explicitly makes the message available for redelivery, which is the opposite of settling successful work." },
            { correct: false, text: "Incorrect. Completion removes the message, so it won't be retried by another receiver." },
            { correct: true, text: "Correct. Abandon releases the locked message back to the entity so it can be redelivered." },
            { correct: true, text: "Correct. Completion settles and removes the message after successful processing." }
        ],
        glossary: [
            "Peek-Lock: receive mode where the message stays locked until settled.",
            "complete_message: settlement removing the message after success.",
            "abandon_message: settlement releasing the lock for redelivery.",
            "dead_letter_message: settlement moving a poison message to the DLQ.",
            "settlement: operation that finalizes message handling."
        ],
        generalExplanation: [
            "Peek-Lock processing should settle messages according to outcome: complete on success, abandon for retryable failure, and dead-letter for poison messages.",
            "Settlement choice determines whether the message is removed, retried, or dead-lettered.",
            "Official reference: https://learn.microsoft.com/azure/service-bus-messaging/message-transfers-locks-settlement"
        ],
        realWorld: [
            "Correct settlement choice prevents data loss and infinite retry loops.",
            "Poison messages should be dead-lettered for investigation."
        ]
    },
    {
        id: 47,
        title: "Event Grid advanced filter with StringIn",
        domain: "D2.3 | Implement event-driven messaging with Event Grid",
        prompt: "An Event Grid subscription should deliver events only when `data.priority` is either `critical` or `high`. The event subject and event type are not sufficient to identify these events.\n\nWhich filter should you configure?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "An advanced filter on `data.priority` using `StringIn` with values `critical` and `high`.", correct: true },
            { letter: "B", text: "A `subjectBeginsWith` filter set to `critical,high`.", correct: false },
            { letter: "C", text: "A retry policy whose maximum delivery count is 2.", correct: false },
            { letter: "D", text: "An event-type filter named `data.priority`.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Advanced filters evaluate event data properties and support operators such as `StringIn` with multiple allowed values." },
            { correct: false, text: "Incorrect. Subject filtering operates on the event subject string, not arbitrary data properties." },
            { correct: false, text: "Incorrect. Retry policy controls redelivery after failures and does not decide which events match the subscription." },
            { correct: false, text: "Incorrect. Event-type filters compare event types; they do not reinterpret a data property as an event type." }
        ],
        glossary: [
            "advanced filter: Event Grid filter evaluating event data properties.",
            "StringIn: advanced filter operator matching one of several string values.",
            "subjectBeginsWith: filter matching event subject prefix.",
            "event-type filter: filter matching event type string.",
            "retry policy: policy controlling redelivery after failures."
        ],
        generalExplanation: [
            "Use Event Grid advanced filtering when selection depends on values inside the event data payload.",
            "`StringIn` supports matching multiple allowed values for a data property.",
            "Official reference: https://learn.microsoft.com/azure/event-grid/event-filtering"
        ],
        realWorld: [
            "Advanced filters route only high-priority events to a subscription.",
            "Subject and event-type filters cannot express data payload conditions."
        ]
    },
    {
        id: 48,
        title: "KQL join request and dependency by OperationId",
        domain: "D3.2 | Monitor and troubleshoot Azure solutions",
        prompt: "Application Insights stores inbound requests in `AppRequests` and outbound calls in `AppDependencies`. You need the failed dependency rows that belong to requests named `POST /chat`, using the shared distributed-trace operation identifier.\n\nWhich KQL shape is appropriate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`AppRequests | where Name == 'POST /chat' | join kind=inner (AppDependencies | where Success == false) on DurationMs`", correct: false },
            { letter: "B", text: "`AppRequests | where Name == 'POST /chat' | union (AppDependencies | where Success == false)`", correct: false },
            { letter: "C", text: "`AppRequests | where Name == 'POST /chat' | project OperationId, RequestId=Id | join kind=inner (AppDependencies | where Success == false) on OperationId`", correct: true },
            { letter: "D", text: "`AppDependencies | where Name == 'POST /chat' | summarize count() by Target`", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Duration is not a correlation key and unrelated operations can have identical durations." },
            { correct: false, text: "Incorrect. `union` appends rows from the two tables but doesn't correlate which dependency rows belong to which request." },
            { correct: true, text: "Correct. `OperationId` is the trace-level correlation field used to associate telemetry from the same distributed operation; the join returns failed dependencies for matching requests." },
            { correct: false, text: "Incorrect. The request name belongs to inbound request telemetry; filtering dependencies by that request name doesn't establish the requested parent request relationship." }
        ],
        glossary: [
            "OperationId: distributed-trace correlation identifier in Application Insights.",
            "AppRequests: table with inbound request telemetry.",
            "AppDependencies: table with outbound dependency telemetry.",
            "join: KQL operator that correlates rows from two tables.",
            "union: KQL operator that appends rows from two tables."
        ],
        generalExplanation: [
            "Use the distributed operation identifier as the join key when correlating request and dependency telemetry across a trace.",
            "`OperationId` links requests and dependencies in the same trace.",
            "Official reference: https://learn.microsoft.com/azure/azure-monitor/logs/log-query-overview"
        ],
        realWorld: [
            "Correlating failed dependencies to specific requests helps pinpoint failing external calls.",
            "Joining on `DurationMs` is a common but incorrect shortcut."
        ]
    },
    {
        id: 49,
        title: "Service Bus duplicate detection and idempotency",
        domain: "D2.2 | Implement reliable messaging with Service Bus",
        prompt: "A sender retries after a network timeout and might submit the same logical command twice. Service Bus duplicate detection is enabled with a 10-minute window and the sender reuses the same `MessageId` for retries. The consumer writes to an external billing system.\n\nWhich statement is most accurate?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "The sender should generate a new `MessageId` for every retry so Service Bus can identify duplicates.", correct: false },
            { letter: "B", text: "Duplicate detection can suppress duplicate enqueues within the configured window, but the billing operation should still be idempotent because a received message can be redelivered if settlement fails.", correct: true },
            { letter: "C", text: "Duplicate detection works only when `SessionId` is absent and therefore cannot be combined with ordered processing.", correct: false },
            { letter: "D", text: "Duplicate detection makes all external side effects exactly once, so the consumer never needs idempotency.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. A new `MessageId` prevents the duplicate detector from recognizing the retry as the same logical message." },
            { correct: true, text: "Correct. Broker-side duplicate detection addresses duplicate sends, while Peek-Lock redelivery can still repeat consumer execution if work succeeds but settlement does not." },
            { correct: false, text: "Incorrect. Sessions and duplicate detection solve different concerns and aren't mutually exclusive in this way." },
            { correct: false, text: "Incorrect. Service Bus cannot make an arbitrary external transaction and message settlement one atomic exactly-once operation." }
        ],
        glossary: [
            "duplicate detection: Service Bus feature suppressing duplicate enqueues within a window.",
            "MessageId: message property used by duplicate detection to identify duplicates.",
            "idempotency: property of an operation that can be repeated without additional side effects.",
            "Peek-Lock: receive mode where the message stays locked until settled.",
            "settlement: operation that finalizes message handling."
        ],
        generalExplanation: [
            "Distinguish duplicate-send suppression from idempotent handling of redelivered messages and external side effects.",
            "Duplicate detection covers enqueue duplicates; consumer idempotency covers redelivery after failed settlement.",
            "Official reference: https://learn.microsoft.com/azure/service-bus-messaging/duplicate-detection"
        ],
        realWorld: [
            "Billing systems must be idempotent even with duplicate detection enabled.",
            "Reusing `MessageId` for retries enables broker-side deduplication."
        ]
    },
    {
        id: 50,
        title: "AKS Service selector mismatch with no endpoints",
        domain: "D1.4 | Troubleshoot containerized solutions on Azure",
        prompt: "An AKS deployment has Pods with label `app: embeddings-api`. The Service manifest is:\n\n```\nselector:\n  app: embedding-api\nports:\n- port: 80\n  targetPort: 8080\n```\n\nThe Pods are Ready and listen on 8080, but the Service has no endpoints.\n\nWhich manifest change fixes the issue?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Change the Service selector to `app: embeddings-api`.", correct: true },
            { letter: "B", text: "Change the Service port from 80 to 8080 but keep the current selector.", correct: false },
            { letter: "C", text: "Change `targetPort` from 8080 to 80.", correct: false },
            { letter: "D", text: "Add a second Service selector `app: embedding-api` to each Pod without changing the Deployment.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Service endpoint selection depends on matching Pod labels; the current selector differs from the actual label." },
            { correct: false, text: "Incorrect. The client-facing Service port can remain 80; the absence of endpoints is caused by selector matching, not the exposed Service port." },
            { correct: false, text: "Incorrect. The Pods listen on 8080, so `targetPort` 8080 is already correct." },
            { correct: false, text: "Incorrect. Changing all Pods to match a mistaken selector is possible but needlessly alters the workload label contract; correcting the Service selector is the direct fix." }
        ],
        glossary: [
            "Service selector: label query that selects Pods for a Service.",
            "endpoint: Service backend Pod IP and port.",
            "targetPort: port on the Pod that receives forwarded traffic.",
            "label: key-value metadata used for selection.",
            "port: client-facing port exposed by the Service."
        ],
        generalExplanation: [
            "A Kubernetes Service gets endpoints from Pods whose labels match its selector; port mapping is evaluated after matching Pods exist.",
            "Mismatched selector labels produce a Service with no endpoints.",
            "Official reference: https://learn.microsoft.com/azure/aks/concepts-network"
        ],
        realWorld: [
            "Typo in Service selector labels is a common cause of empty endpoints.",
            "Checking `kubectl get endpoints` reveals the mismatch."
        ]
    },
    {
        id: 51,
        title: "Cosmos DB indexing policy excluding rawText",
        domain: "D2.4 | Process Cosmos DB changes with the Change Feed",
        prompt: "A Cosmos DB for NoSQL container stores fields `id`, `tenantId`, `title`, `embedding`, and `rawText`. `rawText` is large and never appears in filters, sorting, or projections that depend on indexing. Write RU cost has become significant.\n\nWhich indexing-policy change is most directly aligned with the requirement while preserving indexes for the other properties?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Exclude `/tenantId/?` and keep `/rawText/?` indexed.", correct: false },
            { letter: "B", text: "Exclude the `/rawText/?` path from the regular indexing policy.", correct: true },
            { letter: "C", text: "Set `indexingMode` to `none` for the entire container.", correct: false },
            { letter: "D", text: "Change the account consistency level to eventual.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. `tenantId` is a key query dimension and excluding it instead does not target the field identified as unused for indexing." },
            { correct: true, text: "Correct. Excluding an unused large path reduces indexing work for writes while leaving other paths indexed." },
            { correct: false, text: "Incorrect. Disabling indexing for the entire container would also remove useful indexes needed by the workload." },
            { correct: false, text: "Incorrect. Consistency changes read semantics; it does not selectively remove indexing work for `rawText`." }
        ],
        glossary: [
            "indexing policy: Cosmos DB container configuration defining indexed paths.",
            "excluded path: path removed from the indexing policy.",
            "RU: Cosmos DB Request Unit, the cost measure for operations.",
            "indexingMode: container indexing mode (`consistent`, `lazy`, `none`).",
            "consistency level: Cosmos DB read consistency setting."
        ],
        generalExplanation: [
            "Tune Cosmos DB indexing around actual query paths rather than disabling useful indexing globally.",
            "Excluding unused large paths reduces write RU cost without disabling needed indexes.",
            "Official reference: https://learn.microsoft.com/azure/cosmos-db/index-policy"
        ],
        realWorld: [
            "Large unused fields in Cosmos DB inflate write RU cost; excluding them reduces cost.",
            "Disabling indexing globally breaks queries that rely on indexes."
        ]
    },
    {
        id: 52,
        title: "App Service pull from ACR with managed identity",
        domain: "D1.2 | Build and push container images to Azure Container Registry",
        prompt: "A Linux App Service app pulls image `contosoacr.azurecr.io/api:v3` from a private Azure Container Registry. The registry uses RBAC Registry Permissions mode. The web app has a system-assigned managed identity, and registry passwords are prohibited.\n\nWhich TWO configurations are required for the image pull?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Assign `Contributor` on the registry to the web app's managed identity.", correct: false },
            { letter: "B", text: "Configure the web app to use its managed identity for ACR image pulls.", correct: true },
            { letter: "C", text: "Enable the ACR admin account and store its password in an App Service setting.", correct: false },
            { letter: "D", text: "Assign `AcrPull` on `contosoacr` to the web app's managed identity.", correct: true },
            { letter: "E", text: "Assign `Reader` on the registry to the web app's managed identity.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. `Contributor` is a control-plane role and is broader than required; it is not the least-privilege image-pull permission." },
            { correct: true, text: "Correct. The App Service container configuration must be told to use the managed identity as the image-pull credential." },
            { correct: false, text: "Incorrect. This reintroduces a long-lived registry credential, violating the stated requirement and making managed identity unnecessary." },
            { correct: true, text: "Correct. In RBAC-only registry mode, `AcrPull` grants the data-plane permission required to pull images." },
            { correct: false, text: "Incorrect. `Reader` provides resource visibility but not the repository data-plane permission needed to pull the private image." }
        ],
        glossary: [
            "AcrPull: RBAC role granting pull access to ACR repositories.",
            "managed identity: Azure identity used by the app to authenticate to ACR.",
            "RBAC Registry Permissions: ACR mode using Azure roles for authorization.",
            "admin account: legacy ACR credential with full access.",
            "system-assigned identity: managed identity tied to the App Service lifecycle."
        ],
        generalExplanation: [
            "For a private ACR in RBAC Registry Permissions mode, App Service needs both an image-pull identity configuration and `AcrPull` for that identity.",
            "`Contributor` and `Reader` do not grant image-pull data-plane access.",
            "Official reference: https://learn.microsoft.com/azure/app-service/tutorial-custom-container"
        ],
        realWorld: [
            "App Service apps pulling from ACR use managed identity and `AcrPull` instead of admin credentials.",
            "Admin account credentials violate passwordless requirements."
        ]
    },
    {
        id: 53,
        title: "Container Apps ingress targetPort mismatch",
        domain: "D1.4 | Troubleshoot containerized solutions on Azure",
        prompt: "A container listens on port 8080. Azure Container Apps ingress is enabled with `targetPort` 80. DNS resolves correctly, and the revision is running, but requests through ingress fail to reach the application.\n\nWhich change should you make first?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Change the container to expose port 443 only.", correct: false },
            { letter: "B", text: "Increase `maxReplicas` so ingress can discover the container port.", correct: false },
            { letter: "C", text: "Create a second revision with the same image and `targetPort` 80.", correct: false },
            { letter: "D", text: "Change ingress `targetPort` to 8080.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Moving the application to 443 would be unnecessary unless the container itself is intentionally designed to terminate TLS there." },
            { correct: false, text: "Incorrect. Replica limits control scaling, not the port mapping used by ingress." },
            { correct: false, text: "Incorrect. A new revision with the same incorrect target port preserves the connectivity problem." },
            { correct: true, text: "Correct. Ingress must forward to the port on which the application is actually listening." }
        ],
        glossary: [
            "targetPort: port on the container that ingress forwards traffic to.",
            "ingress: Container Apps feature exposing an app via HTTP/HTTPS.",
            "revision: immutable snapshot of a Container App configuration.",
            "maxReplicas: upper bound of replicas during scale-out.",
            "DNS: domain name resolution for the ingress endpoint."
        ],
        generalExplanation: [
            "When ingress cannot reach an otherwise healthy container, verify that `targetPort` matches the application's listening port.",
            "The container listens on 8080, so `targetPort` must be 8080.",
            "Official reference: https://learn.microsoft.com/azure/container-apps/ingress-overview"
        ],
        realWorld: [
            "Ingress 502/503 errors often stem from `targetPort` not matching the container's listening port.",
            "Fixing `targetPort` restores connectivity without redeploying the image."
        ]
    },
    {
        id: 54,
        title: "Service Bus sessions for per-order FIFO",
        domain: "D2.2 | Implement reliable messaging with Service Bus",
        prompt: "A payment system sends events for thousands of orders to one Service Bus queue. Messages for the same order must be processed in order, while different orders should still be processed concurrently.\n\nWhich design should you use?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Use a topic with one subscription per individual message.", correct: false },
            { letter: "B", text: "Enable sessions and set `SessionId` to the order ID on each message.", correct: true },
            { letter: "C", text: "Enable duplicate detection and set `MessageId` to the order ID for every event in the order.", correct: false },
            { letter: "D", text: "Set `TimeToLive` to the same value for every message in an order.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. Creating a subscription per message is not the Service Bus mechanism for per-key FIFO processing." },
            { correct: true, text: "Correct. Sessions group related messages and provide ordered, exclusive processing within a session while allowing different sessions to be handled in parallel." },
            { correct: false, text: "Incorrect. Duplicate detection would treat repeated `MessageId` values as duplicates and can discard legitimate distinct order events; it is not the ordering mechanism." },
            { correct: false, text: "Incorrect. TTL controls expiry and doesn't create an ordered processing group." }
        ],
        glossary: [
            "session: Service Bus feature grouping related messages for ordered processing.",
            "SessionId: message property identifying the session.",
            "FIFO: first-in, first-out ordering guarantee.",
            "duplicate detection: feature suppressing duplicate enqueues.",
            "TimeToLive: message expiry duration."
        ],
        generalExplanation: [
            "Use Service Bus sessions for per-entity ordered workflows while preserving concurrency across different session IDs.",
            "Sessions provide ordered, exclusive processing within a session.",
            "Official reference: https://learn.microsoft.com/azure/service-bus-messaging/message-sessions"
        ],
        realWorld: [
            "Order processing systems use sessions keyed by order ID to guarantee per-order ordering.",
            "Different orders process concurrently because each session is independent."
        ]
    },
    {
        id: 55,
        title: "Redis cache TTL and explicit invalidation",
        domain: "D2.3 | Implement event-driven messaging with Event Grid",
        prompt: "An application caches generated summaries in Azure Managed Redis. A summary should normally expire after 15 minutes, but when the source document is updated the stale summary must be removed immediately.\n\nWhich TWO cache behaviors should the application implement?\n\nSelect TWO.",
        options: [
            { letter: "A", text: "Delete or invalidate the summary key when the source document update succeeds.", correct: true },
            { letter: "B", text: "Store the expiration timestamp only inside the cached value and never set a Redis key expiration.", correct: false },
            { letter: "C", text: "Extend the TTL every time any user reads the summary, even if the source changed.", correct: false },
            { letter: "D", text: "Set a 15-minute expiration when writing the cached summary.", correct: true },
            { letter: "E", text: "Use no expiration and rely only on LRU eviction to enforce the 15-minute freshness requirement.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Explicit invalidation handles source changes without waiting for the TTL to elapse." },
            { correct: false, text: "Incorrect. An embedded timestamp does not cause Redis to remove the key automatically and requires every reader to reimplement expiration logic." },
            { correct: false, text: "Incorrect. Refreshing TTL on reads can keep stale data alive longer and does not respond to source updates." },
            { correct: true, text: "Correct. A Redis TTL enforces the normal time-based freshness window." },
            { correct: false, text: "Incorrect. Eviction is capacity-driven and does not guarantee a deterministic 15-minute freshness boundary." }
        ],
        glossary: [
            "TTL: Redis key expiration time.",
            "cache invalidation: removing or updating a cached entry when the source changes.",
            "LRU eviction: capacity-driven removal of least-recently-used keys.",
            "cache-aside: pattern where the app loads data on cache miss.",
            "stale data: cached value that no longer matches the source."
        ],
        generalExplanation: [
            "Combine TTL-based expiration with event-driven invalidation when both time limits and immediate source-change freshness matter.",
            "TTL enforces the 15-minute window; explicit invalidation handles source updates.",
            "Official reference: https://learn.microsoft.com/azure/redis/overview"
        ],
        realWorld: [
            "Summary caches use TTL for normal freshness and invalidation on document updates.",
            "Relying only on LRU eviction risks serving stale summaries."
        ]
    },
    {
        id: 56,
        title: "ACR ABAC repository-scoped pull role",
        domain: "D1.2 | Build and push container images to Azure Container Registry",
        prompt: "An Azure Container Registry is configured for RBAC Registry + ABAC Repository Permissions. A Container Apps managed identity must be able to pull only from the repository `ai-worker` and must not be able to push images.\n\nWhich role assignment best meets the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`Container Registry Repository Reader` with a condition that scopes access to `ai-worker`.", correct: true },
            { letter: "B", text: "`Container Registry Repository Writer` with a condition that scopes access to `ai-worker`.", correct: false },
            { letter: "C", text: "`AcrPull` scoped to the registry.", correct: false },
            { letter: "D", text: "`Contributor` scoped to the registry resource.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. `Repository Reader` grants read/pull access, and an ABAC condition can restrict that access to the named repository." },
            { correct: false, text: "Incorrect. `Repository Writer` also grants write capabilities, which exceeds the pull-only requirement." },
            { correct: false, text: "Incorrect. Legacy `AcrPull` isn't honored for repository data access when the registry uses the ABAC-enabled permissions mode." },
            { correct: false, text: "Incorrect. `Contributor` grants registry control-plane management permissions but doesn't provide the required repository data-plane access in ABAC-enabled mode." }
        ],
        glossary: [
            "ABAC: attribute-based access control used by ACR repository permissions.",
            "Container Registry Repository Reader: role granting pull access to a repository.",
            "Container Registry Repository Writer: role granting push access to a repository.",
            "AcrPull: legacy registry-scoped pull role.",
            "condition: ABAC expression scoping a role assignment."
        ],
        generalExplanation: [
            "ABAC-enabled ACR uses repository-specific built-in roles; `Repository Reader` is the least-privilege pull role for a known repository.",
            "Legacy `AcrPull` is not honored in ABAC-enabled mode.",
            "Official reference: https://learn.microsoft.com/azure/container-registry/container-registry-rbac-built-in-roles"
        ],
        realWorld: [
            "ABAC conditions scope pull access to a single repository for least privilege.",
            "Using `AcrPull` in ABAC mode results in authorization failures."
        ]
    },
    {
        id: 57,
        title: "PgBouncer for PostgreSQL connection churn",
        domain: "D2.6 | Optimize Azure Database for PostgreSQL for AI workloads",
        prompt: "A serverless API opens a new PostgreSQL connection for every request. Traffic spikes cause many short-lived connections and high CPU even though individual SQL queries are fast. Azure Database for PostgreSQL Flexible Server has built-in PgBouncer available.\n\nWhich change best addresses the connection overhead?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Increase `max_connections` as high as possible and keep opening one physical database connection per request.", correct: false },
            { letter: "B", text: "Create an HNSW index on every table so connection establishment becomes cheaper.", correct: false },
            { letter: "C", text: "Enable PgBouncer and point the application at the same host on port 6432, using an appropriate pooling mode.", correct: true },
            { letter: "D", text: "Move the PostgreSQL endpoint to port 5433 and disable pooling.", correct: false }
        ],
        explanations: [
            { correct: false, text: "Incorrect. More physical connections consume additional PostgreSQL resources and can intensify the problem instead of reducing connection churn." },
            { correct: false, text: "Incorrect. Vector indexing affects query access paths, not the cost of creating database sessions." },
            { correct: true, text: "Correct. PgBouncer reuses server connections and is intended for workloads with many short-lived or idle client connections." },
            { correct: false, text: "Incorrect. Changing the port alone doesn't introduce connection pooling or reduce process/session overhead." }
        ],
        glossary: [
            "PgBouncer: connection pooler for PostgreSQL.",
            "connection churn: rapid creation and teardown of database connections.",
            "max_connections: PostgreSQL setting for maximum concurrent connections.",
            "pooling mode: PgBouncer mode controlling connection reuse (session, transaction, statement).",
            "port 6432: default PgBouncer port."
        ],
        generalExplanation: [
            "Use the built-in connection pooler for high connection churn rather than scaling `max_connections` as the primary remedy.",
            "PgBouncer reuses server connections and reduces session overhead.",
            "Official reference: https://learn.microsoft.com/azure/postgresql/flexible-server/concepts-pgbouncer"
        ],
        realWorld: [
            "Serverless APIs with high connection churn benefit from PgBouncer transaction pooling.",
            "Raising `max_connections` alone worsens resource pressure."
        ]
    },
    {
        id: 58,
        title: "Cosmos DB DiskANN for large vector corpus",
        domain: "D2.5 | Run vector similarity search and metadata-filtered RAG",
        prompt: "A Cosmos DB for NoSQL container will hold 500,000 embeddings of 1,536 dimensions. The application prioritizes low vector-query latency and RU consumption and accepts approximate nearest-neighbor results with high accuracy.\n\nWhich vector index type is the best fit?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "`flat`", correct: false },
            { letter: "B", text: "`quantizedFlat`", correct: false },
            { letter: "C", text: "No vector index (full scan)", correct: false },
            { letter: "D", text: "`diskANN`", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. `flat` supports only up to 505 dimensions, so it cannot index 1,536-dimensional vectors in this scenario." },
            { correct: false, text: "Incorrect. `quantizedFlat` supports the dimensions but quantization can reduce recall slightly; the claim that it always provides 100% recall is false." },
            { correct: false, text: "Incorrect. Full scans increase latency and RU consumption as the dataset grows and conflict with the stated priorities." },
            { correct: true, text: "Correct. `diskANN` is designed for efficient approximate vector search and is generally the most performant option when searching large candidate sets." }
        ],
        glossary: [
            "diskANN: disk-based approximate nearest-neighbor index in Cosmos DB.",
            "flat: brute-force vector index with dimension limits.",
            "quantizedFlat: quantized brute-force vector index.",
            "RU: Cosmos DB Request Unit measure of operation cost.",
            "ANN: approximate nearest neighbor search."
        ],
        generalExplanation: [
            "For a large 1,536-dimensional corpus where approximate search is acceptable, `diskANN` is the appropriate Cosmos vector-index choice.",
            "`flat` is limited to 505 dimensions; `diskANN` scales to large datasets.",
            "Official reference: https://learn.microsoft.com/azure/cosmos-db/nosql/vector-search"
        ],
        realWorld: [
            "Large RAG corpora on Cosmos DB use `diskANN` to balance latency, RU cost, and recall.",
            "`quantizedFlat` is suitable for smaller corpora where higher recall is needed."
        ]
    },
    {
        id: 59,
        title: "AKS PersistentVolumeClaim for model artifacts",
        domain: "D1.1 | Deploy containerized solutions on Azure",
        prompt: "An AKS inference service writes model artifacts to `/models`. The files must survive Pod replacement and be available after the Deployment creates a new Pod. The cluster already has a StorageClass named `managed-csi`.\n\nWhich approach should you use?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Write the models into the container writable layer and use `RollingUpdate`.", correct: false },
            { letter: "B", text: "Mount an `emptyDir` volume at `/models` and increase the Pod `restartPolicy`.", correct: false },
            { letter: "C", text: "Store the model path in a ConfigMap and keep the files in `/tmp`.", correct: false },
            { letter: "D", text: "Create a PersistentVolumeClaim using `managed-csi` and mount the claim at `/models` in the Pod.", correct: true }
        ],
        explanations: [
            { correct: false, text: "Incorrect. The container writable layer is ephemeral and is not preserved when a replacement Pod is created." },
            { correct: false, text: "Incorrect. `emptyDir` is tied to the Pod lifecycle and is lost when the Pod is removed." },
            { correct: false, text: "Incorrect. A ConfigMap can hold configuration data, not preserve arbitrary model files written at runtime." },
            { correct: true, text: "Correct. A PVC backed by a StorageClass provides storage whose lifecycle is independent of an individual Pod." }
        ],
        glossary: [
            "PersistentVolumeClaim: Kubernetes request for persistent storage.",
            "StorageClass: Kubernetes object defining storage provisioning.",
            "emptyDir: ephemeral volume tied to Pod lifecycle.",
            "ConfigMap: Kubernetes object for nonsecret configuration.",
            "managed-csi: AKS StorageClass backed by Azure Disks CSI driver."
        ],
        generalExplanation: [
            "Persistent workload data should be mounted from persistent storage rather than the Pod's ephemeral filesystem.",
            "A PVC backed by `managed-csi` survives Pod replacement.",
            "Official reference: https://learn.microsoft.com/azure/aks/azure-disk-csi"
        ],
        realWorld: [
            "Model artifacts and checkpoints in AKS should live on PVCs to survive Pod restarts.",
            "`emptyDir` is only suitable for scratch data."
        ]
    },
    {
        id: 60,
        title: "Container Apps internal ingress",
        domain: "D1.1 | Deploy containerized solutions on Azure",
        prompt: "Two Container Apps run in the same Container Apps environment. The worker API must be reachable by other apps in that environment but must not have a public internet endpoint.\n\nWhich ingress configuration best meets the requirement?\n\nSelect ONE.",
        options: [
            { letter: "A", text: "Enable ingress and configure it as internal only.", correct: true },
            { letter: "B", text: "Enable external ingress but require a custom `Host` header.", correct: false },
            { letter: "C", text: "Enable external ingress and set `minReplicas` to 0.", correct: false },
            { letter: "D", text: "Disable ingress and call the worker by its external FQDN.", correct: false }
        ],
        explanations: [
            { correct: true, text: "Correct. Internal ingress exposes the app inside the Container Apps environment without making the endpoint publicly reachable." },
            { correct: false, text: "Incorrect. A `Host` header does not convert a public ingress endpoint into a private one." },
            { correct: false, text: "Incorrect. Replica scaling is independent of whether the ingress endpoint is public or internal." },
            { correct: false, text: "Incorrect. With ingress disabled, the normal Container Apps ingress endpoint isn't available for service-to-service HTTP calls." }
        ],
        glossary: [
            "internal ingress: Container Apps ingress reachable only inside the environment.",
            "external ingress: Container Apps ingress reachable from the public internet.",
            "Container Apps environment: shared boundary for Container Apps.",
            "FQDN: fully qualified domain name.",
            "minReplicas: minimum number of replicas."
        ],
        generalExplanation: [
            "Use internal ingress when an app needs environment-internal connectivity without public exposure.",
            "Internal ingress keeps the endpoint private to the Container Apps environment.",
            "Official reference: https://learn.microsoft.com/azure/container-apps/ingress-overview"
        ],
        realWorld: [
            "Worker APIs in microservice architectures use internal ingress for service-to-service calls.",
            "External ingress would expose the worker to the public internet."
        ]
    }
];