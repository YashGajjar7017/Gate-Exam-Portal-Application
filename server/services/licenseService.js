import fs from "node:fs/promises";
import path from "node:path";
import { LicenseState } from "../models/schemas.js";
import { persistUserProgress, ROOT_DIR } from "../db.js";

function maskSecret(val) {
  const s = String(val || "").trim();
  if (!s) return "";
  if (s.length <= 6) return "******";
  return `${s.slice(0, 4)}••••${s.slice(-4)}`;
}

function getEnvKeys() {
  return {
    serverUrl: (
      process.env.LICENSE_SERVER_URL ||
      "https://license-server-8k98-git-main-quantum-physics-065s-projects.vercel.app"
    ).replace(/\/+$/, ""),
    loginUrl:
      process.env.LICENSE_LOGIN_URL ||
      "https://license-server-8k98-git-main-quantum-physics-065s-projects.vercel.app/login",
    tokenKey: (process.env.TOKEN_KEY || "").trim(),
    licenseKey: (process.env.LIENCE_Key || process.env.LICENSE_KEY || "").trim(),
    authKey: (process.env.AUTH_Key || process.env.AUTH_KEY || "").trim(),
    vercelKey: (process.env.VERCEL_KEY || "").trim(),
  };
}

async function updateEnvFile(updates) {
  const envPath = path.join(ROOT_DIR, ".env");
  let raw = "";
  try {
    raw = await fs.readFile(envPath, "utf-8");
  } catch {
    raw = "";
  }
  const lines = raw.split(/\r?\n/);
  for (const [k, v] of Object.entries(updates)) {
    if (v === undefined || v === null) continue;
    const cleanVal = String(v).replace(/"/g, "");
    process.env[k] = cleanVal;
    const idx = lines.findIndex((ln) => new RegExp(`^\\s*${k}\\s*=`).test(ln));
    if (idx !== -1) {
      lines[idx] = `${k}="${cleanVal}"`;
    } else {
      lines.push(`${k}="${cleanVal}"`);
    }
  }
  await fs.writeFile(envPath, lines.join("\n"), "utf-8");
}

export async function getLicenseStatus() {
  const env = getEnvKeys();
  let state = await LicenseState.findOne({ profileId: "default" }).lean();
  if (!state) {
    state = await LicenseState.create({
      profileId: "default",
      serverUrl: env.serverUrl,
      licenseKeyMasked: maskSecret(env.licenseKey),
      verified: false,
      statusText: env.licenseKey ? "Pending Verification" : "Keys Not Configured in .env",
      credits: 0,
      plan: "Unverified",
    });
  }
  return {
    ...state,
    serverUrl: env.serverUrl,
    loginUrl: env.loginUrl,
    configuredKeys: {
      hasLicenseKey: Boolean(env.licenseKey),
      hasAuthKey: Boolean(env.authKey),
      hasTokenKey: Boolean(env.tokenKey),
      hasVercelKey: Boolean(env.vercelKey),
      licenseKeyMasked: maskSecret(env.licenseKey),
      authKeyMasked: maskSecret(env.authKey),
      tokenKeyMasked: maskSecret(env.tokenKey),
      vercelKeyMasked: maskSecret(env.vercelKey),
    },
  };
}

export async function verifyLicenseWithServer({
  licenseKey,
  authKey,
  tokenKey,
  vercelKey,
  saveToEnv = true,
} = {}) {
  const env = getEnvKeys();
  const effLicense = (licenseKey ?? env.licenseKey).trim();
  const effAuth = (authKey ?? env.authKey).trim();
  const effToken = (tokenKey ?? env.tokenKey).trim();
  const effVercel = (vercelKey ?? env.vercelKey).trim();

  if (saveToEnv && (licenseKey || authKey || tokenKey || vercelKey)) {
    await updateEnvFile({
      ...(licenseKey !== undefined ? { LIENCE_Key: effLicense } : {}),
      ...(authKey !== undefined ? { AUTH_Key: effAuth } : {}),
      ...(tokenKey !== undefined ? { TOKEN_KEY: effToken } : {}),
      ...(vercelKey !== undefined ? { VERCEL_KEY: effVercel } : {}),
    });
  }

  if (!effLicense && !effAuth && !effToken) {
    const saved = await LicenseState.findOneAndUpdate(
      { profileId: "default" },
      {
        serverUrl: env.serverUrl,
        verified: false,
        statusText: "Missing License / Auth Keys in .env",
        lastVerifiedAt: new Date(),
      },
      { upsert: true, new: true }
    ).lean();
    await persistUserProgress();
    return {
      ok: false,
      message: "Enter your LIENCE_Key, AUTH_Key, TOKEN_KEY, and VERCEL_KEY in .env or below to verify.",
      state: saved,
    };
  }

  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  if (effVercel) headers["x-vercel-protection-bypass"] = effVercel;
  if (effToken) headers["Authorization"] = `Bearer ${effToken}`;
  if (effLicense) headers["x-license-key"] = effLicense;
  if (effAuth) headers["x-auth-key"] = effAuth;

  const candidatePaths = [
    "/api/license/verify",
    "/api/verify",
    "/api/auth/verify",
    "/api/login",
    "/api/credits",
  ];

  let lastStatus = 0;
  let lastData = null;
  let vercelBlocked = false;

  for (const p of candidatePaths) {
    const url = `${env.serverUrl}${p}`;
    try {
      const resp = await fetch(url, {
        method: p === "/api/credits" ? "GET" : "POST",
        headers,
        body:
          p === "/api/credits"
            ? undefined
            : JSON.stringify({
                licenseKey: effLicense,
                LIENCE_Key: effLicense,
                authKey: effAuth,
                AUTH_Key: effAuth,
                tokenKey: effToken,
                TOKEN_KEY: effToken,
                key: effLicense,
              }),
        redirect: "manual",
      });
      lastStatus = resp.status;
      const text = await resp.text();
      let parsed = null;
      try {
        parsed = JSON.parse(text);
      } catch {
        parsed = { raw: text.slice(0, 300) };
      }
      lastData = parsed;

      if (resp.status === 401 && parsed?.protection?.vercel_auth_callback) {
        vercelBlocked = true;
        break;
      }

      if (resp.ok && (parsed?.valid === true || parsed?.verified === true || parsed?.ok === true || parsed?.credits !== undefined || parsed?.credit !== undefined || parsed?.balance !== undefined)) {
        const credits = Number(
          parsed.credits ??
            parsed.credit ??
            parsed.creditBalance ??
            parsed.remainingCredits ??
            parsed.balance ??
            parsed.data?.credits ??
            0
        );
        const plan = parsed.plan || parsed.tier || parsed.subscription || "Active License";
        const saved = await LicenseState.findOneAndUpdate(
          { profileId: "default" },
          {
            serverUrl: env.serverUrl,
            licenseKeyMasked: maskSecret(effLicense),
            verified: true,
            statusText: "Verified Active",
            credits: Number.isNaN(credits) ? 0 : credits,
            plan,
            lastVerifiedAt: new Date(),
            lastResponse: parsed,
          },
          { upsert: true, new: true }
        ).lean();
        await persistUserProgress();
        return {
          ok: true,
          message: `License verified directly with server! Credits synced: ${saved.credits}`,
          state: saved,
        };
      }
    } catch (err) {
      lastData = { error: err.message };
    }
  }

  const failMsg = vercelBlocked
    ? "Vercel Deployment Protection returned 401. Set your VERCEL_KEY (Protection Bypass secret) along with LIENCE_Key & AUTH_Key."
    : `License server responded HTTP ${lastStatus || "ERR"} (${lastData?.message || lastData?.error || "Check license endpoint / keys"}).`;

  const saved = await LicenseState.findOneAndUpdate(
    { profileId: "default" },
    {
      serverUrl: env.serverUrl,
      licenseKeyMasked: maskSecret(effLicense),
      verified: false,
      statusText: vercelBlocked ? "Vercel Auth Protection (Need VERCEL_KEY)" : `Verification Failed (${lastStatus || "Network"})`,
      lastVerifiedAt: new Date(),
      lastResponse: lastData,
    },
    { upsert: true, new: true }
  ).lean();
  await persistUserProgress();
  return { ok: false, message: failMsg, state: saved };
}
