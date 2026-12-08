#!/usr/bin/env bash
# Idempotent Cloudflare setup, safe to run on every deploy:
#   1. create the Pages project if it doesn't exist
#   2. attach the custom domain to the project
#   3. point the domain's DNS record (CNAME) at <project>.pages.dev
#
# Needs: CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID
# Optional: PROJECT_NAME (default llm-explainer), CUSTOM_DOMAIN (default llm-explainer.wassim.dev)
set -euo pipefail

PROJECT_NAME="${PROJECT_NAME:-llm-explainer}"
CUSTOM_DOMAIN="${CUSTOM_DOMAIN:-llm-explainer.wassim.dev}"
ZONE_NAME="${ZONE_NAME:-${CUSTOM_DOMAIN#*.}}"
API="https://api.cloudflare.com/client/v4"
AUTH=(-H "Authorization: Bearer ${CLOUDFLARE_API_TOKEN}" -H "Content-Type: application/json")

cf() { curl -sS "${AUTH[@]}" "$@"; }
ok() { jq -e '.success' >/dev/null; }

echo "› Pages project: ${PROJECT_NAME}"
if cf "${API}/accounts/${CLOUDFLARE_ACCOUNT_ID}/pages/projects/${PROJECT_NAME}" | ok; then
  echo "  exists"
else
  cf -X POST "${API}/accounts/${CLOUDFLARE_ACCOUNT_ID}/pages/projects" \
    --data "{\"name\":\"${PROJECT_NAME}\",\"production_branch\":\"main\"}" | ok
  echo "  created"
fi

echo "› Custom domain: ${CUSTOM_DOMAIN}"
if cf "${API}/accounts/${CLOUDFLARE_ACCOUNT_ID}/pages/projects/${PROJECT_NAME}/domains/${CUSTOM_DOMAIN}" | ok; then
  echo "  already attached"
else
  cf -X POST "${API}/accounts/${CLOUDFLARE_ACCOUNT_ID}/pages/projects/${PROJECT_NAME}/domains" \
    --data "{\"name\":\"${CUSTOM_DOMAIN}\"}" | ok
  echo "  attached"
fi

echo "› DNS record in zone ${ZONE_NAME}"
ZONE_ID=$(cf "${API}/zones?name=${ZONE_NAME}" | jq -r '.result[0].id // empty')
if [[ -z "${ZONE_ID}" ]]; then
  echo "  zone ${ZONE_NAME} not found for this token" >&2
  exit 1
fi
TARGET="${PROJECT_NAME}.pages.dev"
RECORD=$(cf "${API}/zones/${ZONE_ID}/dns_records?type=CNAME&name=${CUSTOM_DOMAIN}")
RECORD_ID=$(jq -r '.result[0].id // empty' <<<"${RECORD}")
BODY="{\"type\":\"CNAME\",\"name\":\"${CUSTOM_DOMAIN}\",\"content\":\"${TARGET}\",\"proxied\":true,\"comment\":\"Cloudflare Pages: ${PROJECT_NAME}\"}"
if [[ -z "${RECORD_ID}" ]]; then
  cf -X POST "${API}/zones/${ZONE_ID}/dns_records" --data "${BODY}" | ok
  echo "  CNAME ${CUSTOM_DOMAIN} → ${TARGET} created"
elif [[ "$(jq -r '.result[0].content' <<<"${RECORD}")" != "${TARGET}" ]]; then
  cf -X PUT "${API}/zones/${ZONE_ID}/dns_records/${RECORD_ID}" --data "${BODY}" | ok
  echo "  CNAME updated → ${TARGET}"
else
  echo "  CNAME already points to ${TARGET}"
fi
