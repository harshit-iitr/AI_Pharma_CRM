#!/bin/bash
set -e

if [ -f /sql/helpdesk_lara349.sql ]; then
  echo "Importing /sql/helpdesk_lara349.sql into $MARIADB_DATABASE with FOREIGN_KEY_CHECKS=0..."
  mariadb -u root -p"$MARIADB_ROOT_PASSWORD" --init-command="SET SESSION FOREIGN_KEY_CHECKS=0;" "$MARIADB_DATABASE" < /sql/helpdesk_lara349.sql
  echo "Database import complete."
fi
