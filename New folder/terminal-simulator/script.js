// Linux Terminal Simulator with SQLite Persistence
class TerminalSimulator {
    constructor() {
        this.output = document.getElementById('output');
        this.input = document.getElementById('command-input');
        this.prompt = document.getElementById('prompt');
        this.commandHistory = [];
        this.historyIndex = -1;
        this.currentDirectory = '~';
        this.previousDirectory = '~';
        this.directoryStack = ['~'];
        this.fileSystem = this.initializeFileSystem();

        // Wait for database to initialize, then load state
        this.initPersistence();

        this.setupEventListeners();
        this.displayWelcomeMessage();
    }

    async initPersistence() {
        // Wait for database to be ready
        while (!dbManager.db) {
            await new Promise(resolve => setTimeout(resolve, 10));
        }

        // Load persisted state from database
        this.loadState();

        // Apply settings
        this.applySettings();
    }

    applySettings() {
        // Apply theme from settings
        const theme = settingsManager.getSetting('theme');
        document.body.className = theme;

        // Apply prompt from settings
        const promptText = settingsManager.getSetting('prompt');
        this.prompt.textContent = promptText;
    }

    initializeFileSystem() {
        return {
            '~': {
                type: 'directory',
                contents: {
                    '.bashrc': { type: 'file', content: '# Bash configuration', permissions: '-rw-r--r--', size: 256, modified: 'Jan 1 12:00' },
                    '.profile': { type: 'file', content: '# Profile script', permissions: '-rw-r--r--', size: 128, modified: 'Jan 1 12:00' },
                    'Documents': { type: 'directory', contents: {}, permissions: 'drwxr-xr-x', size: 4096, modified: 'Jan 1 12:00' },
                    'Downloads': { type: 'directory', contents: {}, permissions: 'drwxr-xr-x', size: 4096, modified: 'Jan 1 12:00' },
                    'Desktop': { type: 'directory', contents: {}, permissions: 'drwxr-xr-x', size: 4096, modified: 'Jan 1 12:00' },
                    'hello.txt': { type: 'file', content: 'Hello, Linux learner!\nWelcome to the terminal simulator.', permissions: '-rw-r--r--', size: 64, modified: 'Jan 1 12:00' }
                }
            },
            '/': {
                type: 'directory',
                contents: {
                    'bin': { type: 'directory', contents: {}, permissions: 'drwxr-xr-x', size: 4096, modified: 'Jan 1 12:00' },
                    'etc': { type: 'directory', contents: {}, permissions: 'drwxr-xr-x', size: 4096, modified: 'Jan 1 12:00' },
                    'home': { type: 'directory', contents: { 'user': { type: 'directory', contents: {}, permissions: 'drwxr-xr-x', size: 4096, modified: 'Jan 1 12:00' } }, permissions: 'drwxr-xr-x', size: 4096, modified: 'Jan 1 12:00' },
                    'usr': { type: 'directory', contents: {}, permissions: 'drwxr-xr-x', size: 4096, modified: 'Jan 1 12:00' },
                    'var': { type: 'directory', contents: {}, permissions: 'drwxr-xr-x', size: 4096, modified: 'Jan 1 12:00' }
                }
            }
        };
    }

    setupEventListeners() {
        this.input.addEventListener('keydown', (e) => {
            if (e.ctrlKey) {
                switch(e.key.toLowerCase()) {
                    case 'c':
                        e.preventDefault();
                        this.output.textContent += '^C\n';
                        this.input.value = '';
                        break;
                    case 'd':
                        e.preventDefault();
                        this.output.textContent += 'logout\n';
                        this.input.value = '';
                        break;
                    case 'z':
                        e.preventDefault();
                        this.output.textContent += '[1]+  Stopped                 command\n';
                        this.input.value = '';
                        break;
                    case 'l':
                        e.preventDefault();
                        this.clearScreen();
                        break;
                }
            } else {
                switch(e.key) {
                    case 'Enter':
                        this.executeCommand();
                        break;
                    case 'ArrowUp':
                        e.preventDefault();
                        this.navigateHistory('up');
                        break;
                    case 'ArrowDown':
                        e.preventDefault();
                        this.navigateHistory('down');
                        break;
                    case 'Tab':
                        e.preventDefault();
                        this.tabComplete();
                        break;
                }
            }
        });
    }

    displayWelcomeMessage() {
        const welcome = `
Welcome to Linux Terminal Simulator v1.0
Type 'help' for available commands or 'man <command>' for detailed help.
Current directory: ${this.currentDirectory}
`;
        this.output.textContent += welcome;
    }

    executeCommand() {
        const command = this.input.value.trim();
        if (command) {
            this.commandHistory.push(command);
            this.historyIndex = this.commandHistory.length;
            this.output.textContent += `\n${this.prompt.textContent}${command}\n`;
            this.processCommand(command);
            // Save state after command execution
            this.saveState();
        }
        this.input.value = '';
        this.scrollToBottom();
    }

    processCommand(command) {
        if (command.includes('|')) {
            const parts = command.split('|').map(s => s.trim());
            let pipedInput = '';
            for (let part of parts) {
                const subParts = part.split(' ');
                const subCmd = subParts[0].toLowerCase();
                const subArgs = subParts.slice(1);
                pipedInput = this.executeCommandWithInput(subCmd, subArgs, pipedInput);
            }
            this.output.textContent += pipedInput;
            return;
        }
        const parts = command.split(' ');
        const cmd = parts[0].toLowerCase();
        const args = parts.slice(1);
        switch(cmd) {
            case 'help':
                this.showHelp();
                break;
            case 'ls':
                this.listDirectory(args);
                break;
            case 'cd':
                this.changeDirectory(args);
                break;
            case 'pwd':
                this.printWorkingDirectory();
                break;
            case 'cat':
                this.concatenateFile(args);
                break;
            case 'echo':
                this.echo(args);
                break;
            case 'clear':
                this.clearScreen();
                break;
            case 'whoami':
                this.whoAmI();
                break;
            case 'date':
                this.showDate();
                break;
            case 'uname':
                this.uname(args);
                break;
            case 'man':
                this.manual(args);
                break;
            case 'mkdir':
                this.makeDirectory(args);
                break;
            case 'rm':
                this.removeFile(args);
                break;
            case 'touch':
                this.touchFile(args);
                break;
            case 'cp':
                this.copyFile(args);
                break;
            case 'mv':
                this.moveFile(args);
                break;
            case 'find':
                this.findFiles(args);
                break;
            case 'grep':
                this.grepSearch(args);
                break;
            case 'locate':
                this.locateFile(args);
                break;
            case 'which':
                this.whichCommand(args);
                break;
            case 'whereis':
                this.whereisCommand(args);
                break;
            case 'awk':
                this.awkCommand(args);
                break;
            case 'sed':
                this.sedCommand(args);
                break;
            case 'sort':
                this.sortCommand(args);
                break;
            case 'head':
                this.headCommand(args);
                break;
            case 'tail':
                this.tailCommand(args);
                break;
            case 'more':
                this.moreCommand(args);
                break;
            case 'less':
                this.lessCommand(args);
                break;
            case 'wc':
                this.wordCount(args);
                break;
            case 'cut':
                this.cutCommand(args);
                break;
            case 'gpg':
                this.gpgCommand(args);
                break;
            case 'shred':
                this.shredCommand(args);
                break;
            case 'diff':
                this.diffCommand(args);
                break;
            case 'source':
                this.sourceCommand(args);
                break;
            case 'tee':
                this.teeCommand(args);
                break;
            case 'ln':
                this.linkCommand(args);
                break;
            case 'ps':
                this.processStatus(args);
                break;
            case 'df':
                this.diskFree(args);
                break;
            case 'du':
                this.diskUsage(args);
                break;
            case 'chmod':
                this.changeMode(args);
                break;
            case 'chown':
                this.changeOwner(args);
                break;
            case 'ping':
                this.pingHost(args);
                break;
            case 'ifconfig':
                this.interfaceConfig(args);
                break;
            case 'netstat':
                this.networkStats(args);
                break;
            case 'wget':
                this.webGet(args);
                break;
            case 'curl':
                this.curlRequest(args);
                break;
            case 'ssh':
                this.secureShell(args);
                break;
            case 'hostname':
                this.showHostname(args);
                break;
            case 'dig':
                this.domainInfoGroper(args);
                break;
            case 'apt':
                this.aptPackageManager(args);
                break;
            case 'yum':
                this.yumPackageManager(args);
                break;
            case 'nano':
                this.nanoEditor(args);
                break;
            case 'vim':
                this.vimEditor(args);
                break;
            case 'tar':
                this.tarArchive(args);
                break;
            case 'gzip':
                this.gzipCompress(args);
                break;
            case 'gunzip':
                this.gunzipDecompress(args);
                break;
            case 'bzip2':
                this.bzip2Compress(args);
                break;
            case 'bunzip2':
                this.bunzip2Decompress(args);
                break;
            case 'kill':
                this.killProcess(args);
                break;
            case 'top':
                this.topProcessMonitor(args);
                break;
            case 'lscpu':
                this.listCpuInfo(args);
                break;
            case 'lsblk':
                this.listBlockDevices(args);
                break;
            case 'lspci':
                this.listPciDevices(args);
                break;
            case 'lshw':
                this.listHardware(args);
                break;
            case 'free':
                this.freeMemory(args);
                break;
            case 'dmidecode':
                this.dmiDecode(args);
                break;
            case 'hdparm':
                this.hdParm(args);
                break;
            case 'calendar':
                this.calendar(args);
                break;
            case 'ulimit':
                this.ulimitCommand(args);
                break;
            case 'shutdown':
                this.shutdownCommand(args);
                break;
            case 'modprobe':
                this.modprobeCommand(args);
                break;
            case 'dmesg':
                this.dmesgCommand(args);
                break;
            case 'exit':
                this.exitCommand(args);
                break;
            case 'pushd':
                this.pushdCommand(args);
                break;
    case 'popd':
        this.popdCommand(args);
        break;
    case 'history':
        this.showHistory();
        break;
    default:
        this.output.textContent += `${cmd}: command not found\n`;
        }
    }

    executeCommandWithInput(cmd, args, pipedInput) {
        switch(cmd) {
            case 'ls':
                return this.listDirectory(args, true, pipedInput);
            case 'wc':
                return this.wordCount(args, true, pipedInput);
            case 'cut':
                return this.cutCommand(args, true, pipedInput);
            case 'xargs':
                return this.xargsCommand(args, pipedInput);
            default:
                return `Command '${cmd}' not found or not supported in pipes.\n`;
        }
    }

    xargsCommand(args, pipedInput = '') {
        if (!pipedInput.trim()) {
            return 'xargs: missing input\n';
        }
        const command = args[0];
        if (!command) {
            return 'xargs: missing command\n';
        }
        const commandArgs = args.slice(1);
        let output = '';
        const items = pipedInput.trim().split('\n');
        for (let item of items) {
            item = item.trim();
            if (item) {
                output += this.executeCommandWithInput(command, commandArgs.concat([item]), '');
            }
        }
        return output;
    }

    showHelp() {
        const helpText = `
Available commands:
  help          Show this help message
  ls [dir]      List directory contents
  cd [dir]      Change directory
  pwd           Print working directory
  cat [file]    Display file contents
  echo [text]   Display text
  clear         Clear the terminal screen
  whoami        Print current user
  date          Show current date and time
  uname [opt]   Print system information
  man [cmd]     Display manual page for command
  mkdir [dir]   Create directory
  rm [options] [file]...     Remove files or directories
  touch [file]  Create empty file
  cp [src] [dst] Copy file
  mv [src] [dst] Move/rename file
  find [path]   Find files
  grep [pattern] Search text
  head [file]   Display first lines of file
  tail [file]   Display last lines of file
  more [file]   Page through file
  ps            Process status
  df            Disk free
  du [path]     Disk usage
  chmod [mode]  Change file mode
  chown [user]  Change file owner
  ping [host]   Ping host
  ifconfig      Network interface configuration
  netstat       Network statistics
  wget [url]    Download file from web
  curl [url]    Transfer data from server
  ssh [host]    Secure shell connection
  hostname      Show hostname
  dig [domain]  DNS lookup
  apt [cmd]     Debian package manager
  yum [cmd]     Red Hat package manager
  nano [file]   Simple text editor
  vim [file]    Advanced text editor
  tar [opts]    Archive files
  gzip [file]   Compress files
  kill [pid]    Kill process
  top           Process monitor

Navigation:
  Up/Down arrows - Navigate command history
  Tab - Auto-complete commands and paths

Type 'man <command>' for detailed help on a specific command.
`;
        this.output.textContent += helpText;
    }

    echo(args) {
        this.output.textContent += args.join(' ') + '\n';
    }

    clearScreen() {
        this.output.textContent = '';
    }

    navigateHistory(direction) {
        if (direction === 'up' && this.historyIndex > 0) {
            this.historyIndex--;
            this.input.value = this.commandHistory[this.historyIndex];
        } else if (direction === 'down' && this.historyIndex < this.commandHistory.length - 1) {
            this.historyIndex++;
            this.input.value = this.commandHistory[this.historyIndex];
        } else if (direction === 'down' && this.historyIndex === this.commandHistory.length - 1) {
            this.historyIndex = this.commandHistory.length;
            this.input.value = '';
        }
    }

    tabComplete() {
        // Simple tab completion for commands
        const currentInput = this.input.value;
        const commands = [
            'help', 'ls', 'cd', 'pwd', 'cat', 'echo', 'clear', 'whoami', 'date',
            'uname', 'man', 'mkdir', 'rm', 'touch', 'cp', 'mv', 'find', 'grep',
            'locate', 'which', 'whereis', 'awk', 'sed', 'sort', 'head', 'tail',
            'more', 'less', 'wc', 'cut', 'gpg', 'shred', 'diff', 'source', 'tee',
            'ln', 'ps', 'df', 'du', 'chmod', 'chown', 'ping', 'ifconfig',
            'netstat', 'wget', 'curl', 'ssh', 'hostname', 'dig', 'apt', 'yum',
            'nano', 'vim', 'tar', 'gzip', 'gunzip', 'bzip2', 'bunzip2', 'kill',
            'top', 'lscpu', 'lsblk', 'lspci', 'lshw', 'free', 'dmidecode',
            'hdparm', 'calendar', 'ulimit', 'shutdown', 'modprobe', 'dmesg',
            'exit', 'pushd', 'popd'
        ];
        const matchingCommands = commands.filter(cmd => cmd.startsWith(currentInput));
        if (matchingCommands.length === 1) {
            this.input.value = matchingCommands[0];
        } else if (matchingCommands.length > 1) {
            this.output.textContent += '\n' + matchingCommands.join(' ') + '\n' + this.prompt.textContent + currentInput;
        }
    }

    scrollToBottom() {
        this.output.scrollTop = this.output.scrollHeight;
    }

    // Helper method to resolve paths
    resolvePath(path) {
        if (!path || path === '.') {
            return this.currentDirectory;
        }
        if (path === '~') {
            return '~';
        }
        if (path.startsWith('/')) {
            return path;
        }
        // Handle relative paths
        if (this.currentDirectory === '~') {
            return path.startsWith('./') ? '~/' + path.slice(2) : '~/' + path;
        }
        return this.currentDirectory + '/' + path;
    }

    // Check if a path exists in the file system
    pathExists(path) {
        const resolvedPath = this.resolvePath(path);
        const parts = resolvedPath.split('/').filter(p => p);
        let current = this.fileSystem['/'];
        for (let part of parts) {
            if (part === '~') {
                current = this.fileSystem['~'];
            } else if (current.contents && current.contents[part]) {
                current = current.contents[part];
            } else {
                return false;
            }
        }
        return true;
    }

    // Get directory object from path
    getDirectory(path) {
        const resolvedPath = this.resolvePath(path);
        const parts = resolvedPath.split('/').filter(p => p);
        let current = this.fileSystem['/'];
        for (let part of parts) {
            if (part === '~') {
                current = this.fileSystem['~'];
            } else if (current.contents && current.contents[part]) {
                current = current.contents[part];
            } else {
                return null;
            }
        }
        return current;
    }

    grepSearch(args) {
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
    }

    locateFile(args) {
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
    }

    whichCommand(args) {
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
    }

    whereisCommand(args) {
        const command = args[0];
        if (command) {
            this.output.textContent += `${command}: /usr/bin/${command} /usr/share/man/man1/${command}.1.gz\n`;
        } else {
            this.output.textContent += 'whereis: missing command\n';
        }
    }

    awkCommand(args) {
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
    }

    sedCommand(args) {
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
    }

    sortCommand(args) {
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
    }

    headCommand(args) {
        const file = args[0];
        if (!file) {
            this.output.textContent += 'head: missing file operand\n';
            return;
        }
        if (file === 'hello.txt') {
            const lines = ['Hello, Linux learner!', 'Welcome to the terminal simulator.'];
            const numLines = Math.min(10, lines.length);
            for (let i = 0; i < numLines; i++) {
                this.output.textContent += lines[i] + '\n';
            }
        } else {
            this.output.textContent += `head: ${file}: No such file or directory\n`;
        }
    }

    tailCommand(args) {
        let numLines = 10;
        let file = null;

        // Parse arguments for -n option
        for (let i = 0; i < args.length; i++) {
            if (args[i] === '-n' && args[i + 1]) {
                numLines = parseInt(args[i + 1]);
                if (isNaN(numLines) || numLines < 0) {
                    this.output.textContent += 'tail: invalid number of lines\n';
                    return;
                }
                i++; // Skip next arg
            } else if (!file) {
                file = args[i];
            }
        }

        if (!file) {
            this.output.textContent += 'tail: missing file operand\n';
            return;
        }

        if (file === 'hello.txt') {
            const lines = ['Hello, Linux learner!', 'Welcome to the terminal simulator.'];
            const displayLines = Math.min(numLines, lines.length);
            for (let i = lines.length - displayLines; i < lines.length; i++) {
                this.output.textContent += lines[i] + '\n';
            }
        } else {
            this.output.textContent += `tail: ${file}: No such file or directory\n`;
        }
    }

    moreCommand(args) {
        const file = args[0];
        if (!file) {
            this.output.textContent += 'more: missing file operand\n';
            return;
        }
        if (file === 'hello.txt') {
            this.output.textContent += 'Hello, Linux learner!\nWelcome to the terminal simulator.\n';
            this.output.textContent += '--More-- (press space to continue, q to quit)\n';
        } else {
            this.output.textContent += `more: ${file}: No such file or directory\n`;
        }
    }

    lessCommand(args) {
        const file = args[0];
        if (!file) {
            this.output.textContent += 'less: missing file operand\n';
            return;
        }
        if (file === 'hello.txt') {
            this.output.textContent += 'Hello, Linux learner!\nWelcome to the terminal simulator.\n';
            this.output.textContent += '\n(END) - Press q to quit\n';
        } else {
            this.output.textContent += `less: ${file}: No such file or directory\n`;
        }
    }

    wordCount(args) {
        let lines = false;
        let words = false;
        let bytes = false;
        let file = null;

        // Parse arguments for options
        for (let arg of args) {
            if (arg === '-l') {
                lines = true;
            } else if (arg === '-w') {
                words = true;
            } else if (arg === '-c') {
                bytes = true;
            } else if (!file) {
                file = arg;
            }
        }

        if (!file) {
            this.output.textContent += 'wc: missing file operand\n';
            return;
        }

        if (file === 'hello.txt') {
            const content = 'Hello, Linux learner!\nWelcome to the terminal simulator.';
            const lineCount = content.split('\n').length;
            const wordCount = content.split(/\s+/).length;
            const byteCount = content.length;

            let output = '';
            if (lines) output += `${lineCount} `;
            if (words) output += `${wordCount} `;
            if (bytes) output += `${byteCount} `;
            if (!lines && !words && !bytes) output += `${lineCount} ${wordCount} ${byteCount} `;
            output += file + '\n';
            this.output.textContent += output;
        } else {
            this.output.textContent += `wc: ${file}: No such file or directory\n`;
        }
    }

    cutCommand(args) {
        let delimiter = '\t';
        let fields = null;
        let file = null;

        // Parse arguments for options
        for (let i = 0; i < args.length; i++) {
            if (args[i] === '-d' && args[i + 1]) {
                delimiter = args[i + 1];
                i++; // Skip next arg
            } else if (args[i] === '-f' && args[i + 1]) {
                fields = args[i + 1];
                i++; // Skip next arg
            } else if (!file) {
                file = args[i];
            }
        }

        if (!file) {
            this.output.textContent += 'cut: missing file operand\n';
            return;
        }

        if (file === 'hello.txt') {
            const content = 'Hello, Linux learner!\nWelcome to the terminal simulator.';
            const lines = content.split('\n');
            for (let line of lines) {
                const parts = line.split(delimiter);
                if (fields) {
                    const fieldIndices = fields.split(',').map(f => parseInt(f) - 1);
                    const selectedParts = fieldIndices.map(i => parts[i]).filter(p => p !== undefined);
                    this.output.textContent += selectedParts.join(delimiter) + '\n';
                } else {
                    this.output.textContent += line + '\n';
                }
            }
        } else {
            this.output.textContent += `cut: ${file}: No such file or directory\n`;
        }
    }

    shredCommand(args) {
        let force = false;
        let file = null;

        // Parse arguments for options
        for (let arg of args) {
            if (arg === '-u') {
                force = true;
            } else if (!file) {
                file = arg;
            }
        }

        if (!file) {
            this.output.textContent += 'shred: missing file operand\n';
            return;
        }

        if (file === 'hello.txt') {
            this.output.textContent += `shred: ${file}: Pass 1/3 (random)...\n`;
            this.output.textContent += `shred: ${file}: Pass 2/3 (random)...\n`;
            this.output.textContent += `shred: ${file}: Pass 3/3 (random)...\n`;
            if (force) {
                this.output.textContent += `shred: ${file}: removing\n`;
                this.output.textContent += `shred: ${file}: renamed to 00000000000000000000000000000000\n`;
                this.output.textContent += `shred: 00000000000000000000000000000000: removed\n`;
            }
            this.output.textContent += `shred: ${file}: shredding complete\n`;
        } else {
            this.output.textContent += `shred: ${file}: No such file or directory\n`;
        }
    }

    diffCommand(args) {
        const file1 = args[0];
        const file2 = args[1];

        if (!file1 || !file2) {
            this.output.textContent += 'diff: missing operand\n';
            return;
        }

        if (file1 === 'hello.txt' && file2 === 'hello.txt') {
            this.output.textContent += 'Files hello.txt and hello.txt are identical\n';
        } else if (file1 === 'hello.txt' || file2 === 'hello.txt') {
            this.output.textContent += `diff: ${file1 === 'hello.txt' ? file2 : file1}: No such file or directory\n`;
        } else {
            this.output.textContent += `diff: ${file1}: No such file or directory\n`;
            this.output.textContent += `diff: ${file2}: No such file or directory\n`;
        }
    }

    sourceCommand(args) {
        const file = args[0];
        if (!file) {
            this.output.textContent += 'source: missing file operand\n';
            return;
        }
        if (file === 'hello.txt') {
            this.output.textContent += 'source: executing hello.txt\n';
            this.output.textContent += 'Hello, Linux learner!\nWelcome to the terminal simulator.\n';
        } else {
            this.output.textContent += `source: ${file}: No such file or directory\n`;
        }
    }

    teeCommand(args) {
        const file = args[0];
        if (!file) {
            this.output.textContent += 'tee: missing file operand\n';
            return;
        }
        // Mock tee command - in real tee, it would write to file and stdout
        this.output.textContent += `tee: writing to '${file}'\n`;
        this.output.textContent += 'Hello, Linux learner!\nWelcome to the terminal simulator.\n';
    }

    linkCommand(args) {
        let symbolic = false;
        let target = null;
        let linkName = null;

        // Parse arguments for options
        for (let i = 0; i < args.length; i++) {
            if (args[i] === '-s') {
                symbolic = true;
            } else if (!target) {
                target = args[i];
            } else if (!linkName) {
                linkName = args[i];
            }
        }

        if (!target || !linkName) {
            this.output.textContent += 'ln: missing operand\n';
            return;
        }

        if (symbolic) {
            this.output.textContent += `ln: created symbolic link '${linkName}' -> '${target}'\n`;
        } else {
            this.output.textContent += `ln: created hard link '${linkName}' -> '${target}'\n`;
        }
    }

    gpgCommand(args) {
        let encrypt = false;
        let decrypt = false;
        let file = null;

        // Parse arguments for options
        for (let arg of args) {
            if (arg === '-c') {
                encrypt = true;
            } else if (!file) {
                file = arg;
            }
        }

        if (!file) {
            this.output.textContent += 'gpg: missing file operand\n';
            return;
        }

        if (encrypt) {
            this.output.textContent += `gpg: encrypting '${file}'\n`;
            this.output.textContent += `gpg: '${file}.gpg' created\n`;
        } else if (file.endsWith('.gpg')) {
            this.output.textContent += `gpg: decrypting '${file}'\n`;
            this.output.textContent += `gpg: '${file.replace('.gpg', '')}' decrypted\n`;
        } else {
            this.output.textContent += 'gpg: invalid operation\n';
        }
    }

    gunzipDecompress(args) {
        const filename = args[0];
        if (filename) {
            this.output.textContent += `gunzip: decompressing '${filename}'\n`;
            this.output.textContent += `Original size: 512 bytes\n`;
            this.output.textContent += `Decompressed size: 1024 bytes\n`;
            this.output.textContent += `Compression ratio: 50%\n`;
        } else {
            this.output.textContent += 'gunzip: missing filename\n';
        }
    }

    bzip2Compress(args) {
        const filename = args[0];
        if (filename) {
            this.output.textContent += `bzip2: compressing '${filename}'\n`;
            this.output.textContent += `Original size: 1024 bytes\n`;
            this.output.textContent += `Compressed size: 256 bytes\n`;
            this.output.textContent += `Compression ratio: 75%\n`;
        } else {
            this.output.textContent += 'bzip2: missing filename\n';
        }
    }

    bunzip2Decompress(args) {
        const filename = args[0];
        if (filename) {
            this.output.textContent += `bunzip2: decompressing '${filename}'\n`;
            this.output.textContent += `Original size: 256 bytes\n`;
            this.output.textContent += `Decompressed size: 1024 bytes\n`;
            this.output.textContent += `Compression ratio: 75%\n`;
        } else {
            this.output.textContent += 'bunzip2: missing filename\n';
        }
    }

    exitCommand(args) {
        this.output.textContent += 'logout\n';
        // In a real terminal, this would close the session
        // For simulation, just show logout message
    }

    pushdCommand(args) {
        const dir = args[0];
        if (!dir) {
            this.output.textContent += 'pushd: missing argument\n';
            return;
        }
        if (!this.pathExists(dir)) {
            this.output.textContent += `pushd: ${dir}: No such file or directory\n`;
            return;
        }

        this.directoryStack.push(this.currentDirectory);
        this.previousDirectory = this.currentDirectory;
        this.currentDirectory = this.resolvePath(dir);
        this.prompt.textContent = `user@linux-simulator:$ `;
        this.output.textContent += this.directoryStack.join(' ') + '\n';
    }

    popdCommand(args) {
        if (this.directoryStack.length === 0) {
            this.output.textContent += 'popd: directory stack empty\n';
            return;
        }

        this.previousDirectory = this.currentDirectory;
        this.currentDirectory = this.directoryStack.pop();
        this.prompt.textContent = `user@linux-simulator:$ `;
        this.output.textContent += this.directoryStack.join(' ') + '\n';
    }

// Initialize the terminal when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new TerminalSimulator();
