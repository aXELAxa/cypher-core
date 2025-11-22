// Package Manager Commands for TerminalSimulator
// These methods should be added to the TerminalSimulator prototype

TerminalSimulator.prototype.dpkgCommand = function(args) {
    const subcmd = args[0];
    if (subcmd === '-i') {
        const package = args[1];
        if (package) {
            this.output.textContent += `dpkg: installing package '${package}'\n`;
            this.output.textContent += `dpkg: package '${package}' installed successfully\n`;
        } else {
            this.output.textContent += 'dpkg: missing package name\n';
        }
    } else if (subcmd === '-r') {
        const package = args[1];
        if (package) {
            this.output.textContent += `dpkg: removing package '${package}'\n`;
            this.output.textContent += `dpkg: package '${package}' removed successfully\n`;
        } else {
            this.output.textContent += 'dpkg: missing package name\n';
        }
    } else {
        this.output.textContent += 'dpkg: invalid operation\n';
    }
};

TerminalSimulator.prototype.rpmCommand = function(args) {
    const subcmd = args[0];
    if (subcmd === '-i') {
        const package = args[1];
        if (package) {
            this.output.textContent += `rpm: installing package '${package}'\n`;
            this.output.textContent += `rpm: package '${package}' installed successfully\n`;
        } else {
            this.output.textContent += 'rpm: missing package name\n';
        }
    } else if (subcmd === '-e') {
        const package = args[1];
        if (package) {
            this.output.textContent += `rpm: removing package '${package}'\n`;
            this.output.textContent += `rpm: package '${package}' removed successfully\n`;
        } else {
            this.output.textContent += 'rpm: missing package name\n';
        }
    } else {
        this.output.textContent += 'rpm: invalid operation\n';
    }
};

TerminalSimulator.prototype.snapCommand = function(args) {
    const subcmd = args[0];
    if (subcmd === 'install') {
        const package = args[1];
        if (package) {
            this.output.textContent += `snap: installing '${package}'\n`;
            this.output.textContent += `snap: '${package}' installed successfully\n`;
        } else {
            this.output.textContent += 'snap: missing package name\n';
        }
    } else if (subcmd === 'remove') {
        const package = args[1];
        if (package) {
            this.output.textContent += `snap: removing '${package}'\n`;
            this.output.textContent += `snap: '${package}' removed successfully\n`;
        } else {
            this.output.textContent += 'snap: missing package name\n';
        }
    } else {
        this.output.textContent += 'snap: invalid operation\n';
    }
};

TerminalSimulator.prototype.flatpakCommand = function(args) {
    const subcmd = args[0];
    if (subcmd === 'install') {
        const package = args[1];
        if (package) {
            this.output.textContent += `flatpak: installing '${package}'\n`;
            this.output.textContent += `flatpak: '${package}' installed successfully\n`;
        } else {
            this.output.textContent += 'flatpak: missing package name\n';
        }
    } else if (subcmd === 'uninstall') {
        const package = args[1];
        if (package) {
            this.output.textContent += `flatpak: uninstalling '${package}'\n`;
            this.output.textContent += `flatpak: '${package}' uninstalled successfully\n`;
        } else {
            this.output.textContent += 'flatpak: missing package name\n';
        }
    } else {
        this.output.textContent += 'flatpak: invalid operation\n';
    }
};

TerminalSimulator.prototype.aptPackageManager = function(args) {
    const subcmd = args[0];
    if (subcmd === 'update') {
        this.output.textContent += 'Get:1 http://archive.ubuntu.com/ubuntu focal InRelease [265 kB]\n';
        this.output.textContent += 'Get:2 http://archive.ubuntu.com/ubuntu focal-updates InRelease [114 kB]\n';
        this.output.textContent += 'Get:3 http://archive.ubuntu.com/ubuntu focal-backports InRelease [108 kB]\n';
        this.output.textContent += 'Fetched 487 kB in 2s (244 kB/s)\n';
        this.output.textContent += 'Reading package lists... Done\n';
    } else if (subcmd === 'upgrade') {
        this.output.textContent += 'Reading package lists... Done\n';
        this.output.textContent += 'Building dependency tree\n';
        this.output.textContent += 'Reading state information... Done\n';
        this.output.textContent += 'Calculating upgrade... Done\n';
        this.output.textContent += '0 upgraded, 0 newly installed, 0 to remove and 0 not upgraded.\n';
    } else if (subcmd === 'install') {
        const packageName = args[1];
        if (packageName) {
            this.output.textContent += `Reading package lists... Done\n`;
            this.output.textContent += `Building dependency tree\n`;
            this.output.textContent += `Reading state information... Done\n`;
            this.output.textContent += `The following NEW packages will be installed:\n`;
            this.output.textContent += `  ${packageName}\n`;
            this.output.textContent += `0 upgraded, 1 newly installed, 0 to remove and 0 not upgraded.\n`;
            this.output.textContent += `Need to get 1,234 kB of archives.\n`;
            this.output.textContent += `After this operation, 5,678 kB of additional disk space will be used.\n`;
            this.output.textContent += `Get:1 http://archive.ubuntu.com/ubuntu focal/main amd64 ${packageName} amd64 1.0.0-1 [1,234 kB]\n`;
            this.output.textContent += `Fetched 1,234 kB in 1s (1,234 kB/s)\n`;
            this.output.textContent += `Selecting previously unselected package ${packageName}.\n`;
            this.output.textContent += `(Reading database ... 200000 files and directories currently installed.)\n`;
            this.output.textContent += `Preparing to unpack .../${packageName}_1.0.0-1_amd64.deb ...\n`;
            this.output.textContent += `Unpacking ${packageName} (1.0.0-1) ...\n`;
            this.output.textContent += `Setting up ${packageName} (1.0.0-1) ...\n`;
        } else {
            this.output.textContent += 'apt install: missing package name\n';
        }
    } else {
        this.output.textContent += 'apt: invalid operation\n';
        this.output.textContent += 'Usage: apt [update|upgrade|install <package>]\n';
    }
};

TerminalSimulator.prototype.yumPackageManager = function(args) {
    const subcmd = args[0];
    if (subcmd === 'update') {
        this.output.textContent += 'Loaded plugins: fastestmirror\n';
        this.output.textContent += 'Loading mirror speeds from cached hostfile\n';
        this.output.textContent += ' * base: mirror.centos.org\n';
        this.output.textContent += ' * extras: mirror.centos.org\n';
        this.output.textContent += ' * updates: mirror.centos.org\n';
        this.output.textContent += 'No packages marked for update\n';
    } else if (subcmd === 'install') {
        const packageName = args[1];
        if (packageName) {
            this.output.textContent += `Loaded plugins: fastestmirror\n`;
            this.output.textContent += `Loading mirror speeds from cached hostfile\n`;
            this.output.textContent += `Resolving Dependencies\n`;
            this.output.textContent += `--> Running transaction check\n`;
            this.output.textContent += `--> Package ${packageName}.x86_64 0:1.0.0-1.el7 will be installed\n`;
            this.output.textContent += `--> Finished Dependency Resolution\n\n`;
            this.output.textContent += `Dependencies Resolved\n\n`;
            this.output.textContent += `================================================================================\n`;
            this.output.textContent += ` Package          Arch          Version          Repository          Size\n`;
            this.output.textContent += `================================================================================\n`;
            this.output.textContent += `Installing:\n`;
            this.output.textContent += ` ${packageName}     x86_64     1.0.0-1.el7     base     1.2 M\n\n`;
            this.output.textContent += `Transaction Summary\n`;
            this.output.textContent += `================================================================================\n`;
            this.output.textContent += `Install  1 Package\n\n`;
            this.output.textContent += `Total download size: 1.2 M\n`;
            this.output.textContent += `Installed size: 3.4 M\n`;
            this.output.textContent += `Is this ok [y/d/N]: y\n`;
            this.output.textContent += `Downloading packages:\n`;
            this.output.textContent += `${packageName}-1.0.0-1.el7.x86_64.rpm                    | 1.2 MB  00:00:01\n`;
            this.output.textContent += `Running transaction check\n`;
            this.output.textContent += `Running transaction test\n`;
            this.output.textContent += `Transaction test succeeded\n`;
            this.output.textContent += `Running transaction\n`;
            this.output.textContent += `  Installing : ${packageName}-1.0.0-1.el7.x86_64                          1/1\n`;
            this.output.textContent += `  Verifying  : ${packageName}-1.0.0-1.el7.x86_64                          1/1\n\n`;
            this.output.textContent += `Installed:\n`;
            this.output.textContent += `  ${packageName}.x86_64 0:1.0.0-1.el7\n\n`;
            this.output.textContent += `Complete!\n`;
        } else {
            this.output.textContent += 'yum install: missing package name\n';
        }
    } else {
        this.output.textContent += 'yum: invalid operation\n';
        this.output.textContent += 'Usage: yum [update|install <package>]\n';
    }
};
