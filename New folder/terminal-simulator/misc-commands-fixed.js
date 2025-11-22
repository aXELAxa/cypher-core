// Miscellaneous Commands for TerminalSimulator
// These methods should be added to the TerminalSimulator prototype

TerminalSimulator.prototype.calendar = function(args) {
    const month = args[0];
    const year = args[1];
    if (month && year) {
        this.output.textContent += `     ${month} ${year}\n`;
        this.output.textContent += `Su Mo Tu We Th Fr Sa\n`;
        this.output.textContent += `                1  2\n`;
        this.output.textContent += ` 3  4  5  6  7  8  9\n`;
        this.output.textContent += `10 11 12 13 14 15 16\n`;
        this.output.textContent += `17 18 19 20 21 22 23\n`;
        this.output.textContent += `24 25 26 27 28 29 30\n`;
        this.output.textContent += `31\n`;
    } else {
        const now = new Date();
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                           'July', 'August', 'September', 'October', 'November', 'December'];
        this.output.textContent += `     ${monthNames[now.getMonth()]} ${now.getFullYear()}\n`;
        this.output.textContent += `Su Mo Tu We Th Fr Sa\n`;
        this.output.textContent += `                1  2\n`;
        this.output.textContent += ` 3  4  5  6  7  8  9\n`;
        this.output.textContent += `10 11 12 13 14 15 16\n`;
        this.output.textContent += `17 18 19 20 21 22 23\n`;
        this.output.textContent += `24 25 26 27 28 29 30\n`;
        this.output.textContent += `31\n`;
    }
};

TerminalSimulator.prototype.ulimitCommand = function(args) {
    const option = args[0];
    if (option === '-a') {
        this.output.textContent += `core file size          (blocks, -c) 0\n`;
        this.output.textContent += `data seg size           (kbytes, -d) unlimited\n`;
        this.output.textContent += `scheduling priority             (-e) 0\n`;
        this.output.textContent += `file size               (blocks, -f) unlimited\n`;
        this.output.textContent += `pending signals                 (-i) 256\n`;
        this.output.textContent += `max locked memory       (kbytes, -l) 64\n`;
        this.output.textContent += `max memory size         (kbytes, -m) unlimited\n`;
        this.output.textContent += `open files                      (-n) 1024\n`;
        this.output.textContent += `pipe size            (512 bytes, -p) 8\n`;
        this.output.textContent += `POSIX message queues     (bytes, -q) 819200\n`;
        this.output.textContent += `real-time priority              (-r) 0\n`;
        this.output.textContent += `stack size              (kbytes, -s) 8192\n`;
        this.output.textContent += `cpu time               (seconds, -t) unlimited\n`;
        this.output.textContent += `max user processes              (-u) 256\n`;
        this.output.textContent += `virtual memory          (kbytes, -v) unlimited\n`;
        this.output.textContent += `file locks                      (-x) unlimited\n`;
    } else if (option === '-n') {
        this.output.textContent += `1024\n`;
    } else {
        this.output.textContent += 'ulimit: invalid option\n';
        this.output.textContent += 'Usage: ulimit [-SHabcdefiklmnpqrstuvxPT] [limit]\n';
    }
};

TerminalSimulator.prototype.shutdownCommand = function(args) {
    const option = args[0];
    if (option === '-h' || option === 'now') {
        this.output.textContent += 'System is going down for halt NOW!\n';
    } else if (option === '-r' || option === 'reboot') {
        this.output.textContent += 'System is going down for reboot NOW!\n';
    } else {
        this.output.textContent += 'shutdown: invalid option\n';
        this.output.textContent += 'Usage: shutdown [-akrhPHfFnc] [-t sec] time [message]\n';
    }
};

TerminalSimulator.prototype.modprobeCommand = function(args) {
    const module = args[0];
    if (module) {
        this.output.textContent += `modprobe: loading module '${module}'\n`;
        this.output.textContent += `modprobe: module '${module}' loaded successfully\n`;
    } else {
        this.output.textContent += 'modprobe: missing module name\n';
    }
};

TerminalSimulator.prototype.dmesgCommand = function(args) {
    this.output.textContent += `[    0.000000] Linux version 5.4.0-generic (buildd@lcy01-amd64-001) (gcc version 9.3.0 (Ubuntu 9.3.0-10ubuntu2)) #1 SMP Mon Jan 1 00:00:00 UTC 2023\n`;
    this.output.textContent += `[    0.000000] Command line: BOOT_IMAGE=/boot/vmlinuz-5.4.0-generic root=UUID=12345678-1234-1234-1234-123456789012 ro quiet splash\n`;
    this.output.textContent += `[    0.000000] KERNEL supported cpus:\n`;
    this.output.textContent += `[    0.000000]   Intel GenuineIntel\n`;
    this.output.textContent += `[    0.000000]   AMD AuthenticAMD\n`;
    this.output.textContent += `[    0.000000]   Hygon HygonGenuine\n`;
    this.output.textContent += `[    0.000000]   Centaur CentaurHauls\n`;
    this.output.textContent += `[    0.000000]   zhaoxin   Shanghai  \n`;
    this.output.textContent += `[    0.000000] x86/fpu: Supporting XSAVE feature 0x001: 'x87 floating point registers'\n`;
    this.output.textContent += `[    0.000000] x86/fpu: Supporting XSAVE feature 0x002: 'SSE registers'\n`;
    this.output.textContent += `[    0.000000] x86/fpu: Supporting XSAVE feature 0x004: 'AVX registers'\n`;
    this.output.textContent += `[    0.000000] x86/fpu: State size 0x340 bytes, using 'standard' format\n`;
    this.output.textContent += `[    0.000000] BIOS-provided physical RAM map:\n`;
    this.output.textContent += `[    0.000000] BIOS-e820: [mem 0x0000000000000000-0x000000000009fbff] usable\n`;
    this.output.textContent += `[    0.000000] BIOS-e820: [mem 0x000000000009fc00-0x000000000009ffff] reserved\n`;
    this.output.textContent += `[    0.000000] BIOS-e820: [mem 0x00000000000f0000-0x00000000000fffff] reserved\n`;
    this.output.textContent += `[    0.000000] BIOS-e820: [mem 0x0000000000100000-0x00000000bfffffff] usable\n`;
    this.output.textContent += `[    0.000000] NX (Execute Disable) protection: active\n`;
    this.output.textContent += `[    0.000000] SMBIOS 2.7 present.\n`;
    this.output.textContent += `[    0.000000] DMI: VMware, Inc. VMware Virtual Platform/440BX Desktop Reference Platform, BIOS 6.00 05/19/2017\n`;
    this.output.textContent += `[    0.000000] Hypervisor detected: VMware\n`;
    this.output.textContent += `[    0.000000] vmware: TSC freq read from hypervisor : 3600.000 MHz\n`;
    this.output.textContent += `[    0.000000] vmware: Host bus clock speed read from hypervisor : 66000000 Hz\n`;
    this.output.textContent += `[    0.000000] vmware: using sched offset of 1234567890 ns\n`;
    this.output.textContent += `[    0.000000] clocksource: vmware-platform: mask: 0xffffffffffffffff max_cycles: 0x1cd42e4dffb, max_idle_ns: 2000000000 ns\n`;
    this.output.textContent += `[    0.000000] tsc: Detected 3600.000 MHz processor\n`;
    this.output.textContent += `[    0.000000] e820: update [mem 0x00000000-0x00000fff] usable ==> reserved\n`;
    this.output.textContent += `[    0.000000] e820: remove [mem 0x000a0000-0x000fffff] usable\n`;
    this.output.textContent += `[    0.000000] last_pfn = 0xc0000 max_arch_pfn = 0x400000000\n`;
    this.output.textContent += `[    0.000000] MTRR default type: uncachable\n`;
    this.output.textContent += `[    0.000000] MTRR fixed ranges enabled:\n`;
    this.output.textContent += `[    0.000000]   00000-9FFFF write-back\n`;
    this.output.textContent += `[    0.000000]   A0000-BFFFF uncachable\n`;
    this.output.textContent += `[    0.000000]   C0000-FFFFF write-back\n`;
    this.output.textContent += `[    0.000000] MTRR variable ranges enabled:\n`;
    this.output.textContent += `[    0.000000]   0 base 0000000000 mask FFC0000000 write-back\n`;
    this.output.textContent += `[    0.000000]   1 base 0000C00000 mask FFFFC00000 uncachable\n`;
    this.output.textContent += `[    0.000000]   2 disabled\n`;
    this.output.textContent += `[    0.000000]   3 disabled\n`;
    this.output.textContent += `[    0.000000]   4 disabled\n`;
    this.output.textContent += `[    0.000000]   5 disabled\n`;
    this.output.textContent += `[    0.000000]   6 disabled\n`;
    this.output.textContent += `[    0.000000]   7 disabled\n`;
    this.output.textContent += `[    0.000000] x86/PAT: Configuration [0-7]: WB  WC  UC- UC  WB  WP  UC- WT  \n`;
    this.output.textContent += `[    0.000000] last_pfn = 0xc0000 max_arch_pfn = 0x400000000\n`;
    this.output.textContent += `[    0.000000] found SMP MP-table at [mem 0x000f6aa0-0x000f6aaf]\n`;
    this.output.textContent += `[    0.000000] check: Scanning 1 areas for low memory corruption\n`;
    this.output.textContent += `[    0.000000] Using GB pages for direct mapping\n`;
    this.output.textContent += `[    0.000000] RAMDISK: [mem 0x36d3f000-0x37ffffff]\n`;
    this.output.textContent += `[    0.000000] ACPI: Early table checksum verification disabled\n`;
    this.output.textContent += `[    0.000000] ACPI: RSDP 0x00000000000F6A80 000014 (v00 VMware)\n`;
    this.output.textContent += `[    0.000000] ACPI: RSDT 0x0000000007FFE240 000038 (v01 VMware VMware  00000001 VMW  00000001)\n`;
    this.output.textContent += `[    0.000000] ACPI: FACP 0x0000000007FFE0C0 0000F4 (v04 VMware VMware  00000001 VMW  00000001)\n`;
    this.output.textContent += `[    0.000000] ACPI: DSDT 0x0000000007FFE300 0017C5 (v01 VMware VMware  00000001 INTL 20190816)\n`;
    this.output.textContent += `[    0.000000] ACPI: FACS 0x0000000007FFE080 000040\n`;
    this.output.textContent += `[    0.000000] ACPI: FACS 0x0000000007FFE080 000040\n`;
    this.output.textContent += `[    0.000000] ACPI: APIC 0x0000000007FFE1B4 00005C (v01 VMware VMware  00000001 VMW  00000001)\n`;
    this.output.textContent += `[    0.000000] ACPI: MCFG 0x0000000007FFE210 00003C (v01 VMware VMware  00000001 VMW  00000001)\n`;
    this.output.textContent += `[    0.000000] ACPI: WAET 0x0000000007FFE24C 000028 (v01 VMware VMware  00000001 VMW  00000001)\n`;
    this.output.textContent += `[    0.000000] ACPI: SRAT 0x0000000007FFE274 0000A0 (v01 VMware VMware  00000001 VMW  00000001)\n`;
    this.output.textContent += `[    0.000000] ACPI: HPET 0x0000000007FFE314 000038 (v01 VMware VMware  00000001 VMW  00000001)\n`;
    this.output.textContent += `[    0.000000] ACPI: Local APIC address 0xfee00000\n`;
    this.output.textContent += `[    0.000000] No NUMA configuration found\n`;
    this.output.textContent += `[    0.000000] Faking a node at [mem 0x0000000000000000-0x00000000bfffffff]\n`;
    this.output.textContent += `[    0.000000] NODE_DATA(0) allocated [mem 0xbfdf9000-0xbfdfbfff]\n`;
    this.output.textContent += `[    0.000000] Zone ranges:\n`;
    this.output.textContent += `[    0.000000]   DMA      [mem 0x0000000000001000-0x0000000000ffffff]\n`;
    this.output.textContent += `[    0.000000]   DMA32    [mem 0x0000000001000000-0x00000000ffffffff]\n`;
    this.output.textContent += `[    0.000000]   Normal   [mem 0x0000000100000000-0x00000000bfffffff]\n`;
    this.output.textContent += `[    0.000000] Movable zone start for each node\n`;
    this.output.textContent += `[    0.000000] Early memory node ranges\n`;
    this.output.textContent += `[    0.000000]   node   0: [mem 0x0000000000001000-0x000000000009efff]\n`;
    this.output.textContent += `[    0.000000]   node   0: [mem 0x0000000000100000-0x00000000bfffffff]\n`;
    this.output.textContent += `[    0.000000] Zeroed struct page in unavailable ranges: 98 pages\n`;
    this.output.textContent += `[    0.000000] Initmem setup node 0 [mem 0x0000000000001000-0x00000000bfffffff]\n`;
    this.output.textContent += `[    0.000000] On node 0 totalpages: 786432\n`;
    this.output.textContent += `[    0.000000]   DMA zone: 64 pages used for memmap\n`;
    this.output.textContent += `[    0.000000]   DMA zone: 21 pages reserved\n`;
    this.output.textContent += `[    0.000000]   DMA zone: 3978 pages, LIFO batch:0\n`;
    this.output.textContent += `[    0.000000]   DMA32 zone: 8192 pages used for memmap\n`;
    this.output.textContent += `[    0.000000]   DMA32 zone: 0 pages reserved\n`;
    this.output.textContent += `[    0.000000]   DMA32 zone: 524288 pages, LIFO batch:63\n`;
    this.output.textContent += `[    0.000000]   DMA32 zone: 12288 pages in unavailable ranges\n`;
    this.output.textContent += `[    0.000000]   Normal zone: 0 pages used for memmap\n`;
    this.output.textContent += `[    0.000000]   Normal zone: 0 pages reserved\n`;
    this.output.textContent += `[    0.000000]   Normal zone: 0 pages, LIFO batch:0\n`;
    this.output.textContent += `[    0.000000]   Normal zone: 0 pages in unavailable ranges\n`;
    this.output.textContent += `[    0.000000] ACPI: PM-Timer IO Port: 0x448\n`;
    this.output.textContent += `[    0.000000] ACPI: Local APIC address 0xfee00000\n`;
    this.output.textContent += `[    0.000000] ACPI: LAPIC_NMI (acpi_id[0xff] high edge lint[0x1])\n`;
    this.output.textContent += `[    0.000000] IOAPIC[0]: apic_id 0, version 17, address 0xfec00000, GSI 0-23\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 0 global_irq 2 dfl dfl)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 5 global_irq 5 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 9 global_irq 9 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 10 global_irq 10 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 11 global_irq 11 high level)\n`;
    this.output.textContent += `[    0.000000] Int: type 0, pol 0, trig 0, bus 00, IRQ 00, APIC ID 0, APIC INT 02\n`;
    this.output.textContent += `[    0.000000] Int: type 0, pol 0, trig 0, bus 00, IRQ 05, APIC ID 0, APIC INT 05\n`;
    this.output.textContent += `[    0.000000] Int: type 0, pol 0, trig 0, bus 00, IRQ 09, APIC ID 0, APIC INT 09\n`;
    this.output.textContent += `[    0.000000] Int: type 0, pol 0, trig 0, bus 00, IRQ 0a, APIC ID 0, APIC INT 0a\n`;
    this.output.textContent += `[    0.000000] Int: type 0, pol 0, trig 0, bus 00, IRQ 0b, APIC ID 0, APIC INT 0b\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 0 global_irq 2 dfl dfl)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 5 global_irq 5 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 9 global_irq 9 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 10 global_irq 10 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 11 global_irq 11 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 0 global_irq 2 dfl dfl)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 5 global_irq 5 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 9 global_irq 9 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 10 global_irq 10 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 11 global_irq 11 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 0 global_irq 2 dfl dfl)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 5 global_irq 5 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 9 global_irq 9 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 10 global_irq 10 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 11 global_irq 11 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 0 global_irq 2 dfl dfl)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 5 global_irq 5 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 9 global_irq 9 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 10 global_irq 10 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 11 global_irq 11 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 0 global_irq 2 dfl dfl)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 5 global_irq 5 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 9 global_irq 9 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 10 global_irq 10 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 11 global_irq 11 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 0 global_irq 2 dfl dfl)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 5 global_irq 5 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 9 global_irq 9 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 10 global_irq 10 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 11 global_irq 11 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 0 global_irq 2 dfl dfl)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 5 global_irq 5 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 9 global_irq 9 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 10 global_irq 10 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 11 global_irq 11 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 0 global_irq 2 dfl dfl)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 5 global_irq 5 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 9 global_irq 9 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 10 global_irq 10 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 11 global_irq 11 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 0 global_irq 2 dfl dfl)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 5 global_irq 5 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 9 global_irq 9 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 10 global_irq 10 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 11 global_irq 11 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 0 global_irq 2 dfl dfl)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 5 global_irq 5 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 9 global_irq 9 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 10 global_irq 10 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 11 global_irq 11 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 0 global_irq 2 dfl dfl)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 5 global_irq 5 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 9 global_irq 9 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 10 global_irq 10 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 11 global_irq 11 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 0 global_irq 2 dfl dfl)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 5 global_irq 5 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 9 global_irq 9 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 10 global_irq 10 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 11 global_irq 11 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 0 global_irq 2 dfl dfl)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 5 global_irq 5 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 9 global_irq 9 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 10 global_irq 10 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 11 global_irq 11 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 0 global_irq 2 dfl dfl)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 5 global_irq 5 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 9 global_irq 9 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 10 global_irq 10 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 11 global_irq 11 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 0 global_irq 2 dfl dfl)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 5 global_irq 5 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 9 global_irq 9 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 10 global_irq 10 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 11 global_irq 11 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 0 global_irq 2 dfl dfl)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 5 global_irq 5 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 9 global_irq 9 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 10 global_irq 10 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 11 global_irq 11 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 0 global_irq 2 dfl dfl)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 5 global_irq 5 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 9 global_irq 9 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 10 global_irq 10 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 11 global_irq 11 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 0 global_irq 2 dfl dfl)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 5 global_irq 5 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 9 global_irq 9 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 10 global_irq 10 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 11 global_irq 11 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 0 global_irq 2 dfl dfl)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 5 global_irq 5 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 9 global_irq 9 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 10 global_irq 10 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR (bus 0 bus_irq 11 global_irq 11 high level)\n`;
    this.output.textContent += `[    0.000000] ACPI: INT_SRC_OVR
