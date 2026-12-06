export interface ArchNode {
  id: string;
  label: string;
  sublabel: string;
  layer: 'edge' | 'compute' | 'data' | 'observability';
  protocol: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  outcomes: { label: string; value: string }[];
  stack: string[];
  repoRef: string;
  architecture: {
    region: string;
    pattern: string;
    nodes: ArchNode[];
    snippetLanguage: 'hcl' | 'yaml';
    snippetFilename: string;
    snippetCode: string;
  };
}

export interface PostMortemItem {
  id: string;
  incidentCode: string;
  title: string;
  date: string;
  severity: string;
  duration: string;
  impactSummary: string;
  beforeMetric: { label: string; value: string };
  afterMetric: { label: string; value: string };
  deltaLabel: string;
  rootCause: string;
  resolution: string;
  diffFilename: string;
  diffSnippet: string;
  actionItems: string[];
}

export const ENGINEER_PROFILE = {
  name: 'Iremide Isaac-Oloye',
  role: 'Cloud, DevOps & Software Engineer',
  certification: 'Google Cloud Certified - Associate Cloud Engineer',
  region: 'gcp-europe-west1',
  runtime: 'Cloud Run / Docker',
  email: 'hello@iremide.dev',
  github: 'https://github.com/iremide-isaac-oloye',
  linkedin: 'https://linkedin.com/in/iremide-isaac-oloye',
  bio: 'Architecting resilient cloud platforms, zero-downtime delivery pipelines, and high-throughput Go and TypeScript backend systems on Google Cloud Platform. Focused on Infrastructure as Code, container hardening, and measurable tail-latency engineering.',
  skills: [
    'Terraform',
    'Kubernetes',
    'Docker',
    'GitHub Actions',
    'Go / TypeScript',
  ],
  baselineMetrics: [
    { label: 'Primary Region', value: 'gcp-europe-west1' },
    { label: 'Production Uptime', value: '99.99% SLA' },
    { label: 'Container Footprint', value: '140 MB Distroless' },
    { label: 'Cold-Start p99', value: '185 ms' },
  ],
};

export const FLAGSHIP_PROJECTS: ProjectItem[] = [
  {
    id: 'multi-region-platform',
    index: '01',
    title: 'Multi-Region Automated Cloud Platform',
    subtitle: 'Active-Active GCP Foundation & Terraform Module Mesh',
    summary:
      'Designed and codified an automated active-active Google Cloud platform spanning europe-west1 and europe-west3. Global Anycast HTTPS load balancing routes tenant traffic to stateless Cloud Run and GKE workloads backed by regional Cloud SQL read replicas and VPC peering.',
    outcomes: [
      { label: 'Availability SLA', value: '99.99%' },
      { label: 'Provisioning Time', value: '6m 40s' },
      { label: 'Failover RTO', value: '< 15 s' },
    ],
    stack: ['Terraform', 'GCP Cloud Run', 'GKE Autopilot', 'Cloud SQL', 'Cloud Armor'],
    repoRef: 'infra-gcp-multi-region',
    architecture: {
      region: 'europe-west1 + europe-west3',
      pattern: 'Global Anycast Ingress → Regional Serverless Compute → Replicated Postgres',
      nodes: [
        {
          id: 'lb',
          label: 'Cloud Load Balancer',
          sublabel: 'Anycast + Cloud Armor',
          layer: 'edge',
          protocol: 'HTTPS / TLS 1.3',
          detail: 'Global external HTTPS LB with Cloud Armor WAF policies and latency-based routing.',
        },
        {
          id: 'cr',
          label: 'Cloud Run Services',
          sublabel: 'europe-west1 & west3',
          layer: 'compute',
          protocol: 'HTTP/2 · gRPC',
          detail: 'Autoscaling containerized Go services behind Serverless NEG with VPC egress connector.',
        },
        {
          id: 'sql',
          label: 'Cloud SQL Postgres',
          sublabel: 'HA Primary + Read Replica',
          layer: 'data',
          protocol: 'Private VPC · IAM Auth',
          detail: 'Regional HA PostgreSQL 16 with automatic cross-region failover and PgBouncer pooling.',
        },
        {
          id: 'tf',
          label: 'Terraform State',
          sublabel: 'GCS + Workload Identity',
          layer: 'observability',
          protocol: 'OIDC · KMS Encrypted',
          detail: 'Remote state locking on GCS with drift detection running on scheduled CI checks.',
        },
      ],
      snippetLanguage: 'hcl',
      snippetFilename: 'modules/regional_platform/main.tf',
      snippetCode: `resource "google_cloud_run_v2_service" "api_gateway" {
  for_each = toset(["europe-west1", "europe-west3"])
  name     = "core-api-\${each.key}"
  location = each.key
  ingress  = "INGRESS_TRAFFIC_INTERNAL_LOAD_BALANCER"

  template {
    service_account = google_service_account.workload_sa.email
    scaling {
      min_instance_count = 1
      max_instance_count = 40
    }
    containers {
      image = "europe-west1-docker.pkg.dev/\${var.project_id}/core/api:\${var.image_tag}"
      resources {
        limits           = { cpu = "2", memory = "1Gi" }
        cpu_idle         = false
        startup_cpu_boost = true
      }
    }
    vpc_access {
      connector = google_vpc_access_connector.regional[each.key].id
      egress    = "PRIVATE_RANGES_ONLY"
    }
  }
}`,
    },
  },
  {
    id: 'cicd-security-pipeline',
    index: '02',
    title: 'Zero-Downtime CI/CD & Container Security Pipeline',
    subtitle: 'Supply-Chain Attestation, Trivy Gates & Canary Rollouts',
    summary:
      'Engineered an end-to-end GitHub Actions delivery pipeline using keyless OIDC authentication to GCP Artifact Registry. Enforces SBOM generation, Trivy CVE gates, Cosign binary signing, and progressive 10% → 50% → 100% traffic splitting on Cloud Run.',
    outcomes: [
      { label: 'Critical CVEs Shipped', value: '0' },
      { label: 'Deploy Frequency', value: '24 / wk' },
      { label: 'Rollback Window', value: '< 10 s' },
    ],
    stack: ['GitHub Actions', 'Docker', 'Trivy', 'Cosign', 'Artifact Registry'],
    repoRef: 'secure-release-pipeline',
    architecture: {
      region: 'europe-west1 (Artifact Registry)',
      pattern: 'OIDC Auth → Multi-Stage Build → CVE & SBOM Gate → Canary Traffic Split',
      nodes: [
        {
          id: 'gha',
          label: 'GitHub Actions',
          sublabel: 'Keyless OIDC Runner',
          layer: 'edge',
          protocol: 'Workload Identity',
          detail: 'Zero static JSON keys; short-lived federated tokens scoped per environment.',
        },
        {
          id: 'sec',
          label: 'Trivy & Cosign',
          sublabel: 'CVE Gate + Attestation',
          layer: 'compute',
          protocol: 'SPDX SBOM · Sigstore',
          detail: 'Fails build on CRITICAL/HIGH CVEs and attaches signed provenance to image digest.',
        },
        {
          id: 'gar',
          label: 'Artifact Registry',
          sublabel: 'europe-west1-docker',
          layer: 'data',
          protocol: 'Immutable Digests',
          detail: 'Binary Authorization verifies Cosign signature before container admission.',
        },
        {
          id: 'canary',
          label: 'Canary Rollout',
          sublabel: '10% → 50% → 100%',
          layer: 'observability',
          protocol: 'SLO Error Budget',
          detail: 'Automated traffic promotion gated by 5xx error rate and p95 latency thresholds.',
        },
      ],
      snippetLanguage: 'yaml',
      snippetFilename: '.github/workflows/deploy-canary.yml',
      snippetCode: `jobs:
  build-attest-deploy:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      id-token: write
    steps:
      - uses: google-github-actions/auth@v2
        with:
          workload_identity_provider: \${{ secrets.GCP_WIF_PROVIDER }}
          service_account: deployer@iremide-prod.iam.gserviceaccount.com

      - name: Scan Image with Trivy
        uses: aquasecurity/trivy-action@0.24.0
        with:
          image-ref: \${{ env.IMAGE_DIGEST }}
          exit-code: "1"
          severity: "CRITICAL,HIGH"
          ignore-unfixed: true

      - name: Progressive Canary Rollout (10%)
        run: |
          gcloud run deploy core-api \\
            --region=europe-west1 \\
            --image=\${{ env.IMAGE_DIGEST }} \\
            --no-traffic --tag=canary
          gcloud run services update-traffic core-api \\
            --region=europe-west1 --to-tags=canary=10`,
    },
  },
  {
    id: 'distributed-api-observability',
    index: '03',
    title: 'High-Throughput Distributed API & Observability Stack',
    subtitle: 'Go Microservices, Kubernetes HPA & OpenTelemetry Telemetry',
    summary:
      'Built a low-latency distributed event ingestion API in Go and TypeScript running on GKE with Redis Cluster caching and structured OpenTelemetry tracing. Unified Prometheus metrics, Grafana SLO burn-rate alerts, and log correlation cut mean time to resolution (MTTR) by 64%.',
    outcomes: [
      { label: 'Sustained Throughput', value: '18,500 req/s' },
      { label: 'p95 Latency', value: '14.2 ms' },
      { label: 'MTTR Reduction', value: '-64%' },
    ],
    stack: ['Go', 'TypeScript', 'Kubernetes', 'OpenTelemetry', 'Prometheus / Grafana'],
    repoRef: 'telemetry-mesh-go',
    architecture: {
      region: 'europe-west1 (GKE Cluster)',
      pattern: 'Envoy Ingress → Go Worker Pool → Redis + Pub/Sub → OTel Collector',
      nodes: [
        {
          id: 'envoy',
          label: 'Envoy Gateway',
          sublabel: 'Rate Limit & mTLS',
          layer: 'edge',
          protocol: 'gRPC / HTTP2',
          detail: 'Token-bucket rate limiting and automatic traceparent header propagation.',
        },
        {
          id: 'gke',
          label: 'Go Worker Pods',
          sublabel: 'GKE HPA (CPU + RPS)',
          layer: 'compute',
          protocol: 'Worker Pool · Go 1.23',
          detail: 'Bounded goroutine pools with graceful SIGTERM drain and zero-allocation JSON encoding.',
        },
        {
          id: 'redis',
          label: 'Memorystore Redis',
          sublabel: 'Cluster + Pub/Sub',
          layer: 'data',
          protocol: 'RESP3 · Pipelined',
          detail: 'Sub-millisecond idempotency key lookup and asynchronous stream fan-out.',
        },
        {
          id: 'otel',
          label: 'OTel & Prometheus',
          sublabel: 'Grafana SLO Alerts',
          layer: 'observability',
          protocol: 'OTLP / gRPC',
          detail: 'Multi-window error-budget burn alerts routed to on-call with correlated trace IDs.',
        },
      ],
      snippetLanguage: 'yaml',
      snippetFilename: 'k8s/base/hpa-telemetry.yaml',
      snippetCode: `apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: ingest-api-hpa
  namespace: production
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: ingest-api
  minReplicas: 4
  maxReplicas: 48
  behavior:
    scaleUp:
      stabilizationWindowSeconds: 15
      policies:
        - type: Percent
          value: 100
          periodSeconds: 30
  metrics:
    - type: Pods
      pods:
        metric:
          name: http_requests_per_second
        target:
          type: AverageValue
          averageValue: "450"`,
    },
  },
];

export const POST_MORTEMS: PostMortemItem[] = [
  {
    id: 'inc-01',
    incidentCode: 'Incident #01',
    title: 'Docker image size reduction from 1.2GB to 140MB',
    date: '2026-06-14',
    severity: 'SEV-2 · Deployment Bottleneck',
    duration: 'Resolved in 1 sprint',
    impactSummary:
      'Autoscaling scale-out events lagged by 48s due to 1.2GB container image pulls across regional nodes, causing queue saturation during traffic bursts.',
    beforeMetric: { label: 'Before Image Size', value: '1,200 MB' },
    afterMetric: { label: 'After Image Size', value: '140 MB' },
    deltaLabel: '-88.3% footprint · 4.2x faster pull',
    rootCause:
      'Production containers inherited full debian:bookworm build toolchains (gcc, Python headers, npm caches, git history, and unpruned devDependencies) inside a single-stage Dockerfile without .dockerignore exclusions.',
    resolution:
      'Refactored to a deterministic multi-stage Dockerfile: Stage 1 compiles static Go binaries (CGO_ENABLED=0) and bundles production-only Node assets; Stage 2 copies artifacts into a hardened gcr.io/distroless/static-debian12 non-root runtime with strict .dockerignore rules.',
    diffFilename: 'Dockerfile.optimized',
    diffSnippet: `# Stage 1: Deterministic Builder
FROM golang:1.23-alpine AS builder
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -ldflags="-s -w" -o /out/server ./cmd/server

# Stage 2: Minimal Hardened Runtime (140MB total w/ static assets)
FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=builder /out/server /server
COPY --from=builder /src/dist /dist
USER 65532:65532
ENTRYPOINT ["/server"]`,
    actionItems: [
      'Enforced dive container efficiency threshold (>= 96%) inside GitHub Actions PR checks.',
      'Eliminated shell binaries from production images, cutting Trivy CVE surface by 91%.',
      'Reduced Cloud Run node image pull time from 48.4s to 7.1s on cold autoscaling.',
    ],
  },
  {
    id: 'inc-02',
    incidentCode: 'Incident #02',
    title: 'Cutting serverless cold-start latency',
    date: '2026-09-03',
    severity: 'SEV-2 · Tail Latency Regression',
    duration: 'MTTR 3h 20m',
    impactSummary:
      'p99 request latency spiked to 3,420ms after scale-to-zero periods in europe-west1, triggering upstream gateway timeouts on webhook consumers.',
    beforeMetric: { label: 'Before Cold-Start p99', value: '3,420 ms' },
    afterMetric: { label: 'After Cold-Start p99', value: '185 ms' },
    deltaLabel: '-94.6% tail latency',
    rootCause:
      'Three compounding factors: (1) synchronous ORM schema reflection and secret fetches blocked the HTTP listener bind; (2) Cloud Run startup CPU throttling delayed TLS handshake setup; (3) min_instance_count was set to 0 on critical ingress paths.',
    resolution:
      'Moved health/readiness probes ahead of lazy background initialization, enabled Cloud Run startup_cpu_boost = true, switched to regional PgBouncer connection pooling, and pinned min_instance_count = 1 for primary ingress while preserving scale-to-zero for async workers.',
    diffFilename: 'infra/cloud_run_latency.tf',
    diffSnippet: `template {
  scaling {
    min_instance_count = 1   # Eliminates zero-instance cold path on primary ingress
    max_instance_count = 30
  }
  containers {
    resources {
      cpu_idle          = false
      startup_cpu_boost = true # 2x vCPU allocation during container boot
      limits = {
        cpu    = "2"
        memory = "512Mi"
      }
    }
    startup_probe {
      http_get { path = "/healthz" }
      initial_delay_seconds = 0
      period_seconds        = 2
      failure_threshold     = 5
    }
  }
}`,
    actionItems: [
      'Deferred non-critical SDK initialization until after net.Listen binds port 8080.',
      'Added automated k6 cold-start regression probe to staging canary promotion.',
      'Sustained p99 cold-start latency at 185ms across 30-day europe-west1 telemetry.',
    ],
  },
];
