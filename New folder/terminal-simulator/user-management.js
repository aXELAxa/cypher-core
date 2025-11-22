// User Management Commands for TerminalSimulator
// These methods should be added to the TerminalSimulator prototype

TerminalSimulator.prototype.idCommand = function(args) {
    const user = args[0] || 'user';
    this.output.textContent += `uid=1000(${user}) gid=1000(${user}) groups=1000(${user})\n`;
};

TerminalSimulator.prototype.lastCommand = function(args) {
    this.output.textContent += `user     pts/0        192.168.1.100    Mon Jan  1 12:00   still logged in\n`;
    this.output.textContent += `reboot   system boot  5.4.0-generic    Mon Jan  1 12:00   still running\n`;
    this.output.textContent += `\n`;
    this.output.textContent += `wtmp begins Mon Jan  1 12:00:00 2023\n`;
};

TerminalSimulator.prototype.whoCommand = function(args) {
    this.output.textContent += `user     pts/0        2023-01-01 12:00 (:0)\n`;
};

TerminalSimulator.prototype.wCommand = function(args) {
    this.output.textContent += ` 12:00:00 up 1 day,  1:00,  1 user,  load average: 0.00, 0.01, 0.05\n`;
    this.output.textContent += `USER     TTY      FROM             LOGIN@   IDLE   JCPU   PCPU WHAT\n`;
    this.output.textContent += `user     pts/0    :0               12:00    0.00s  0.01s  0.00s w\n`;
};

TerminalSimulator.prototype.fingerCommand = function(args) {
    const user = args[0] || 'user';
    this.output.textContent += `Login: ${user}                           Name: User\n`;
    this.output.textContent += `Directory: /home/${user}                 Shell: /bin/bash\n`;
    this.output.textContent += `On since Mon Jan  1 12:00 (UTC) on pts/0 from :0\n`;
    this.output.textContent += `No mail.\n`;
    this.output.textContent += `No Plan.\n`;
};

TerminalSimulator.prototype.userAdd = function(args) {
    const username = args[0];
    if (username) {
        this.output.textContent += `useradd: creating user '${username}'\n`;
        this.output.textContent += `useradd: user '${username}' created successfully\n`;
    } else {
        this.output.textContent += 'useradd: missing username\n';
    }
};

TerminalSimulator.prototype.addUser = function(args) {
    const username = args[0];
    if (username) {
        this.output.textContent += `adduser: creating user '${username}'\n`;
        this.output.textContent += `adduser: user '${username}' created successfully\n`;
    } else {
        this.output.textContent += 'adduser: missing username\n';
    }
};

TerminalSimulator.prototype.userDel = function(args) {
    const username = args[0];
    if (username) {
        this.output.textContent += `userdel: deleting user '${username}'\n`;
        this.output.textContent += `userdel: user '${username}' deleted successfully\n`;
    } else {
        this.output.textContent += 'userdel: missing username\n';
    }
};

TerminalSimulator.prototype.userMod = function(args) {
    const username = args[0];
    if (username) {
        this.output.textContent += `usermod: modifying user '${username}'\n`;
        this.output.textContent += `usermod: user '${username}' modified successfully\n`;
    } else {
        this.output.textContent += 'usermod: missing username\n';
    }
};

TerminalSimulator.prototype.passwdCommand = function(args) {
    const username = args[0] || 'user';
    this.output.textContent += `passwd: changing password for ${username}\n`;
    this.output.textContent += `passwd: password updated successfully\n`;
};

TerminalSimulator.prototype.groupAdd = function(args) {
    const groupname = args[0];
    if (groupname) {
        this.output.textContent += `groupadd: creating group '${groupname}'\n`;
        this.output.textContent += `groupadd: group '${groupname}' created successfully\n`;
    } else {
        this.output.textContent += 'groupadd: missing group name\n';
    }
};

TerminalSimulator.prototype.groupDel = function(args) {
    const groupname = args[0];
    if (groupname) {
        this.output.textContent += `groupdel: deleting group '${groupname}'\n`;
        this.output.textContent += `groupdel: group '${groupname}' deleted successfully\n`;
    } else {
        this.output.textContent += 'groupdel: missing group name\n';
    }
};

TerminalSimulator.prototype.groupMod = function(args) {
    const groupname = args[0];
    if (groupname) {
        this.output.textContent += `groupmod: modifying group '${groupname}'\n`;
        this.output.textContent += `groupmod: group '${groupname}' modified successfully\n`;
    } else {
        this.output.textContent += 'groupmod: missing group name\n';
    }
};

TerminalSimulator.prototype.suCommand = function(args) {
    const username = args[0] || 'root';
    this.output.textContent += `su: switching to user '${username}'\n`;
    this.output.textContent += `Password: \n`;
    this.output.textContent += `su: authentication successful\n`;
};

TerminalSimulator.prototype.changeGroup = function(args) {
    const group = args[0];
    const file = args[1];
    if (group && file) {
        this.output.textContent += `chgrp: changing group of '${file}' to ${group}\n`;
    } else {
        this.output.textContent += 'chgrp: missing operand\n';
    }
};
