import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requireApiKey } from '@/lib/auth/middleware';
import { serverError, unauthorized } from '@/lib/api/respond';
import { handleRequestEmailMessageReprocessing } from '@/lib/commands/account-commands';
import { getLogger } from '@/lib/logger';

const log = getLogger('api/commands/reprocess-email-message');

const Schema = z.object({
  tenantId: z.string().uuid(),
  messageId: z.string().min(1).max(500)
});

// Operator command (API key): send a forwarded email that tracked nothing
// back through the processor, e.g. after the link extraction has learned a
// new kind of email. 409 when the email already produced trackers.
export async function POST(request: NextRequest) {
  try {
    const auth = requireApiKey(request);
    if (!auth.authenticated) {
      return unauthorized(auth);
    }

    const validation = Schema.safeParse(await request.json());
    if (!validation.success) {
      return NextResponse.json({ error: 'Invalid input', details: validation.error.issues }, { status: 400 });
    }

    const { tenantId, messageId } = validation.data;
    let requested: boolean;
    try {
      requested = handleRequestEmailMessageReprocessing(tenantId, { messageId });
    } catch (error: any) {
      const message = String(error?.message || error);
      if (message.includes('Unknown')) {
        return NextResponse.json({ error: message }, { status: 404 });
      }
      if (message.includes('already produced trackers')) {
        return NextResponse.json({ error: message }, { status: 409 });
      }
      throw error;
    }

    log.info(`Email message ${messageId} queued for reprocessing (tenant ${tenantId})${requested ? '' : ' - it was already waiting'}`);
    return NextResponse.json({ success: true, requested }, { status: 201 });
  } catch (error: any) {
    log.error('Reprocess email message error:', error);
    return serverError(error);
  }
}
