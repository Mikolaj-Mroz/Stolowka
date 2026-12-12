# Nginx reverse proxy for cafeteria.kuncrog.com (ONE-TIME manual setup on the VPS).
# Upload as: /etc/nginx/sites-available/cafeteria.kuncrog.com
# then: ln -s ... /etc/nginx/sites-enabled/ + certbot --nginx
#
# The app (docker compose) listens on 127.0.0.1:8002 - this file forwards all HTTP there.

server {
    server_name cafeteria.kuncrog.com;

    # Allow Certbot to do the HTTP-01 verification:
    location /.well-known/acme-challenge/ {
        root /var/www/html;
    }

    location / {
        proxy_pass http://127.0.0.1:8002;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
