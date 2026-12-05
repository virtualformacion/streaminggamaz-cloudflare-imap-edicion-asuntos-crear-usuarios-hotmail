import {jsonResponse} from '../../lib/encoding.js';
import {loadRules} from '../../lib/subjects-store.js';

function matchingToken(expected,received) {
  if (!/^[a-f0-9]{64}$/.test(expected||'') || !received) return false;
  let difference = 0;
  for (let i = 0; i < 64; i++) difference |= expected.charCodeAt(i)^received.charCodeAt(i);
  return difference===0;
}

export async function onRequest({request,env}) {
  if (request.method !== 'GET') return jsonResponse({error:'Usa GET'},405);
  const expected = env.GAMAZ_SUBJECTS_TOKEN;
  const received = request.headers.get('Authorization')?.match(/^Bearer ([a-f0-9]{64})$/)?.[1];
  if (!matchingToken(expected,received)) {
    return jsonResponse({error:'Sin autorización'},403);
  }
  try {
    const {subjects,linkSubjects} = await loadRules(env);
    return jsonResponse({subjects:[...new Set([...subjects,...linkSubjects])]});
  } catch {
    return jsonResponse({error:'No se pudo leer el listado de asuntos'},502);
  }
}
