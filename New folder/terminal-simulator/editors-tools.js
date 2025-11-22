// Editors and Tools Commands for TerminalSimulator
// These methods should be added to the TerminalSimulator prototype

TerminalSimulator.prototype.nanoEditor = function(args) {
    const filename = args[0];
    if (filename) {
        this.output.textContent += `GNU nano 4.8                    ${filename}                    Modified\n`;
        this.output.textContent += `\n`;
        this.output.textContent += `^G Get Help    ^O Write Out   ^W Where Is    ^K Cut Text    ^J Justify\n`;
        this.output.textContent += `^X Exit        ^R Read File   ^\\ Replace     ^U Paste Text  ^T To Spell\n`;
        this.output.textContent += `\n`;
        this.output.textContent += `File: ${filename}\n`;
        this.output.textContent += `\n`;
        this.output.textContent += `[ This is a simulated nano editor. Press Ctrl+X to exit ]\n`;
    } else {
        this.output.textContent += 'nano: missing filename\n';
    }
};

TerminalSimulator.prototype.vimEditor = function(args) {
    const filename = args[0];
    if (filename) {
        this.output.textContent += `\n`;
        this.output.textContent += `~                                                                 \n`;
        this.output.textContent += `~                                                                 \n`;
        this.output.textContent += `~                                                                 \n`;
        this.output.textContent += `~                                                                 \n`;
        this.output.textContent += `~                                                                 \n`;
        this.output.textContent += `~                                                                 \n`;
        this.output.textContent += `~                                                                 \n`;
        this.output.textContent += `~                                                                 \n`;
        this.output.textContent += `~                                                                 \n`;
        this.output.textContent += `~                                                                 \n`;
        this.output.textContent += `~                                                                 \n`;
        this.output.textContent += `~                                                                 \n`;
        this.output.textContent += `~                                                                 \n`;
        this.output.textContent += `~                                                                 \n`;
        this.output.textContent += `~                                                                 \n`;
        this.output.textContent += `~                                                                 \n`;
        this.output.textContent += `~                                                                 \n`;
        this.output.textContent += `~                                                                 \n`;
        this.output.textContent += `~                                                                 \n`;
        this.output.textContent += `~                                                                 \n`;
        this.output.textContent += `~                                                                 \n`;
        this.output.textContent += `~                                                                 \n`;
        this.output.textContent += `~                                                                 \n`;
        this.output.textContent += `~                                                                 \n`;
        this.output.textContent += `"${filename}" [New File]\n`;
        this.output.textContent += `\n`;
        this.output.textContent += `[ This is a simulated vim editor. Type :q to exit ]\n`;
    } else {
        this.output.textContent += 'vim: missing filename\n';
    }
};

TerminalSimulator.prototype.tarArchive = function(args) {
    const options = args.join(' ');
    if (options.includes('-c') && options.includes('-z') && options.includes('-f')) {
        const archiveIndex = args.indexOf('-f') + 1;
        const archiveName = args[archiveIndex];
        const files = args.slice(archiveIndex + 1);
        if (archiveName && files.length > 0) {
            this.output.textContent += `tar: creating gzipped tar archive '${archiveName}'\n`;
            files.forEach(file => {
                this.output.textContent += `tar: adding '${file}' to archive\n`;
            });
            this.output.textContent += `tar: gzipped tar archive created successfully\n`;
        } else {
            this.output.textContent += 'tar: missing archive name or files\n';
        }
    } else if (options.includes('-c') && options.includes('-f')) {
        const archiveIndex = args.indexOf('-f') + 1;
        const archiveName = args[archiveIndex];
        const files = args.slice(archiveIndex + 1);
        if (archiveName && files.length > 0) {
            this.output.textContent += `tar: creating archive '${archiveName}'\n`;
            files.forEach(file => {
                this.output.textContent += `tar: adding '${file}' to archive\n`;
            });
            this.output.textContent += `tar: archive created successfully\n`;
        } else {
            this.output.textContent += 'tar: missing archive name or files\n';
        }
    } else if (options.includes('-x') && options.includes('-f')) {
        const archiveIndex = args.indexOf('-f') + 1;
        const archiveName = args[archiveIndex];
        if (archiveName) {
            this.output.textContent += `tar: extracting archive '${archiveName}'\n`;
            this.output.textContent += `tar: archive extracted successfully\n`;
        } else {
            this.output.textContent += 'tar: missing archive name\n';
        }
    } else {
        this.output.textContent += 'tar: invalid options\n';
        this.output.textContent += 'Usage: tar -cf <archive> <files>  (create)\n';
        this.output.textContent += '       tar -czf <archive.tar.gz> <files>  (create gzipped)\n';
        this.output.textContent += '       tar -xf <archive>          (extract)\n';
    }
};

TerminalSimulator.prototype.gzipCompress = function(args) {
    const filename = args[0];
    if (filename) {
        this.output.textContent += `gzip: compressing '${filename}'\n`;
        this.output.textContent += `Original size: 1024 bytes\n`;
        this.output.textContent += `Compressed size: 512 bytes\n`;
        this.output.textContent += `Compression ratio: 50%\n`;
    } else {
        this.output.textContent += 'gzip: missing filename\n';
    }
};

TerminalSimulator.prototype.gunzipDecompress = function(args) {
    const filename = args[0];
    if (filename) {
        this.output.textContent += `gunzip: decompressing '${filename}'\n`;
        this.output.textContent += `Original size: 512 bytes\n`;
        this.output.textContent += `Decompressed size: 1024 bytes\n`;
        this.output.textContent += `Compression ratio: 50%\n`;
    } else {
        this.output.textContent += 'gunzip: missing filename\n';
    }
};

TerminalSimulator.prototype.bzip2Compress = function(args) {
    const filename = args[0];
    if (filename) {
        this.output.textContent += `bzip2: compressing '${filename}'\n`;
        this.output.textContent += `Original size: 1024 bytes\n`;
        this.output.textContent += `Compressed size: 256 bytes\n`;
        this.output.textContent += `Compression ratio: 75%\n`;
    } else {
        this.output.textContent += 'bzip2: missing filename\n';
    }
};

TerminalSimulator.prototype.bunzip2Decompress = function(args) {
    const filename = args[0];
    if (filename) {
        this.output.textContent += `bunzip2: decompressing '${filename}'\n`;
        this.output.textContent += `Original size: 256 bytes\n`;
        this.output.textContent += `Decompressed size: 1024 bytes\n`;
        this.output.textContent += `Compression ratio: 75%\n`;
    } else {
        this.output.textContent += 'bunzip2: missing filename\n';
    }
};

TerminalSimulator.prototype.killProcess = function(args) {
    const pid = args[0];
    if (pid) {
        this.output.textContent += `kill: sending signal to process ${pid}\n`;
        this.output.textContent += `kill: process ${pid} terminated\n`;
    } else {
        this.output.textContent += 'kill: missing process ID\n';
    }
};

TerminalSimulator.prototype.topProcessMonitor = function(args) {
    this.output.textContent += `top - ${new Date().toLocaleTimeString()} up 1 day, 2:34, 1 user, load average: 0.52, 0.58, 0.59\n`;
    this.output.textContent += `Tasks: 107 total,   1 running, 106 sleeping,   0 stopped,   0 zombie\n`;
    this.output.textContent += `%Cpu(s):  5.9 us,  2.3 sy,  0.0 ni, 91.8 id,  0.0 wa,  0.0 hi,  0.0 si,  0.0 st\n`;
    this.output.textContent += `MiB Mem :   2048.0 total,    512.0 free,   1024.0 used,    512.0 buff/cache\n`;
    this.output.textContent += `MiB Swap:   1024.0 total,    896.0 free,    128.0 used.    896.0 avail Mem\n\n`;
    this.output.textContent += `  PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND\n`;
    this.output.textContent += ` 1234 user      20   0  123456   8192   4096 S   5.0   0.4   0:01.23 bash\n`;
    this.output.textContent += ` 5678 user      20   0  234567  16384   8192 S   2.5   0.8   0:00.45 node\n`;
    this.output.textContent += ` 9012 user      20   0   98765   4096   2048 S   1.2   0.2   0:00.12 top\n`;
};

TerminalSimulator.prototype.htopCommand = function(args) {
    this.output.textContent += `  PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND\n`;
    this.output.textContent += ` 1234 user      20   0  123456   8192   4096 S   5.0   0.4   0:01.23 bash\n`;
    this.output.textContent += ` 5678 user      20   0  234567  16384   8192 R   2.5   0.8   0:00.45 htop\n`;
    this.output.textContent += ` 9012 user      20   0   98765   4096   2048 S   1.2   0.2   0:00.12 systemd\n`;
    this.output.textContent += ` F1Help  F2Setup  F3Search  F4Filter  F5Tree  F6SortBy  F7Nice  F8Nice  F9Kill  F10Quit\n`;
};

TerminalSimulator.prototype.pkillCommand = function(args) {
    const pattern = args[0];
    if (pattern) {
        this.output.textContent += `pkill: killing processes matching '${pattern}'\n`;
        this.output.textContent += `pkill: process 1234 killed\n`;
    } else {
        this.output.textContent += 'pkill: missing pattern\n';
    }
};

TerminalSimulator.prototype.killallCommand = function(args) {
    const name = args[0];
    if (name) {
        this.output.textContent += `killall: killing all processes named '${name}'\n`;
        this.output.textContent += `killall: process 1234 killed\n`;
    } else {
        this.output.textContent += 'killall: missing process name\n';
    }
};

TerminalSimulator.prototype.pgrepCommand = function(args) {
    const pattern = args[0];
    if (pattern) {
        this.output.textContent += `1234\n`;
        this.output.textContent += `5678\n`;
    } else {
        this.output.textContent += 'pgrep: missing pattern\n';
    }
};

TerminalSimulator.prototype.pidofCommand = function(args) {
    const name = args[0];
    if (name) {
        this.output.textContent += `1234 5678\n`;
    } else {
        this.output.textContent += 'pidof: missing process name\n';
    }
};

TerminalSimulator.prototype.bgCommand = function(args) {
    const job = args[0] || '%1';
    this.output.textContent += `bg: job ${job} continued in background\n`;
};

TerminalSimulator.prototype.fgCommand = function(args) {
    const job = args[0] || '%1';
    this.output.textContent += `fg: job ${job} brought to foreground\n`;
};

TerminalSimulator.prototype.lsofCommand = function(args) {
    this.output.textContent += `COMMAND  PID USER   FD   TYPE DEVICE SIZE/OFF NODE NAME\n`;
    this.output.textContent += `bash    1234 user  cwd    DIR    8,1     4096    2 /\n`;
    this.output.textContent += `bash    1234 user  rtd    DIR    8,1     4096    2 /\n`;
    this.output.textContent += `bash    1234 user  txt    REG    8,1   123456  123 /bin/bash\n`;
    this.output.textContent += `bash    1234 user  mem    REG    8,1   234567  456 /lib/libc.so.6\n`;
};

TerminalSimulator.prototype.trapCommand = function(args) {
    const signal = args[0];
    const command = args.slice(1).join(' ');
    if (signal && command) {
        this.output.textContent += `trap: setting trap for signal ${signal} to '${command}'\n`;
    } else {
        this.output.textContent += 'trap: missing signal or command\n';
    }
};

TerminalSimulator.prototype.waitCommand = function(args) {
    const pid = args[0];
    if (pid) {
        this.output.textContent += `wait: waiting for process ${pid}\n`;
        this.output.textContent += `wait: process ${pid} finished\n`;
    } else {
        this.output.textContent += 'wait: missing process ID\n';
    }
};

TerminalSimulator.prototype.nohupCommand = function(args) {
    const command = args.join(' ');
    if (command) {
        this.output.textContent += `nohup: running '${command}' in background\n`;
        this.output.textContent += `nohup: appending output to 'nohup.out'\n`;
    } else {
        this.output.textContent += 'nohup: missing command\n';
    }
};
