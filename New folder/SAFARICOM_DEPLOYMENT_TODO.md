# Safaricom cPanel Deployment Todo List

## Project Overview
Deploy the Linux Learning Platform to Safaricom's shared web hosting with cPanel, optimizing for shared hosting constraints including database limits, file storage, and performance considerations.

## Phase 1: Pre-Deployment Planning
- [ ] Review Safaricom hosting specifications
  - [ ] Check MySQL version (typically 5.7/8.0)
  - [ ] Confirm database size limits (usually 1-5GB)
  - [ ] Verify PHP/Node.js support and versions
  - [ ] Check disk space and bandwidth limits
- [ ] Optimize application for shared hosting
  - [ ] Implement database connection pooling
  - [ ] Add file size limits for uploads
  - [ ] Compress static assets (CSS/JS/images)
  - [ ] Implement caching strategies
- [ ] Prepare deployment environment
  - [ ] Create staging environment for testing
  - [ ] Set up local development mirror of production
  - [ ] Document all environment variables needed

## Phase 2: cPanel Account Setup
- [ ] Access Safaricom cPanel
  - [ ] Log into hosting account
  - [ ] Navigate to cPanel dashboard
  - [ ] Verify account resources and limits
- [ ] Configure domain and SSL
  - [ ] Set up domain/subdomain
  - [ ] Install free SSL certificate (Let's Encrypt)
  - [ ] Configure HTTPS redirects
- [ ] Set up FTP access
  - [ ] Create FTP account for file uploads
  - [ ] Configure FTP client (FileZilla recommended)
  - [ ] Test FTP connection and permissions

## Phase 3: Database Setup via cPanel
- [ ] Create MySQL database
  - [ ] Access "MySQL Databases" in cPanel
  - [ ] Create new database (prefix with account name)
  - [ ] Create database user with strong password
  - [ ] Assign user to database with full privileges
- [ ] Configure database connection
  - [ ] Note database name, username, password
  - [ ] Use "localhost" as host
  - [ ] Test database connection from application
- [ ] Set up phpMyAdmin access
  - [ ] Access phpMyAdmin from cPanel
  - [ ] Verify database structure
  - [ ] Import initial schema if needed

## Phase 4: File Structure and Uploads
- [ ] Plan directory structure
  - [ ] public_html/ as web root
  - [ ] Create subdirectories for services
  - [ ] Set up uploads/ directory with proper permissions
  - [ ] Configure .htaccess for URL rewriting
- [ ] Upload application files
  - [ ] Use FTP to upload files
  - [ ] Set correct file permissions (755 for directories, 644 for files)
  - [ ] Upload in batches to avoid timeouts
- [ ] Configure file storage
  - [ ] Set up user upload directories
  - [ ] Implement file type restrictions
  - [ ] Add file size limits (respect hosting limits)

## Phase 5: Application Deployment
- [ ] Deploy backend (Node.js/Express)
  - [ ] Check Node.js version compatibility
  - [ ] Install dependencies via npm
  - [ ] Configure production environment variables
  - [ ] Set up PM2 or similar process manager if allowed
- [ ] Deploy frontend assets
  - [ ] Upload built static files
  - [ ] Configure CDN integration if needed
  - [ ] Set up service worker for PWA features
- [ ] Configure environment-specific settings
  - [ ] Database connection strings
  - [ ] API endpoints and secrets
  - [ ] Email service configuration
  - [ ] Payment gateway settings

## Phase 6: Security Configuration
- [ ] Implement cPanel security features
  - [ ] Set up IP blocking if available
  - [ ] Configure hotlink protection
  - [ ] Enable mod_security if available
- [ ] Secure application
  - [ ] Update all passwords and secrets
  - [ ] Implement HTTPS enforcement
  - [ ] Set up proper CORS policies
  - [ ] Configure Content Security Policy (CSP)
- [ ] Database security
  - [ ] Use strong database passwords
  - [ ] Limit database user privileges
  - [ ] Enable database backups

## Phase 7: Performance Optimization
- [ ] Enable cPanel caching
  - [ ] Configure browser caching headers
  - [ ] Set up gzip compression
  - [ ] Enable Keep-Alive connections
- [ ] Optimize database performance
  - [ ] Add database indexes for common queries
  - [ ] Implement query caching
  - [ ] Monitor database connection usage
- [ ] Static asset optimization
  - [ ] Minify CSS and JavaScript
  - [ ] Optimize images and media files
  - [ ] Implement lazy loading for images

## Phase 8: Backup and Recovery Setup
- [ ] Configure cPanel backups
  - [ ] Set up automated daily backups
  - [ ] Include database in backups
  - [ ] Store backups offsite if possible
- [ ] Database backup strategy
  - [ ] Use cPanel backup tools
  - [ ] Set up phpMyAdmin exports
  - [ ] Test backup restoration process
- [ ] Application-level backups
  - [ ] Backup user uploads separately
  - [ ] Version control for code changes
  - [ ] Document backup and restore procedures

## Phase 9: Testing and Validation
- [ ] Test core functionality
  - [ ] User registration and login
  - [ ] Database connections and queries
  - [ ] File uploads and downloads
- [ ] Performance testing
  - [ ] Load time testing
  - [ ] Database query performance
  - [ ] Memory and CPU usage monitoring
- [ ] Security testing
  - [ ] Test SSL certificate
  - [ ] Verify file permissions
  - [ ] Check for common vulnerabilities

## Phase 10: Monitoring and Maintenance
- [ ] Set up error monitoring
  - [ ] Configure error logging
  - [ ] Set up email notifications for errors
  - [ ] Monitor application logs via cPanel
- [ ] Performance monitoring
  - [ ] Use cPanel resource usage tools
  - [ ] Monitor database performance
  - [ ] Track bandwidth and storage usage
- [ ] Regular maintenance tasks
  - [ ] Schedule database optimization
  - [ ] Update dependencies regularly
  - [ ] Monitor for security updates

## Phase 11: Scaling Considerations
- [ ] Monitor resource usage
  - [ ] Track database size growth
  - [ ] Monitor concurrent connections
  - [ ] Watch for performance bottlenecks
- [ ] Plan for growth
  - [ ] Database optimization strategies
  - [ ] CDN implementation for static assets
  - [ ] Caching layer implementation
- [ ] Backup scaling plan
  - [ ] Regular backup testing
  - [ ] Offsite backup solutions
  - [ ] Disaster recovery procedures

## Phase 12: Documentation and Training
- [ ] Create deployment documentation
  - [ ] Step-by-step deployment guide
  - [ ] Configuration reference
  - [ ] Troubleshooting guide
- [ ] Document cPanel procedures
  - [ ] Database management
  - [ ] File management
  - [ ] Backup procedures
- [ ] Set up maintenance checklist
  - [ ] Daily/weekly/monthly tasks
  - [ ] Monitoring procedures
  - [ ] Update procedures

## Shared Hosting Constraints Checklist
- [ ] Database size: Monitor usage (typically 1-5GB limit)
- [ ] Concurrent connections: Implement connection pooling (usually 10-25 limit)
- [ ] CPU/Memory: Optimize queries and caching
- [ ] File storage: Compress assets, implement cleanup
- [ ] Bandwidth: Monitor usage, optimize images
- [ ] Email limits: Configure properly if using hosting email
- [ ] Cron jobs: Use cPanel cron for scheduled tasks
- [ ] SSL: Use free Let's Encrypt certificates

## Emergency Procedures
- [ ] Quick rollback process
- [ ] Database recovery steps
- [ ] Contact information for Safaricom support
- [ ] Alternative hosting contingency plan
