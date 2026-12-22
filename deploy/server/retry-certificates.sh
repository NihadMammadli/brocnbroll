#!/bin/bash
# Traefik asks for a certificate when a site starts, and never again if that fails.
# A site is set up before its domain points here, so the first request always fails.
# This runs every two minutes and asks again for a domain that has arrived since,
# at most once in 15 minutes: Let's Encrypt allows five failures an hour.
#
# Asking again means changing Traefik's configuration. The file written below does
# nothing else, and no site is restarted.
set -uo pipefail
PROXY=/opt/proxy
STAMP=/run/retry-certificates

here=$(ip -4 route get 1.1.1.1 | grep -oP 'src \K\S+')
have=$(jq -r '.letsencrypt.Certificates[]?.domain | .main, .sans[]?' "$PROXY/acme/acme.json" 2>/dev/null)

# Asks every name server of the domain itself, and all must agree: Let's Encrypt may ask
# any of them, and the second one often follows half an hour behind the first. Public
# resolvers may remember the old address for hours.
points_here() {
  local zone=$1 all='' ns
  while [[ -z $all && $zone == *.* ]]; do
    all=$(dig +noall +answer NS "$zone" | awk -v z="$zone." '$4 == "NS" && $1 == z { print $5 }')
    zone=${zone#*.}
  done
  [[ -n $all ]] || return 1
  for ns in $all; do dig +short +time=4 +tries=2 A "$1" "@$ns" | grep -qxF "$here" || return 1; done
}

waiting=()
# shellcheck disable=SC2016  # the backtick belongs to Traefik's Host(`…`)
for host in $(docker ps -q --filter label=traefik.enable=true | xargs -r docker inspect -f '{{json .Config.Labels}}' |
  jq -r 'to_entries[] | select(.key | test("^traefik\\.http\\.routers\\..*\\.rule$")) | .value' | grep -oP 'Host\(`\K[^`]+' | sort -u); do
  grep -qxF "$host" <<<"$have" || { points_here "$host" && waiting+=("$host"); }
done

((${#waiting[@]})) || exit 0
[[ -n $(find "$STAMP" -mmin -15 2>/dev/null) ]] && exit 0
touch "$STAMP"
echo "asking again for: ${waiting[*]}"
next=$(mktemp "$PROXY/dynamic/.retry.XXXX")
printf 'http:\n  middlewares:\n    asked-again:\n      headers:\n        customResponseHeaders:\n          X-Asked-Again: "%s"\n' "$(date +%s)" >"$next"
chmod 644 "$next" && mv "$next" "$PROXY/dynamic/retry.yml"
