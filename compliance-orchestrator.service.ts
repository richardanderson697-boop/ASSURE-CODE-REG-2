// Content from the compliance orchestrator read above with proper exports
import Anthropic from '@anthropic-ai/sdk';
import { v4 as uuidv4 } from 'uuid';
import { retrieveRegulations } from './vector-store.service';
import { generateDraft } from './draft-engine.service';
import { scanDraft, requiresHumanReview } from './scanner.service';
import {
  SpecificationRequest,
  ComplianceReport,
  DraftSpecification,
  ScanResult,
  RetrievedRegulation,
} from '../types';

const CLAUDE_MODEL = 'claude-sonnet-4-20250514';

let _client: Anthropic | null = null;

function getClient(): Anthropic {
  if (!_client) {
    if (!process.env.ANTHROPIC_API_KEY) {
      throw new Error('ANTHROPIC_API_KEY is not set in environment variables.');
    }
    _client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  }
  return _client;
}

function buildArbitrationPrompt(
  request: SpecificationRequest,
  draft: DraftSpecification,
  scanResult: ScanResult,
  regulations: RetrievedRegulation[]
): string {
  return `You are the Assure Code Compliance Architect — the final authority on whether a technical specification meets regulatory requirements.

<original_request>
Project: ${request.projectIdea}
Jurisdictions: ${request.jurisdictions.join(', ')}
Frameworks: ${request.frameworks.join(', ')}
</original_request>

<scan_result>
Score: ${scanResult.score.toFixed(2)} / 1.00
Status: ${scanResult.status}
Passed: ${scanResult.passed}
Executive Summary: ${scanResult.executiveSummary}

Findings (${scanResult.findings.length}):
${scanResult.findings.map((f, i) =>
  `${i + 1}. [${f.riskLevel.toUpperCase()}] ${f.issue}
   Regulation: ${f.regulation}
   Gap: ${f.gap}
   Remediation: ${f.remediation}`
).join('\\n\\n')}
</scan_result>

<draft_specification>
${JSON.stringify(draft, null, 2)}
</draft_specification>

INSTRUCTIONS:
- If there are HIGH risk findings, you MUST amend the relevant sections of the draft to address them.
- For MEDIUM and LOW findings, address them if the fix is straightforward; otherwise document them as accepted risk.
- The developerPrompt field must explicitly mention every high-risk finding and its remediation so developers cannot miss it.
- Do not change sections that are already compliant.
- Maintain the exact same JSON structure as the draft.

Return the amended specification as a JSON object with the EXACT same structure as the draft, plus one additional field:
"arbitrationNotes": [
  { "finding": "<issue>", "action": "amended|accepted_risk|deferred", "amendment": "<what was changed or why it was accepted>" }
]`;
}

export async function runCompliancePipeline(
  request: SpecificationRequest
): Promise<ComplianceReport> {
  const requestId = uuidv4();
  const client = getClient();

  console.log(`\\n${'='.repeat(60)}`);
  console.log(`[Orchestrator] Starting pipeline | ID: ${requestId}`);
  console.log(`[Orchestrator] Project: "${request.projectIdea.slice(0, 80)}..."`);
  console.log(`[Orchestrator] Frameworks: ${request.frameworks.join(', ')}`);
  console.log(`[Orchestrator] Jurisdictions: ${request.jurisdictions.join(', ')}`);
  console.log(`${'='.repeat(60)}\\n`);

  // Step 1: RAG Retrieval
  console.log('[Orchestrator] Step 1/4: RAG retrieval...');
  const regulations = await retrieveRegulations(
    request.projectIdea,
    request.frameworks,
    request.jurisdictions
  );

  if (regulations.length === 0) {
    throw new Error(
      `[Orchestrator] No regulations found for frameworks=${request.frameworks} / jurisdictions=${request.jurisdictions}.`
    );
  }
  console.log(`[Orchestrator] Retrieved ${regulations.length} regulations.\\n`);

  // Step 2: Draft Generation
  console.log('[Orchestrator] Step 2/4: Generating draft with Gemini...');
  const draft: DraftSpecification = await generateDraft(request, regulations);
  console.log('[Orchestrator] Draft generated.\\n');

  // Step 3: Scan
  console.log('[Orchestrator] Step 3/4: Scanning draft with OpenAI...');
  const scanResult: ScanResult = await scanDraft(draft, regulations);
  console.log(`[Orchestrator] Scan complete. Score: ${scanResult.score.toFixed(2)}\\n`);

  // Step 4: Final Arbitration
  console.log('[Orchestrator] Step 4/4: Claude arbitration...');

  let finalDraft = draft;
  let finalStatus = scanResult.status;

  if (scanResult.findings.length > 0) {
    const arbitrationPrompt = buildArbitrationPrompt(request, draft, scanResult, regulations);

    const response = await client.messages.create({
      model: CLAUDE_MODEL,
      max_tokens: 8192,
      messages: [{ role: 'user', content: arbitrationPrompt }],
    });

    const rawText = response.content[0].type === 'text' ? response.content[0].text : '';

    try {
      const cleaned = rawText.replace(/^```(?:json)?\\n?/, '').replace(/\\n?```$/, '').trim();
      finalDraft = JSON.parse(cleaned);

      const highRiskFindings = scanResult.findings.filter(f => f.riskLevel === 'high');
      const allHighRiskAddressed = (finalDraft as any).arbitrationNotes?.filter(
        (n: any) => n.action === 'amended'
      ).length >= highRiskFindings.length;

      if (allHighRiskAddressed && scanResult.score >= 0.7) {
        finalStatus = 'compliant';
      }
    } catch (err) {
      console.warn('[Orchestrator] Claude arbitration response could not be parsed. Using original draft.');
      finalDraft = draft;
    }
  }

  console.log('[Orchestrator] Arbitration complete.\\n');

  const humanReview = requiresHumanReview(scanResult);

  const report: ComplianceReport = {
    requestId,
    projectIdea: request.projectIdea,
    jurisdictions: request.jurisdictions,
    frameworks: request.frameworks,
    retrievedRegulations: regulations,
    draft: finalDraft,
    scanResult,
    finalStatus,
    requiresHumanReview: humanReview,
    completedAt: new Date().toISOString(),
  };

  console.log(`${'='.repeat(60)}`);
  console.log(`[Orchestrator] Pipeline complete.`);
  console.log(`[Orchestrator] Final Status: ${finalStatus}`);
  console.log(`[Orchestrator] Scan Score: ${scanResult.score.toFixed(2)}`);
  console.log(`[Orchestrator] Human Review Required: ${humanReview}`);
  console.log(`${'='.repeat(60)}\\n`);

  return report;
}

export async function saveReport(report: ComplianceReport): Promise<void> {
  const { createClient } = await import('@supabase/supabase-js');
  const supabase = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const { error } = await supabase.from('compliance_reports').insert({
    request_id: report.requestId,
    project_idea: report.projectIdea,
    jurisdictions: report.jurisdictions,
    frameworks: report.frameworks,
    final_status: report.finalStatus,
    scan_score: report.scanResult.score,
    requires_human_review: report.requiresHumanReview,
    report_json: report,
  });

  if (error) {
    console.error('[Orchestrator] Failed to save report:', error.message);
  } else {
    console.log(`[Orchestrator] Report saved to audit log: ${report.requestId}`);
  }
}
