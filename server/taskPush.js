const crypto = require('node:crypto');

// Payload-free Web Push keeps private task details off the lock screen.
function allowedEndpoint(endpoint) {
  if (typeof endpoint !== 'string' || endpoint.length > 2048) return false;
  try {
    const url = new URL(endpoint);
    return url.protocol === 'https:' && !url.port && !url.username && !url.password &&
      ['fcm.googleapis.com', 'updates.push.services.mozilla.com', 'web.push.apple.com'].includes(url.hostname);
  } catch { return false; }
}

function taskPush(secret, subject) {
  // Stable, domain-separated P-256 VAPID key across deployments.
  const pair = crypto.createECDH('prime256v1');
  pair.setPrivateKey(crypto.createHmac('sha256', secret).update('medvale/task-push/v1').digest());
  const point = pair.getPublicKey();
  const publicKey = point.toString('base64url');
  const key = crypto.createPrivateKey({ format: 'jwk', key: {
    kty: 'EC', crv: 'P-256', d: pair.getPrivateKey().toString('base64url'),
    x: point.subarray(1, 33).toString('base64url'), y: point.subarray(33).toString('base64url'),
  } });
  const encode = value => Buffer.from(JSON.stringify(value)).toString('base64url');
  async function send(endpoint) {
    if (!allowedEndpoint(endpoint)) throw new Error('Unsupported push service');
    const claims = { aud: new URL(endpoint).origin, sub: subject, exp: Math.floor(Date.now()/1000) + 3600 };
    const data = encode({ typ: 'JWT', alg: 'ES256' }) + '.' + encode(claims);
    const sig = crypto.sign('sha256', Buffer.from(data), { key, dsaEncoding: 'ieee-p1363' });
    const response = await fetch(endpoint, {
      method: 'POST', redirect: 'error', signal: AbortSignal.timeout(8000),
      headers: { TTL: '1800', Urgency: 'high', Topic: 'everyday-tasks',
        Authorization: 'vapid t=' + data + '.' + sig.toString('base64url') + ', k=' + publicKey },
    });
    if ([404, 410].includes(response.status)) return false;
    if (!response.ok) throw new Error('Push rejected');
    return true;
  }
  return { publicKey, send };
}

module.exports = { taskPush, allowedEndpoint };
