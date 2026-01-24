#!/bin/bash
set -e

ENVIRONMENT=${1:-staging}

echo "========================================="
echo "Deploying Payment API to $ENVIRONMENT"
echo "========================================="
echo ""

# Check for intentional failure
if [ "$DEPLOYMENT_OUTCOME" = "failure" ]; then
  echo "Step 1/5: Building application..."
  sleep 1
  echo "✓ Build complete"
  echo ""

  echo "Step 2/5: Running database migrations..."
  sleep 1
  echo "✓ Migrations complete"
  echo ""

  echo "Step 3/5: Deploying to cloud provider..."
  sleep 2
  echo "✓ Deployment uploaded"
  echo ""

  echo "Step 4/5: Running health checks..."
  sleep 2
  echo ""
  echo "ERROR: Health check failed - service not responding on port 3000"
  echo "ERROR: Deployment failed due to health check timeout"
  echo "ERROR: Rolling back deployment..."
  exit 1
fi

# Normal successful deployment
echo "Step 1/5: Building application..."
sleep 1
echo "✓ Build complete"
echo ""

echo "Step 2/5: Running database migrations..."
sleep 1
echo "✓ Migrations applied successfully"
echo ""

echo "Step 3/5: Deploying to cloud provider..."
sleep 2
echo "✓ Application deployed to $ENVIRONMENT"
echo ""

echo "Step 4/5: Running health checks..."
sleep 1
echo "✓ Health check passed"
echo ""

echo "Step 5/5: Updating load balancer..."
sleep 1
echo "✓ Load balancer updated"
echo ""

echo "========================================="
echo "✓ Deployment to $ENVIRONMENT completed successfully!"
echo "========================================="
echo ""
echo "Deployment URL: https://$ENVIRONMENT.payment-api.example.com"
echo "Health check: https://$ENVIRONMENT.payment-api.example.com/api/health"
