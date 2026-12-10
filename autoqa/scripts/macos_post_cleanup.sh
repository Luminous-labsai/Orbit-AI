#!/bin/bash
# macOS post-test cleanup script

echo "Cleaning up after tests..."

# Kill any running Orbit processes (both regular and nightly)
pkill -f "Orbit" || true
pkill -f "jan" || true
pkill -f "Orbit-nightly" || true
pkill -f "jan-nightly" || true

# Remove Orbit app directories
rm -rf /Applications/Orbit.app
rm -rf /Applications/Orbit-nightly.app
rm -rf ~/Applications/Orbit.app
rm -rf ~/Applications/Orbit-nightly.app

# Remove Orbit data folders (both regular and nightly)
rm -rf ~/Library/Application\ Support/Orbit
rm -rf ~/Library/Application\ Support/Orbit-nightly
rm -rf ~/Library/Application\ Support/ai.luminouslabs.orbit
rm -rf ~/Library/Application\ Support/jan-nightly.ai.app
rm -rf ~/Library/Preferences/jan.*
rm -rf ~/Library/Preferences/jan-nightly.*
rm -rf ~/Library/Caches/jan.*
rm -rf ~/Library/Caches/jan-nightly.*
rm -rf ~/Library/Caches/ai.luminouslabs.orbit
rm -rf ~/Library/Caches/jan-nightly.ai.app
rm -rf ~/Library/WebKit/ai.luminouslabs.orbit
rm -rf ~/Library/WebKit/jan-nightly.ai.app
rm -rf ~/Library/Saved\ Application\ State/ai.luminouslabs.orbit
rm -rf ~/Library/Saved\ Application\ State/jan-nightly.ai.app

# Clean up downloaded installer
rm -f "/tmp/jan-installer.dmg"
rm -rf "/tmp/jan-mount"

echo "Cleanup completed"
