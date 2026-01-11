#!/bin/bash
set -e
cd /home/frappe/frappe-bench

echo "Configuring Bench..."
cat > sites/common_site_config.json <<EOF
{
 "background_workers": 1,
 "serve_default_site": true,
 "webserver_port": 8000,
 "db_host": "mariadb",
 "redis_cache": "redis://redis:6379",
 "redis_queue": "redis://redis:6379",
 "redis_socketio": "redis://redis:6379"
}
EOF

echo "Checking ERPNext..."
if grep -q "erpnext" sites/apps.txt; then
    echo "ERPNext is already installed."
else
    echo "ERPNext not registered. Cleaning up any partial files and installing..."
    rm -rf apps/erpnext
    bench get-app erpnext --resolve-deps
fi

echo "Checking HRMS..."
if grep -q "hrms" sites/apps.txt; then
    echo "HRMS is already installed."
else
    echo "HRMS not registered. Cleaning up any partial files and installing..."
    rm -rf apps/hrms
    bench get-app hrms
fi

echo "Creating Site 'hrms.localhost'..."
bench new-site hrms.localhost --force --mariadb-root-password 123 --admin-password admin --no-mariadb-socket

echo "Installing HRMS on Site..."
bench --site hrms.localhost install-app hrms

echo "Setting Default Site..."
bench use hrms.localhost
bench --site hrms.localhost set-config developer_mode 1
bench --site hrms.localhost clear-cache

echo "------------------------------------------------"
echo "Setup Complete! Visit http://localhost:8000"
echo "Login: Administrator / admin"
echo "------------------------------------------------"
