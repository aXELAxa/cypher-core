# Terminal Simulator Bug Fixes TODO

## Tasks to Complete

- [ ] Remove misplaced duplicate case statements ('shutdown' to 'ulimit') outside the processCommand switch block
- [ ] Update moveFile method to persistently modify this.fileSystem by moving/renaming items
- [ ] Enhance changeDirectory method to use pathExists to check directory existence before changing
- [ ] Enhance listDirectory method to support recursive listing with -R option for subdirectories
- [ ] Test the terminal simulator to ensure all fixes work correctly (run commands like mkdir, rm, touch, cp, mv, cd, ls)
