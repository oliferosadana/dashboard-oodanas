#!/bin/bash

# Deployment script for Dashboard Oodanas
# Usage: ./scripts/deploy.sh [staging|production]

set -e

# Configuration
APP_NAME="dashboard-oodanas"
DEPLOY_USER="deploy"
DEPLOY_HOST="your-server.com"
DEPLOY_PATH="/var/www/$APP_NAME"
BACKUP_PATH="/var/backups/$APP_NAME"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Functions
log_info() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

log_warn() {
    echo -e "${YELLOW}[WARN]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check arguments
if [ $# -eq 0 ]; then
    log_error "Please specify environment: staging or production"
    echo "Usage: $0 [staging|production]"
    exit 1
fi

ENVIRONMENT=$1

if [ "$ENVIRONMENT" != "staging" ] && [ "$ENVIRONMENT" != "production" ]; then
    log_error "Invalid environment. Use 'staging' or 'production'"
    exit 1
fi

log_info "Starting deployment to $ENVIRONMENT environment..."

# Create backup
log_info "Creating backup..."
ssh $DEPLOY_USER@$DEPLOY_HOST "mkdir -p $BACKUP_PATH"
ssh $DEPLOY_USER@$DEPLOY_HOST "cp -r $DEPLOY_PATH $BACKUP_PATH/backup-$(date +%Y%m%d-%H%M%S)"

# Deploy application
log_info "Deploying application..."
rsync -avz --delete \
    --exclude 'node_modules' \
    --exclude '.git' \
    --exclude 'tests' \
    --exclude '.github' \
    --exclude '*.log' \
    ./ $DEPLOY_USER@$DEPLOY_HOST:$DEPLOY_PATH/

# Install dependencies
log_info "Installing dependencies..."
ssh $DEPLOY_USER@$DEPLOY_HOST "cd $DEPLOY_PATH && npm ci --only=production"

# Set environment variables
log_info "Setting environment variables..."
if [ "$ENVIRONMENT" = "production" ]; then
    ssh $DEPLOY_USER@$DEPLOY_HOST "cp $DEPLOY_PATH/config.env.production $DEPLOY_PATH/config.env"
else
    ssh $DEPLOY_USER@$DEPLOY_HOST "cp $DEPLOY_PATH/config.env.staging $DEPLOY_PATH/config.env"
fi

# Restart application
log_info "Restarting application..."
ssh $DEPLOY_USER@$DEPLOY_HOST "sudo systemctl restart $APP_NAME"

# Wait for application to be ready
log_info "Waiting for application to be ready..."
sleep 10

# Health check
log_info "Performing health check..."
if curl -f http://$DEPLOY_HOST/health > /dev/null 2>&1; then
    log_info "Health check passed!"
else
    log_error "Health check failed!"
    log_warn "Rolling back to previous version..."
    ssh $DEPLOY_USER@$DEPLOY_HOST "sudo systemctl stop $APP_NAME"
    ssh $DEPLOY_USER@$DEPLOY_HOST "cp -r $BACKUP_PATH/backup-$(ls -t $BACKUP_PATH | head -1) $DEPLOY_PATH"
    ssh $DEPLOY_USER@$DEPLOY_HOST "sudo systemctl start $APP_NAME"
    exit 1
fi

log_info "Deployment to $ENVIRONMENT completed successfully!"
log_info "Application URL: http://$DEPLOY_HOST"
