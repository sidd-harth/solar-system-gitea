#!/usr/bin/env bash
set -euo pipefail

echo "Integration test starting..."
aws --version

# Fetch instances and parse JSON
DATA=$(aws ec2 describe-instances)
echo "Raw describe-instances response: $DATA"

# Extract public DNS for tag "Dev Deploy"
URL=$(echo "$DATA" \
  | jq -r '.Reservations[].Instances[]
      | select(.Tags[].Value == "Dev Deploy")
      | .PublicDnsName')

echo "Discovered URL: $URL"
[[ -z "$URL" ]] && { echo "Failed to fetch URL; check AWS credentials and tags."; exit 1; }

# Define endpoints
declare -A ENDPOINTS=(
  ["/live"]="GET"
  ["/planet"]="POST"
)

# Test /live
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" "http://$URL:3001/live")
echo "HTTP status code at /live: $HTTP_CODE"

# Test /planet
PLANET_DATA=$(curl -s -X POST "http://$URL:3001/planet" \
  -H "Content-Type: application/json" \
  -d '{"id":"3"}')
echo "Response from /planet: $PLANET_DATA"

PLANET_NAME=$(echo "$PLANET_DATA" | jq -r '.name')
echo "Parsed planet name: $PLANET_NAME"

# Validate responses
if [[ "$HTTP_CODE" -eq 200 && "$PLANET_NAME" == "Earth" ]]; then
  echo "Integration tests passed."
else
  echo "One or more integration tests failed."
  exit 1
fi
