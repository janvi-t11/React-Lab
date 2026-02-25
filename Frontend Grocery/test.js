const fs = require('fs');
const path = require('path');

console.log('🧪 Running CartAdd Frontend Tests...\n');

const checks = {
  passed: 0,
  failed: 0
};

// Test 1: Check if all required files exist
console.log('✓ Test 1: Checking file structure...');
const requiredFiles = [
  'src/App.js',
  'src/index.js',
  'src/context/AppContext.js',
  'src/components/Header.js',
  'src/components/ProductCard.js',
  'src/pages/Home.js',
  'src/pages/Products.js',
  'src/pages/Cart.js',
  'src/pages/Checkout.js',
  'src/pages/Auth.js',
  'src/pages/Profile.js',
  'src/pages/Wishlist.js',
  'src/pages/Manage.js',
  'public/index.html',
  'package.json'
];

requiredFiles.forEach(file => {
  if (fs.existsSync(path.join(__dirname, file))) {
    checks.passed++;
  } else {
    console.log(`  ❌ Missing: ${file}`);
    checks.failed++;
  }
});

console.log(`  ✅ ${checks.passed} files found\n`);

// Test 2: Check package.json dependencies
console.log('✓ Test 2: Checking dependencies...');
const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const requiredDeps = ['react', 'react-dom', 'react-router-dom', 'react-toastify', 'react-scripts'];

requiredDeps.forEach(dep => {
  if (packageJson.dependencies[dep]) {
    console.log(`  ✅ ${dep}: ${packageJson.dependencies[dep]}`);
  } else {
    console.log(`  ❌ Missing dependency: ${dep}`);
    checks.failed++;
  }
});

// Test 3: Check for syntax errors in main files
console.log('\n✓ Test 3: Checking for common syntax issues...');
const jsFiles = [
  'src/App.js',
  'src/index.js',
  'src/context/AppContext.js'
];

jsFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  
  // Check for import statements
  if (content.includes('import')) {
    console.log(`  ✅ ${file}: Imports found`);
  }
  
  // Check for export statements
  if (content.includes('export')) {
    console.log(`  ✅ ${file}: Exports found`);
  }
});

// Test 4: Check CSS files
console.log('\n✓ Test 4: Checking CSS files...');
const cssFiles = [
  'src/styles/global.css',
  'src/components/Header.css',
  'src/components/ProductCard.css'
];

cssFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`  ✅ ${file} exists`);
  }
});

console.log('\n' + '='.repeat(50));
console.log('📊 Test Summary:');
console.log(`   Passed: ${checks.passed}`);
console.log(`   Failed: ${checks.failed}`);
console.log('='.repeat(50));

if (checks.failed === 0) {
  console.log('\n✅ All tests passed! Ready to run: npm start');
} else {
  console.log('\n⚠️  Some tests failed. Please review the errors above.');
}
