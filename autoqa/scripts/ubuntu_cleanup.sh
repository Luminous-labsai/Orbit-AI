#!/bin/bash
# Ubuntu cleanup script for Orbit app

echo "Cleaning existing Orbit installations..."

# Remove Orbit data folders (both regular and nightly)
rm -rf ~/.config/Orbit
rm -rf ~/.config/Orbit-nightly
rm -rf ~/.local/share/Orbit
rm -rf ~/.local/share/Orbit-nightly
rm -rf ~/.cache/jan
rm -rf ~/.cache/jan-nightly
rm -rf ~/.local/share/jan-nightly.ai.app
rm -rf ~/.local/share/ai.luminouslabs.orbit

# Kill any running Orbit processes (both regular and nightly)
pkill -f "Orbit" || true
pkill -f "jan" || true
pkill -f "Orbit-nightly" || true
pkill -f "jan-nightly" || true

echo "Orbit cleanup completed"
