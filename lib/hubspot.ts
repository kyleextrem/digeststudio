export const HUBSPOT_PORTAL_ID = '442301086';
export const HUBSPOT_UI_DOMAIN = 'app-ap1.hubspot.com';
export const NOTE_TO_CONTACT = 202;

const HUBSPOT_BASE = 'https://api.hubapi.com';
const CONTACTS_URL = `${HUBSPOT_BASE}/crm/v3/objects/contacts`;
const NOTES_URL = `${HUBSPOT_BASE}/crm/v3/objects/notes`;

export type FetchLike = typeof fetch;

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function readString(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function toHtml(value: string): string {
  return escapeHtml(value.trim()).replace(/\n/g, '<br>');
}

export function hubspotContactUrl(contactId: string): string {
  return `https://${HUBSPOT_UI_DOMAIN}/contacts/${HUBSPOT_PORTAL_ID}/record/0-1/${encodeURIComponent(contactId)}`;
}

export function hubspotToken(env: Record<string, string | undefined> = process.env): string {
  const token = env.HUBSPOT_PRIVATE_APP_TOKEN?.trim();
  if (!token) {
    throw new Error('HUBSPOT_PRIVATE_APP_TOKEN is not configured');
  }
  return token;
}

function invalidPropertyNames(errorBody: unknown): string[] {
  const message = isRecord(errorBody) ? readString(errorBody.message) : '';
  const names = new Set<string>();
  const pattern = /"name"\s*:\s*"([^"]+)"/g;
  let match = pattern.exec(message);
  while (match) {
    if (match[1]) names.add(match[1]);
    match = pattern.exec(message);
  }
  return [...names];
}

function contactIdFromConflict(errorBody: unknown): string | null {
  const message = isRecord(errorBody) ? readString(errorBody.message) : '';
  const match = message.match(/Existing ID:\s*(\d+)/i);
  return match?.[1] ?? null;
}

function withoutProperties(
  properties: Record<string, string>,
  invalid: string[],
): Record<string, string> {
  return Object.fromEntries(
    Object.entries(properties).filter(([key]) => !invalid.includes(key)),
  );
}

async function readJson(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return {};
  }
}

async function readText(response: Response): Promise<string> {
  try {
    return await response.text();
  } catch {
    return '';
  }
}

export async function hubspotRequest(
  path: string,
  init: { method: string; body?: unknown },
  token: string,
  fetchImpl: FetchLike,
): Promise<Response> {
  return fetchImpl(`${HUBSPOT_BASE}${path}`, {
    method: init.method,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
  });
}

export async function findContactIdByEmail(
  email: string,
  token: string,
  fetchImpl: FetchLike,
): Promise<string | null> {
  const response = await fetchImpl(
    `${CONTACTS_URL}/${encodeURIComponent(email)}?idProperty=email`,
    {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` },
    },
  );

  if (response.status === 404) return null;
  if (!response.ok) {
    const errorBody = await readText(response);
    throw new Error(`HubSpot contact lookup failed (${response.status}): ${errorBody}`);
  }

  const body = await readJson(response);
  const id = isRecord(body) ? readString(body.id) : '';
  return id || null;
}

export async function upsertContact(
  email: string,
  properties: Record<string, string>,
  token: string,
  fetchImpl: FetchLike,
  logPrefix: string,
): Promise<string> {
  const existingId = await findContactIdByEmail(email, token, fetchImpl);
  if (existingId) {
    await patchContact(existingId, properties, token, fetchImpl, logPrefix);
    return existingId;
  }

  let nextProperties = properties;

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const response = await fetchImpl(CONTACTS_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ properties: nextProperties }),
    });

    if (response.status === 409) {
      const conflictBody = await readJson(response);
      const contactId = contactIdFromConflict(conflictBody);
      if (!contactId) {
        console.error(`${logPrefix} HubSpot conflict without a contact id:`, JSON.stringify(conflictBody));
        throw new Error('HubSpot conflict');
      }
      await patchContact(contactId, nextProperties, token, fetchImpl, logPrefix);
      return contactId;
    }

    if (response.status === 400) {
      const errorBody = await readJson(response);
      const invalid = invalidPropertyNames(errorBody);
      const reduced = withoutProperties(nextProperties, invalid);
      if (invalid.length > 0 && Object.keys(reduced).length < Object.keys(nextProperties).length) {
        nextProperties = reduced;
        continue;
      }
      console.error(`${logPrefix} HubSpot rejected the contact:`, JSON.stringify(errorBody));
      throw new Error('HubSpot contact create failed');
    }

    if (!response.ok) {
      const errorBody = await readText(response);
      console.error(`${logPrefix} HubSpot create failed (${response.status}):`, errorBody);
      throw new Error('HubSpot contact create failed');
    }

    const created = await readJson(response);
    const id = isRecord(created) ? readString(created.id) : '';
    if (!id) throw new Error('HubSpot contact id missing');
    return id;
  }

  throw new Error('HubSpot contact create failed');
}

async function patchContact(
  contactId: string,
  properties: Record<string, string>,
  token: string,
  fetchImpl: FetchLike,
  logPrefix: string,
): Promise<void> {
  let nextProperties = properties;

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const response = await fetchImpl(`${CONTACTS_URL}/${contactId}`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ properties: nextProperties }),
    });

    if (response.ok) return;

    if (response.status === 400) {
      const errorBody = await readJson(response);
      const invalid = invalidPropertyNames(errorBody);
      const reduced = withoutProperties(nextProperties, invalid);
      if (invalid.length > 0 && Object.keys(reduced).length < Object.keys(nextProperties).length) {
        nextProperties = reduced;
        continue;
      }
      console.error(`${logPrefix} HubSpot update rejected:`, JSON.stringify(errorBody));
      throw new Error('HubSpot contact update failed');
    }

    const errorBody = await readText(response);
    console.error(`${logPrefix} HubSpot update failed (${response.status}):`, errorBody);
    throw new Error('HubSpot contact update failed');
  }

  throw new Error('HubSpot contact update failed');
}

export type HubSpotNote = {
  id: string;
  body: string;
};

export async function listContactNotes(
  contactId: string,
  token: string,
  fetchImpl: FetchLike,
): Promise<HubSpotNote[]> {
  const associationResponse = await fetchImpl(
    `${HUBSPOT_BASE}/crm/v4/objects/contacts/${contactId}/associations/notes`,
    {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` },
    },
  );

  if (!associationResponse.ok) {
    const errorBody = await readText(associationResponse);
    throw new Error(`HubSpot note lookup failed (${associationResponse.status}): ${errorBody}`);
  }

  const associationBody = await readJson(associationResponse);
  const results =
    isRecord(associationBody) && Array.isArray(associationBody.results)
      ? associationBody.results
      : [];
  const ids = results.flatMap((item) => {
    if (!isRecord(item)) return [];
    if (typeof item.toObjectId === 'number') return [String(item.toObjectId)];
    if (typeof item.toObjectId === 'string' && item.toObjectId) return [item.toObjectId];
    if (typeof item.id === 'string' && item.id) return [item.id];
    return [];
  });

  const notes: HubSpotNote[] = [];
  for (const id of ids) {
    const noteResponse = await fetchImpl(`${NOTES_URL}/${id}?properties=hs_note_body`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!noteResponse.ok) continue;
    const noteBody = await readJson(noteResponse);
    const properties = isRecord(noteBody) && isRecord(noteBody.properties) ? noteBody.properties : {};
    notes.push({
      id,
      body: readString(properties.hs_note_body),
    });
  }
  return notes;
}

export async function createNote(
  contactId: string,
  html: string,
  token: string,
  fetchImpl: FetchLike,
): Promise<string> {
  const response = await fetchImpl(NOTES_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      properties: {
        hs_timestamp: Date.now().toString(),
        hs_note_body: html,
      },
      associations: [
        {
          to: { id: contactId },
          types: [
            {
              associationCategory: 'HUBSPOT_DEFINED',
              associationTypeId: NOTE_TO_CONTACT,
            },
          ],
        },
      ],
    }),
  });

  if (!response.ok) {
    const errorBody = await readText(response);
    throw new Error(`HubSpot note save failed (${response.status}): ${errorBody}`);
  }

  const created = await readJson(response);
  const id = isRecord(created) ? readString(created.id) : '';
  if (!id) throw new Error('HubSpot note id missing');
  return id;
}

export async function searchNotesByToken(
  tokenValue: string,
  token: string,
  fetchImpl: FetchLike,
): Promise<HubSpotNote[]> {
  const notes: HubSpotNote[] = [];
  let after: string | undefined;

  for (let page = 0; page < 10; page += 1) {
    const response = await fetchImpl(`${NOTES_URL}/search`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        filterGroups: [
          {
            filters: [
              {
                propertyName: 'hs_note_body',
                operator: 'CONTAINS_TOKEN',
                value: tokenValue,
              },
            ],
          },
        ],
        properties: ['hs_note_body'],
        limit: 100,
        ...(after ? { after } : {}),
      }),
    });

    if (!response.ok) {
      const errorBody = await readText(response);
      throw new Error(`HubSpot note search failed (${response.status}): ${errorBody}`);
    }

    const body = await readJson(response);
    const results = isRecord(body) && Array.isArray(body.results) ? body.results : [];
    for (const item of results) {
      if (!isRecord(item)) continue;
      const id = readString(item.id);
      const properties = isRecord(item.properties) ? item.properties : {};
      if (!id) continue;
      notes.push({ id, body: readString(properties.hs_note_body) });
    }

    const paging = isRecord(body) && isRecord(body.paging) ? body.paging : null;
    const next = paging && isRecord(paging.next) ? readString(paging.next.after) : '';
    if (!next) break;
    after = next;
  }

  return notes;
}

export async function patchNoteBody(
  noteId: string,
  html: string,
  token: string,
  fetchImpl: FetchLike,
): Promise<void> {
  const response = await fetchImpl(`${NOTES_URL}/${noteId}`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      properties: { hs_note_body: html },
    }),
  });

  if (!response.ok) {
    const errorBody = await readText(response);
    throw new Error(`HubSpot note update failed (${response.status}): ${errorBody}`);
  }
}
