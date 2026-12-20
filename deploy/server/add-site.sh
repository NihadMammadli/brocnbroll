#!/bin/bash
# Makes room for one website: /opt/NAME, and a user whose key can do one thing, put
# files into /opt/NAME/site. It opens no shell and reaches no other site.
#
#   /opt/proxy/add-site.sh NAME 'ssh-ed25519 AAAA… comment'
#
# Run it again with a new key to replace the old one.
set -euo pipefail
name=${1:?name of the site} key=${2:?public key of its deploy workflow}
[[ $name =~ ^[a-z][a-z0-9-]{1,24}$ ]] || { echo "name: small letters, digits and dashes" >&2; exit 1; }
[[ $key =~ ^ssh-ed25519\ [A-Za-z0-9+/=]+(\ [A-Za-z0-9@._-]+)?$ ]] || { echo "key: one ssh-ed25519 public key" >&2; exit 1; }
user=$name-deploy

# a real shell, because the forced command below needs one to run in
id "$user" >/dev/null 2>&1 || useradd --system --create-home --shell /bin/sh "$user"
install -d "/opt/$name"
install -d -o "$user" -g "$user" "/opt/$name/site"
install -d -m 700 -o "$user" -g "$user" "/home/$user/.ssh"
printf 'command="/usr/bin/rrsync /opt/%s/site",restrict %s\n' "$name" "$key" >"/home/$user/.ssh/authorized_keys"
chown "$user:$user" "/home/$user/.ssh/authorized_keys"
chmod 600 "/home/$user/.ssh/authorized_keys"
echo "ready: $user may write to /opt/$name/site"
