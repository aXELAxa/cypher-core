# Break Long Lines and Use Template Literals

## Overview
Refactor all JS files to break long lines (>100 characters) and use template literals for multi-line strings to improve readability.

## Files to Modify
- terminal-simulator/file-operations.js
- terminal-simulator/user-management.js
- terminal-simulator/network-commands.js
- terminal-simulator/editors-tools.js
- terminal-simulator/package-managers.js
- terminal-simulator/system-info.js
- terminal-simulator/misc-commands-fixed.js
- terminal-simulator/script.js

## Steps
1. **Identify Long Lines**
   - Scan each file for lines >100 characters
   - Focus on long arrays, output strings, and concatenated strings

2. **Break Arrays**
   - Split long command arrays into multiple lines
   - Use consistent indentation

3. **Use Template Literals**
   - Replace concatenated strings with template literals
   - Break long output strings into readable chunks

4. **Ensure Line Length <100**
   - Verify all lines are under 100 characters
   - Use line breaks for readability

5. **Test Compatibility**
   - Verify all commands work in the terminal simulator
   - Check for any syntax errors

## Examples
- Long array: Split into multiple lines
- Long string: Use template literals with backticks
- Long concatenation: Break into smaller parts
