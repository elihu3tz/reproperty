#!/usr/bin/env node

/**
 * Reproperty - Property Management Application
 * Entry point for the application
 */

console.log('🏠 Welcome to Reproperty - Property Management Application');
console.log('📋 Application initialized successfully');

// Basic application setup
const app = {
    name: 'Reproperty',
    version: '1.0.0',
    description: 'A property management application'
};

console.log(`📱 ${app.name} v${app.version}`);
console.log(`📄 ${app.description}`);

// Export for potential module usage
module.exports = app;

// If running directly (not imported), start the application
if (require.main === module) {
    console.log('🚀 Application is ready to use!');
}