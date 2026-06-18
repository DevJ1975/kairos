import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { format } from 'date-fns';
import { Timestamp } from 'firebase/firestore';
import { Production } from '../types/production';
import { Deliverable, STAGE_LABELS, DELIVERABLE_TYPE_LABELS } from '../types/deliverable';

function fmtDate(ts?: Timestamp): string {
  if (!ts) return '—';
  try {
    return format(ts.toDate(), 'MMM d, yyyy');
  } catch {
    return '—';
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Build the delivery-summary HTML for a production. Kept as a pure function so
 * it can be unit-tested independently of the print pipeline.
 */
export function buildDeliverySummaryHtml(
  production: Production,
  deliverables: Deliverable[],
): string {
  const rows = deliverables
    .map(
      (d) => `
        <tr>
          <td>${escapeHtml(d.title)}</td>
          <td>${DELIVERABLE_TYPE_LABELS[d.type]}</td>
          <td>${STAGE_LABELS[d.stage]}</td>
          <td>${escapeHtml(d.language)}</td>
          <td>${fmtDate(d.deliveredAt)}</td>
        </tr>`,
    )
    .join('');

  const delivered = deliverables.filter((d) => d.stage === 'delivered').length;

  return `<!DOCTYPE html>
  <html>
    <head>
      <meta charset="utf-8" />
      <style>
        body { font-family: -apple-system, Helvetica, Arial, sans-serif; color: #111; padding: 32px; }
        h1 { font-size: 24px; margin: 0 0 4px; }
        .sub { color: #666; margin: 0 0 24px; }
        .meta { margin: 0 0 24px; font-size: 13px; color: #333; }
        .meta strong { display: inline-block; width: 120px; color: #666; font-weight: 600; }
        table { width: 100%; border-collapse: collapse; font-size: 12px; }
        th { text-align: left; background: #F5F5F5; padding: 8px; border-bottom: 2px solid #E0E0E0; }
        td { padding: 8px; border-bottom: 1px solid #EEE; }
        .footer { margin-top: 32px; font-size: 11px; color: #999; }
      </style>
    </head>
    <body>
      <h1>${escapeHtml(production.title)}</h1>
      <p class="sub">Delivery Summary · ${escapeHtml(production.client)}</p>
      <div class="meta">
        <div><strong>Status</strong> ${escapeHtml(production.status)}</div>
        <div><strong>Deliverables</strong> ${delivered} of ${deliverables.length} delivered</div>
        <div><strong>Generated</strong> ${format(new Date(), 'MMM d, yyyy')}</div>
      </div>
      <table>
        <thead>
          <tr><th>Title</th><th>Type</th><th>Stage</th><th>Language</th><th>Delivered</th></tr>
        </thead>
        <tbody>${rows || '<tr><td colspan="5">No deliverables yet.</td></tr>'}</tbody>
      </table>
      <p class="footer">Kairos · Trainovate Technologies LLC</p>
    </body>
  </html>`;
}

/**
 * Render the delivery summary to a PDF and open the share sheet. Returns the
 * local file URI of the generated PDF.
 */
export async function exportDeliverySummary(
  production: Production,
  deliverables: Deliverable[],
): Promise<string> {
  const html = buildDeliverySummaryHtml(production, deliverables);
  const { uri } = await Print.printToFileAsync({ html });
  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(uri, {
      mimeType: 'application/pdf',
      dialogTitle: `${production.title} — Delivery Summary`,
      UTI: 'com.adobe.pdf',
    });
  }
  return uri;
}
