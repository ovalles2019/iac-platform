#!/bin/bash
set -euo pipefail

export DEBIAN_FRONTEND=noninteractive

apt-get update -y
apt-get install -y python3 python3-pip nginx awscli jq netcat-openbsd

cat > /etc/nginx/sites-available/default <<'NGINX'
server {
    listen 80 default_server;
    listen [::]:80 default_server;

    location / {
        proxy_pass http://127.0.0.1:APP_PORT_PLACEHOLDER;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    location /health {
        access_log off;
        return 200 'ok';
        add_header Content-Type text/plain;
    }
}
NGINX

sed -i "s/APP_PORT_PLACEHOLDER/${app_port}/g" /etc/nginx/sites-available/default

systemctl enable nginx
systemctl restart nginx

cat > /usr/local/bin/demo-app.sh <<APP
#!/bin/bash
while true; do
  printf 'HTTP/1.1 200 OK\r\nContent-Type: text/plain\r\nConnection: close\r\n\r\nhello from demo app\n' | nc -l -p ${app_port} -q 1
done
APP

chmod +x /usr/local/bin/demo-app.sh

cat > /etc/systemd/system/demo-app.service <<'SERVICE'
[Unit]
Description=Demo application placeholder
After=network.target

[Service]
Type=simple
ExecStart=/usr/local/bin/demo-app.sh
Restart=always

[Install]
WantedBy=multi-user.target
SERVICE

systemctl daemon-reload
systemctl enable demo-app
systemctl start demo-app
