#!/bin/bash

# ==============================================================================
# SCRIPT DE INSTALACIÓN IDEMPOTENTE - PLATAFORMA ROATÁN EXPERIENCES
# Diseñado para Debian 11/12
# ==============================================================================

set -e

# Colores para salida
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${BLUE}>>> Iniciando despliegue de Misión Crítica - Roatán Experiences...${NC}"

# 1. Verificar si es root
if [ "$EUID" -ne 0 ]; then
  echo -e "${RED}Por favor, ejecute como root o use sudo.${NC}"
  exit 1
fi

# 2. Actualización del sistema
echo -e "${GREEN}[1/7] Actualizando paquetes del sistema...${NC}"
apt-get update && apt-get upgrade -y
apt-get install -y curl git jq ufw nginx certbot python3-certbot-nginx

# 3. Instalación de Docker (Idempotente)
echo -e "${GREEN}[2/7] Verificando Docker...${NC}"
if ! command -v docker &> /dev/null; then
    echo "Instalando Docker..."
    curl -fsSL https://get.docker.com -o get-docker.sh
    sh get-docker.sh
    rm get-docker.sh
else
    echo "Docker ya está instalado."
fi

if ! command -v docker-compose &> /dev/null; then
    echo "Instalando Docker Compose..."
    apt-get install -y docker-compose-plugin
    ln -s /usr/libexec/docker/cli-plugins/docker-compose /usr/local/bin/docker-compose || true
fi

# 4. Configuración de Seguridad (UFW)
echo -e "${GREEN}[3/7] Configurando seguridad (Firewall)...${NC}"
ufw allow OpenSSH
ufw allow 'Nginx Full'
ufw --force enable

# 5. Configuración de Nginx como Reverse Proxy
echo -e "${GREEN}[4/7] Configurando Nginx Reverse Proxy...${NC}"
cat <<EOF > /etc/nginx/sites-available/roatan.conf
server {
    listen 80;
    server_name localhost; # Cambiar por dominio real

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_cache_bypass \$http_upgrade;
    }

    location /api/auth {
        proxy_pass http://localhost:3001;
    }

    location /api/booking {
        proxy_pass http://localhost:8000;
    }
}
EOF

ln -sf /etc/nginx/sites-available/roatan.conf /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl restart nginx

# 6. Preparar entorno y variables
echo -e "${GREEN}[5/7] Configurando variables de entorno...${NC}"
if [ ! -f .env ]; then
    cat <<EOF > .env
PORT=3001
DATABASE_URL=postgresql://user:pass@postgres:5432/roatan_auth
NEXT_PUBLIC_AUTH_API=/api/auth
NEXT_PUBLIC_BOOKING_API=/api/booking
POSTGRES_USER=user
POSTGRES_PASSWORD=pass
EOF
fi

# 7. Levantar Servicios con Docker Compose
echo -e "${GREEN}[6/7] Levantando infraestructura microservicios...${NC}"
docker-compose up -d --build

# 8. Verificación de salud
echo -e "${GREEN}[7/7] Verificando estado de los servicios...${NC}"
sleep 10
docker-compose ps

echo -e "${BLUE}>>> DESPLIEGUE COMPLETADO CON ÉXITO.${NC}"
echo -e "Acceda a la web en: http://localhost"
echo -e "Estado de seguridad: UFW Activo, Nginx Proxy Activo."
