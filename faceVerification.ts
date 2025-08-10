// Supabase Edge Function (Deno) - faceVerification.ts
// Deploy this to Supabase Edge Functions. It expects JSON { user_id, verified }
import { serve } from 'https://deno.land/std@0.203.0/http/server.ts';

serve(async (req: Request) => {
  try {
    const body = await req.json();
    const userId = body.user_id;
    const verified = !!body.verified;

    // Call Supabase REST API to update profile (use SERVICE role key in env)
    const SUPABASE_URL = Deno.env.get('SUPABASE_URL');
    const SERVICE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if(!SUPABASE_URL || !SERVICE_KEY) {
      return new Response(JSON.stringify({ error: 'Missing env' }), { status: 500 });
    }

    const res = await fetch(`${SUPABASE_URL}/rest/v1/profiles?user_id=eq.${userId}`, {
      method: 'PATCH',
      headers: {
        'apikey': SERVICE_KEY,
        'Authorization': `Bearer ${SERVICE_KEY}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=representation'
      },
      body: JSON.stringify({ face_verified: verified })
    });

    const data = await res.text();
    return new Response(JSON.stringify({ ok: true, data }), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), { status: 500 });
  }
});
