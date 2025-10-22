(async () => {
  try {
    const mod = await import('../keystatic.config');
    console.log('module keys:', Object.keys(mod));
    console.log('default keys:', Object.keys(mod.default || {}));
    console.log('default:', mod.default);
  } catch (e) {
    console.error('import error', e);
    process.exit(1);
  }
})();
