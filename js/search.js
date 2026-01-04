// IRA FORCE Developer Portal - Search Index
// This file contains the searchable index of all documentation pages

const searchIndex = [
    {
        title: "Introduction",
        description: "Welcome to IRA FORCE Developer Portal - workforce management platform for security services",
        url: "index.html",
        path: "Docs / Introduction",
        keywords: ["home", "welcome", "overview", "getting started", "iraforce"]
    },
    {
        title: "Quick Start Guide",
        description: "Get up and running with IRA FORCE in minutes",
        url: "pages/quickstart.html",
        path: "Getting Started / Quick Start",
        keywords: ["quickstart", "setup", "installation", "begin", "tutorial"]
    },
    {
        title: "System Architecture",
        description: "Overview of IRA FORCE system architecture and components",
        url: "pages/architecture.html",
        path: "Getting Started / Architecture",
        keywords: ["architecture", "system", "design", "infrastructure", "components"]
    },
    {
        title: "Environments",
        description: "Development, staging, and production environment configuration",
        url: "pages/environments.html",
        path: "Getting Started / Environments",
        keywords: ["environments", "dev", "staging", "production", "deployment"]
    },
    {
        title: "API Overview",
        description: "Overview of the IRA FORCE REST API",
        url: "pages/api-overview.html",
        path: "API Reference / Overview",
        keywords: ["api", "rest", "endpoints", "http", "requests"]
    },
    {
        title: "Authentication",
        description: "API authentication using JWT tokens and API keys",
        url: "pages/api-authentication.html",
        path: "API Reference / Authentication",
        keywords: ["auth", "authentication", "jwt", "token", "api key", "oauth", "login"]
    },
    {
        title: "Employees API",
        description: "Create, update, and manage employee records",
        url: "pages/api-employees.html",
        path: "API Reference / Employees",
        keywords: ["employees", "users", "staff", "guards", "workers", "personnel"]
    },
    {
        title: "Scheduling API",
        description: "Manage shifts, schedules, and work assignments",
        url: "pages/api-scheduling.html",
        path: "API Reference / Scheduling",
        keywords: ["scheduling", "shifts", "calendar", "roster", "assignments"]
    },
    {
        title: "Attendance API",
        description: "Clock-in, clock-out, and timesheet management",
        url: "pages/api-attendance.html",
        path: "API Reference / Attendance",
        keywords: ["attendance", "clock", "time", "timesheets", "geofencing", "gps"]
    },
    {
        title: "Incidents API",
        description: "Report and manage security incidents",
        url: "pages/api-incidents.html",
        path: "API Reference / Incidents",
        keywords: ["incidents", "reports", "security", "alerts", "events"]
    },
    {
        title: "Webhooks",
        description: "Real-time event notifications via webhooks",
        url: "pages/api-webhooks.html",
        path: "API Reference / Webhooks",
        keywords: ["webhooks", "events", "notifications", "callbacks", "real-time"]
    },
    {
        title: "Database Setup",
        description: "PostgreSQL database configuration and migrations",
        url: "pages/config-database.html",
        path: "Configuration / Database",
        keywords: ["database", "postgresql", "postgres", "sql", "migrations"]
    },
    {
        title: "Redis Configuration",
        description: "Redis setup for caching and session management",
        url: "pages/config-redis.html",
        path: "Configuration / Redis",
        keywords: ["redis", "cache", "session", "memory", "queue"]
    },
    {
        title: "Environment Variables",
        description: "Complete list of environment variables",
        url: "pages/config-env.html",
        path: "Configuration / Environment Variables",
        keywords: ["env", "environment", "variables", "config", "settings"]
    },
    {
        title: "Docker Setup",
        description: "Running IRA FORCE with Docker and Docker Compose",
        url: "pages/config-docker.html",
        path: "Configuration / Docker",
        keywords: ["docker", "container", "compose", "kubernetes", "k8s"]
    },
    {
        title: "Deployment Guide",
        description: "Deploy IRA FORCE to production environments",
        url: "pages/guide-deployment.html",
        path: "Guides / Deployment",
        keywords: ["deployment", "deploy", "production", "ci/cd", "release"]
    },
    {
        title: "Testing Strategy",
        description: "Unit testing, integration testing, and E2E testing",
        url: "pages/guide-testing.html",
        path: "Guides / Testing",
        keywords: ["testing", "tests", "unit", "integration", "e2e", "jest"]
    },
    {
        title: "Mobile App Development",
        description: "Building and deploying the IRA FORCE mobile apps",
        url: "pages/guide-mobile.html",
        path: "Guides / Mobile Development",
        keywords: ["mobile", "ios", "android", "react native", "app"]
    },
    {
        title: "SOC Integration",
        description: "Security Operations Center integration guide",
        url: "pages/guide-soc.html",
        path: "Guides / SOC Integration",
        keywords: ["soc", "security", "operations", "center", "monitoring", "cctv"]
    },
    {
        title: "Grafana",
        description: "Monitoring and observability dashboards",
        url: "https://grafana.iraforce.cloud",
        path: "Internal Tools / Grafana",
        keywords: ["grafana", "monitoring", "metrics", "dashboards", "observability"]
    },
    {
        title: "GitHub",
        description: "Source code repositories",
        url: "https://github.com/iraforce",
        path: "Internal Tools / GitHub",
        keywords: ["github", "git", "repository", "code", "source"]
    },
    {
        title: "Jenkins CI",
        description: "Continuous integration and deployment",
        url: "https://jenkins.iraforce.cloud",
        path: "Internal Tools / Jenkins",
        keywords: ["jenkins", "ci", "cd", "pipeline", "build"]
    },
    {
        title: "Sentry",
        description: "Error tracking and performance monitoring",
        url: "https://sentry.iraforce.cloud",
        path: "Internal Tools / Sentry",
        keywords: ["sentry", "errors", "bugs", "tracking", "exceptions"]
    },
    {
        title: "ArgoCD",
        description: "GitOps continuous delivery for Kubernetes",
        url: "https://argocd.iraforce.cloud",
        path: "Internal Tools / ArgoCD",
        keywords: ["argocd", "argo", "gitops", "kubernetes", "deploy"]
    },
    {
        title: "Jira",
        description: "Project management and issue tracking",
        url: "https://jira.iraforce.cloud",
        path: "Internal Tools / Jira",
        keywords: ["jira", "tickets", "issues", "projects", "sprints"]
    },
    {
        title: "Swagger UI",
        description: "Interactive API documentation",
        url: "https://swagger.iraforce.cloud",
        path: "Internal Tools / Swagger",
        keywords: ["swagger", "openapi", "api docs", "interactive"]
    },
    {
        title: "pgAdmin",
        description: "PostgreSQL database administration",
        url: "https://postgres.iraforce.cloud",
        path: "Internal Tools / pgAdmin",
        keywords: ["pgadmin", "postgres", "database", "admin", "sql"]
    },
    {
        title: "Changelog",
        description: "Version history and release notes",
        url: "pages/changelog.html",
        path: "Changelog",
        keywords: ["changelog", "releases", "versions", "updates", "history"]
    }
];

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = searchIndex;
}
