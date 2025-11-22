# Terminal Simulator

A web-based Linux terminal simulator with extensive command implementations for educational purposes.

## Features

- Command input handling with history (up/down arrows)
- Tab completion
- Output display with scrolling
- Extensive Linux command implementations
- Hacker-themed UI with green/amber text on dark background
- Themes and customization options

## Getting Started

1. Open `index.html` in a web browser
2. Start typing Linux commands

## Supported Commands

### Hardware Information
- lscpu, lsblk, lspci -tv, lsusb -tv
- lshw, cat /proc/cpuinfo, cat /proc/meminfo
- cat /proc/mounts, free -h, sudo dmidecode
- hdparm commands, badblocks, fsck

### Searching
- find, grep, locate, which, whereis
- awk, sed

### File Commands
- mkdir, rm, cp, mv, ln, touch
- cat, head, tail, more, less, nano, vi
- gpg, wc, cut, shred, diff, source
- tee command

### Directory Navigation
- ls variants, pwd, cd variants, dirs

### File Compression
- tar, gzip, gunzip, bzip2, bunzip2

### File Transfer
- scp, rsync, wget, curl, ftp, sftp, telnet

### User and Group
- id, last, who, w, finger
- sudo useradd/adduser, userdel, usermod
- passwd, groupadd, groupdel, groupmod, su, chgrp

### Package Installation
- apt-get/apt commands (Debian/Ubuntu)
- yum/dnf commands (Red Hat)
- dpkg/rpm commands
- snap, flatpak, source installation

### Process Related
- ps, pstree, pmap, top, htop
- kill, pkill, killall, pgrep, pidof
- bg, fg, lsof, trap, wait, nohup

### System Management
- uname, uptime, hostname, last reboot
- date, timedatectl, cal, whoami
- ulimit, shutdown, modprobe, dmesg

### Disk Usage
- df, fdisk, du, mount, findmnt

### SSH Login
- ssh, ssh-keygen, scp, sftp

### File Permission
- chmod, chown

### Network
- ip, ifconfig, ping, netstat, whois
- dig, host, hostname, nslookup

### Variable
- let, export, declare, set, unset, echo

### Shell Command Management
- alias, watch, sleep, at, man, history

### Keyboard Shortcuts
- Ctrl+C, Ctrl+D, Ctrl+Z, Ctrl+L, Tab

## Development

The simulator is built with vanilla JavaScript, HTML, and CSS for maximum compatibility and performance.
