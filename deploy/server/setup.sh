#!/bin/bash
# Prepares an empty Ubuntu server for several websites: Docker, and one Traefik in
# front of them all. Safe to run again, after a change here or to update the images.
#
#   scp -r deploy/server/. root@SERVER:/opt/proxy/ && ssh root@SERVER /opt/proxy/setup.sh
set -euo pipefail
cd /opt/proxy

# Ubuntu's own packages, so the nightly security updates cover Docker too.
# live-restore keeps the sites up while Docker updates; "local" logs rotate.
mkdir -p /etc/docker
[[ -f /etc/docker/daemon.json ]] || echo '{ "log-driver": "local", "live-restore": true }' >/etc/docker/daemon.json
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -yqq docker.io docker-compose-v2 rsync jq bind9-dnsutils >/dev/null

docker network inspect dokploy-network >/dev/null 2>&1 || docker network create dokploy-network >/dev/null
install -d -m 700 acme
chmod 755 ./*.sh
docker compose pull -q
docker compose up -d

cat >/etc/systemd/system/retry-certificates.service <<'U'
[Unit]
Description=Ask for the certificate of a domain that now points here
After=docker.service
[Service]
Type=oneshot
ExecStart=/opt/proxy/retry-certificates.sh
U
cat >/etc/systemd/system/retry-certificates.timer <<'U'
[Unit]
Description=Every two minutes: retry-certificates
[Timer]
OnBootSec=2min
OnUnitActiveSec=2min
[Install]
WantedBy=timers.target
U
systemctl daemon-reload
systemctl enable -q --now retry-certificates.timer
echo "ready: $(docker --version), $(docker compose ps --format '{{.Service}} {{.Status}}' | paste -sd, -)"
