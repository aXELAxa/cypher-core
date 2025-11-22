// File Operations Commands for TerminalSimulator
// These methods should be added to the TerminalSimulator prototype

TerminalSimulator.prototype.listDirectory = function(args, pipedInput = '', piped = false) {
    let showAll = false;
    let longFormat = false;
    let recursive = false;
    let path = '.';

    // Parse options
    for (let arg of args) {
        if (arg.startsWith('-')) {
            if (arg.includes('a')) showAll = true;
            if (arg.includes('l')) longFormat = true;
            if (arg.includes('R')) recursive = true;
        } else {
            path = arg;
        }
    }

    if (piped && pipedInput.trim()) {
        // Handle piped input
        const items = pipedInput.trim().split('\n');
        if (longFormat) {
            this.output.textContent += 'total ' + items.length + '\n';
            items.forEach(item => {
                const perms = '-rw-r--r--';
                const size = 1024;
                const modified = 'Jan 1 12:00';
                this.output.textContent += `${perms} 1 user user ${size} ${modified} ${item}\n`;
            });
        } else {
            this.output.textContent += items.join(' ') + '\n';
        }
        return;
    }

    const resolvedPath = this.resolvePath(path);
    const dir = this.getDirectory(path);
    if (!dir || dir.type !== 'directory') {
        this.output.textContent += `ls: cannot access '${path}': No such file or directory\n`;
        return;
    }

    const items = Object.keys(dir.contents);

    let filteredItems = items;
    if (!showAll) {
        filteredItems = items.filter(item => !item.startsWith('.'));
    }

    if (longFormat) {
        // Long format: permissions size modified name
        this.output.textContent += 'total ' + filteredItems.length + '\n';
        filteredItems.forEach(item => {
            const entry = dir.contents[item];
            const perms = entry.permissions || (entry.type === 'directory' ? 'drwxr-xr-x' : '-rw-r--r--');
            const size = entry.size || 4096;
            const modified = entry.modified || 'Jan 1 12:00';
            this.output.textContent += `${perms} 1 user user ${size} ${modified} ${item}\n`;
        });
    } else {
        // Short format
        this.output.textContent += filteredItems.join(' ') + '\n';
    }

    // Recursive listing
    if (recursive) {
        for (const [name, item] of Object.entries(dir.contents)) {
            if (item.type === 'directory' && (showAll || !name.startsWith('.'))) {
                this.output.textContent += `\n${path}/${name}:\n`;
                const subItems = Object.keys(item.contents);
                let filteredSubItems = subItems;
                if (!showAll) {
                    filteredSubItems = subItems.filter(subItem => !subItem.startsWith('.'));
                }
                if (longFormat) {
                    this.output.textContent += 'total ' + filteredSubItems.length + '\n';
                    filteredSubItems.forEach(subItem => {
                        const subEntry = item.contents[subItem];
                        const perms = subEntry.permissions || (subEntry.type === 'directory' ? 'drwxr-xr-x' : '-rw-r--r--');
                        const size = subEntry.size || 4096;
                        const modified = subEntry.modified || 'Jan 1 12:00';
                        this.output.textContent += `${perms} 1 user user ${size} ${modified} ${subItem}\n`;
                    });
                } else {
                    this.output.textContent += filteredSubItems.join(' ') + '\n';
                }
            }
        }
    }
};

TerminalSimulator.prototype.changeDirectory = function(args) {
    const path = args[0];
    if (!path || path === '~') {
        this.previousDirectory = this.currentDirectory;
        this.currentDirectory = '~';
        this.prompt.textContent = 'user@linux-simulator:~$ ';
    } else if (path === '-') {
        if (this.previousDirectory) {
            const temp = this.currentDirectory;
            this.currentDirectory = this.previousDirectory;
            this.previousDirectory = temp;
            this.prompt.textContent = `user@linux-simulator:${this.currentDirectory}$ `;
            this.output.textContent += `${this.currentDirectory}\n`;
        } else {
            this.output.textContent += 'cd: no previous directory\n';
        }
    } else if (path === '..') {
        this.previousDirectory = this.currentDirectory;
        if (this.currentDirectory === '~') {
            this.currentDirectory = '/';
            this.prompt.textContent = 'user@linux-simulator:/$ ';
        } else if (this.currentDirectory === '/') {
            // Stay at root
        } else {
            // For subdirectories, would need path parsing, simplified
            this.output.textContent += 'cd: .. not fully implemented for subdirectories\n';
        }
    } else if (path === '/' || path === '.') {
        this.previousDirectory = this.currentDirectory;
        if (path === '/') {
            this.currentDirectory = '/';
            this.prompt.textContent = 'user@linux-simulator:/$ ';
        }
        // . does nothing
    } else {
        if (this.pathExists(path)) {
            this.previousDirectory = this.currentDirectory;
            this.currentDirectory = this.resolvePath(path);
            this.prompt.textContent = `user@linux-simulator:${this.currentDirectory}$ `;
        } else {
            this.output.textContent += `cd: ${path}: No such file or directory\n`;
        }
    }
};

TerminalSimulator.prototype.printWorkingDirectory = function() {
    this.output.textContent += `${this.currentDirectory}\n`;
};

TerminalSimulator.prototype.concatenateFile = function(args) {
    if (args.includes('>>')) {
        const appendIndex = args.indexOf('>>');
        const sourceFile = args[appendIndex - 1];
        const destFile = args[appendIndex + 1];
        if (sourceFile && destFile) {
            this.output.textContent += `cat: appended '${sourceFile}' to '${destFile}'\n`;
        } else {
            this.output.textContent += 'cat: missing file operand\n';
        }
    } else {
        const filename = args[0];
        if (filename === 'hello.txt') {
            this.output.textContent += 'Hello, Linux learner!\nWelcome to the terminal simulator.\n';
        } else {
            this.output.textContent += `cat: ${filename}: No such file or directory\n`;
        }
    }
};

TerminalSimulator.prototype.echo = function(args) {
    this.output.textContent += args.join(' ') + '\n';
};

TerminalSimulator.prototype.makeDirectory = function(args) {
    if (args.length === 0) {
        this.output.textContent += 'mkdir: missing operand\n';
        return;
    }

    for (const dirname of args) {
        const pathParts = dirname.split('/');
        let currentDir = this.fileSystem[this.currentDirectory];

        for (let i = 0; i < pathParts.length - 1; i++) {
            const part = pathParts[i];
            if (part === '' || part === '~') continue;
            if (part === '..') {
                // Simplified: assume no parent navigation
                this.output.textContent += `mkdir: cannot create directory '${dirname}': No such file or directory\n`;
                return;
            }
            if (!currentDir.contents[part] || currentDir.contents[part].type !== 'directory') {
                this.output.textContent += `mkdir: cannot create directory '${dirname}': No such file or directory\n`;
                return;
            }
            currentDir = currentDir.contents[part];
        }

        const newDirName = pathParts[pathParts.length - 1];
        if (currentDir.contents[newDirName]) {
            this.output.textContent += `mkdir: cannot create directory '${dirname}': File exists\n`;
        } else {
            currentDir.contents[newDirName] = { type: 'directory', contents: {} };
            this.output.textContent += `mkdir: created directory '${dirname}'\n`;
        }
    }
};

TerminalSimulator.prototype.removeFile = function(args) {
    let recursive = false;
    let force = false;
    let files = [];

    // Parse options
    for (let arg of args) {
        if (arg === '-r' || arg === '-R' || arg === '--recursive') {
            recursive = true;
        } else if (arg === '-f' || arg === '--force') {
            force = true;
        } else if (arg === '--') {
            // End of options
            break;
        } else if (!arg.startsWith('-')) {
            files.push(arg);
        }
    }

    if (files.length === 0) {
        this.output.textContent += 'rm: missing operand\n';
        return;
    }

    for (let file of files) {
        const resolvedPath = this.resolvePath(file);
        const parts = resolvedPath.split('/').filter(p => p);
        let currentDir = this.fileSystem['/'];
        let itemName = parts[parts.length - 1];
        let parentDir = currentDir;

        // Navigate to the parent directory
        for (let i = 0; i < parts.length - 1; i++) {
            const part = parts[i];
            if (part === '~') {
                currentDir = this.fileSystem['~'];
            } else if (currentDir.contents && currentDir.contents[part]) {
                currentDir = currentDir.contents[part];
            } else {
                this.output.textContent += `rm: cannot remove '${file}': No such file or directory\n`;
                return;
            }
            parentDir = currentDir;
        }

        if (!parentDir.contents[itemName]) {
            this.output.textContent += `rm: cannot remove '${file}': No such file or directory\n`;
            return;
        }

        const item = parentDir.contents[itemName];
        if (item.type === 'directory' && !recursive) {
            this.output.textContent += `rm: cannot remove '${file}': Is a directory\n`;
            return;
        }

        if (item.type === 'directory' && recursive) {
            // Recursively remove directory contents
            this.removeDirectoryRecursive(item);
        }

        // Remove the item from this.fileSystem
        delete parentDir.contents[itemName];
        this.output.textContent += `rm: removed '${file}'\n`;
    }
};

TerminalSimulator.prototype.removeDirectoryRecursive = function(dir) {
    for (const [name, item] of Object.entries(dir.contents)) {
        if (item.type === 'directory') {
            this.removeDirectoryRecursive(item);
        }
        delete dir.contents[name];
    }
};

TerminalSimulator.prototype.touchFile = function(args) {
    const filename = args[0];
    if (!filename) {
        this.output.textContent += 'touch: missing file operand\n';
        return;
    }

    const pathParts = filename.split('/');
    let currentDir = this.fileSystem[this.currentDirectory];

    // Navigate to the directory where the file should be created
    for (let i = 0; i < pathParts.length - 1; i++) {
        const part = pathParts[i];
        if (part && part !== '.' && part !== '~') {
            if (!currentDir.contents[part] || currentDir.contents[part].type !== 'directory') {
                this.output.textContent += `touch: cannot touch '${filename}': No such file or directory\n`;
                return;
            }
            currentDir = currentDir.contents[part];
        }
    }

    const newFileName = pathParts[pathParts.length - 1];
    if (currentDir.contents[newFileName]) {
        // File exists, update modified time (simulated)
        this.output.textContent += `touch: updated '${filename}'\n`;
    } else {
        currentDir.contents[newFileName] = { type: 'file', content: '', permissions: '-rw-r--r--', size: 0, modified: new Date().toISOString().split('T')[0] };
        this.output.textContent += `touch: created file '${filename}'\n`;
    }
};

TerminalSimulator.prototype.copyFile = function(args) {
    let recursive = false;
    let src = null;
    let dst = null;

    // Parse options
    for (let i = 0; i < args.length; i++) {
        if (args[i] === '-r' || args[i] === '--recursive') {
            recursive = true;
        } else if (!src) {
            src = args[i];
        } else if (!dst) {
            dst = args[i];
        }
    }

    if (!src || !dst) {
        this.output.textContent += 'cp: missing file operand\n';
        return;
    }

    const currentDir = this.fileSystem[this.currentDirectory];
    const srcParts = src.split('/');
    const dstParts = dst.split('/');

    // Resolve source path
    let srcDir = currentDir;
    let srcName = srcParts[srcParts.length - 1];
    for (let i = 0; i < srcParts.length - 1; i++) {
        const part = srcParts[i];
        if (part && part !== '.' && part !== '~') {
            if (!srcDir.contents[part] || srcDir.contents[part].type !== 'directory') {
                this.output.textContent += `cp: cannot stat '${src}': No such file or directory\n`;
                return;
            }
            srcDir = srcDir.contents[part];
        }
    }

    if (!srcDir.contents[srcName]) {
        this.output.textContent += `cp: cannot stat '${src}': No such file or directory\n`;
        return;
    }

    const srcItem = srcDir.contents[srcName];

    // Resolve destination path
    let dstDir = currentDir;
    let dstName = dstParts[dstParts.length - 1];
    for (let i = 0; i < dstParts.length - 1; i++) {
        const part = dstParts[i];
        if (part && part !== '.' && part !== '~') {
            if (!dstDir.contents[part] || dstDir.contents[part].type !== 'directory') {
                this.output.textContent += `cp: cannot create regular file '${dst}': No such file or directory\n`;
                return;
            }
            dstDir = dstDir.contents[part];
        }
    }

    // Check if destination exists and is a directory
    if (dstDir.contents[dstName] && dstDir.contents[dstName].type === 'directory') {
        dstDir = dstDir.contents[dstName];
        dstName = srcName;
    }

    // Perform copy
    if (srcItem.type === 'file') {
        dstDir.contents[dstName] = { type: 'file', content: srcItem.content };
        this.output.textContent += `cp: copied '${src}' to '${dst}'\n`;
    } else if (srcItem.type === 'directory') {
        if (!recursive) {
            this.output.textContent += `cp: -r not specified; omitting directory '${src}'\n`;
            return;
        }
        dstDir.contents[dstName] = this.deepCopyDirectory(srcItem);
        this.output.textContent += `cp: copied '${src}' to '${dst}'\n`;
    }
};

TerminalSimulator.prototype.deepCopyDirectory = function(dir) {
    const copy = { type: 'directory', contents: {} };
    for (const [name, item] of Object.entries(dir.contents)) {
        if (item.type === 'file') {
            copy.contents[name] = { type: 'file', content: item.content };
        } else if (item.type === 'directory') {
            copy.contents[name] = this.deepCopyDirectory(item);
        }
    }
    return copy;
};

TerminalSimulator.prototype.moveFile = function(args) {
    const src = args[0];
    const dst = args[1];
    if (!src || !dst) {
        this.output.textContent += 'mv: missing file operand\n';
        return;
    }

    const currentDir = this.fileSystem[this.currentDirectory];
    const srcParts = src.split('/');
    const dstParts = dst.split('/');

    // Resolve source path
    let srcDir = currentDir;
    let srcName = srcParts[srcParts.length - 1];
    for (let i = 0; i < srcParts.length - 1; i++) {
        const part = srcParts[i];
        if (part && part !== '.' && part !== '~') {
            if (!srcDir.contents[part] || srcDir.contents[part].type !== 'directory') {
                this.output.textContent += `mv: cannot stat '${src}': No such file or directory\n`;
                return;
            }
            srcDir = srcDir.contents[part];
        }
    }

    if (!srcDir.contents[srcName]) {
        this.output.textContent += `mv: cannot stat '${src}': No such file or directory\n`;
        return;
    }

    const srcItem = srcDir.contents[srcName];

    // Resolve destination path
    let dstDir = currentDir;
    let dstName = dstParts[dstParts.length - 1];
    for (let i = 0; i < dstParts.length - 1; i++) {
        const part = dstParts[i];
        if (part && part !== '.' && part !== '~') {
            if (!dstDir.contents[part] || dstDir.contents[part].type !== 'directory') {
                this.output.textContent += `mv: cannot create regular file '${dst}': No such file or directory\n`;
                return;
            }
            dstDir = dstDir.contents[part];
        }
    }

    // If destination is a directory, move inside it
    if (dstDir.contents[dstName] && dstDir.contents[dstName].type === 'directory') {
        dstDir = dstDir.contents[dstName];
        dstName = srcName;
    }

    // Check if destination already exists
    if (dstDir.contents[dstName]) {
        this.output.textContent += `mv: cannot move '${src}' to '${dst}': File exists\n`;
        return;
    }

    // Move the item
    dstDir.contents[dstName] = srcItem;
    delete srcDir.contents[srcName];
    this.output.textContent += `mv: moved '${src}' to '${dst}'\n`;
};

TerminalSimulator.prototype.findFiles = function(args) {
    const path = args[0] || '.';
    let namePattern = null;
    let sizePattern = null;

    // Parse arguments for -name and -size options
    for (let i = 1; i < args.length; i += 2) {
        if (args[i] === '-name' && args[i + 1]) {
            namePattern = args[i + 1];
        } else if (args[i] === '-size' && args[i + 1]) {
            sizePattern = args[i + 1];
        }
    }

    this.output.textContent += `find: searching in '${path}'\n`;

    // Mock search results based on options
    if (namePattern) {
        if (namePattern === '*.txt') {
            this.output.textContent += './hello.txt\n';
        } else if (namePattern === 'hello.txt') {
            this.output.textContent += './hello.txt\n';
        } else {
            this.output.textContent += `find: no files found matching '${namePattern}'\n`;
        }
    } else if (sizePattern) {
        if (sizePattern === '+100M') {
            this.output.textContent += './large_file.dat\n';
        } else {
            this.output.textContent += `find: no files found with size '${sizePattern}'\n`;
        }
    } else {
        this.output.textContent += './hello.txt\n';
        this.output.textContent += './Documents/\n';
        this.output.textContent += './Downloads/\n';
        this.output.textContent += './Desktop/\n';
    }
};

TerminalSimulator.prototype.grepSearch = function(args) {
    let pattern = null;
    let recursive = false;
    let caseInsensitive = false;
    let invertMatch = false;
    let files = [];

    // Parse arguments for options
    for (let i = 0; i < args.length; i++) {
        if (args[i] === '-r' || args[i] === '--recursive') {
            recursive = true;
        } else if (args[i] === '-i' || args[i] === '--ignore-case') {
            caseInsensitive = true;
        } else if (args[i] === '-v' || args[i] === '--invert-match') {
            invertMatch = true;
        } else if (!pattern) {
            pattern = args[i];
        } else {
            files.push(args[i]);
        }
    }

    if (!pattern) {
        this.output.textContent += 'grep: missing pattern\n';
        return;
    }

    this.output.textContent += `grep: searching for '${pattern}'`;
    if (recursive) this.output.textContent += ' (recursive)';
    if (caseInsensitive) this.output.textContent += ' (case-insensitive)';
    if (invertMatch) this.output.textContent += ' (invert match)';
    this.output.textContent += '\n';

    // Mock search results
    if (files.length === 0 || files.includes('hello.txt')) {
        if (!invertMatch) {
            this.output.textContent += 'hello.txt:Welcome to the terminal simulator.\n';
        }
    }

    if (recursive) {
        // Mock recursive search results
        this.output.textContent += './Documents/notes.txt:This is a note.\n';
        this.output.textContent += './Downloads/file.txt:Sample content.\n';
    }

    if (files.length > 0 && !files.includes('hello.txt') && !recursive) {
        this.output.textContent += `grep: ${files[0]}: No such file or directory\n`;
    }
};

TerminalSimulator.prototype.locateFile = function(args) {
    const pattern = args[0];
    if (pattern) {
        this.output.textContent += `locate: searching for '${pattern}'\n`;
        // Mock search results
        if (pattern === 'hello.txt') {
            this.output.textContent += '/home/user/hello.txt\n';
        } else if (pattern === '*.txt') {
            this.output.textContent += '/home/user/hello.txt\n';
            this.output.textContent += '/home/user/Documents/notes.txt\n';
        } else {
            this.output.textContent += `locate: no entries found for '${pattern}'\n`;
        }
    } else {
        this.output.textContent += 'locate: missing pattern\n';
    }
};

TerminalSimulator.prototype.whichCommand = function(args) {
    const command = args[0];
    if (command) {
        const paths = ['/usr/bin', '/bin', '/usr/local/bin'];
        let found = false;
        const commands = [
            'ls', 'cd', 'pwd', 'cat', 'echo', 'grep', 'find', 'ps', 'df', 'du',
            'chmod', 'chown', 'ping', 'ifconfig', 'netstat', 'wget', 'curl',
            'ssh', 'hostname', 'dig', 'apt', 'yum', 'nano', 'vim', 'tar',
            'gzip', 'kill', 'top', 'lscpu', 'lsblk', 'lspci', 'lshw', 'free',
            'dmidecode', 'hdparm', 'locate', 'which', 'whereis', 'awk', 'sed'
        ];
        for (const path of paths) {
            if (commands.includes(command)) {
                this.output.textContent += `${path}/${command}\n`;
                found = true;
                break;
            }
        }
        if (!found) {
            this.output.textContent += `which: no ${command} in (${paths.join(':')})\n`;
        }
    } else {
        this.output.textContent += 'which: missing command\n';
    }
};

TerminalSimulator.prototype.whereisCommand = function(args) {
    const command = args[0];
    if (command) {
        this.output.textContent += `${command}: /usr/bin/${command} /usr/share/man/man1/${command}.1.gz\n`;
    } else {
        this.output.textContent += 'whereis: missing command\n';
    }
};

TerminalSimulator.prototype.awkCommand = function(args) {
    const script = args[0];
    const file = args[1];
    if (script && file) {
        if (file === 'hello.txt') {
            if (script === "'{print $1}'") {
                this.output.textContent += 'Hello,\n';
            } else if (script === "'{print NR}'") {
                this.output.textContent += '1\n2\n';
            } else {
                this.output.textContent += 'awk: processing hello.txt\n';
            }
        } else {
            this.output.textContent += `awk: ${file}: No such file or directory\n`;
        }
    } else {
        this.output.textContent += 'awk: missing script or file\n';
    }
};

TerminalSimulator.prototype.sedCommand = function(args) {
    const script = args[0];
    const file = args[1];
    if (script && file) {
        if (file === 'hello.txt') {
            if (script === "'s/Hello/Hi/'") {
                this.output.textContent += 'Hi, Linux learner!\nWelcome to the terminal simulator.\n';
            } else if (script === "'s/Linux/Unix/'") {
                this.output.textContent += 'Hello, Unix learner!\nWelcome to the terminal simulator.\n';
            } else {
                this.output.textContent += 'sed: processing hello.txt\n';
            }
        } else {
            this.output.textContent += `sed: ${file}: No such file or directory\n`;
        }
    } else {
        this.output.textContent += 'sed: missing script or file\n';
    }
};

TerminalSimulator.prototype.sortCommand = function(args) {
    let reverse = false;
    let numeric = false;
    let file = null;

    // Parse arguments for options
    for (let arg of args) {
        if (arg === '-r') {
            reverse = true;
        } else if (arg === '-n') {
            numeric = true;
        } else if (!file) {
            file = arg;
        }
    }

    if (!file) {
        this.output.textContent += 'sort: missing file operand\n';
        return;
    }

    if (file === 'hello.txt') {
        let lines = ['Hello, Linux learner!', 'Welcome to the terminal simulator.'];
        if (numeric) {
            lines.sort((a, b) => {
                let na = parseFloat(a) || 0;
                let nb = parseFloat(b) || 0;
                return na - nb;
            });
        } else {
            lines.sort();
        }
        if (reverse) {
            lines.reverse();
        }
        this.output.textContent += lines.join('\n') + '\n';
    } else {
        this.output.textContent += `sort: ${file}: No such file or directory\n`;
    }
};
