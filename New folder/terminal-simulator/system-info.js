// System Information Commands for TerminalSimulator
// These methods should be added to the TerminalSimulator prototype

TerminalSimulator.prototype.processStatus = function(args) {
    this.output.textContent += `  PID TTY          TIME CMD\n`;
    this.output.textContent += ` 1234 pts/0    00:00:01 bash\n`;
    this.output.textContent += ` 5678 pts/0    00:00:00 node\n`;
};

TerminalSimulator.prototype.diskFree = function(args) {
    this.output.textContent += `Filesystem     1K-blocks    Used Available Use% Mounted on\n`;
    this.output.textContent += `udev               10240       0     10240   0% /dev\n`;
    this.output.textContent += `tmpfs             204800    1024    203776   1% /run\n`;
};

TerminalSimulator.prototype.diskUsage = function(args) {
    const path = args[0] || '.';
    this.output.textContent += `4.0K\t${path}\n`;
};

TerminalSimulator.prototype.changeMode = function(args) {
    const mode = args[0];
    const file = args[1];
    if (mode && file) {
        this.output.textContent += `chmod: changed mode of '${file}' to ${mode}\n`;
    } else {
        this.output.textContent += 'chmod: missing operand\n';
    }
};

TerminalSimulator.prototype.changeOwner = function(args) {
    const user = args[0];
    const file = args[1];
    if (user && file) {
        this.output.textContent += `chown: changed ownership of '${file}' to ${user}\n`;
    } else {
        this.output.textContent += 'chown: missing operand\n';
    }
};

TerminalSimulator.prototype.uname = function(args) {
    if (args.includes('-a')) {
        this.output.textContent += 'Linux linux-simulator 5.4.0-generic #1 SMP Mon Jan 1 00:00:00 UTC 2023 x86_64 GNU/Linux\n';
    } else {
        this.output.textContent += 'Linux\n';
    }
};

TerminalSimulator.prototype.uptimeCommand = function(args) {
    this.output.textContent += ` 12:00:00 up 1 day,  1:00,  1 user,  load average: 0.00, 0.01, 0.05\n`;
};

TerminalSimulator.prototype.timedatectlCommand = function(args) {
    const subcmd = args[0];
    if (subcmd === 'status') {
        this.output.textContent += `               Local time: Mon 2023-01-01 12:00:00 UTC\n`;
        this.output.textContent += `           Universal time: Mon 2023-01-01 12:00:00 UTC\n`;
        this.output.textContent += `                 RTC time: Mon 2023-01-01 12:00:00\n`;
        this.output.textContent += `                Time zone: UTC (UTC, +0000)\n`;
        this.output.textContent += `System clock synchronized: yes\n`;
        this.output.textContent += `              NTP service: active\n`;
        this.output.textContent += `          RTC in local TZ: no\n`;
    } else {
        this.output.textContent += 'timedatectl: invalid operation\n';
    }
};

TerminalSimulator.prototype.listCpuInfo = function(args) {
    this.output.textContent += 'Architecture:        x86_64\n';
    this.output.textContent += 'CPU op-mode(s):      32-bit, 64-bit\n';
    this.output.textContent += 'Byte Order:          Little Endian\n';
    this.output.textContent += 'CPU(s):              4\n';
    this.output.textContent += 'On-line CPU(s) list: 0-3\n';
    this.output.textContent += 'Thread(s) per core:  2\n';
    this.output.textContent += 'Core(s) per socket:  2\n';
    this.output.textContent += 'Socket(s):           1\n';
    this.output.textContent += 'NUMA node(s):        1\n';
    this.output.textContent += 'Vendor ID:           GenuineIntel\n';
    this.output.textContent += 'CPU family:          6\n';
    this.output.textContent += 'Model:               142\n';
    this.output.textContent += 'Model name:          Intel(R) Core(TM) i5-8250U CPU @ 1.60GHz\n';
    this.output.textContent += 'Stepping:            10\n';
    this.output.textContent += 'CPU MHz:             1600.000\n';
    this.output.textContent += 'CPU max MHz:         3400.0000\n';
    this.output.textContent += 'CPU min MHz:         400.0000\n';
    this.output.textContent += 'BogoMIPS:            3600.00\n';
    this.output.textContent += 'Virtualization:      VT-x\n';
    this.output.textContent += 'L1d cache:           32K\n';
    this.output.textContent += 'L1i cache:           32K\n';
    this.output.textContent += 'L2 cache:            256K\n';
    this.output.textContent += 'L3 cache:            6144K\n';
    this.output.textContent += 'NUMA node0 CPU(s):   0-3\n';
};

TerminalSimulator.prototype.listBlockDevices = function(args) {
    this.output.textContent += 'NAME   MAJ:MIN RM   SIZE RO TYPE MOUNTPOINT\n';
    this.output.textContent += 'sda      8:0    0  50G  0 disk \n';
    this.output.textContent += '├─sda1   8:1    0  512M 0 part /boot/efi\n';
    this.output.textContent += '├─sda2   8:2    0    1G 0 part /boot\n';
    this.output.textContent += '└─sda3   8:3    0 48.5G 0 part /\n';
    this.output.textContent += 'sdb      8:16   0  10G  0 disk \n';
    this.output.textContent += '└─sdb1   8:17   0   10G 0 part /home\n';
    this.output.textContent += 'sr0     11:0    1 1024M 0 rom  \n';
};

TerminalSimulator.prototype.listPciDevices = function(args) {
    if (args.includes('-tv')) {
        this.output.textContent += '-[0000:00]-+-00.0  Intel Corporation Xeon E3-1200 v3/4th Gen Core Processor DRAM Controller\n';
        this.output.textContent += '           +-01.0  Intel Corporation Xeon E3-1200 v3/4th Gen Core Processor PCI Express Root Port\n';
        this.output.textContent += '           +-02.0  Intel Corporation Xeon E3-1200 v3 Processor Integrated Graphics Controller\n';
        this.output.textContent += '           +-03.0  Intel Corporation Xeon E3-1200 v3/4th Gen Core Processor HD Audio Controller\n';
        this.output.textContent += '           +-14.0  Intel Corporation Sunrise Point-H USB 3.0 xHCI Controller\n';
        this.output.textContent += '           +-16.0  Intel Corporation Sunrise Point-H CSME HECI #1\n';
        this.output.textContent += '           +-17.0  Intel Corporation Sunrise Point-H SATA Controller [AHCI mode]\n';
        this.output.textContent += '           +-1c.0-[01]----00.0  Realtek Semiconductor Co., Ltd. RTL8111/8168/8411 PCI Express Gigabit Ethernet Controller\n';
        this.output.textContent += '           +-1c.1-[02]----00.0  Intel Corporation Wireless 8260\n';
        this.output.textContent += '           +-1f.0  Intel Corporation Sunrise Point-H LPC Controller\n';
        this.output.textContent += '           +-1f.2  Intel Corporation Sunrise Point-H PMC\n';
        this.output.textContent += '           +-1f.3  Intel Corporation Sunrise Point-H HD Audio\n';
        this.output.textContent += '           +-1f.4  Intel Corporation Sunrise Point-H SMBus\n';
    } else {
        this.output.textContent += 'lspci: invalid option\n';
        this.output.textContent += 'Usage: lspci [-tv]\n';
    }
};

TerminalSimulator.prototype.listHardware = function(args) {
    this.output.textContent += 'linux-simulator\n';
    this.output.textContent += '    description: Computer\n';
    this.output.textContent += '    product: Virtual Machine\n';
    this.output.textContent += '    vendor: VMware, Inc.\n';
    this.output.textContent += '    version: N/A\n';
    this.output.textContent += '    serial: VMware-56 4d 4f 4d 4f 4d 4f 4d-4d 4f 4d 4f 4d 4f 4d 4f\n';
    this.output.textContent += '    width: 64 bits\n';
    this.output.textContent += '    capabilities: smbios-2.7 dmi-2.7 vsyscall32\n';
    this.output.textContent += '    configuration: boot=normal uuid=564D4F4D-4D4F-4D4F-4D4F-4D4F4D4F4D4F\n';
    this.output.textContent += '  *-core\n';
    this.output.textContent += '       description: Motherboard\n';
    this.output.textContent += '       product: 440BX Desktop Reference Platform\n';
    this.output.textContent += '       vendor: Intel Corporation\n';
    this.output.textContent += '       physical id: 0\n';
    this.output.textContent += '       version: None\n';
    this.output.textContent += '     *-cpu\n';
    this.output.textContent += '          description: CPU\n';
    this.output.textContent += '          product: Intel(R) Core(TM) i5-8250U CPU @ 1.60GHz\n';
    this.output.textContent += '          vendor: Intel Corp.\n';
    this.output.textContent += '          physical id: 4\n';
    this.output.textContent += '          bus info: cpu@0\n';
    this.output.textContent += '          version: Intel(R) Core(TM) i5-8250U CPU @ 1.60GHz\n';
    this.output.textContent += '          slot: CPU socket #0\n';
    this.output.textContent += '          size: 1600MHz\n';
    this.output.textContent += '          capacity: 3400MHz\n';
    this.output.textContent += '          width: 64 bits\n';
    this.output.textContent += '          clock: 100MHz\n';
};

TerminalSimulator.prototype.freeMemory = function(args) {
    if (args.includes('-h')) {
        this.output.textContent += '              total        used        free      shared  buff/cache   available\n';
        this.output.textContent += 'Mem:          1.9Gi       1.2Gi       256Mi       8.0Mi       512Mi       512Mi\n';
        this.output.textContent += 'Swap:         1.0Gi        64Mi       960Mi\n';
    } else {
        this.output.textContent += '              total        used        free      shared  buff/cache   available\n';
        this.output.textContent += 'Mem:       1999992    1228800     262144       8192     512000     512000\n';
        this.output.textContent += 'Swap:      1048576      65536     983040\n';
    }
};

TerminalSimulator.prototype.dmiDecode = function(args) {
    if (args.includes('-t') && args.includes('bios')) {
        this.output.textContent += 'SMBIOS 2.7 present.\n\n';
        this.output.textContent += 'Handle 0x0000, DMI type 0, 24 bytes\n';
        this.output.textContent += 'BIOS Information\n';
        this.output.textContent += '\tVendor: American Megatrends Inc.\n';
        this.output.textContent += '\tVersion: 2.1\n';
        this.output.textContent += '\tRelease Date: 01/01/2023\n';
        this.output.textContent += '\tAddress: 0xF0000\n';
        this.output.textContent += '\tRuntime Size: 64 kB\n';
        this.output.textContent += '\tROM Size: 4096 kB\n';
        this.output.textContent += '\tCharacteristics:\n';
        this.output.textContent += '\t\tPCI is supported\n';
        this.output.textContent += '\t\tBIOS is upgradeable\n';
        this.output.textContent += '\t\tBIOS shadowing is allowed\n';
        this.output.textContent += '\t\tBoot from CD is supported\n';
        this.output.textContent += '\t\tSelectable boot is supported\n';
        this.output.textContent += '\t\tBIOS ROM is socketed\n';
        this.output.textContent += '\t\tEDD is supported\n';
        this.output.textContent += '\t\t5.25"/1.2 MB floppy services are supported (int 13h)\n';
        this.output.textContent += '\t\t3.5"/720 kB floppy services are supported (int 13h)\n';
        this.output.textContent += '\t\t3.5"/2.88 MB floppy services are supported (int 13h)\n';
        this.output.textContent += '\t\tPrint screen service is supported (int 5h)\n';
        this.output.textContent += '\t\t8042 keyboard services are supported (int 9h)\n';
        this.output.textContent += '\t\tSerial services are supported (int 14h)\n';
        this.output.textContent += '\t\tPrinter services are supported (int 17h)\n';
        this.output.textContent += '\t\tACPI is supported\n';
        this.output.textContent += '\t\tUSB legacy is supported\n';
        this.output.textContent += '\t\tBIOS boot specification is supported\n';
        this.output.textContent += '\t\tTargeted content distribution is supported\n';
        this.output.textContent += '\t\tUEFI is supported\n';
    } else {
        this.output.textContent += 'dmidecode: invalid option\n';
        this.output.textContent += 'Usage: sudo dmidecode -t bios\n';
    }
};

TerminalSimulator.prototype.hdParm = function(args) {
    if (args.includes('-i') && args[1]) {
        const device = args[1];
        this.output.textContent += `${device}:\n\n`;
        this.output.textContent += ' Model=WDC WD5000AAKS-00A7B0, FwRev=01.03B01, SerialNo=WD-WCAWF1234567\n';
        this.output.textContent += ' Config={ HardSect NotMFM HdSw>15uSec SpinMotCtl Fixed DTR>5Mbs FmtGapReq }\n';
        this.output.textContent += ' RawCHS=16383/16/63, TrkSize=0, SectSize=0, ECCbytes=50\n';
        this.output.textContent += ' BuffType=unknown, BuffSize=16384kB, MaxMultSect=16, MultSect=16\n';
        this.output.textContent += ' CurCHS=16383/16/63, CurSects=16514064, LBA=yes, LBAsects=976773168\n';
        this.output.textContent += ' IORDY=on/off, tPIO={min:120,w/IORDY:120}, tDMA={min:120,w/IORDY:120}\n';
        this.output.textContent += ' PIO modes:  pio0 pio1 pio2 pio3 pio4\n';
        this.output.textContent += ' DMA modes:  mdma0 mdma1 mdma2\n';
        this.output.textContent += ' UDMA modes: udma0 udma1 udma2 udma3 udma4 udma5 *udma6\n';
        this.output.textContent += ' AdvancedPM=yes: unknown setting WriteCache=enabled\n';
        this.output.textContent += ' Drive conforms to: Unspecified:  ATA/ATAPI-1,2,3,4,5,6,7\n\n';
        this.output.textContent += ' * signifies the current active mode\n';
    } else if (args.includes('-tT') && args[1]) {
        const device = args[1];
        this.output.textContent += `${device}:\n`;
        this.output.textContent += ' Timing cached reads:   1234 MB in  2.00 seconds = 617.00 MB/sec\n';
        this.output.textContent += ' Timing buffered disk reads:  234 MB in  3.00 seconds =  78.00 MB/sec\n';
    } else {
        this.output.textContent += 'hdparm: invalid option\n';
        this.output.textContent += 'Usage: hdparm -i /dev/[device]  (device info)\n';
        this.output.textContent += '       hdparm -tT /dev/[device] (read speed test)\n';
    }
};

TerminalSimulator.prototype.pstreeCommand = function(args) {
    this.output.textContent += `systemd─┬─systemd-journal\n`;
    this.output.textContent += `        ├─systemd-udevd\n`;
    this.output.textContent += `        ├─systemd-logind\n`;
    this.output.textContent += `        ├─bash───pstree\n`;
    this.output.textContent += `        └─2*[agetty]\n`;
};

TerminalSimulator.prototype.pmapCommand = function(args) {
    const pid = args[0];
    if (pid) {
        this.output.textContent += `${pid}: bash\n`;
        this.output.textContent += `0000555555554000      4K r-x-- bash\n`;
        this.output.textContent += `0000555555753000      4K r---- bash\n`;
        this.output.textContent += `0000555555754000      4K rw--- bash\n`;
        this.output.textContent += `00007ffff7ffb000      4K r-x-- libc-2.31.so\n`;
        this.output.textContent += `total           16K\n`;
    } else {
        this.output.textContent += 'pmap: missing process ID\n';
    }
};
