/**
 * Real-Time Cross-Device Synchronization & Database Service
 * 
 * Ensures questionnaire answers submitted by Dhanushka on any device
 * are instantly saved to the permanent Cloud Database and viewable in real-time
 * by Prudhvi on any device anywhere in the world.
 */

export interface ResponsePayload {
  id: string;
  name: string;
  date: string;
  time: string;
  browser?: string;
  device?: string;
  location?: string;
  q1?: string; // Relationship
  q2?: string; // Movie name
  q3?: string; // Funniest joke / memory
  q4?: string; // Song to sing
  q5?: string; // Unsaid feeling
  q6?: string; // What kind of person am I
  promiseAccepted?: boolean;
  signature?: string;
  timestamp: number;
}

const LOCAL_STORAGE_KEY = 'dhanushka_responses';
// Permanent Cloud REST Database Document (Dedicated for Dhanushka & Prudhvi)
const CLOUD_DB_URL = 'https://api.restful-api.dev/objects/ff8081819f7e10ae019fc1b10b306104';
// Real-time instant push notification topic
export const NTFY_TOPIC_URL = 'https://ntfy.sh/dhanushka-answers-for-prudhvi';

/**
 * Saves a new response across all real-time channels:
 * 1. Local device storage
 * 2. Permanent Cloud Database (accessible from all devices worldwide)
 * 3. Direct Email Forwarding to pardhupavan457@gmail.com
 * 4. Instant Push Alert Channel (ntfy.sh)
 * 5. Backend Server API (/api/send-email)
 */
export async function saveRealtimeResponse(payload: ResponsePayload): Promise<{ success: boolean; channels: string[] }> {
  const successChannels: string[] = [];

  // 1. Local Storage (Instant Offline Cache)
  try {
    const existingStr = localStorage.getItem(LOCAL_STORAGE_KEY) || '[]';
    const list: ResponsePayload[] = JSON.parse(existingStr);
    const updated = [payload, ...list.filter((item) => item.id !== payload.id)];
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    successChannels.push('local');
  } catch (err) {
    console.warn('[Sync] Local storage write error', err);
  }

  // 2. Permanent Cloud Database (Cross-device real-time sync)
  try {
    let cloudList: ResponsePayload[] = [];
    try {
      const res = await fetch(`${CLOUD_DB_URL}?t=${Date.now()}`);
      if (res.ok) {
        const json = await res.json();
        if (json && json.data && Array.isArray(json.data.responses)) {
          cloudList = json.data.responses;
        }
      }
    } catch {
      // ignore fetch error
    }

    const merged = [payload, ...cloudList.filter((item) => item.id !== payload.id)];
    const saveRes = await fetch(CLOUD_DB_URL, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'dhanushka_friendship_responses_db',
        data: { responses: merged },
      }),
    });

    if (saveRes.ok) {
      successChannels.push('cloud-database');
    }
  } catch (err) {
    console.warn('[Sync] Cloud Database write error', err);
  }

  // 3. Direct Email Forwarding to pardhupavan457@gmail.com
  try {
    const emailRes = await fetch('https://formsubmit.co/ajax/pardhupavan457@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: `💙 Friendship Day Answers from ${payload.name || 'Dhanushka'}!`,
        _template: 'table',
        _captcha: 'false',
        Recipient: payload.name || 'Dhanushka',
        'Submission Time': `${payload.date} at ${payload.time}`,
        'Device & Platform': `${payload.device || 'Unknown'} (${payload.browser || 'Unknown'})`,
        'Q1. Relationship Tag': payload.q1 || 'N/A',
        'Q2. Movie Describing Friendship': payload.q2 || 'N/A',
        'Q3. Funniest Chat Moment / Joke': payload.q3 || 'N/A',
        'Q4. Song to Sing': payload.q4 || 'N/A',
        'Q5. Unsaid Feeling': payload.q5 || 'N/A',
        'Q6. What Kind of Person Am I': payload.q6 || 'N/A',
        'Promise Accepted': payload.promiseAccepted ? 'YES ❤️' : 'NO',
        'Digital Signature': payload.signature || 'Dhanushka',
      }),
    });
    if (emailRes.ok) {
      successChannels.push('direct-email');
    }
  } catch (err) {
    console.warn('[Sync] Direct email dispatch error', err);
  }

  // 4. Instant Push Alert Channel (ntfy.sh)
  try {
    const messageBody = [
      `💙 Dhanushka just submitted her answers!`,
      ``,
      `Q1 (Relationship): ${payload.q1 || 'N/A'}`,
      `Q2 (Movie): ${payload.q2 || 'N/A'}`,
      `Q3 (Funniest Moment): ${payload.q3 || 'N/A'}`,
      `Q4 (Song): ${payload.q4 || 'N/A'}`,
      `Q5 (Unsaid Feeling): ${payload.q5 || 'N/A'}`,
      `Q6 (Who am I): ${payload.q6 || 'N/A'}`,
      ``,
      `Time: ${payload.date} at ${payload.time}`,
      `Device: ${payload.device || 'Mobile/Browser'}`,
    ].join('\n');

    await fetch(NTFY_TOPIC_URL, {
      method: 'POST',
      headers: {
        Title: '💙 Dhanushka Answered Your Questionnaire!',
        Priority: 'urgent',
        Tags: 'heart,tada,sparkles',
      },
      body: messageBody,
    });
    successChannels.push('push-alert');
  } catch (err) {
    console.warn('[Sync] Push alert send error', err);
  }

  // 5. Backend Server API
  try {
    const serverRes = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (serverRes.ok) {
      successChannels.push('server-api');
    }
  } catch (err) {
    console.warn('[Sync] Backend server API unreachable (normal on static host)');
  }

  return {
    success: successChannels.length > 0,
    channels: successChannels,
  };
}

/**
 * Fetches all responses in real-time from Cloud Database, Backend Server, and Local Storage.
 * Deduplicates and returns them sorted with the latest on top.
 */
export async function fetchRealtimeResponses(): Promise<{ responses: ResponsePayload[]; source: string }> {
  const map = new Map<string, ResponsePayload>();
  let source = 'local';

  // 1. Fetch from Permanent Cloud Database
  try {
    const res = await fetch(`${CLOUD_DB_URL}?t=${Date.now()}`, {
      headers: { 'Cache-Control': 'no-cache' },
    });
    if (res.ok) {
      const json = await res.json();
      if (json && json.data && Array.isArray(json.data.responses)) {
        json.data.responses.forEach((item: ResponsePayload) => {
          if (item && item.id) map.set(item.id, item);
        });
        source = 'cloud-database';
      }
    }
  } catch (err) {
    console.warn('[Sync] Cloud Database read failed', err);
  }

  // 2. Fetch from Backend Server API
  try {
    const res = await fetch(`/api/responses?t=${Date.now()}`);
    if (res.ok) {
      const serverData = await res.json();
      if (serverData && Array.isArray(serverData.responses)) {
        serverData.responses.forEach((item: ResponsePayload) => {
          if (item && item.id) map.set(item.id, item);
        });
        source = 'cloud-server';
      }
    }
  } catch (err) {
    // server unreachable
  }

  // 3. Merge with local storage
  try {
    const localStr = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (localStr) {
      const localData: ResponsePayload[] = JSON.parse(localStr);
      if (Array.isArray(localData)) {
        localData.forEach((item) => {
          if (item && item.id && !map.has(item.id)) {
            map.set(item.id, item);
          }
        });
      }
    }
  } catch (err) {
    console.warn('[Sync] Local storage read error', err);
  }

  const list = Array.from(map.values());
  list.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

  // Sync back to local storage for offline caching
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(list));
  } catch {}

  return {
    responses: list,
    source,
  };
}

/**
 * Clears responses across Cloud Database, Server, and Local Storage.
 */
export async function clearRealtimeResponses(): Promise<void> {
  // Clear local storage
  try {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  } catch {}

  // Clear Cloud Database
  try {
    await fetch(CLOUD_DB_URL, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'dhanushka_friendship_responses_db',
        data: { responses: [] },
      }),
    });
  } catch {}

  // Clear Server
  try {
    await fetch('/api/responses/clear', { method: 'POST' });
  } catch {}
}
