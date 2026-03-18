#!/bin/bash
# Kill any lingering process on the target port
fuser -k ${PORT}/tcp 2>/dev/null
sleep 1

# Pipe a down-arrow + Enter to auto-select "Proceed anonymously" if the login
# prompt appears. The prompt lists "Log in" first (index 0) and
# "Proceed anonymously" second, so we send arrow-down then Enter.
export EXPO_PACKAGER_PROXY_URL="https://$REPLIT_EXPO_DEV_DOMAIN"
export EXPO_PUBLIC_DOMAIN="$REPLIT_DEV_DOMAIN"
export EXPO_PUBLIC_REPL_ID="$REPL_ID"
export REACT_NATIVE_PACKAGER_HOSTNAME="$REPLIT_DEV_DOMAIN"

{ sleep 5; printf '\x1b[B\n'; } | pnpm exec expo start --localhost --port $PORT
