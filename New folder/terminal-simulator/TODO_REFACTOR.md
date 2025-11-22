# Refactor main2.js: Break Long Lines and Split into Multiple Files

## Overview
Refactor `main2.js` (~300 lines) to improve readability by breaking long lines and organizing code into logical modules. Group related terminal commands into separate JS files for better maintainability.

## Steps
1. **Analyze and Group Commands**
   - File Operations: ls, cd, pwd, cat, mkdir, rm, touch, cp, mv, find, etc.
   - User Management: id, last, who, finger, useradd, userdel, passwd, groupadd, etc.
   - System Info: ps, df, du, chmod, chown, uname, uptime, top, htop, etc.
   - Network: ping, ifconfig, netstat, wget, curl, ssh, hostname, dig, whois, ip
   - Package Managers: dpkg, rpm, snap, flatpak, apt, yum
   - Editors and Tools: nano, vim, tar, gzip, gunzip, bzip2, bunzip2, kill, pkill, pgrep, etc.
   - Miscellaneous: cal, ulimit, shutdown, modprobe, dmesg, fdisk, mount, etc.

2. **Create New JS Files**
   - `file-operations.js`: File system related commands
   - `user-management.js`: User and group management commands
   - `system-info.js`: System monitoring and info commands
   - `network-commands.js`: Networking and communication commands
   - `package-managers.js`: Package installation and management
   - `editors-tools.js`: Text editors and utility tools
   - `misc-commands.js`: Calendar, limits, shutdown, etc.

3. **Break Long Lines**
   - Use template literals (backticks) for multi-line strings
   - Split long output strings into readable chunks
   - Ensure line length < 100 characters where possible

4. **Update HTML for Compatibility**
   - Add script tags in `index.html` for each new JS file
   - Ensure load order: main script.js first, then new files

5. **Test Compatibility**
   - Verify all commands work in the terminal simulator
   - Check for any missing dependencies or errors

## Files to Create
- terminal-simulator/file-operations.js
- terminal-simulator/user-management.js
- terminal-simulator/system-info.js
- terminal-simulator/network-commands.js
- terminal-simulator/package-managers.js
- terminal-simulator/editors-tools.js
- terminal-simulator/misc-commands.js

## Files to Modify
- terminal-simulator/main2.js (remove content, keep as empty or remove)
- terminal-simulator/index.html (add script tags)
