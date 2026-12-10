
const fs = require("node:fs");
const path = require("node:path");

const secretsDir = path.resolve(
    __dirname,
    "../../secrets/app"
);

const roleId = fs.readFileSync(
    path.join(secretsDir, "role-id"),
    "utf8"
).trim();

const secretId = fs.readFileSync(
    path.join(secretsDir, "secret-id"),
    "utf8"
).trim();

async function getMongoSecrets() {
    // Step 1: AppRole Login
    const loginResponse = await fetch(
        "https://vault.ceir.gov.local/v1/auth/approle/login",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                role_id: roleId,
                secret_id: secretId
            })
        }
    );

    if (!loginResponse.ok) {
        throw new Error(
            `OpenBao Login Failed: ${loginResponse.status}`
        );
    }

    const loginData = await loginResponse.json();
    const token = loginData.auth?.client_token;

    if (!token) {
        throw new Error("OpenBao token not returned");
    }

    // Step 2: Read NEWS_MEDIA MongoDB credentials
    const response = await fetch(
        "https://vault.ceir.gov.local/v1/secret/data/SANDBOX/NEWS_MEDIA/database",
        {
            headers: {
                "X-Vault-Token": token
            }
        }
    );

    if (!response.ok) {
        throw new Error(
            `OpenBao Secret Read Failed: ${response.status}`
        );
    }

    const data = await response.json();

    return data.data.data;
}

module.exports = { getMongoSecrets };
