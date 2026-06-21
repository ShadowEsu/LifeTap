#!/bin/bash
# One-time setup for Raspberry Pi 3 base station
set -e

echo "=== Mayday Pi 3 Setup ==="

sudo apt update
sudo apt install -y python3-pip python3-venv

# Serial port access for Arduino USB
sudo usermod -a -G dialout "$USER"

python3 -m pip install --user -r requirements.txt

echo ""
echo "Setup done. Next steps:"
echo "  1. Log out and back in (or reboot) so dialout group takes effect"
echo "  2. Connect Arduino Uno to Pi USB port"
echo "  3. cp ../.env.example ../.env — add Twilio credentials"
echo "  4. Run: python3 pi_listener.py"
echo ""
echo "Check Arduino is detected: ls /dev/ttyACM*"
