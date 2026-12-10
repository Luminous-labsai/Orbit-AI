#!/bin/bash
# Ubuntu post-test cleanup script

IS_NIGHTLY="$1"

echo "Cleaning up after tests..."

# Kill any running Orbit processes (both regular and nightly)
pkill -f "Orbit" || true
pkill -f "jan" || true
pkill -f "Orbit-nightly" || true
pkill -f "jan-nightly" || true

# Remove Orbit data folders (both regular and nightly)
rm -rf ~/.config/Orbit
rm -rf ~/.config/Orbit-nightly
rm -rf ~/.local/share/Orbit
rm -rf ~/.local/share/Orbit-nightly
rm -rf ~/.cache/jan
rm -rf ~/.cache/jan-nightly
rm -rf ~/.local/share/jan-nightly.ai.app
rm -rf ~/.local/share/ai.luminouslabs.orbit

# Try to uninstall Orbit app
if [ "$IS_NIGHTLY" = "true" ]; then
    PACKAGE_NAME="jan-nightly"
else
    PACKAGE_NAME="jan"
fi

echo "Attempting to uninstall package: $PACKAGE_NAME"

if dpkg -l | grep -q "$PACKAGE_NAME"; then
    echo "Found package $PACKAGE_NAME, uninstalling..."
    sudo dpkg -r "$PACKAGE_NAME" || true
    sudo apt-get autoremove -y || true
else
    echo "Package $PACKAGE_NAME not found in dpkg list"
fi

# Clean up downloaded installer
rm -f "/tmp/jan-installer.deb"

echo "Cleanup completed"
