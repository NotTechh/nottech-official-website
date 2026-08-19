#!/bin/bash
set -e

echo "Building application..."
npm run build

echo "Preparing deployment package..."
rm -rf deploy app.tar.gz
mkdir -p deploy

# Copy standalone server
cp -a .next/standalone/. deploy/

# Copy Next.js build artifacts
mkdir -p deploy/.next
cp -a .next/static deploy/.next/
cp -a .next/BUILD_ID deploy/.next/
cp -a .next/*.json deploy/.next/
cp -a .next/server deploy/.next/

# Copy public assets
cp -a public deploy/

echo "Creating archive..."
tar -czf app.tar.gz -C deploy .

echo "Done! Deployment package created:"
ls -lh app.tar.gz