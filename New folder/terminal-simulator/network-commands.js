// Network Commands for TerminalSimulator
// These methods should be added to the TerminalSimulator prototype

TerminalSimulator.prototype.pingHost = function(args) {
    const host = args[0];
    if (host) {
        this.output.textContent += `PING ${host} (192.168.1.1) 56(84) bytes of data.\n`;
        this.output.textContent += `64 bytes from ${host} (192.168.1.1): icmp_seq=1 ttl=64 time=0.123 ms\n`;
        this.output.textContent += `64 bytes from ${host} (192.168.1.1): icmp_seq=2 ttl=64 time=0.145 ms\n`;
        this.output.textContent += `64 bytes from ${host} (192.168.1.1): icmp_seq=3 ttl=64 time=0.167 ms\n\n`;
        this.output.textContent += `--- ${host} ping statistics ---\n`;
        this.output.textContent += `3 packets transmitted, 3 received, 0% packet loss, time 2003ms\n`;
    } else {
        this.output.textContent += 'ping: usage error: Destination address required\n';
    }
};

TerminalSimulator.prototype.interfaceConfig = function(args) {
    this.output.textContent += `eth0      Link encap:Ethernet  HWaddr 00:0c:29:8f:db:8d\n`;
    this.output.textContent += `          inet addr:192.168.1.100  Bcast:192.168.1.255  Mask:255.255.255.0\n`;
    this.output.textContent += `          inet6 addr: fe80::20c:29ff:fe8f:db8d/64 Scope:Link\n`;
    this.output.textContent += `          UP BROADCAST RUNNING MULTICAST  MTU:1500  Metric:1\n`;
    this.output.textContent += `          RX packets:12345 errors:0 dropped:0 overruns:0 frame:0\n`;
    this.output.textContent += `          TX packets:6789 errors:0 dropped:0 overruns:0 carrier:0\n`;
    this.output.textContent += `          collisions:0 txqueuelen:1000\n`;
    this.output.textContent += `          RX bytes:1234567 (1.2 MB)  TX bytes:890123 (890.1 KB)\n\n`;
    this.output.textContent += `lo        Link encap:Local Loopback\n`;
    this.output.textContent += `          inet addr:127.0.0.1  Mask:255.0.0.0\n`;
    this.output.textContent += `          inet6 addr: ::1/128 Scope:Host\n`;
    this.output.textContent += `          UP LOOPBACK RUNNING  MTU:65536  Metric:1\n`;
    this.output.textContent += `          RX packets:0 errors:0 dropped:0 overruns:0 frame:0\n`;
    this.output.textContent += `          TX packets:0 errors:0 dropped:0 overruns:0 carrier:0\n`;
    this.output.textContent += `          collisions:0 txqueuelen:1\n`;
    this.output.textContent += `          RX bytes:0 (0.0 B)  TX bytes:0 (0.0 B)\n`;
};

TerminalSimulator.prototype.networkStats = function(args) {
    this.output.textContent += `Active Internet connections (servers and established)\n`;
    this.output.textContent += `Proto Recv-Q Send-Q Local Address           Foreign Address         State\n`;
    this.output.textContent += `tcp        0      0 0.0.0.0:22              0.0.0.0:*               LISTEN\n`;
    this.output.textContent += `tcp        0      0 127.0.0.1:631           0.0.0.0:*               LISTEN\n`;
    this.output.textContent += `tcp        0      0 127.0.0.1:25            0.0.0.0:*               LISTEN\n`;
    this.output.textContent += `tcp6       0      0 :::22                   :::*                    LISTEN\n`;
    this.output.textContent += `tcp6       0      0 ::1:631                 :::*                    LISTEN\n`;
    this.output.textContent += `tcp6       0      0 ::1:25                  :::*                    LISTEN\n`;
};

TerminalSimulator.prototype.webGet = function(args) {
    const url = args[0];
    if (url) {
        this.output.textContent += `--2023-01-01 12:00:00--  ${url}\n`;
        this.output.textContent += `Resolving example.com (example.com)... 93.184.216.34\n`;
        this.output.textContent += `Connecting to example.com (example.com)|93.184.216.34|:80... connected.\n`;
        this.output.textContent += `HTTP request sent, awaiting response... 200 OK\n`;
        this.output.textContent += `Length: 1256 (1.2K) [text/html]\n`;
        this.output.textContent += `Saving to: 'index.html'\n\n`;
        this.output.textContent += `0K .......... .......... .......... 100%  123K=0.01s\n\n`;
        this.output.textContent += `2023-01-01 12:00:00 (123 KB/s) - 'index.html' saved [1256/1256]\n`;
    } else {
        this.output.textContent += 'wget: missing URL\n';
    }
};

TerminalSimulator.prototype.curlRequest = function(args) {
    const url = args[0];
    if (url) {
        this.output.textContent += `curl: (7) Failed to connect to ${url} port 80: Connection refused\n`;
    } else {
        this.output.textContent += 'curl: try \'curl --help\' or \'curl --manual\' for more information\n';
    }
};

TerminalSimulator.prototype.secureShell = function(args) {
    const host = args[0];
    if (host) {
        this.output.textContent += `ssh: connect to host ${host} port 22: Connection refused\n`;
    } else {
        this.output.textContent += 'usage: ssh [-46AaCfGgKkMNnqsTtVvXxYy] [-B bind_interface]\n';
        this.output.textContent += '           [-b bind_address] [-c cipher_spec] [-D [bind_address:]port]\n';
        this.output.textContent += '           [-E log_file] [-e escape_char] [-F configfile] [-I pkcs11]\n';
        this.output.textContent += '           [-i identity_file] [-J [user@]host[:port]] [-L address]\n';
        this.output.textContent += '           [-l login_name] [-m mac_spec] [-O ctl_cmd] [-o option] [-p port]\n';
        this.output.textContent += '           [-Q query_option] [-R address] [-S ctl_path] [-W host:port]\n';
        this.output.textContent += '           [-w local_tun[:remote_tun]] [user@]hostname [command]\n';
    }
};

TerminalSimulator.prototype.showHostname = function(args) {
    this.output.textContent += 'linux-simulator\n';
};

TerminalSimulator.prototype.domainInfoGroper = function(args) {
    const domain = args[0];
    if (domain) {
        this.output.textContent += `; <<>> DiG 9.16.1-Ubuntu <<>> ${domain}\n`;
        this.output.textContent += `;; global options: +cmd\n`;
        this.output.textContent += `;; Got answer:\n`;
        this.output.textContent += `;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 12345\n`;
        this.output.textContent += `;; flags: qr rd ra; QUERY: 1, ANSWER: 1, AUTHORITY: 0, ADDITIONAL: 1\n\n`;
        this.output.textContent += `;; QUESTION SECTION:\n`;
        this.output.textContent += `;${domain}.\t\t\tIN\tA\n\n`;
        this.output.textContent += `;; ANSWER SECTION:\n`;
        this.output.textContent += `${domain}.\t\t300\tIN\tA\t93.184.216.34\n\n`;
        this.output.textContent += `;; Query time: 15 msec\n`;
        this.output.textContent += `;; SERVER: 8.8.8.8#53(8.8.8.8)\n`;
        this.output.textContent += `;; WHEN: Sun Jan 01 12:00:00 UTC 2023\n`;
        this.output.textContent += `;; MSG SIZE  rcvd: 45\n`;
    } else {
        this.output.textContent += 'dig: usage: dig [@global-server] [domain] [q-type] [q-class] {q-opt}\n';
        this.output.textContent += '            {global-d-opt} host [@local-server] {local-d-opt}\n';
        this.output.textContent += '            [host [@local-server] {local-d-opt}] [...]\n';
    }
};

TerminalSimulator.prototype.secureCopy = function(args) {
    const src = args[0];
    const dst = args[1];
    if (src && dst) {
        this.output.textContent += `scp: copying '${src}' to '${dst}'\n`;
        this.output.textContent += `scp: file transferred successfully\n`;
    } else {
        this.output.textContent += 'scp: missing source or destination\n';
    }
};

TerminalSimulator.prototype.rsyncSync = function(args) {
    const src = args[0];
    const dst = args[1];
    if (src && dst) {
        this.output.textContent += `rsync: syncing '${src}' to '${dst}'\n`;
        this.output.textContent += `rsync: sent 1024 bytes  received 0 bytes  2048.00 bytes/sec\n`;
        this.output.textContent += `rsync: total size is 1024  speedup is 1.00\n`;
    } else {
        this.output.textContent += 'rsync: missing source or destination\n';
    }
};

TerminalSimulator.prototype.ftpClient = function(args) {
    const host = args[0];
    if (host) {
        this.output.textContent += `ftp: connecting to ${host}\n`;
        this.output.textContent += `Connected to ${host}.\n`;
        this.output.textContent += `220 Welcome to FTP server\n`;
        this.output.textContent += `Name (${host}): \n`;
    } else {
        this.output.textContent += 'ftp: missing host\n';
    }
};

TerminalSimulator.prototype.sftpClient = function(args) {
    const host = args[0];
    if (host) {
        this.output.textContent += `sftp: connecting to ${host}\n`;
        this.output.textContent += `Connected to ${host}.\n`;
        this.output.textContent += `sftp> \n`;
    } else {
        this.output.textContent += 'sftp: missing host\n';
    }
};

TerminalSimulator.prototype.telnetClient = function(args) {
    const host = args[0];
    if (host) {
        this.output.textContent += `telnet: connecting to ${host}\n`;
        this.output.textContent += `Trying ${host}...\n`;
        this.output.textContent += `Connected to ${host}.\n`;
        this.output.textContent += `Escape character is '^]'.\n`;
    } else {
        this.output.textContent += 'telnet: missing host\n';
    }
};
