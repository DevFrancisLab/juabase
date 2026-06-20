// Simple keyword-based AI response generator for demo purposes.
// Returns enterprise-style answers based on keywords in `message`.
export function generateAIResponse(message) {
  const text = (message || '').toLowerCase()

  if (text.includes('workflow')) {
    return (
      'Our workflow follows structured stages from discovery and onboarding to execution and review. Teams create scoped work items in the tracker, link requirements to Google Docs, assign owners, follow CI-backed engineering flows, and document decisions in a central knowledge base. Use weekly checkpoints and quarterly reviews to keep priorities aligned.'
    )
  }

  if (text.includes('operations')) {
    return (
      'Operations are managed through Slack for real-time coordination, Google Workspace for documentation, and predefined runbooks for repeatable processes. Key practices include documented incident response playbooks, vendor onboarding checklists, shared dashboards for SLA tracking, and monthly retros to iterate on operational KPIs.'
    )
  }

  if (text.includes('clients')) {
    return (
      'Client communication is handled via structured channels: discovery notes and SOWs in Google Docs, meeting summaries in shared folders, action items tracked in the ticketing system, and regular business reviews. Maintain a single client folder and standardize handoff notes so anyone can pick up context.'
    )
  }

  if (text.includes('engineering')) {
    return (
      'Engineering workflows center on feature branches in GitLab, CI pipelines that gate merges, and mandatory PR reviews with automated tests. Releases follow staged rollouts and post-release checks. For bugs: reproduce, triage severity, author a minimal failing test, and assign an owner with SLAs for resolution.'
    )
  }

  // default enterprise-style guidance
  return (
    'I can surface relevant internal knowledge: summarize documents, extract next steps, or surface source references. Try asking about "workflow", "operations", "clients", or "engineering" for targeted guidance and templates.'
  )
}

export default generateAIResponse
