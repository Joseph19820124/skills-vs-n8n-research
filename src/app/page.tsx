import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950">
      <nav className="border-b border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Skills vs n8n Research
            </Link>
            <div className="flex gap-6">
              <a href="#abstract" className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100">Abstract</a>
              <a href="#comparison" className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100">Comparison</a>
              <a href="#analysis" className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100">Analysis</a>
              <a href="#conclusion" className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100">Conclusion</a>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Can Skills Replace Workflow Automation Engines like n8n?
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            A Comparative Analysis of AI-Powered Task Automation
          </p>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-500">January 11, 2026</p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-8 md:p-12 mb-8">
          <h2 id="abstract" className="text-3xl font-bold mb-6 text-slate-900 dark:text-slate-100">Abstract</h2>
          <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
            This paper explores whether AI-powered skill systems, exemplified by OpenCode's skill framework, can effectively replace traditional workflow automation engines like n8n. Through a comprehensive comparative analysis, we examine the architectural paradigms, use cases, and trade-offs of both approaches. Our findings suggest that while skills offer superior flexibility and intelligence for code-centric tasks, they are complementary rather than replacements for workflow engines in enterprise automation scenarios.
          </p>
          <div className="flex gap-2 flex-wrap mt-4">
            <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm">AI Automation</span>
            <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full text-sm">Workflow Engines</span>
            <span className="px-3 py-1 bg-pink-100 dark:bg-pink-900/30 text-pink-800 dark:text-pink-300 rounded-full text-sm">Enterprise Integration</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-2xl p-8 border border-blue-200 dark:border-blue-800">
            <h3 className="text-2xl font-bold mb-4 text-blue-900 dark:text-blue-100">OpenCode Skills</h3>
            <ul className="space-y-2 text-slate-700 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">▸</span>
                <span>Markdown-based declarative task definitions</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">▸</span>
                <span>AI agent interpretation and execution</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">▸</span>
                <span>Code-centric automation focus</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">▸</span>
                <span>Local execution, privacy-first design</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 mt-1">▸</span>
                <span>Natural language task understanding</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-2xl p-8 border border-purple-200 dark:border-purple-800">
            <h3 className="text-2xl font-bold mb-4 text-purple-900 dark:text-purple-100">n8n Workflow Engine</h3>
            <ul className="space-y-2 text-slate-700 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-purple-500 mt-1">▸</span>
                <span>Visual drag-and-drop workflow designer</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500 mt-1">▸</span>
                <span>500+ pre-built integrations</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500 mt-1">▸</span>
                <span>Hybrid UI and code approach</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500 mt-1">▸</span>
                <span>Enterprise features (SSO, RBAC, audit logs)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500 mt-1">▸</span>
                <span>Self-hosted and cloud options</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-8 md:p-12 mb-8">
          <h2 id="comparison" className="text-3xl font-bold mb-6 text-slate-900 dark:text-slate-100">Comparative Analysis</h2>

          <h3 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-200">1. Architectural Paradigm</h3>
          <div className="space-y-4 mb-8">
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-6">
              <h4 className="text-lg font-semibold mb-3 text-slate-900 dark:text-slate-100">Skills Architecture</h4>
              <p className="text-slate-700 dark:text-slate-300 mb-3">
                Skills operate on a declarative, text-based paradigm. Task definitions are written in Markdown with structured metadata that AI agents parse and interpret. The execution engine is the AI agent itself, which understands natural language instructions and generates appropriate code or commands.
              </p>
              <div className="bg-slate-900 dark:bg-black rounded-lg p-4 font-mono text-sm text-slate-300">
                <pre>{`---
name: java-upgrade
description: Upgrade Java Maven projects
license: MIT
---

# Java 21 + Spring Boot 3 Upgrade

## Step-by-Step Process
1. Analyze current project
2. Update pom.xml configurations
3. Migrate namespaces (javax.* → jakarta.*)
4. Update dependencies
5. Test and verify`}</pre>
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-6">
              <h4 className="text-lg font-semibold mb-3 text-slate-900 dark:text-slate-100">n8n Architecture</h4>
              <p className="text-slate-700 dark:text-slate-300 mb-3">
                n8n employs a node-based graph architecture. Workflows are constructed as directed acyclic graphs (DAGs) where nodes represent operations and edges represent data flow. Each node has a specific function type (trigger, action, transform) with configurable parameters.
              </p>
              <div className="bg-slate-900 dark:bg-black rounded-lg p-4 font-mono text-sm text-slate-300">
                <pre>{`{
  "nodes": [
    {
      "name": "Webhook",
      "type": "n8n-nodes-base.webhook",
      "parameters": {
        "httpMethod": "POST",
        "path": "webhook"
      }
    },
    {
      "name": "Code",
      "type": "n8n-nodes-base.code"
    }
  ],
  "connections": {
    "Webhook": {
      "main": [[{"node": "Code", "type": "main"}]]
    }
  }
}`}</pre>
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-200">2. Flexibility and Adaptability</h3>
          <div className="overflow-x-auto mb-8">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  <th className="text-left py-3 px-4 font-semibold text-slate-900 dark:text-slate-100">Criterion</th>
                  <th className="text-left py-3 px-4 font-semibold text-blue-900 dark:text-blue-100">Skills</th>
                  <th className="text-left py-3 px-4 font-semibold text-purple-900 dark:text-purple-100">n8n</th>
                </tr>
              </thead>
              <tbody className="text-slate-700 dark:text-slate-300">
                <tr className="border-b border-slate-100 dark:border-slate-800">
                  <td className="py-3 px-4">Task Definition</td>
                  <td className="py-3 px-4 text-blue-600 dark:text-blue-400">Highly flexible (natural language)</td>
                  <td className="py-3 px-4 text-purple-600 dark:text-purple-400">Structured (node configurations)</td>
                </tr>
                <tr className="border-b border-slate-100 dark:border-slate-800">
                  <td className="py-3 px-4">Error Handling</td>
                  <td className="py-3 px-4 text-blue-600 dark:text-blue-400">AI-driven reasoning</td>
                  <td className="py-3 px-4 text-purple-600 dark:text-purple-400">Predefined error paths</td>
                </tr>
                <tr className="border-b border-slate-100 dark:border-slate-800">
                  <td className="py-3 px-4">Integration Scope</td>
                  <td className="py-3 px-4 text-blue-600 dark:text-blue-400">Code-based APIs and CLIs</td>
                  <td className="py-3 px-4 text-purple-600 dark:text-purple-400">500+ SaaS integrations</td>
                </tr>
                <tr>
                  <td className="py-3 px-4">Learning Curve</td>
                  <td className="py-3 px-4 text-blue-600 dark:text-blue-400">Low (natural language)</td>
                  <td className="py-3 px-4 text-purple-600 dark:text-purple-400">Moderate (visual concepts)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-200">3. Enterprise Readiness</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-6 border border-green-200 dark:border-green-800">
              <h4 className="text-lg font-semibold mb-3 text-green-900 dark:text-green-100">n8n Strengths</h4>
              <ul className="space-y-2 text-slate-700 dark:text-slate-300">
                <li>✓ Role-Based Access Control (RBAC)</li>
                <li>✓ Single Sign-On (SSO) with SAML/LDAP</li>
                <li>✓ Audit logging and compliance features</li>
                <li>✓ Multi-user collaboration</li>
                <li>✓ Environment isolation (dev/stage/prod)</li>
                <li>✓ Source control integration</li>
                <li>✓ Workflow execution history</li>
                <li>✓ Enterprise support options</li>
              </ul>
            </div>

            <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-6 border border-orange-200 dark:border-orange-800">
              <h4 className="text-lg font-semibold mb-3 text-orange-900 dark:text-orange-100">Skills Considerations</h4>
              <ul className="space-y-2 text-slate-700 dark:text-slate-300">
                <li>⚠ Limited multi-user support</li>
                <li>⚠ No built-in RBAC</li>
                <li>⚠ Ad-hoc execution (no scheduling)</li>
                <li>⚠ Minimal audit capabilities</li>
                <li>⚠ Individual user context</li>
                <li>⚠ Developer-focused workflow</li>
                <li>✓ Privacy-first (local execution)</li>
                <li>✓ Open source and extensible</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-8 md:p-12 mb-8">
          <h2 id="analysis" className="text-3xl font-bold mb-6 text-slate-900 dark:text-slate-100">Use Case Analysis</h2>

          <div className="space-y-6">
            <div className="border-l-4 border-blue-500 pl-6">
              <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-slate-100">Code Migration and Refactoring</h3>
              <p className="text-slate-700 dark:text-slate-300 mb-3">
                <strong className="text-blue-600 dark:text-blue-400">Winner: Skills</strong> - The java-upgrade skill demonstrates how AI agents can understand complex codebases, identify patterns, and make intelligent transformations. n8n would require extensive custom code nodes to achieve similar results.
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Example: Upgrading Java 8 to Java 21, migrating Spring Boot 2.x to 3.x</p>
            </div>

            <div className="border-l-4 border-purple-500 pl-6">
              <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-slate-100">Multi-App Integration Flows</h3>
              <p className="text-slate-700 dark:text-slate-300 mb-3">
                <strong className="text-purple-600 dark:text-purple-400">Winner: n8n</strong> - With 500+ pre-built integrations, n8n excels at connecting disparate SaaS applications. Skills would require writing custom API clients for each service.
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Example: Sync Salesforce leads to Mailchimp, notify in Slack</p>
            </div>

            <div className="border-l-4 border-blue-500 pl-6">
              <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-slate-100">Developer Tooling and CLI Automation</h3>
              <p className="text-slate-700 dark:text-slate-300 mb-3">
                <strong className="text-blue-600 dark:text-blue-400">Winner: Skills</strong> - Skills excel at command-line operations, file manipulation, and code generation. They can understand developer intent in natural language.
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Example: Set up a new project with linting, testing, and CI/CD</p>
            </div>

            <div className="border-l-4 border-purple-500 pl-6">
              <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-slate-100">Scheduled Business Processes</h3>
              <p className="text-slate-700 dark:text-slate-300 mb-3">
                <strong className="text-purple-600 dark:text-purple-400">Winner: n8n</strong> - n8n has built-in scheduling, cron triggers, and workflow execution management. Skills require external orchestration for recurring tasks.
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Example: Daily report generation and email distribution</p>
            </div>

            <div className="border-l-4 border-pink-500 pl-6">
              <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-slate-100">Hybrid AI-Augmented Workflows</h3>
              <p className="text-slate-700 dark:text-slate-300 mb-3">
                <strong className="text-pink-600 dark:text-pink-400">Winner: Combined Approach</strong> - The optimal solution may involve using n8n for orchestration and integration, with AI-powered skills (or custom code nodes with LLM APIs) handling complex reasoning tasks.
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Example: Customer support triage with sentiment analysis and routing</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-900 to-slate-800 dark:from-black dark:to-slate-950 rounded-2xl shadow-xl p-8 md:p-12 mb-8">
          <h2 id="conclusion" className="text-3xl font-bold mb-6 text-white">Conclusion</h2>

          <div className="space-y-4 text-slate-300">
            <p className="text-lg">
              Can skills replace n8n? The answer is nuanced: <strong className="text-white">no, not entirely, but they represent a powerful complementary paradigm</strong>.
            </p>

            <div className="grid md:grid-cols-2 gap-6 my-8">
              <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                <h3 className="text-xl font-bold mb-3 text-blue-400">When to Use Skills</h3>
                <ul className="space-y-2 text-slate-300">
                  <li>• Code generation and modification</li>
                  <li>• Developer tooling automation</li>
                  <li>• Complex refactoring tasks</li>
                  <li>• Natural language task specification</li>
                  <li>• Privacy-sensitive environments</li>
                  <li>• One-off or ad-hoc automation</li>
                </ul>
              </div>

              <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
                <h3 className="text-xl font-bold mb-3 text-purple-400">When to Use n8n</h3>
                <ul className="space-y-2 text-slate-300">
                  <li>• Multi-SaaS application integration</li>
                  <li>• Scheduled business processes</li>
                  <li>• Team collaboration on workflows</li>
                  <li>• Enterprise compliance requirements</li>
                  <li>• Visual workflow documentation</li>
                  <li>• Production-grade orchestration</li>
                </ul>
              </div>
            </div>

            <p className="text-lg">
              The future of automation likely lies in convergence: workflow engines incorporating AI intelligence, and skill systems gaining orchestration capabilities. Organizations should evaluate both paradigms based on their specific needs, team composition, and technical requirements.
            </p>

            <div className="mt-8 p-6 bg-slate-800/50 rounded-xl border border-slate-700">
              <h3 className="text-lg font-bold mb-3 text-white">Key Takeaway</h3>
              <p className="text-slate-300">
                Skills and n8n represent different points on the automation spectrum. Skills excel at <strong className="text-blue-400">intelligent, context-aware code operations</strong>, while n8n dominates in <strong className="text-purple-400">structured, business-process orchestration</strong>. Rather than replacement, the future is integration—combining the flexibility of AI-powered skills with the reliability of workflow engines.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-8 md:p-12">
          <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-slate-100">References</h2>
          <ul className="space-y-3 text-slate-700 dark:text-slate-300">
            <li className="flex gap-2">
              <span className="text-slate-400">[1]</span>
              <span>OpenCode. (2026). <em>The open source AI coding agent</em>. Retrieved from https://opencode.ai</span>
            </li>
            <li className="flex gap-2">
              <span className="text-slate-400">[2]</span>
              <span>n8n. (2026). <em>AI Workflow Automation Platform</em>. Retrieved from https://n8n.io</span>
            </li>
            <li className="flex gap-2">
              <span className="text-slate-400">[3]</span>
              <span>Spring Boot. (2026). <em>Spring Boot 3.0 Migration Guide</em>. Retrieved from https://github.com/spring-projects/spring-boot/wiki</span>
            </li>
            <li className="flex gap-2">
              <span className="text-slate-400">[4]</span>
              <span>Jakarta EE. (2026). <em>Jakarta EE 9+ Specifications</em>. Retrieved from https://jakarta.ee</span>
            </li>
          </ul>
        </div>

        <div className="mt-12 text-center">
          <p className="text-slate-500 dark:text-slate-400">
            Published on January 11, 2026 | Built with Next.js and Tailwind CSS
          </p>
          <div className="mt-4 flex justify-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
            >
              GitHub Repository
            </a>
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 mt-16 py-8 bg-white/50 dark:bg-slate-950/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 text-center text-slate-600 dark:text-slate-400">
          <p>© 2026 Skills vs n8n Research. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
