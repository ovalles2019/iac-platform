#!/bin/bash
PORT="${APP_PORT:-8080}"

while true; do
  printf 'HTTP/1.1 200 OK\r\nContent-Type: text/plain\r\nConnection: close\r\n\r\nhello from demo app\n' | nc -l -p "${PORT}" -q 1
done
