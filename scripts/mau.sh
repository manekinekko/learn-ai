#!/usr/bin/env bash
# Monthly active users for learn-ai.wassim.dev, from Workers Analytics Engine.
# Needs: CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN (permission: Account · Account Analytics · Read).
# Usage: ./scripts/mau.sh            # MAU per month
#        ./scripts/mau.sh lang       # this month, split by language
#        ./scripts/mau.sh country    # this month, split by country
# Analytics Engine keeps data for 3 months; export older months if you need long-term history.
set -euo pipefail
: "${CLOUDFLARE_ACCOUNT_ID:?set CLOUDFLARE_ACCOUNT_ID}"
: "${CLOUDFLARE_API_TOKEN:?set CLOUDFLARE_API_TOKEN}"

month=$(date -u +%Y-%m)
case "${1:-month}" in
  lang) sql="SELECT blob2 AS lang, SUM(_sample_interval) AS users FROM learn_ai_mau WHERE blob1 = '$month' GROUP BY lang ORDER BY users DESC" ;;
  country) sql="SELECT blob3 AS country, SUM(_sample_interval) AS users FROM learn_ai_mau WHERE blob1 = '$month' GROUP BY country ORDER BY users DESC" ;;
  *) sql="SELECT blob1 AS month, SUM(_sample_interval) AS mau FROM learn_ai_mau GROUP BY month ORDER BY month DESC" ;;
esac

curl -sS "https://api.cloudflare.com/client/v4/accounts/${CLOUDFLARE_ACCOUNT_ID}/analytics_engine/sql" \
  -H "Authorization: Bearer ${CLOUDFLARE_API_TOKEN}" \
  --data "$sql FORMAT PrettyCompact"
echo
